"""Check the exact required live files with a bounded number of concurrent reads."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.error import URLError
from urllib.parse import quote
from urllib.request import Request, urlopen
import http.client
import sys
import time


def main():
    base, directory, revision, limit, *files = sys.argv[1:]
    if not files:
        raise ValueError("Missing required live files")
    local = {name: (Path(directory) / name).read_bytes() for name in files}

    def compare(name):
        request = Request(f"{base}/{quote(name)}?sha={revision}", headers={
            "Cache-Control": "no-cache", "User-Agent": "Triggle-Release-Verifier/1.0",
        })
        try:
            with urlopen(request, timeout=15) as response:
                expected = local[name]
                return response.read(len(expected) + 1) == expected
        except (URLError, OSError, http.client.HTTPException):
            return False

    with ThreadPoolExecutor(max_workers=4) as pool:
        for attempt in range(1, int(limit) + 1):
            result = list(pool.map(compare, files))
            missing = [file for file, matched in zip(files, result) if not matched]
            if not missing:
                print(f"PASS verified exact live bytes for {len(files)} files")
                return
            print(f"::notice::Live asset mismatch on attempt {attempt}: {', '.join(missing)}", flush=True)
            if attempt < int(limit):
                time.sleep(10)
    raise SystemExit("Published bytes differ from the validated artifact")


if __name__ == "__main__":
    main()
