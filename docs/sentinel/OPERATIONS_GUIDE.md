# Sentinel operations

Use the existing production staging flow in `.github/workflows/deploy.yml` and `.github/workflows/cloudflare-direct.yml`. A local full Grade 12 and Grade 9/10 stage contains `site/index.html`, `site/g12-preview/questions.json` and the canonical versioned packs. Use a temporary directory outside the checkout.

| Mode | Command |
| --- | --- |
| QUICK | `node tools/sentinel/report.cjs --mode quick --build "$stage" --out "$evidence/quick"` |
| FULL | `node tools/sentinel/report.cjs --mode full --build "$stage" --out "$evidence/full"` |
| Navigation | `node tools/sentinel/navigation.cjs https://samacheermaths.in/site/` or give the local stage URL. Redirect stdout to a private JSON file. |
| RELEASE preflight | `node tools/sentinel/report.cjs --mode release --build "$stage" --out "$evidence/release"` |
| Orchestration fixtures | `node --test tools/sentinel/report.test.cjs` |

Install project dependencies from `package-lock.json`; existing Playwright Chromium/WebKit and Python with SymPy cover the relevant engines. Set `CHROMIUM_PATH` for a compatible Chromium installed outside Playwright. FULL adds diagram browsers and mathematical validators. QUICK runs smaller deterministic checks and accepts repeated `--only ENGINE` options for changed or missing checks. A partial selection marks remaining engines skipped. `--resume` requires a clean checkout and an intact receipt and output for the same identity. A missing binary, timeout, exit failure or invalid report returns a nonzero status and retains diagnostics. Fix the underlying engine or environment problem and rerun just that engine. Existing CI, mandatory checks and post-merge publish still run independently.

Open `index.html` alongside `sentinel.json`, `sentinel.sha256`, the tool receipts and logs from the private output directory. The reports record the Git SHA, dirty state and shell release. Production verification additionally needs the trusted workflow release SHA and fresh and warm-cache smoke. Repository maintainers own the checks and review heuristic flags. There is no added recurring job or paid dependency.
