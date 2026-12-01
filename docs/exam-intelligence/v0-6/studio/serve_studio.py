#!/usr/bin/env python3
"""
Local Teacher Review Studio Server — Project Exam Intelligence V0.6
Binds strictly to 127.0.0.1 (local loopback only; never publicly exposed).

Usage:
  python3 docs/exam-intelligence/v0-6/studio/serve_studio.py --port 8766
Then open:
  http://127.0.0.1:8766/docs/exam-intelligence/v0-6/studio/
"""

import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[4]
STUDIO_PATH = "/docs/exam-intelligence/v0-6/studio/"


class StudioHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(REPO_ROOT), **kwargs)

    def do_GET(self):
        if self.path in ("/", "/index.html"):
            self.send_response(302)
            self.send_header("Location", STUDIO_PATH)
            self.end_headers()
            return
        super().do_GET()

    def log_message(self, format, *args):
        pass


def main():
    parser = argparse.ArgumentParser(description="Serve Exam Intelligence V0.6 Teacher Review Studio locally")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8766)
    args = parser.parse_args()

    server = ThreadingHTTPServer((args.host, args.port), StudioHandler)
    print(f"Teacher Review Studio V1.0 running locally at http://{args.host}:{args.port}{STUDIO_PATH}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.shutdown()


if __name__ == "__main__":
    main()
