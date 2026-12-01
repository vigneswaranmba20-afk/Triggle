# Security & Access-Control Assessment — Exam Intelligence V0.6 (Mission F)

- **Organization:** VER labs | **Product:** Samacheer Maths (`https://samacheermaths.in`)
- **Scope:** Grade 10 Teacher Review Studio V1.0 (`docs/exam-intelligence/v0-6/studio/`)
- **Status:** Local loopback preview (`127.0.0.1`) verified; **NOT** publicly hosted or deployed.

---

## 1. Existing Grade 12 Authentication Audit (Read-Only)

Inspection of `development/g12/cloudflare_worker.js` confirms:
- Grade 12 uses a Cloudflare Pages Worker protecting `/site/g12-preview/*` with HTTP Basic Authentication verified server-side against Cloudflare Worker environment secrets, returning `HTTP 401` and `Cache-Control: private, no-store` for unauthenticated requests.
- **Policy compliance:** Zero modifications were made to `development/g12/cloudflare_worker.js` or any Grade 12 asset.

## 2. Independent Remote Hosting Architecture (For Future Owner Activation)

If the owner decides to host Teacher Review Studio V1.0 remotely for distributed senior teachers, it MUST be deployed behind an **independent** server-side Cloudflare Pages Worker / Access route (never sharing Grade 12 credentials and never relying on `<meta name="robots" content="noindex">` alone):

1. **Independent Route & Credentials:**
   - Mount under an isolated path (e.g. `/internal/exam-review-v0-6/`) backed by a dedicated Cloudflare Worker reading **separate** environment secrets (`G10_EXAM_REVIEW_USER`, `G10_EXAM_REVIEW_PASS_SHA256`) stored only in the Cloudflare dashboard — never in JS or GitHub.
2. **Protect All Underlying Assets:**
   - Require server-side auth on the HTML shell AND every underlying JSON dataset (`canonical-exam-dataset-g10-v0-6.json`, `bilingual-audit-138.json`, `geometry-review-pack-9.json`), SVG diagram, and screenshot so direct URL access cannot bypass authentication.
   - Return `HTTP 401 Unauthorized` + `Cache-Control: private, no-store, max-age=0` + `X-Robots-Tag: noindex, nofollow, noarchive` on all responses.
3. **Zero Public Exposure Guarantees:**
   - Never copy `docs/exam-intelligence/v0-6/` into `site/`, `sitemap.xml`, `site/service-worker.js`, `site/tools/student_service_worker.js`, or Android Capacitor builds (`tools/build_android_web.cjs`).
4. **Why Not Remotely Deployed Today:**
   - Configuring Cloudflare Worker secrets and production routes requires owner Cloudflare credentials and infrastructure authorization. Per Mission F, we retain the verified local-only `127.0.0.1` reviewer server (`studio/serve_studio.py`) and zero unsecured preview is deployed.
