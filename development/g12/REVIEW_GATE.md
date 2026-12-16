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
