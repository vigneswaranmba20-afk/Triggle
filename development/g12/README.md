# Grade 12 Chapter 1 development preview

Build from the repository root with Python 3.10 or later. Output belongs in a dedicated directory outside the checkout. Serve it on loopback. The preview has its own manifest, cache namespace and assets. The public student build has no route into this directory.

```sh
python3 development/g12/build.py /tmp/samacheer-g12-preview
python3 -m http.server 8012 --bind 127.0.0.1 --directory /tmp/samacheer-g12-preview
```

Open `http://127.0.0.1:8012/` on the same device. On Android the same commands work inside Termux with Python installed. No runtime npm installation is required.

## Validation

```sh
python3 development/g12/test_math.py
python3 development/g12/test_browser.py /tmp/samacheer-g12-preview /tmp/samacheer-g12-shots
node site/tools/test_g12_matrix_math.cjs
node site/tools/bulk/test_trace_cramer.cjs
npm run validate
npm run test:curriculum-bulk
node site/tools/test_standard_solutions.cjs
node site/tools/test_katex_notation.cjs
node site/tools/test_lighthouse_seo.cjs
npm test
npm run test:browser
```

The two Python test programs use SymPy and Playwright respectively. Set `CHROMIUM_PATH` to a working Chromium binary or install the browser matching Playwright. The Node suites use the root npm dependencies. The historical TRACE suite uses Git history and pinned pull-request objects. A shallow checkout can fail its historical comparisons.

## Curriculum and verification

The compiler reuses the three established English chapter batches and the eight TRACE Cramer candidates. English/Tamil prompts, explanatory text and options for the remaining exercises are in `edition2025`. The independent check in `test_math.py` evaluates answers and exceptional parameter branches. The exact row-operation engine is independent of both SymPy and textbook edition. No textbook PDF or scanned page is included.

The clearest counting unit is one printed, separately labelled exercise item. A multipart prompt without separately printed labels retains one question ID and all requested calculations. Chapter 1 has 63 numbered questions, 41 labelled subparts across 13 questions, and 50 unsplit questions, for 91 records including 25 MCQs.

The 2025 English and Tamil answer keys list only option 4 for Exercise 1.8 Q22. The determinant is −cos(2θ), so both options 2 and 4 solve the given system. The reader accepts both. Exercise 1.8 Q1 uses the textbook's intended identity-in-A interpretation; for one fixed matrix of determinant 1 the order is undetermined.

The named V1.0 branch was unavailable at the start of this work. The base was main at `6ed2b3a84b4170d4bbb80b7cb3fac565f4202b01`. The original nine-scene English workshop remains intact. The preview adds ten bilingual experiments, including a symbol guide. Tamil wording is an editorial draft and the preview must remain isolated pending a release decision.
