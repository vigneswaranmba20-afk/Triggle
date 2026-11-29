# Project Lighthouse V2.1 — Deployment & Rollback Readiness Checklist

> **Current Gate State:** PRIVATE RELEASE READINESS ONLY.
> - Production sitemap: **40 URLs (unchanged)**
> - Private static exercise pages (258): **`noindex, nofollow` enforced**
> - Cloudflare Pages & Google Search Console: **untouched**
> - Branch: `feat/lighthouse-v2-exercise-seo-pilot` (Draft PR only; **NOT merged into `main`**)

---

## 1. Pre-Activation Production Readiness Checklist (All Must Pass Before Wave 1 Go-Live)

### Engineering & Quality Gates (Completed in Lighthouse V2.1)
- [x] **258-page static generation clean:** 129 EN + 129 TA pages generated deterministically from student runtime records.
- [x] **Zero blocking engineering defects:** 258/258 PASS on questions, steps, answers, `dataTable` (44 × 2 = 88), structured MCQs (127 × 2 = 254, 1,016 options), figures (310 × 2 = 620), canonicals, reciprocal `hreflang`, zero duplicate IDs/content, zero broken links, zero external CDN dependencies.
- [x] **Zero KaTeX errors or metric warnings:** 11,480 KaTeX calls, 0 strict errors, 0 strict warnings, 0 currency metric warnings (`₹` preserved cleanly in HTML & MathML).
- [x] **Mobile responsiveness verified in real Chromium (JS-disabled):** 320px, 390px, 412px, and 1280px viewports across all 17 chapters (0 horizontal overflow, 0 broken images, 0 console/network errors).
- [x] **PWA deep-link continuity verified:** Clicking static exercise page links opens exact question in Samacheer Maths PWA in matching language (EN/TA).
- [x] **Existing regression protection preserved:** `npm test` and Lighthouse V1.0 `test_lighthouse_seo.cjs` remain 100% green with 40-URL production sitemap untouched.
- [x] **Syllabus migration resilience verified:** `test_syllabus_migration.cjs` proves 0 solution duplication and 0 unverified automatic redirects.

### Governance & Approval Gates (Awaiting Explicit Owner Action)
- [ ] **Teacher Editorial Review Checklist** signed off for Wave 1 (Top 20 exercises = 40 bilingual pages).
- [ ] **Explicit Owner Production Approval** recorded on the Draft PR / release ticket.
- [ ] **Wave 1 Release Flag** updated in `docs/lighthouse-v2/staging/release-manifest.json` (`activated: true` for Wave 1 ONLY; Waves 2–3 remain `noindex, nofollow`).
- [ ] **Cloudflare Pages Preview Verification** of the exact Wave 1 deploy artifact before merging to `main` (confirming `samacheermaths.in` serves `index, follow` on Wave 1 40 URLs, `triggle-direct.pages.dev` keeps `X-Robots-Tag: noindex, nofollow`, and GitHub Pages mirror keeps `<meta name="robots" content="noindex,follow">`).

---

## 2. Phased Production Rollout Plan (Post-Approval)

| Wave | Scope | New Pages | Cumulative Sitemap URLs | Mandatory Soak Window | Promotion Gate |
|---|---|---:|---:|---|---|
| **Baseline (Live)** | Home, Class 9–10, 17 Chapters (EN/TA) | 0 | **40** | Live | Lighthouse V1.0 (PR #501) |
| **Wave 1** | Top 20 Priority Exercises (14 G10 + 6 G9) | 40 | **80** | 14 days | Teacher sign-off + Owner approval |
| **Wave 2** | Remaining 55 Class 10 Exercises | 110 | **190** | 14 days | Wave 1 GSC/CWV green + Teacher sign-off |
| **Wave 3** | Remaining 54 Class 9 Exercises | 108 | **298** | Ongoing | Wave 2 GSC/CWV green + Teacher sign-off |

### Post-Activation Monitoring (First 14 Days of Each Wave)
1. **Google Search Console (GSC):** Submit updated `https://samacheermaths.in/sitemap.xml`; inspect Page Indexing report daily for Soft 404s, Crawled–Not Indexed spikes, or Alternate Page / Duplicate Canonical mismatches.
2. **Core Web Vitals (CrUX / Field + Lab):** Verify mobile LCP <= 2.5s, CLS <= 0.1, INP <= 200ms on static exercise pages (gzipped wire transfer p50 = ~15 KB, max = ~41 KB, zero blocking JS).
3. **Existing 40-URL Continuity Check:** Confirm zero drop in indexed status or impressions on the 40 Lighthouse V1.0 core URLs.
4. **PWA / Offline Regression Check:** Confirm service worker update recovery (Project Launchguard) and offline lesson loading remain unaffected.

---

## 3. Instant Zero-Downtime Rollback Procedure

If any Wave rollout triggers a Search Console indexing anomaly, mobile rendering regression, or content accuracy alert:

### Level 1 — Soft Rollback (Search De-indexing Only, < 5 Minutes)
1. Flip Wave status in `release-manifest.json` back to `activated: false` (restoring `<meta name="robots" content="noindex, nofollow">` on the affected wave's static pages).
2. Revert `sitemap.xml` back to the exact **40-URL Lighthouse V1.0 baseline** (or previous clean wave).
3. Remove chapter-to-exercise static anchors in `chapter-hub.js` (restoring pure SPA button navigation).
4. Redeploy via standard verified Cloudflare Pages pipeline (`npm test` + `test_lighthouse_seo.cjs` pass) and resubmit the 40-URL sitemap in GSC.
   - **Impact on live students:** Zero downtime; existing 40 URLs and interactive PWA continue serving uninterrupted.

### Level 2 — Full Code Revert (< 2 Minutes)
1. Execute `git revert <wave-activation-commit-sha>` on `main` (never `git reset --hard` on public history).
2. Let CI run `Triggle risk-based quality` and `Mirror verified Triggle release to Cloudflare Pages`.
3. Verify `https://samacheermaths.in/sitemap.xml` returns HTTP 200 with exact 40 `<loc>` entries and `https://samacheermaths.in/site/` renders cleanly.

### Level 3 — Single-Exercise Content Hold (Targeted)
If an error is found in a single exercise after launch:
1. Mark that single exercise key `holdNoindex: true` in `release-manifest.json` and omit its 2 URLs (EN & TA) from `sitemap.xml`.
2. Repair or review content independently; never redirect a broken exercise URL to a different unrelated exercise.
