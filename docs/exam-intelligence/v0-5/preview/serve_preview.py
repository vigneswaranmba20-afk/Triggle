#!/usr/bin/env python3
"""
Local Review Preview Server for Exam Intelligence V0.5
Serves the repository root read-only on 127.0.0.1 so offline KaTeX, Noto Sans Tamil,
live textbook SVGs (/site/...), and the canonical V0.5 dataset resolve cleanly.

Usage:
  python3 docs/exam-intelligence/v0-5/preview/serve_preview.py --port 8765
Then open:
  http://127.0.0.1:8765/docs/exam-intelligence/v0-5/preview/
"""

from __future__ import annotations

import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[4]
PREVIEW_URL_PATH = "/docs/exam-intelligence/v0-5/preview/"


class PreviewHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(REPO_ROOT), **kwargs)

    def do_GET(self):
        if self.path in ("/", "/index.html"):
            self.send_response(302)
            self.send_header("Location", PREVIEW_URL_PATH)
            self.end_headers()
            return
        super().do_GET()

    def log_message(self, format, *args):
        # Quiet logging for clean test output
        pass


def main():
    parser = argparse.ArgumentParser(description="Serve Exam Intelligence V0.5 Mobile Review Preview")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8765)
    args = parser.parse_args()

    server = ThreadingHTTPServer((args.host, args.port), PreviewHandler)
    print(f"Exam Intelligence V0.5 Review Preview running at http://{args.host}:{args.port}{PREVIEW_URL_PATH}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
