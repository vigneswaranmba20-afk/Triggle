"""Bind the Pages artifact to the tested tree and prevent unsafe tar extraction."""
import hashlib
import json
import re
import sys
import tarfile
from pathlib import Path, PurePosixPath

MAX_FILES = 20_000
MAX_BYTES = 25 * 1024 * 1024


def require(condition, message):
    if not condition:
        raise ValueError(message)


def manifest(root, sha):
    require(re.fullmatch(r"[a-f0-9]{40}", sha) is not None, "Invalid source SHA")
    files = {}
    for file in sorted(root.rglob("*")):
        name = file.relative_to(root).as_posix()
        require(not any(part.startswith(".") for part in Path(name).parts), f"Hidden Pages member: {name}")
        require(not file.is_symlink(), f"Symlink in Pages tree: {name}")
        if file.is_dir():
            continue
        require(file.is_file() and file.stat().st_size <= MAX_BYTES, f"Invalid Pages file: {name}")
        with file.open("rb") as stream:
            files[name] = hashlib.file_digest(stream, "sha256").hexdigest()
    require(0 < len(files) <= MAX_FILES, "Invalid Pages file count")
    require("site/g12-preview/index.html" in files and "site/g12-preview/sw.js" in files, "Missing Grade 12 redirect")
    require(all(name in ("site/g12-preview/index.html", "site/g12-preview/sw.js")
                for name in files if name.startswith("site/g12-preview/")), "Protected Grade 12 content in Pages")
    require("site/data/class-12.js" not in files, "Legacy Grade 12 data in Pages")
    return {"version": 1, "target": "github-pages", "sha": sha, "files": files}


def verify(root, manifest_file, sha):
    require(json.loads(manifest_file.read_text()) == manifest(root, sha), "Pages manifest, SHA or checksums differ")


def unpack(archive, root, manifest_file, sha):
    expected = json.loads(manifest_file.read_text())
    require(expected.get("sha") == sha and expected.get("target") == "github-pages", "Wrong source SHA or target")
    with tarfile.open(archive, "r") as bundle:
        entries = {}
        files = set()
        for entry in bundle:
            name = PurePosixPath(entry.name)
            require(not name.is_absolute() and ".." not in name.parts, "Unsafe Pages archive path")
            require(name not in entries, f"Duplicate Pages archive member: {name}")
            entries[name] = entry
            require(entry.isfile() or entry.isdir(), f"Unsupported Pages archive member: {name}")
            if entry.isfile():
                require(str(name) in expected["files"] and entry.size <= MAX_BYTES, f"Unexpected Pages archive member: {name}")
                files.add(str(name))
            require(len(entries) <= 2 * MAX_FILES, "Too many Pages archive members")
        require(files == set(expected["files"]), "Incomplete Pages archive")
        root.mkdir()
        bundle.extractall(root, members=entries.values(), filter="data")
    verify(root, manifest_file, sha)


if __name__ == "__main__":
    mode, directory, file, revision, *args = sys.argv[1:]
    directory, file = Path(directory), Path(file)
    if mode == "write":
        file.write_text(json.dumps(manifest(directory, revision), sort_keys=True) + "\n")
    elif mode == "verify":
        verify(directory, file, revision)
    elif mode == "unpack" and len(args) == 1:
        unpack(Path(args[0]), directory, file, revision)
    else:
        raise ValueError("Unknown Pages manifest operation")
    print(f"PASS Pages {mode} for {revision}")
