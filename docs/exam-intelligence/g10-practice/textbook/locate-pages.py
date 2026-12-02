"""Locate printed question-number starts in the exact paired books; these are source locators, not content approval."""
import argparse
import hashlib
import json
import re
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
ORIGINAL = HERE.parents[2] / "curriculum/grade-10/trace/g10-2025-complete-inventory.json"
HEADING = {
    "en": re.compile(r"^\s*(?:(Unit)\s+)?Exercise\s*[-–]?\s*(\d+(?:\.\d+)?)\s*$", re.I),
    "ta": re.compile(r"^\s*(?:(அலகு[^ ]*)\s*)?பயிற்சி\s*[-–]?\s*(\d+(?:\.\d+)?)\s*$"),
}
def locate(pdf, lang, book, specs):
    if hashlib.sha256(pdf.read_bytes()).hexdigest() != book["sha256"]:
        raise ValueError(f"Wrong edition or medium: {pdf}")
    text = subprocess.check_output(["pdftotext", "-layout", str(pdf), "-"], stderr=subprocess.DEVNULL).decode()
    headings, lines = {}, []
    for page, contents in enumerate(text.split("\f"), 1):
        for line in contents.splitlines():
            match = HEADING[lang].match(line)
            if match:
                ex = match[2] + (".unit" if match[1] else "")
                if ex in specs and ex not in headings:
                    headings[ex] = len(lines)
            lines.append((page, line))
    marks = {}
    for ex, expected in specs.items():
        if ex not in headings:
            continue
        begin = headings[ex]
        end = min((i for i in headings.values() if i > begin), default=len(lines))
        q = 1
        candidates = {}
        for page, line in lines[begin + 1:end]:
            if page > lines[begin][0] + 3:
                break
            m = re.match(r"^\s*([0-9]{1,2})[ \t]*\.(?!\d)", line)
            if m and int(m[1]) == q:
                candidates[str(q)] = page
                q += 1
                if q > expected:
                    break
        # A missing number can shift subsequent matches into other numbered prose.
        # Keep the exercise-level fallback in those cases.
        if len(candidates) == expected:
            marks.update({ex + "/" + k: v for k, v in candidates.items()})
    return marks

if __name__ == "__main__":
    cli = argparse.ArgumentParser()
    cli.add_argument("english_pdf", type=Path)
    cli.add_argument("tamil_pdf", type=Path)
    args = cli.parse_args()
    source = json.loads(ORIGINAL.read_text())
    specs = {ex["exercise"]:len(ex["questions"]) for ex in source["exercises"]}
    result = {lang: locate(pdf, lang, source["sourceBooks"][medium], specs) for lang, pdf, medium in
              [("en", args.english_pdf, "english"), ("ta", args.tamil_pdf, "tamil")]}
    keys = [ex + "/" + str(i) for ex, n in specs.items() for i in range(1, n + 1)]
    (HERE / "number-start-pages.jsonl").write_text("".join(json.dumps({"key":k, **{lang:result[lang].get(k) for lang in result}}, separators=(",",":"))+"\n" for k in keys))
    print({lang:len(values) for lang,values in result.items()})
