"""Fast, dependency-free PROMETHEUS orchestration tests."""
from pathlib import Path
import subprocess
import unittest

from socrates_prometheus import classify, commands, run_stages


class PrometheusTests(unittest.TestCase):
    def test_source_regression_runs_before_browser_preflight_on_same_build(self):
        bundle = Path("/tmp/prometheus-test-reader")
        stages = commands(bundle, exercises=["9.1", "9.2"], workers=2)
        self.assertEqual([name for name, _ in stages], [
            "production_reader_build", "source_and_geometry_regression", "socrates_preflight"])
        self.assertTrue(all(str(bundle) in argv for _, argv in stages))
        self.assertEqual(stages[-1][1][-4:], ["--exercise", "9.1", "--exercise", "9.2"])
        self.assertIn("--build", stages[-1][1])
        self.assertEqual(stages[-1][1][stages[-1][1].index("--workers") + 1], "2")
        self.assertEqual(commands(bundle, ids=["g12-ch9-example-9.5"])[-1][1][-2:],
                         ["--id", "g12-ch9-example-9.5"])

    def test_dependency_labels_do_not_control_execution(self):
        labels = classify(["development/g12/web/figure.svg", "development/g12/web/reader.css",
                           "development/g12/web/socrates-ch6-data.js", "site/tools/ci/tasks.sh"])
        self.assertEqual(labels, ["external_scope", "grade12", "rendering", "shared_infrastructure",
                                  "socrates", "source_geometry"])
        self.assertEqual(classify([]), [])
        self.assertEqual(len(commands(Path("/tmp/bundle"))), 3)

    def test_failure_stops_before_slow_checks_and_records_timing(self):
        report = {"stages": []}
        calls = []
        times = iter([0, 1, 1, 1.8])

        def runner(argv, **kwargs):
            calls.append(argv)
            return subprocess.CompletedProcess(argv, 1 if argv == ["geometry"] else 0)

        self.assertFalse(run_stages([("build", ["build"]), ("geometry", ["geometry"]),
                                     ("browser", ["browser"])], report, runner, lambda: next(times)))
        self.assertEqual(calls, [["build"], ["geometry"]])
        self.assertEqual(report["failed_stage"], "geometry")
        self.assertEqual(report["stages"][1]["seconds"], 0.8)
        self.assertEqual(report["stages"][1]["exit_code"], 1)

    def test_success_and_spawn_error(self):
        report = {"stages": []}
        self.assertTrue(run_stages([("test", ["ok"])], report,
                                   lambda argv, **kw: subprocess.CompletedProcess(argv, 0)))
        self.assertEqual(report["status"], "passed")
        report = {"stages": []}

        def missing(*args, **kwargs):
            raise FileNotFoundError("test executable")

        self.assertFalse(run_stages([("test", ["missing"])], report, missing))
        self.assertEqual(report["stages"][0]["status"], "error")
        self.assertEqual(report["failed_stage"], "test")


if __name__ == "__main__":
    unittest.main()
