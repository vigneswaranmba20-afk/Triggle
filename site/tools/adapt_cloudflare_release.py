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
CLOUDFLARE_HEADERS = """/site/release.json
  Cache-Control: no-store
  CDN-Cache-Control: no-store

https://triggle-direct.pages.dev/*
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
G12_SEARCH_PATHS = ["/site/class-12/"] + [
    f"/site/class-12/chapter-{chapter}/" for chapter in range(1, 13)
]

def verify_maths_downloads(exam_dir):
    """Reject missing, unexpected, or altered files in the public PDF archive."""
    expected_pdfs = set()
    for grade, manifest_name in ((10, "manifest.json"),):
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
                folder = "papers"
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
    assert len(urls) == len(set(urls)), "Duplicate sitemap URLs"
    assert len(alternates) == 60, f"Expected 60 hreflang links in sitemap, got {len(alternates)}"
    parsed = [urlsplit(u) for u in urls]
    assert all(u.scheme == "https" and u.netloc == "samacheermaths.in" and not u.fragment for u in parsed)
    base = [u for u in parsed if u.path == "/site/"]
    assert len(base) == 20, "Unexpected Grade 10 sitemap coverage"
    assert sum("lang=ta" in u.query for u in base) == 10
    assert sum("class=9" in u.query for u in base) == 0
    assert sum("class=10" in u.query for u in base) == 18
    g12_search = [u for u in parsed if u.path != "/site/"]
    if g12_search:
        assert {u.path for u in g12_search} == set(G12_SEARCH_PATHS) and all(not u.query for u in g12_search)
        assert (site / "g12-preview/questions.json").is_file(), "Class 12 search pages require the student reader"
        for u in g12_search:
            file = root / u.path.lstrip("/") / "index.html"
            text = file.read_text(encoding="utf-8")
            assert text.count(MIRROR_META) == 1 and f'<link rel="canonical" href="{u.geturl()}">' in text
            file.write_text(text.replace(MIRROR_META + "\n", ""), encoding="utf-8")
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
    # Rebind hashes after host-specific transformations, before publishing.
    metadata_path = site / "release.json"
    metadata = json.loads(metadata_path.read_text())
    assert metadata["version"] == old and metadata["worker"] == hashlib.sha256(worker_path.read_bytes()).hexdigest()
    sheet = site / "revision/index.html"
    sheet.write_text(sheet.read_text().replace(f'data-release="{old}"', f'data-release="{new}"'))
    config = re.search(r"^const release = (.+);$", worker, re.M)
    release = json.loads(config.group(1))
    hashes = release["integrity"]
    del hashes["./index.html"]
    hashes["./"] = hashlib.sha256((head + sep + body).encode()).hexdigest()
    if not metadata.get("lockedGrades"):
        hashes["./revision/"] = hashlib.sha256(sheet.read_bytes()).hexdigest()
    hashes["./manifest.webmanifest"] = hashlib.sha256(manifest_text.encode()).hexdigest()
    worker = worker[:config.start(1)] + json.dumps(release, separators=(",", ":")) + worker[config.end(1):]
    metadata.update(target="cloudflare", version=new, shell=hashes["./"], worker=hashlib.sha256(worker.encode()).hexdigest())
    senior = site / "g12-preview"
    if (senior / "questions.json").exists():
        metadata["grade12"] = re.search(r'data-release="([0-9a-f]{16})"', (senior / "index.html").read_text())[1]
        metadata["grade12Worker"] = hashlib.sha256((senior / "sw.js").read_bytes()).hexdigest()
    metadata_path.write_text(json.dumps(metadata, separators=(",", ":")) + "\n")
    # Explicit stable routes only. The senior access worker and sync channel
    # retain their own policies. Never make a stable filename immutable.
    headers = CLOUDFLARE_HEADERS
    for route in ("/", "/index.html", "/site/", "/site/index.html", "/site/service-worker.js",
                  "/site/manifest.webmanifest", "/site/revision/*", "/site/assets/vendor/*",
                  "/site/assets/ver-glyph.js", "/site/assets/socrates-study.css", "/site/icons/*", "/site/exam-papers/",
                  *(f"/site/exam-papers/{file.name}" for file in sorted((site / "exam-papers").iterdir())
                    if file.suffix in (".js", ".css", ".json"))):
        headers += f"\n{route}\n  Cache-Control: no-cache, must-revalidate\n  CDN-Cache-Control: no-store\n"
    for asset in sorted(hashes):
        if re.fullmatch(r"\./assets/student-[a-z0-9-]+\.[a-f0-9]{16}\.(?:js|css|json)", asset):
            assert hashes[asset].startswith(asset.split(".")[-2])
            headers += f"\n/site/{asset[2:]}\n  Cache-Control: public, max-age=31536000, immutable\n"
    root_path.write_text(root_html, encoding="utf-8")
    html_path.write_text(head + sep + body, encoding="utf-8")
    manifest_path.write_text(manifest_text, encoding="utf-8")
    sitemap_path.write_text(sitemap, encoding="utf-8")
    root_sitemap_path.write_text(sitemap, encoding="utf-8")
    robots_path.write_text(robots_text, encoding="utf-8")
    headers_path.write_text(headers, encoding="utf-8")
    worker_path.write_text(worker, encoding="utf-8")
    # Install the server-side Grade 12 authentication worker and route scope.
    assert G12_WORKER_SRC.is_file() and G12_ROUTES_SRC.is_file(), "Missing Grade 12 Cloudflare worker sources"
    routes_data = json.loads(G12_ROUTES_SRC.read_text(encoding="utf-8"))
    assert "/site/g12-preview/*" in routes_data.get("include", []), "Worker routes must protect /site/g12-preview/*"
    # The asset binding may omit Content-Length even for a fixed-size MP4.
    # Serve only media explicitly included by the production reader.
    sizes = {p.name: p.stat().st_size for p in sorted(senior.glob("eureka-platinum-*"))
             if p.suffix in (".mp4", ".vtt")}
    source = G12_WORKER_SRC.read_text(encoding="utf-8")
    marker = "{} /* EUREKA_SIZES */"
    assert source.count(marker) == 1
    source = source.replace(marker, json.dumps(sizes))
    # Only the student root is public. Never include the teacher subtree.
    reader_assets = sorted(p.name for p in senior.glob("*") if p.is_file() and p.suffix in (".js", ".svg"))
    marker = "[] /* G12_READER_ASSETS */"
    assert source.count(marker) == 1
    (root / "_worker.js").write_text(source.replace(marker, json.dumps(reader_assets)), encoding="utf-8")
    (root / "_routes.json").write_text(json.dumps(routes_data, indent=2) + "\n", encoding="utf-8")
    # Serve only the verified Mathematics extracts at the canonical download
    # paths. A #page anchor on the publisher's bundle never limits a download.
    # Retaining these filenames also fixes links in older Android builds.
    if metadata.get("lockedGrades"):
        verify_maths_downloads(Path(__file__).resolve().parents[1] / "exam-papers")
        assert not list((site / "exam-papers").rglob("*.pdf"))
        assert not list(site.glob("assets/student-g*.js"))
    else:
        verify_maths_downloads(site / "exam-papers")
    (root / "_redirects").write_text("# Mathematics-only PDFs are served directly from /site/exam-papers/pdfs/.\n", encoding="utf-8")
    prune_raw_g12_files(site)
    print("PASS Cloudflare entry routes, public metadata, robots.txt, root sitemap, _headers, _worker.js, _routes.json, PWA identity and synchronized cache revision")

if __name__ == "__main__":
    adapt(Path(sys.argv[1]))
