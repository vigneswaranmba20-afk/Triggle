"""PROMETHEUS: fail-fast authoring checks; never a release authority."""
import argparse
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import time

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT)


def snapshot(base):
    base_sha = git("rev-parse", "--verify", "--end-of-options", base + "^{commit}").decode().strip()
    head = git("rev-parse", "HEAD").decode().strip()
    changed = set(git("diff", "--name-only", "-z", "--no-renames", base_sha, "--").decode("utf-8", "surrogateescape").split("\0"))
    changed.update(git("ls-files", "--others", "--exclude-standard", "-z").decode("utf-8", "surrogateescape").split("\0"))
    changed.discard("")
    dirty = bool(git("status", "--porcelain", "-z", "--untracked-files=all"))
    return {"base": base_sha, "head": head, "dirty": dirty, "changed_paths": sorted(changed)}


def classify(paths):
    """Advisory dependency labels, not permission to omit checks."""
    labels = set()
    for path in paths:
        if path.startswith("development/g12/"):
            labels.add("grade12")
        if path.endswith(".svg") or "figure" in path or "euclid" in path:
            labels.add("source_geometry")
        if path.endswith((".css", ".html")) or "reader" in path:
            labels.add("rendering")
        if "socrates" in path:
            labels.add("socrates")
        if path.startswith(("site/tools/", ".github/", "site/assets/")) or "build" in path:
            labels.add("shared_infrastructure")
        if not path.startswith("development/g12/"):
            labels.add("external_scope")
    return sorted(labels)


def commands(bundle, ids=(), exercises=(), workers=3):
    scope = [arg for rid in ids for arg in ("--id", rid)]
    scope += [arg for exercise in exercises for arg in ("--exercise", exercise)]
    return [
        ("production_reader_build", [sys.executable, str(HERE / "build.py"), "--production", str(bundle)]),
        # The actual regression that rejected Batch 11's initial diagram.
        # Always run it; path classification must never hide this check.
        ("source_and_geometry_regression", [sys.executable, str(HERE / "test_euclid_examples.py"), str(bundle)]),
        ("socrates_preflight", [sys.executable, str(HERE / "socrates_preflight.py"), "--build", str(bundle),
                               "--workers", str(workers), *scope]),
    ]


def run_stages(stages, report, runner=subprocess.run, clock=time.monotonic):
    """Stop on the first failure; retain timing and exit status even on errors."""
    for name, argv in stages:
        start = clock()
        item = {"name": name, "status": "error"}
        report["stages"].append(item)
        try:
            print(f"PROMETHEUS START {name}", flush=True)
            result = runner(argv, cwd=ROOT, check=False)
            item["exit_code"] = result.returncode
            item["status"] = "passed" if result.returncode == 0 else "failed"
        except OSError as exc:
            item["error"] = str(exc)
        finally:
            item["seconds"] = round(clock() - start, 3)
            print(f"PROMETHEUS {item['status'].upper()} {name}: {item['seconds']:.3f}s", flush=True)
        if item["status"] != "passed":
            report["status"] = "failed"
            report["failed_stage"] = name
            return False
    report["status"] = "passed"
    return True


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", required=True, help="Local ref/SHA to compare with (prefer verified production revision)")
    scope = parser.add_mutually_exclusive_group()
    scope.add_argument("--id", action="append", default=[])
    scope.add_argument("--exercise", action="append", default=[])
    parser.add_argument("--workers", type=int, choices=(1, 2, 3), default=3)
    parser.add_argument("--report", type=Path, help="Optional new JSON report file (outside the source tree recommended)")
    parser.add_argument("--plan-only", action="store_true", help="Print advisory scope without running checks")
    args = parser.parse_args()
    if sys.flags.optimize or os.environ.get("PYTHONOPTIMIZE"):
        parser.error("Assertions must be enabled; unset PYTHONOPTIMIZE and do not use -O")
    if args.report and args.report.exists():
        parser.error("--report must not overwrite an existing file")
    start = time.monotonic()
    report = {
        "schema": 1, "authority": "advisory_local_only", "status": "not_run",
        "scope": {"ids": args.id, "exercises": args.exercise, "workers": args.workers},
        "stages": [],
    }
    code = 1
    try:
        report["candidate"] = snapshot(args.base)
        report["dependency_labels"] = classify(report["candidate"]["changed_paths"])
        if args.plan_only:
            report["status"] = "planned"
            code = 0
        else:
            with tempfile.TemporaryDirectory(prefix="prometheus-") as tmp:
                stages = commands(Path(tmp) / "reader", args.id, args.exercise, args.workers)
                if run_stages(stages, report):
                    # Detect obvious concurrent checkout edits; this is not SHA-bound CI evidence.
                    after = snapshot(args.base)
                    if after != report["candidate"]:
                        report["status"] = "failed"
                        report["failed_stage"] = "candidate_changed"
                    else:
                        code = 0
    except (OSError, subprocess.SubprocessError, ValueError) as exc:
        report["status"] = "error"
        report["error"] = str(exc)
    finally:
        report["seconds"] = round(time.monotonic() - start, 3)
        payload = json.dumps(report, ensure_ascii=True, indent=2)
        print(payload, flush=True)
        if args.report:
            with args.report.open("x", encoding="utf-8") as out:
                out.write(payload + "\n")
    return code


if __name__ == "__main__":
    sys.exit(main())
