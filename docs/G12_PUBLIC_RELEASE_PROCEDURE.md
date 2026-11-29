# Grade 12 Public Release Switch Procedure (VER labs)

## Current State

- **Default server-side state:** `LOCKED`
- **Production protection:** Cloudflare Pages Worker (`_worker.js`, scoped via `_routes.json` strictly to Grade 12 paths)
- **Runtime secrets on Cloudflare Pages project `triggle-direct`:**
  - `G12_ACCESS_CODE` — authorized preview access code (string, leading zero preserved)
  - `G12_SESSION_SECRET` — cryptographic HMAC-SHA256 signing key (never committed to git)
  - `G12_ACCESS_MODE` — `"LOCKED"` (default) or `"PUBLIC"`

Frontend JavaScript cannot override or disable `G12_ACCESS_MODE`. If secrets are missing while `G12_ACCESS_MODE` is not `"PUBLIC"`, the worker fails closed (`503`) and serves no protected Grade 12 content.

## How to Open Grade 12 Publicly (When Explicitly Authorized by VER labs)

Only perform these steps after editorial, mathematical, bilingual, and syllabus verification for Grade 12 is approved for public launch:

1. **Flip the repository release variable** in GitHub (`Settings → Secrets and variables → Actions → Variables`):
   - Set `G12_ACCESS_MODE` = `PUBLIC`
2. **Update SEO / indexing directives** (only after content verification):
   - Remove `Disallow: /site/g12-preview` and `Disallow: /g12-preview` from `robots.txt` and `site/tools/adapt_cloudflare_release.py`
   - Remove `<meta name="robots" content="noindex,nofollow">` from `development/g12/web/index.html` and the `/site/g12-preview/*` noindex rule in `site/tools/adapt_cloudflare_release.py`
   - Add verified Grade 12 URLs to sitemap generation in `site/tools/build_student_release.cjs` if public search indexing is desired
3. **Merge and let the automatic pipeline deploy**:
   - `build_student_release.cjs` sees `G12_ACCESS_MODE=PUBLIC`, removing the lock icon, "Development in progress", and "Coming soon" badge from the homepage Class 12 card.
   - `cloudflare-direct.yml` syncs `G12_ACCESS_MODE=PUBLIC` to `triggle-direct` and deploys `_worker.js`.
   - `_worker.js` immediately stops requiring authentication on `/site/g12-preview/*`, serves the versioned offline-capable `sw.js`, and preserves all 91 Chapter 1 question records, bilingual views, concepts, and matrix workshop URLs.

## Emergency Immediate Re-Lock

To re-lock Grade 12 immediately without waiting for a full code build:
- Set `G12_ACCESS_MODE=LOCKED` in Cloudflare Pages (`triggle-direct` → Settings → Environment variables) or remove the variable (the worker defaults to `LOCKED` when unset), and verify `G12_ACCESS_CODE` and `G12_SESSION_SECRET` are set.
- Reset the GitHub Actions variable `G12_ACCESS_MODE` back to `LOCKED` (or delete it).

## Rotating the Access Code

To rotate `G12_ACCESS_CODE`:
1. Update the `G12_ACCESS_CODE` secret in GitHub Actions and Cloudflare Pages (`triggle-direct`).
2. Because every signed session cookie includes a cryptographic hash binding to `G12_ACCESS_CODE`, rotating the code automatically invalidates all previously issued 8-hour preview sessions immediately.
