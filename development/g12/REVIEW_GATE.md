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

## Owner release for EUREKA Gold II

The owner authorized student publication of Grade 12 Chapters 3–6 only under 637408. The independent teacher registry still verifies Chapters 1 and 2 on every production build. The Gold policy grants access to the enumerated chapter banks without adding any ID to the list of teacher certifications. Unreviewed work remains pending. No password, role, cookie, teacher URL, encryption rule or global release switch changes.

The snapshot in `gold/release.json` binds each chapter to the original bilingual records, both solution modes, linked practice, embedded metadata and figure bytes at the recorded baseline. The build compares counts, ordered hold IDs and SHA-256 digests before installing the library. It retains the 14 individual practice holds and the separate protected teacher tree, including legacy materials. A discrepancy blocks publication. Inspect any changed content before updating the policy. For independently verified, explicitly scoped GOLD reconciliation/audit-and-fix changes to the already owner-released chapters, the standing owner directive in [GOLD Execution First / Separate Teacher Audit](../../docs/curriculum/gold/README.md#gold--execution-first--separate-teacher-audit-owner-directive-21-december-2026) supplies the required owner authorization without repeated confirmation or teacher approval. Record the exact delta, verify source and mathematics in both languages, preserve the ordered holds and authorized chapter set, and update only the corresponding owner-release snapshot entries with the established validation procedure. Never refresh a digest merely to pass CI. This is not authority to alter teacher certification fingerprints, protected routes, release modes or access policy; a separate subsequent teacher audit remains pending.

Use [the source ledger and verification notes](../../docs/curriculum/grade-12/gold-ii/README.md) for the separate reference entries. Run the full HYPERDRIVE and Pages gates above. Check anonymous access again after deployment with `node development/g12/gold/test_browser.cjs https://samacheermaths.in` from the root.
