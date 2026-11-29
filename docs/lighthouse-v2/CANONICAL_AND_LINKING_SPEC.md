# Project Lighthouse V2.1 — Canonical URL, Hreflang & Chapter-to-Exercise Linking Specification

> **Deployment Status:** STAGED / NOT ACTIVATED. The live 40-URL production sitemap and production student application remain completely unchanged pending explicit owner production approval.

---

## 1. Preserving Existing 40 Indexed & Submitted Production URLs

All 40 Lighthouse V1.0 URLs currently submitted to Google Search Console and served on `https://samacheermaths.in/site/` remain **100% preserved without modification**:

| Layer | Route Pattern (EN) | Route Pattern (TA) | Count | Role |
|---|---|---|---|---|
| Home | `/site/` | `/site/?lang=ta` | 2 | Bilingual entry hub (SPA) |
| Grade Directory | `/site/?class={9\|10}` | `/site/?class={9\|10}&lang=ta` | 4 | Class 9 & Class 10 directories |
| Chapter Hubs | `/site/?class={9\|10}&chapter=g{9\|10}-ch{n}` | `/site/?class={9\|10}&chapter=g{9\|10}-ch{n}&lang=ta` | 34 | 9 G9 + 8 G10 bilingual chapter hubs |
| **Total Existing Core** | | | **40** | **Preserved verbatim; zero redirects or URL churn** |

Cross-host duplicate protection from Lighthouse V1.0 (`<meta name="robots" content="noindex,follow" data-github-pages-mirror>` on GitHub Pages, `X-Robots-Tag: noindex, nofollow` on `triggle-direct.pages.dev` and `*.triggle-direct.pages.dev`, and `robots.txt` blocking Grades 11–12 & legacy pages) remains intact and unchanged.

---

## 2. Exercise-Level Static Canonical URL Strategy (258 Bilingual Pages)

Each of the **129 textbook exercise & unit-exercise sections** receives a clean, deterministic, directory-based static HTML endpoint (`index.html`) in both languages:

- **English Canonical Pattern:**
  `https://samacheermaths.in/site/class-{grade}/chapter-{n}-{chapter-slug}/{exercise-slug}/`
  - Numbered exercise example: `https://samacheermaths.in/site/class-10/chapter-1-relations-and-functions/exercise-1-1/`
  - Unit exercise example: `https://samacheermaths.in/site/class-10/chapter-1-relations-and-functions/unit-exercise-1/`
- **Tamil Canonical Pattern:**
  `https://samacheermaths.in/site/ta/class-{grade}/chapter-{n}-{chapter-slug}/{exercise-slug}/`
  - Numbered exercise example: `https://samacheermaths.in/site/ta/class-10/chapter-1-relations-and-functions/exercise-1-1/`
  - Unit exercise example: `https://samacheermaths.in/site/ta/class-10/chapter-1-relations-and-functions/unit-exercise-1/`

### Canonical & Hreflang Rules
1. **Self-Referencing Canonical:** Every EN page declares `<link rel="canonical" href="...EN URL...">` and every TA page declares `<link rel="canonical" href="...TA URL...">`.
2. **Reciprocal Hreflang Triad:** Every page declares all three tags identically across the EN/TA pair:
   - `<link rel="alternate" hreflang="en" href="...EN URL...">`
   - `<link rel="alternate" hreflang="ta" href="...TA URL...">`
   - `<link rel="alternate" hreflang="x-default" href="...EN URL...">`
3. **Zero Competition with Interactive SPA Question URLs:** Interactive `?class=10&question=...` URLs remain interactive app states (not submitted in `sitemap.xml`). Static exercise pages target exercise-level search queries (`Class 10 Maths Exercise 1.1 solutions`) and deep-link directly into the interactive app for practice.
4. **Private Prototype Guard:** All 258 generated static preview pages currently carry `<meta name="robots" content="noindex, nofollow" data-lighthouse-private-preview="true">`. Promoting a wave strips `noindex` **only** for the explicitly approved wave URLs listed in `docs/lighthouse-v2/staging/release-manifest.json`.

---

## 3. Chapter-to-Exercise Internal Linking Architecture (Prepared, Not Activated)

When Wave 1 (or a subsequent wave) is approved for production, internal links connect the existing 40-URL chapter hubs to the newly activated static exercise pages without breaking SPA navigation or offline PWA mode:

1. **Data Source:** `docs/lighthouse-v2/staging/chapter-exercise-link-map.json` maps every active `chapterId` (`g9-ch1..9`, `g10-ch1..8`) to its ordered exercises, wave number (`1`, `2`, `3`), and relative paths (`./class-10/...` and `./ta/class-10/...`).
2. **Progressive Enhancement in `chapter-hub.js` (Future Wave Activation Only):**
   - For exercises whose `wave <= activeReleaseWave`, each exercise card in the Chapter Hub renders a real crawlable `<a href="./class-10/chapter-1-relations-and-functions/exercise-1-1/">` (EN) or `<a href="./ta/class-10/chapter-1-relations-and-functions/exercise-1-1/">` (TA) anchor so Googlebot discovers every exercise directly from the indexed chapter page.
   - Standard clicks inside the PWA continue opening the interactive reader smoothly when online/offline; middle-click, right-click, no-JS crawlers, and static share links land directly on the full static exercise page.
3. **Bi-Directional Link Graph:**
   - **Chapter Hub → Exercise Static Page:** Crawlable exercise list inside each chapter hub (`?class=10&chapter=g10-ch1`).
   - **Exercise Static Page → Chapter Hub & Class Directory:** Semantic `<nav class="breadcrumb">` linking Home → Class → Chapter → Exercise.
   - **Exercise Static Page → Sibling Exercises:** Intra-chapter Previous Exercise / Next Exercise static links.
   - **Exercise Static Page → Sibling Language:** Header EN ↔ தமிழ் switcher linking directly to the reciprocal `hreflang` URL.
   - **Exercise Static Page → Interactive PWA:** Per-question `Practice interactively ↗` deep links (`../../../../?class={grade}&question={id}[&lang=ta]`).

---

## 4. Staged Sitemap Integration Plan (Not Activated)

- **Current Live Production Sitemap:** `40 URLs` (`120` hreflang links) — **UNCHANGED**.
- **Staged Wave 1 Preview (`docs/lighthouse-v2/staging/staged-sitemap-wave1-preview.xml`):** `40 existing + 40 Wave 1 = 80 URLs` (`240` hreflang links).
- **Staged Full Curriculum Preview (`docs/lighthouse-v2/staging/staged-sitemap-full-298-preview.xml`):** `40 existing + 258 exercises = 298 URLs` (`894` hreflang links).
- **Activation Gate:** `build_student_release.cjs` and `adapt_cloudflare_release.py` will only consume `release-manifest.json` after explicit owner production sign-off and Wave 1 teacher editorial approval.
