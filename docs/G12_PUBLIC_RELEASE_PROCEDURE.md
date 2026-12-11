# Grade 12 Public Release Switch Procedure (VER labs)

## Current State

- **Versioned production state:** Set in `development/g12/production.env`. The Worker defaults to `LOCKED` when no runtime mode is configured.
- **Production protection:** Cloudflare Pages Worker (`_worker.js`, scoped via `_routes.json` strictly to Grade 12 paths)
- **Runtime secrets on Cloudflare Pages project `triggle-direct`:**
  - `G12_ACCESS_CODE` — authorized preview access code (string, leading zero preserved)
  - `G12_SESSION_SECRET` — cryptographic HMAC-SHA256 signing key (never committed to git)
  - `G12_ACCESS_MODE` — `"LOCKED"` (default) or `"PUBLIC"`

Frontend JavaScript cannot override or disable `G12_ACCESS_MODE`. If secrets are missing while `G12_ACCESS_MODE` is not `"PUBLIC"`, the worker fails closed (`503`) and serves no protected Grade 12 content.

## How to Open Grade 12 Publicly (When Explicitly Authorized by VER labs)

Only perform these steps after editorial, mathematical, bilingual, and syllabus verification for Grade 12 is approved for public launch:

1. **Select the access mode in the release commit.** Set `G12_ACCESS_MODE=PUBLIC` in `development/g12/production.env`.
2. **Approve indexing separately.** Set `G12_INDEXING_RELEASE=RELEASED` in that file after the public search pages and their linked curriculum have passed review. The public web build creates the bilingual directory and 12 chapter pages under `/site/class-12/`. It adds their canonical URLs to the sitemap and links to the existing reader. GitHub Pages gives those pages a mirror noindex meta tag. The Cloudflare adapter removes that tag for the canonical host. Keep the fragment reader, its assets, and the retired query routes under their existing robots and noindex rules.
3. **Merge through the protected release pipeline.**
   - `build_student_release.cjs` sees `G12_ACCESS_MODE=PUBLIC`, removing the lock icon, "Development in progress", and "Coming soon" badge from the homepage Class 12 card.
   - `cloudflare-direct.yml` syncs `G12_ACCESS_MODE=PUBLIC` to `triggle-direct` and deploys `_worker.js`.
   - The Worker serves the released reader at `/site/g12-preview/` in public mode with its versioned service worker and established bilingual routes. Verify the exact deployed commit, HTTP response headers, robots rules and sitemap on the custom domain and mirror.

## Emergency Immediate Re-Lock

To re-lock Grade 12 immediately without waiting for a full code build:
- Set `G12_ACCESS_MODE=LOCKED` in Cloudflare Pages (`triggle-direct` → Settings → Environment variables) or remove the variable (the worker defaults to `LOCKED` when unset), and verify `G12_ACCESS_CODE` and `G12_SESSION_SECRET` are set.
- Set `G12_ACCESS_MODE=LOCKED` and `G12_INDEXING_RELEASE=HOLD` in `development/g12/production.env` for the next validated deployment. The static search pages contain chapter summaries and reader links. They are removed by the locked build.

## Rotating the Access Code

To rotate `G12_ACCESS_CODE`:
1. Update the `G12_ACCESS_CODE` secret in GitHub Actions and Cloudflare Pages (`triggle-direct`).
2. Because every signed session cookie includes a cryptographic hash binding to `G12_ACCESS_CODE`, rotating the code automatically invalidates all previously issued 8-hour preview sessions immediately.
