# Grade 12 release operations

The source repository is public. This gate limits the maintained website. It cannot recall exports, prior offline copies, Git history or old Pages deployments. Before launch, inventory the project and its older preview hostnames, restrict or retire historical deployments and purge old CDN responses. Restrict the repository separately if confidentiality is required. The existing public mathematics exam archive remains under its own restrictions.

## Configure before merging

1. In Cloudflare D1 create separate production and preview databases. Run the contents of `development/g12/review.sql` in each D1 console. On Workers & Pages → triggle-direct → Settings → Bindings add each database under `G12_REVIEW_DB` in its respective environment. The worker stores opaque token digests and keyed attempt counters. Sessions last eight hours. Logout deletes the record. The threshold is five failed attempts in fifteen minutes.
2. In Settings → Variables and Secrets add `GRADE12_REVIEW_PASSWORD` as a **Secret**, preserving its leading zero and all characters. Use the owner value in production and an independent test secret in preview. Keep `G12_SESSION_SECRET` a separate high-entropy signing key of at least 32 characters. Never put credentials in a command line or issue.
3. In the repository Settings → Secrets and variables → Actions configure the production value as an Actions secret of the same name for the existing Pages secret sync and live checks. Retain the existing signing secret. Do not change the release mode to bypass a failed gate.
4. Run the full HYPERDRIVE plan and Cloudflare acceptance. Verify the real configured login on a restricted preview before merging. The deployment job encrypts the teacher assets before uploading. Never upload the raw staging directory or a curriculum-check build. After release verify both production hosts, logout, expiry and offline migration.

## Approve another chapter

After teacher review of all bilingual exercise, subpart and example records and explicit owner permission, build a fresh local reference outside the checkout. For Chapter 2 run from development/g12

```sh
python3 build.py --curriculum-check /tmp/g12-reference
python3 -c "from review_gate import *; print(json.dumps(snapshot(Path('/tmp/g12-reference'),2),indent=2))"
```

Review the ID list and changes to both languages. In review_registry.json set the corresponding chapter's reviewStatus to reviewed, accessStatus to public, reviewedByRole to teacher and reviewedContentVersion to the printed mapping. Leave concepts protected. Never refresh a hash to clear a failing build without approval. Inspect figures, revision and every linked asset, update the explicit expected public set in release tests, run all gates and deploy via the verified workflow. Changing a question, solution or method fails the production build until reviewed. Renderer and stylesheet changes do not change the recorded hashes.

## Current student access and rollback

The two independent flags in `production.env` control the production build. Set them in source, then build a fresh artifact. Changing a browser setting or a runtime environment variable cannot unlock content.

| Grade 12 | Baseline | Both flags on HOLD | Records retained |
| --- | --- | --- | --- |
| 1–2 | Open | Open | 131 + 148 |
| 3–6 | Open | Teacher View | 86 + 110 + 134 + 158 |
| 7–12 | Teacher View | Teacher View | 796 |

- To restore Chapters 3–6 together, set `G12_GOLD_CHAPTERS_RELEASE=RELEASED`. The original Gold content checks, practice holds and teacher certifications still apply.
- To restore the approved Chapter 2 video menu separately, set `G12_CH2_VIDEOS_RELEASE=RELEASED`. The preserved player, episode list, MP4s and captions are packaged again. Earlier retired clips stay retired. The five Explore labs and the shared reference instruments do not depend on video visibility.
- For either change, review the intended access matrix, update the corresponding policy expectations in the release tests, and run the full suite on a new PR. Verify the student reader, old bookmarks, offline upgrade and protected teacher paths. Obtain explicit approval before merging or deploying.
- For a full rollback after release, revert this change in a new PR against current main, preserving subsequent work. Run the same gates and use the normal approved release workflow. Confirm the new service worker activates and old Grade 12 caches disappear. A device that stays offline can retain the previous release until it reconnects.

The library suite tests Chapters 3–6 in an isolated restored build. For manual Gold, Rasipuram practice or full ZEN MICRO checks requiring those chapters, use a temporary local fixture outside the repository. From `development/g12` run

```sh
export FIXTURE="$(mktemp -d)"
python3 -c 'import os; from pathlib import Path; from build import build; build(Path(os.environ["FIXTURE"])/"site/g12-preview", infinity_review=True, prism_fusion_review=True, independent_practice=True, gate=True, gold_chapters=True)'
node gold/test_browser.cjs "$FIXTURE"
python3 test_rasipuram_practice.py "$FIXTURE/site/g12-preview"
```

Keep this fixture on loopback. It includes raw Teacher View files and must never be uploaded.

## Original owner release for EUREKA Gold II

The owner authorized student publication of Grade 12 Chapters 3–6 only under 637408. The independent teacher registry still verifies Chapters 1 and 2 on every production build. The Gold policy grants access to the enumerated chapter banks without adding any ID to the list of teacher certifications. Unreviewed work remains pending. No password, role, cookie, teacher URL, encryption rule or global release switch changes.

The snapshot in `gold/release.json` binds each chapter to the original bilingual records, both solution modes, linked practice, embedded metadata and figure bytes at the recorded baseline. The build compares counts, ordered hold IDs and SHA-256 digests before installing the library. It retains the 14 individual practice holds and the separate protected teacher tree, including legacy materials. A discrepancy blocks publication. Inspect any changed content and obtain fresh authorization before updating the policy. Never refresh a digest merely to pass CI.

Use [the source ledger and verification notes](../../docs/curriculum/grade-12/gold-ii/README.md) for the separate reference entries. Run the full HYPERDRIVE and Pages gates above. Only after an approved restoration of Chapters 3–6, check anonymous access with `node development/g12/gold/test_browser.cjs https://samacheermaths.in` from the root.
