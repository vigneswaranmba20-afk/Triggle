"""Exercise the public projection without changing the approved release manifest."""
import json
from hashlib import sha256
from pathlib import Path
import sys

from public_release import CONCEPTS, encoded, exercise_digest, file_digests, project


def fixture(preview, manifest_file):
    rows = json.loads((preview / "questions.json").read_bytes())
    exercise = "12.1"
    approved = [row for row in rows if row["exercise"] == exercise]
    matrix_files = CONCEPTS["matrix"][1]
    manifest = {
        "exercises": {exercise: {"sha256": exercise_digest(approved, set(), preview), "evidence": "test fixture"}},
        "concepts": {"matrix": {"sha256": sha256(encoded(file_digests(matrix_files, preview))).hexdigest(),
                                "evidence": "test fixture"}},
    }
    _, released, assets, concepts = project(preview, manifest)
    assert released == approved and assets == matrix_files and list(concepts) == ["matrix"]
    bad_examples = (
        {"exercises": {exercise: {"sha256": "0" * 64, "evidence": "stale"}}, "concepts": {}},
        {"exercises": {"12.999": {"sha256": "0" * 64, "evidence": "missing"}}, "concepts": {}},
        {"exercises": {}, "concepts": {"unknown": {"sha256": "0" * 64, "evidence": "missing"}}},
    )
    for bad in bad_examples:
        try:
            project(preview, bad)
        except ValueError:
            continue
        raise AssertionError(f"Accepted invalid public clearance: {bad}")
    manifest_file.write_text(json.dumps(manifest), encoding="utf-8")


if __name__ == "__main__":
    fixture(Path(sys.argv[1]), Path(sys.argv[2]))
