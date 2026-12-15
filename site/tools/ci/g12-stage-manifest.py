"""Build, verify, pack, and safely unpack an immutable candidate-specific Grade 12 stage artifact.

Guarantees:
- Bound cryptographically to exact candidate SHA, workflow runId, run attempt, planHash, and sourceFingerprint.
- Verifies SHA-256 of every file before and after archive extraction.
- Refuses symlinks, hidden files, path traversal, duplicate entries, and any secret or private teacher data.
- Preserves per-lane runtime isolation by extracting into a fresh lane-specific directory.
"""
import hashlib
import json
import re
import subprocess
import sys
import tarfile
from pathlib import Path, PurePosixPath

MAX_FILES = 25_000
MAX_BYTES = 50 * 1024 * 1024
SOURCE_PATHS = (
    "site",
    "development/g12",
    "index.html",
    "robots.txt",
    "teacher-review.html",
    "dashboard/index.html",
)
FORBIDDEN_FILENAME_PATTERNS = (
    re.compile(r"\.(?:keystore|jks|p12|pem|key)$", re.I),
    re.compile(r"(?:^|/)\.env(?:\.|$)", re.I),
    re.compile(r"(?:^|/)g12-secrets", re.I),
    re.compile(r"firebase-adminsdk", re.I),
)
FORBIDDEN_SECRET_PATTERNS = (
    b"BEGIN PRIVATE KEY",
    b"BEGIN RSA PRIVATE KEY",
    b"CLOUDFLARE_API_TOKEN=",
    b"G12_SESSION_SECRET=",
    b"G12_ACCESS_CODE=",
    b"ANDROID_KEYSTORE_BASE64",
    b'"private_key_id"',
)
FORBIDDEN_TEACHER_DATA_PATTERNS = (
    b"teacherReviewEvents",
    b"reviewerUid",
    b"teacherAccess",
)
REQUIRED_STAGE_FILES = (
    "index.html",
    "robots.txt",
    "_worker.js",
    "_routes.json",
    "site/index.html",
    "site/service-worker.js",
    "site/g12-preview/index.html",
    "site/g12-preview/questions.json",
    "site/g12-preview/reader.js",
    "site/g12-preview/sw.js",
)


def require(condition, message):
    if not condition:
        raise ValueError(message)


def source_fingerprint(repo_root, sha):
    require(re.fullmatch(r"[a-f0-9]{40}", sha) is not None, "Invalid candidate SHA")
    out = subprocess.check_output(
        ["git", "ls-tree", "-r", sha, "--", *SOURCE_PATHS],
        cwd=str(repo_root),
        stderr=subprocess.PIPE,
    )
    require(len(out) > 0, "Empty Grade 12 source tree fingerprint")
    return hashlib.sha256(out).hexdigest()


def scan_for_secrets(rel_name, data):
    for pat in FORBIDDEN_FILENAME_PATTERNS:
        require(pat.search(rel_name) is None, f"Forbidden secret or keystore file in G12 stage: {rel_name}")
    if len(data) <= 2 * 1024 * 1024 and not rel_name.endswith((".pdf", ".png", ".jpg", ".webp", ".woff2", ".mp4", ".webm")):
        for token in FORBIDDEN_SECRET_PATTERNS:
            require(token not in data, f"Forbidden secret pattern in G12 stage: {rel_name}")
        if rel_name.startswith(("site/g12-preview/", "site/data/")) or rel_name == "_worker.js":
            for token in FORBIDDEN_TEACHER_DATA_PATTERNS:
                require(token not in data, f"Private teacher data leaked into {rel_name}")


def build_manifest(stage_root, sha, run_id, attempt, plan_hash, src_fp):
    require(re.fullmatch(r"[a-f0-9]{40}", sha) is not None, "Invalid candidate SHA")
    require(re.fullmatch(r"[0-9]+", str(run_id)) is not None, "Invalid runId")
    require(int(attempt) >= 1, "Invalid attempt")
    require(re.fullmatch(r"[a-f0-9]{64}", plan_hash) is not None, "Invalid planHash")
    require(re.fullmatch(r"[a-f0-9]{64}", src_fp) is not None, "Invalid sourceFingerprint")

    files = {}
    for entry in sorted(stage_root.rglob("*")):
        rel = entry.relative_to(stage_root).as_posix()
        require(not any(part.startswith(".") for part in Path(rel).parts), f"Hidden file in G12 stage: {rel}")
        require(not entry.is_symlink(), f"Symlink in G12 stage: {rel}")
        if entry.is_dir():
            continue
        require(entry.is_file() and entry.stat().st_size <= MAX_BYTES, f"Invalid G12 stage file: {rel}")
        raw = entry.read_bytes()
        scan_for_secrets(rel, raw)
        files[rel] = hashlib.sha256(raw).hexdigest()

    require(0 < len(files) <= MAX_FILES, "Invalid G12 stage file count")
    for req in REQUIRED_STAGE_FILES:
        require(req in files, f"Missing required G12 stage file: {req}")
    require("site/data/class-12.js" not in files, "Raw legacy class-12.js leaked into G12 stage")

    return {
        "version": 1,
        "target": "g12-stage",
        "sha": sha,
        "runId": str(run_id),
        "attempt": int(attempt),
        "planHash": plan_hash,
        "sourceFingerprint": src_fp,
        "fileCount": len(files),
        "files": files,
    }


def write_and_pack(stage_root, manifest_path, archive_path, repo_root, sha, run_id, attempt, plan_hash):
    src_fp = source_fingerprint(repo_root, sha)
    manifest = build_manifest(stage_root, sha, run_id, attempt, plan_hash, src_fp)
    manifest_text = json.dumps(manifest, sort_keys=True) + "\n"
    manifest_path.write_text(manifest_text, encoding="utf-8")
    with tarfile.open(archive_path, "w:gz", compresslevel=1) as bundle:
        for rel in sorted(manifest["files"]):
            bundle.add(stage_root / rel, arcname=rel, recursive=False)
    manifest_sha = hashlib.sha256(manifest_text.encode("utf-8")).hexdigest()
    print(json.dumps({
        "manifestSha256": manifest_sha,
        "sourceFingerprint": src_fp,
        "fileCount": manifest["fileCount"],
    }))


def verify_stage(stage_root, manifest_path, repo_root, sha, run_id, attempt, plan_hash):
    expected = json.loads(manifest_path.read_text(encoding="utf-8"))
    src_fp = source_fingerprint(repo_root, sha)
    require(expected.get("version") == 1 and expected.get("target") == "g12-stage", "Wrong G12 stage manifest target")
    require(expected.get("sha") == sha, "G12 stage SHA mismatch")
    require(str(expected.get("runId")) == str(run_id), "G12 stage runId mismatch")
    require(int(expected.get("attempt", 0)) == int(attempt), "G12 stage attempt mismatch")
    require(expected.get("planHash") == plan_hash, "G12 stage planHash mismatch")
    require(expected.get("sourceFingerprint") == src_fp, "G12 stage sourceFingerprint mismatch")
    actual = build_manifest(stage_root, sha, run_id, attempt, plan_hash, src_fp)
    require(actual == expected, "G12 stage manifest or file checksums differ")
    return hashlib.sha256(manifest_path.read_bytes()).hexdigest(), src_fp


def unpack_and_verify(archive_path, dest_root, manifest_path, repo_root, sha, run_id, attempt, plan_hash):
    expected = json.loads(manifest_path.read_text(encoding="utf-8"))
    src_fp = source_fingerprint(repo_root, sha)
    require(expected.get("version") == 1 and expected.get("target") == "g12-stage", "Wrong G12 stage manifest target")
    require(expected.get("sha") == sha, "G12 stage SHA mismatch")
    require(str(expected.get("runId")) == str(run_id), "G12 stage runId mismatch")
    require(int(expected.get("attempt", 0)) == int(attempt), "G12 stage attempt mismatch")
    require(expected.get("planHash") == plan_hash, "G12 stage planHash mismatch")
    require(expected.get("sourceFingerprint") == src_fp, "G12 stage sourceFingerprint mismatch")
    require(not dest_root.exists() or not any(dest_root.iterdir()), "Destination G12 stage directory must be empty")

    with tarfile.open(archive_path, "r:gz") as bundle:
        entries = {}
        files = set()
        for entry in bundle:
            name = PurePosixPath(entry.name)
            require(not name.is_absolute() and ".." not in name.parts, f"Unsafe G12 archive path: {name}")
            require(str(name) not in entries, f"Duplicate G12 archive member: {name}")
            require(entry.isfile() or entry.isdir(), f"Unsupported G12 archive member: {name}")
            entries[str(name)] = entry
            if entry.isfile():
                require(str(name) in expected["files"] and entry.size <= MAX_BYTES, f"Unexpected G12 archive member: {name}")
                files.add(str(name))
            require(len(entries) <= 2 * MAX_FILES, "Too many G12 archive members")
        require(files == set(expected["files"]), "Incomplete G12 archive")
        dest_root.mkdir(parents=True, exist_ok=True)
        bundle.extractall(dest_root, members=entries.values(), filter="data")

    manifest_sha, verified_fp = verify_stage(dest_root, manifest_path, repo_root, sha, run_id, attempt, plan_hash)
    print(json.dumps({
        "manifestSha256": manifest_sha,
        "sourceFingerprint": verified_fp,
        "fileCount": expected["fileCount"],
    }))


if __name__ == "__main__":
    mode = sys.argv[1]
    repo = Path(__file__).resolve().parents[3]
    if mode == "pack":
        _, _, stage_dir, manifest_file, archive_file, sha, run_id, attempt, plan_hash = sys.argv
        write_and_pack(Path(stage_dir), Path(manifest_file), Path(archive_file), repo, sha, run_id, attempt, plan_hash)
    elif mode == "unpack":
        _, _, archive_file, dest_dir, manifest_file, sha, run_id, attempt, plan_hash = sys.argv
        unpack_and_verify(Path(archive_file), Path(dest_dir), Path(manifest_file), repo, sha, run_id, attempt, plan_hash)
    elif mode == "verify":
        _, _, stage_dir, manifest_file, sha, run_id, attempt, plan_hash = sys.argv
        msha, sfp = verify_stage(Path(stage_dir), Path(manifest_file), repo, sha, run_id, attempt, plan_hash)
        print(json.dumps({"manifestSha256": msha, "sourceFingerprint": sfp}))
    else:
        raise ValueError("Unknown G12 stage manifest operation: " + mode)
