"""Adapt an already verified release to Cloudflare Pages routes and identity."""
import hashlib
import json
import re
import sys
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET

LEGACY = "https://vigneswaranmba20-afk.github.io/Triggle/site/"
PRIMARY = "https://samacheermaths.in/site/"
MIRROR_META = '<meta name="robots" content="noindex,follow" data-github-pages-mirror>'
ROBOTS_TXT = """User-agent: *
Allow: /
Disallow: /dashboard/
Disallow: /site/dashboard/
Disallow: /teacher-review
Disallow: /site/teacher-review
Disallow: /site/grades
Disallow: /site/grades-legacy
Disallow: /site/class9-classic
Disallow: /site/matrix-pilot
Disallow: /site/playground
Disallow: /site/site/
Disallow: /site/g12-preview
Disallow: /g12-preview
Disallow: /*class=11
Disallow: /*class=12
Disallow: /*chapter=g11-
Disallow: /*chapter=g12-
Disallow: /*question=c11-
Disallow: /*question=c12-
Disallow: /*question=g11-
Disallow: /*question=g12-

Sitemap: https://samacheermaths.in/sitemap.xml
Sitemap: https://samacheermaths.in/site/sitemap.xml
"""
CLOUDFLARE_HEADERS = """https://triggle-direct.pages.dev/*
  X-Robots-Tag: noindex, nofollow

https://*.triggle-direct.pages.dev/*
  X-Robots-Tag: noindex, nofollow

/dashboard/*
  X-Robots-Tag: noindex, nofollow

/site/dashboard/*
  X-Robots-Tag: noindex, nofollow

/teacher-review*
  X-Robots-Tag: noindex, nofollow

/site/teacher-review*
  X-Robots-Tag: noindex, nofollow

/site/matrix-pilot*
  X-Robots-Tag: noindex, nofollow

/site/grades-legacy*
  X-Robots-Tag: noindex, nofollow

/site/class9-classic*
  X-Robots-Tag: noindex, nofollow

/site/grades*
  X-Robots-Tag: noindex, nofollow

/site/playground*
  X-Robots-Tag: noindex, nofollow

/site/site/*
  X-Robots-Tag: noindex, nofollow

/site/g12-preview/*
  X-Robots-Tag: noindex, nofollow
  Cache-Control: private, no-store, no-cache, must-revalidate, max-age=0

/site/sync/manifest.json
  Cache-Control: public, max-age=60, must-revalidate

/site/sync/*
  Cache-Control: public, max-age=3600, stale-while-revalidate=86400
  Access-Control-Allow-Origin: *
  X-Content-Type-Options: nosniff
"""

REPO_ROOT = Path(__file__).resolve().parents[2]
G12_WORKER_SRC = REPO_ROOT / "development/g12/cloudflare_worker.js"
G12_ROUTES_SRC = REPO_ROOT / "development/g12/cloudflare_routes.json"

def verify_maths_downloads(exam_dir):
    """Reject missing, unexpected, or altered files in the public PDF archive."""
    expected_pdfs = set()
    for grade, manifest_name in ((10, "manifest.json"), (12, "g12/manifest.json")):
        exam_manifest = json.loads((exam_dir / manifest_name).read_text(encoding="utf-8"))
        main_sessions = {"2022-may", "2023-mar", "2024-mar", "2025-mar", "2026-mar"}
        for paper in exam_manifest["papers"]:
            local = paper["mathsOnlyPdf"]
            code = paper["session"]["code"].lower()
            session = f'{paper["year"]}-{code}'
            paper_id = f"tn-dge-g{grade}-{session}-maths"
            if code.endswith("-supp"):
                assert re.fullmatch(r"20[0-9]{2}-(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)-supp", session)
                assert paper["verification"]["status"] == "verified"
                folder = "papers" if grade == 10 else "g12"
                pack = json.loads((exam_dir / folder / f"{session}.json").read_text(encoding="utf-8"))
                rows = pack["index"]["questions"]
                if paper.get("pdfOnly"):
                    assert pack.get("pdfOnly") is True, f"Expected pdfOnly flag in pack: {paper_id}"
                    assert rows == [] and pack["index"]["solutions"] == {} and pack["prompts"] == {}, (
                        f"pdfOnly pack must not carry partial practice: {paper_id}"
                    )
                else:
                    ids = {row["id"] for row in rows}
                    assert len(ids) == len(rows) > 0
                    assert all(row["id"].startswith(paper_id + "-q") and row["paperId"] == paper_id for row in rows)
                    assert ids == set(pack["index"]["solutions"]) == set(pack["prompts"]), f"Incomplete practice: {paper_id}"
            else:
                assert session in main_sessions, f"Unexpected or duplicate Class {grade} main session: {session}"
                main_sessions.remove(session)
            filename = f"tn-g{grade}-{session}-maths.pdf"
            assert paper["grade"] == grade
            assert paper["id"] == paper_id
            assert filename not in expected_pdfs, f"Duplicate Mathematics PDF: {filename}"
            assert local["path"] == "./pdfs/" + filename
            assert local["unmodifiedOriginalPages"] is True
            pages = paper["pageRange"]
            assert local["pageCount"] == pages["count"] == pages["end"] - pages["start"] + 1 > 0
            pdf = exam_dir / "pdfs" / filename
            data = pdf.read_bytes()
            assert data.startswith(b"%PDF-"), f"Invalid Mathematics PDF: {filename}"
            assert len(data) == local["fileSizeBytes"], f"PDF size mismatch: {filename}"
            assert hashlib.sha256(data).hexdigest() == local["sha256"], f"PDF hash mismatch: {filename}"
            expected_pdfs.add(filename)
        assert not main_sessions, f"Incomplete Class {grade} PDF catalogue: {sorted(main_sessions)}"
    assert {p.name for p in (exam_dir / "pdfs").iterdir()} == expected_pdfs, "Unexpected file in Mathematics downloads"

def prune_raw_g12_files(site):
    for rel in (
        "data/class-12.js",
        "assets/matrix-core.js",
        "assets/matrix-concepts.js",
        "assets/matrix-concepts.css",
        "videos/triggle-class12-ex4-1-q1-ii.mp4",
        "videos/triggle-class12-ex4-1-q1-ii.webm",
        "videos/posters/triggle-class12-sine.svg",
    ):
        target = site / rel
        if target.is_file():
            target.unlink()
    for folder in ("data/textbook-exercises", "data/textbook-fidelity"):
        d = site / folder
        if d.is_dir():
            for child in d.iterdir():
                if child.is_file() and child.name.lower().startswith("g12-"):
                    child.unlink()

def adapt(root):
    site = root / "site"
    root_path = root / "index.html"
    html_path = site / "index.html"
    manifest_path = site / "manifest.webmanifest"
    sitemap_path = site / "sitemap.xml"
    root_sitemap_path = root / "sitemap.xml"
    robots_path = root / "robots.txt"
    headers_path = root / "_headers"
    worker_path = site / "service-worker.js"
    html = html_path.read_text(encoding="utf-8")
    root_html = root_path.read_text(encoding="utf-8")
    worker = worker_path.read_text(encoding="utf-8")
    sitemap = sitemap_path.read_text(encoding="utf-8")
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    head, sep, body = html.partition("</head>")
    assert sep and (f'<link rel="canonical" href="{PRIMARY}">' in head or f'<link rel="canonical" href="{LEGACY}index.html">' in head)
    assert manifest["id"] == "/Triggle/site/index.html"
    assert manifest["scope"] == "./" and manifest["start_url"] == "./index.html"
    stamp = re.search(r'data-student-release="([0-9a-f]{16})"', head)
    assert stamp, "Missing release cache version"
    old = stamp.group(1)
    assert worker.count(f'"version":"{old}"') == 1, "Worker/cache stamp mismatch"
    head = head.replace(MIRROR_META + "\n", "").replace(MIRROR_META, "")
    head = head.replace(LEGACY + "index.html", PRIMARY).replace(LEGACY, PRIMARY)
    head = head.replace("location.replace('./index.html')", "location.replace('./')")
    body = body.replace('href="./index.html', 'href="./')
    # Exam references belong to the public website. The shared Android shell
    # and sync assets build independently of this Cloudflare adaptation.
    exam_references = (site / "exam-papers/textbook-references.js").read_text(encoding="utf-8")
    catalogue = json.loads((site / "exam-papers/intelligence.json").read_text())
    exam_papers = json.loads((site / "exam-papers/manifest.json").read_text())["papers"]
    papers_by_id = {p["id"]: p for p in exam_papers}
    main_by_year = {p["year"]: p for p in exam_papers if not p["session"]["code"].lower().endswith("-supp")}
    references = {}
    for row in sorted(catalogue["questions"], key=lambda r: -r["year"]):
        match = row.get("relationship", {})
        if match.get("kind") == "exact":
            paper = papers_by_id[row["paperId"]] if "paperId" in row else main_by_year[row["year"]]
            references.setdefault(match["id"], {
                "id": row["id"], "paper": f'{row["year"]}-{paper["session"]["code"].lower()}',
                "marks": row["marks"], "session": paper["session"],
            })
    token = "/* VERIFIED_EXAM_REFERENCES */ {}"
    assert exam_references.count(token) == 1
    exam_references = exam_references.replace(token, json.dumps(references, ensure_ascii=False, separators=(",", ":")))
    assert "</script" not in exam_references.lower()
    author = '<meta name="author"'
    assert author in head
    head = head.replace(author, f"<script>\n{exam_references}</script>\n{author}", 1)
    assert "./site/index.html" in root_html
    root_html = root_html.replace(MIRROR_META + "\n", "").replace(MIRROR_META, "")
    root_html = root_html.replace("./site/index.html", "./site/")
    assert LEGACY not in head
    assert MIRROR_META not in head and '<meta name="robots"' not in head
    assert MIRROR_META not in root_html and '<meta name="robots"' not in root_html
    assert f'<link rel="canonical" href="{PRIMARY}">' in head
    assert f'<link rel="canonical" href="{PRIMARY}">' in root_html
    assert f'hreflang="ta" href="{PRIMARY}?lang=ta"' in head
    manifest.update(id="/site/", start_url="./")
    manifest_text = json.dumps(manifest, ensure_ascii=False, indent=2) + "\n"
    sitemap = sitemap.replace(LEGACY + "index.html", PRIMARY)
    tree = ET.fromstring(sitemap)
    urls = [node.text for node in tree.findall(".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
    alternates = tree.findall(".//{http://www.w3.org/1999/xhtml}link")
    assert len(urls) == 40 and len(set(urls)) == 40, "Unexpected sitemap coverage"
    assert len(alternates) == 120, f"Expected 120 hreflang links in sitemap, got {len(alternates)}"
    assert all(urlsplit(u).scheme == "https" and urlsplit(u).netloc == "samacheermaths.in"
               and urlsplit(u).path == "/site/" for u in urls)
    assert sum("lang=ta" in u for u in urls) == 20
    assert sum("class=9" in u for u in urls) == 20
    assert sum("class=10" in u for u in urls) == 18
    robots_text = robots_path.read_text(encoding="utf-8") if robots_path.is_file() else ROBOTS_TXT
    assert "Sitemap: https://samacheermaths.in/sitemap.xml" in robots_text
    assert "Disallow: /*class=11" in robots_text and "Disallow: /*class=12" in robots_text
    assert "Disallow: /site/g12-preview" in robots_text
    # Include the host entry in the cache identity and use it to fetch the shell.
    entry = '"entry":"./"'
    new = hashlib.sha256((head + body + manifest_text + sitemap + entry + old).encode()).hexdigest()[:16]
    assert new != old
    head = head.replace(f'data-student-release="{old}"', f'data-student-release="{new}"', 1)
    worker = worker.replace(f'"version":"{old}"', f'"version":"{new}",{entry}', 1)
    root_path.write_text(root_html, encoding="utf-8")
    html_path.write_text(head + sep + body, encoding="utf-8")
    manifest_path.write_text(manifest_text, encoding="utf-8")
    sitemap_path.write_text(sitemap, encoding="utf-8")
    root_sitemap_path.write_text(sitemap, encoding="utf-8")
    robots_path.write_text(robots_text, encoding="utf-8")
    headers_path.write_text(CLOUDFLARE_HEADERS, encoding="utf-8")
    worker_path.write_text(worker, encoding="utf-8")
    # Install the server-side Grade 12 authentication worker and route scope.
    assert G12_WORKER_SRC.is_file() and G12_ROUTES_SRC.is_file(), "Missing Grade 12 Cloudflare worker sources"
    routes_data = json.loads(G12_ROUTES_SRC.read_text(encoding="utf-8"))
    assert "/site/g12-preview/*" in routes_data.get("include", []), "Worker routes must protect /site/g12-preview/*"
    (root / "_worker.js").write_text(G12_WORKER_SRC.read_text(encoding="utf-8"), encoding="utf-8")
    (root / "_routes.json").write_text(json.dumps(routes_data, indent=2) + "\n", encoding="utf-8")
    # Serve only the verified Mathematics extracts at the canonical download
    # paths. A #page anchor on the publisher's bundle never limits a download.
    # Retaining these filenames also fixes links in older Android builds.
    verify_maths_downloads(site / "exam-papers")
    (root / "_redirects").write_text("# Mathematics-only PDFs are served directly from /site/exam-papers/pdfs/.\n", encoding="utf-8")
    prune_raw_g12_files(site)
    print("PASS Cloudflare entry routes, public metadata, robots.txt, root sitemap, _headers, _worker.js, _routes.json, PWA identity and synchronized cache revision")

if __name__ == "__main__":
    adapt(Path(sys.argv[1]))
