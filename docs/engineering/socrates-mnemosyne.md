# MNEMOSYNE V1 — persistent textbook source intelligence

## Authoring workflow

Use the existing Grade 12 canonical bank and 2025 textbook hash manifest to
make one bilingual source packet per selected chapter, exercise or route.
Question starts sharing the same PDF hash and page number share a page
entry. Each question includes an exact content fingerprint of the question,
answer, choices and figure metadata. The worked-example evidence is used to
cross-check printed and PDF locators; exercise locators without independent
records remain explicitly labelled canonical only.

From repository root:

```sh
python development/g12/test_socrates_mnemosyne.py
python development/g12/socrates_mnemosyne.py --chapter 9 --exercise 9.1
python development/g12/socrates_mnemosyne.py --chapter 9 --exercise 9.1 \
  --pdf-dir /path/to/private/textbooks --cache-dir /path/to/private/page-cache
```

The source directory must contain the original files under the exact names
in the 2025 source manifest. Optional page materialization requires Poppler
(pdftoppm) and both source PDFs for the selected volume. Without these
options the command returns metadata only and needs no PDF bytes.

The persistent cache is private and outside the repository. It keys pages
by SHA-256 of the verified book bytes, PDF page, DPI, schema and renderer
version, and checks image integrity on every hit. Both books are hashed on
every materialization invocation, and mismatches stop processing. Identical
pages across questions and runs reuse the same render. JSON output records
the hit/miss counts and elapsed time for benchmarking.

## Trust boundary

Source packets cover question-start pages only. Review continuation pages,
source diagrams, derivations and bilingual wording as required. A matching
hash is not approval of mathematical correctness or Tamil editorial quality.
Do not reuse review approval based on a cache hit or fingerprint. Never
upload the original PDFs or cached images to GitHub. No release, CI, content,
renderer or authoring-agent integration is changed by this candidate.

## Validation and rollout

Unit tests exercise page deduplication, independent locator mismatch,
question fingerprint changes, unknown routes, out-of-range pages, repeated
cache hits, corrupt cache rebuilding, DPI invalidation and PDF hash
mismatch, using synthetic fixtures. Before adopting the workflow, validate
all Grade 12 route metadata on the real checkout, and benchmark cold and
warm materialization with the original verified textbooks. No real-content
performance improvement has been established yet. Use the tool explicitly
before authoring a SOCRATES batch; it does not automatically alter the
existing agent or release pipeline.
