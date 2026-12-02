# Grade 12 public release

The public Grade 12 reader is served at `/site/grade-12/` on Cloudflare. The release manifest at `development/g12/public-release.json` starts empty. The Cloudflare build publishes no Grade 12 learning pages, sitemap entries or data from an empty manifest.

## Record public clearance

1. Review the current Grade 12 completion ledger, both 2025 textbook editions, and the applicable mathematical and Tamil validation evidence. Record the public review reference for each complete exercise or concept group after closing relevant Project Euclid and editorial findings.
2. For each cleared exercise, add its textbook exercise number to `exercises`. Set `evidence` to the review reference and `sha256` to the digest from `exercise_digest` in `development/g12/public_release.py`. The digest covers the exercise's current reviewer rows in build order and its figures. The whole set of bilingual question IDs must match the completion ledger.
3. For each cleared concept group, add its key to `concepts`. Use the same `evidence` field and set `sha256` to the hash of the encoded file digests for that group. The current groups are `matrix` (10 concepts, including the symbol guide), `complex` (9 concepts and a symbol guide) and `workshop` (9 interactive labs).
4. Run the Grade 12 and Cloudflare preflight jobs and verify the latest main branch against Project Euclid before merging. The Cloudflare workflow builds and checks the same scoped reader on the custom domain and the Pages deployment after publishing.

For example, to calculate the fingerprint for a cleared exercise, build the reviewer reader outside the checkout, then run:

```sh
python3 development/g12/build.py /tmp/g12-reviewed
PYTHONPATH=development/g12 python3 - /tmp/g12-reviewed 12.1 <<'PY'
import json, sys
from pathlib import Path
from public_release import exercise_digest

preview, exercise = Path(sys.argv[1]), sys.argv[2]
rows = [row for row in json.loads((preview / "questions.json").read_bytes()) if row["exercise"] == exercise]
figures = {row["figure"]["src"] for row in rows if "figure" in row}
print(exercise_digest(rows, figures, preview))
PY
```

## Review access and withdrawal

The existing `/site/g12-preview/` reviewer reader and Grade 12 exam papers require the existing Cloudflare reviewer credentials. The `G12_ACCESS_MODE` variable has no effect on their access rules. Grade 12 data is always omitted from the static GitHub Pages and Android artifacts.

To withdraw a public exercise or concept group, remove its entry from the release manifest and publish the resulting verified revision. To withdraw the full public course, deploy with an empty manifest. The Cloudflare worker returns a bilingual Coming soon page with HTTP 404 for unpublished lesson URLs and keeps those URLs out of the sitemap.
