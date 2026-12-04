# Mathematics-only exam downloads

## Problem and change

The student reader opened the original all-subject DGE compilations with a `#page` fragment. A fragment selects an opening page but does not change the downloaded file. The owner requested Mathematics-only downloads for Classes 10 and 12 on 4 December 2026.

The public catalogue now references ten local, complete Maths question papers for 2022–2026. Each full-paper action downloads its named Maths PDF. Question-specific PDF links open the same extract at `originalPage - originalStart + 1`; original source page references remain unchanged in the catalogue. English and Tamil labels show the extracted page count.

The release adapter validates every expected file against the catalogue byte size and SHA-256, rejects unexpected files, and no longer redirects Maths filenames to all-subject compilations. The public Class 12 catalogue generator preserves the download metadata. The older reviewer entry retains Maths view/download actions and links to the publisher portal for source attribution instead of an all-subject PDF.

## PDF verification

`verification.json` records the source URLs, original page ranges, source and output hashes, and per-page evidence. All 122 output pages were visually inspected and compared with their original PDF page render, text, and dimensions. Pages were retained without rasterization, rewriting, resizing, or margin cropping.

| Class | Papers | Pages | Coverage |
| --- | ---: | ---: | --- |
| 10 | 5 | 56 | Q1–44, including alternatives, diagrams, and tables |
| 12 | 5 | 66 | Q1–47, including alternatives, diagrams, and tables |

All question papers retain Tamil and English. The 2022 Class 12 download is the complete Type A paper already represented by the catalogue; the next source page starts a distinct Type B paper. The two user-uploaded Class 12 2026 files are identical and represent one paper.

## Validation and boundaries

The static exam gate checks all ten file hashes, sizes, exact filenames, page counts, and original-to-local offsets. Browser regressions exercise the download event and verify saved bytes, alongside question navigation and English/Tamil layouts. Release tests keep PDFs on demand and retain the existing Grade 12 reviewer access rules and native Android module exclusions. No question or answer content is changed.

Local static, source, and release-package checks passed. The local Chromium executable was unavailable and its supported download was blocked; no local browser pass is claimed. The repository CI must pass before merge/publication. See the associated pull request for the final CI and deployment results.
