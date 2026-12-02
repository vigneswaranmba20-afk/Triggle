# Grade 10 exam reader QA

The two source inventories identify 230 original question and OR-alternative records across the five offered papers. Chromium opened each chapter in English and Tamil, compared its links with those inventories, followed the Next controls, checked the canonical reader ID and official PDF page, and opened the worked answer. All 460 visits matched the expected language, explanation steps and answer availability. The four original VER labs practice items have separate coverage in the staged release test. See [the route observations](served-routes.json).

The staged Chromium test compares every direct question route with its authored text, formula fallbacks, option labels and values, worked steps and final answer. It also checks graphs, tables, both language controls, disclosure state after refresh, recorded textbook progress, filter ordering, Back focus and position, invalid bookmarks, repeated question numbers, network recovery and Grade 12 access. The release-upgrade check warmed the old site and exam assets, reopened an existing Tamil answer on the candidate build and confirmed the previously marked textbook question still appeared as learned after an offline reload. See [the staged upgrade result](cached-upgrade.json) and [the Grade 10 and Home destinations](navigation.json).

## Layout and interaction

The layout sweep covered the overview, chapter 1 list and longest complete worked question in each medium at 320, 360, 390 and 412 CSS px, at 768 and 1366 CSS px, at 800 × 360 landscape and at 320 CSS px with 200% root text. All 48 candidate scenes had a visible Home label, zero page-wide horizontal overflow and zero unlabelled formula scroll areas. On the 360 × 800 chapter page the first preview began at 355 px in English and 408 px in Tamil. The header measured 65 px. Each screenshot set contains the three phone templates in both languages. See [before](before), [after](after), [Tamil construction](after/construction-ta.png) and [English graph](after/graph-en.png).

On the six 360 px template/locale samples, displayed non-mathematical text had measured contrast of at least 6.41 to 1. Every tested core control met the 48 × 48 CSS px product target. Chromium reported zero running animations under reduced motion. Blocking the Tamil webfont selected the installed Noto Sans Tamil font for the Home label. Keyboard tests exercised the disclosure, hint, filters, year select, links, source figure and restored list focus. These are browser simulations. See [the accessibility observations](accessibility.json).

## Timing

Chromium 156 used a 360 × 800 viewport, 4× CPU slowdown and a loopback static server with a disabled HTTP cache, 60 ms simulated network delay, 4 Mbps download and 1 Mbps upload. The captures used uncompressed responses. The old release was checked out at `f348cbc`. Figures are medians from the stated number of independent browser contexts. Machine load varied during the run.

| Lab diagnostic | Before | After | Trials per revision |
| --- | ---: | ---: | ---: |
| Largest contentful paint | 1,872 ms | 664 ms | 3 |
| Cumulative layout shift | 0.185 | 0.041 | 3 |
| Overview resource transfer | 516,396 B | 475,927 B | 3 |
| Overview cards inserted | 2,011 ms | 1,929 ms | 5, alternating |
| Chapter click, Event Timing | 200 ms | 120 ms | 5, alternating |
| First result card inserted after click | 123 ms | 438 ms | 5, alternating |

The overview now reads a small count manifest and fetches the chosen chapter's bilingual content on selection. The first result can arrive after the click response while its chapter downloads. LCP may correspond to the heading, before the chapter choices are ready. Field percentiles require production telemetry. See [the baseline](before/measurements.json), [the candidate](after/measurements.json) and [the alternating click traces](interaction.json).

## Reproduction

Run from the repository root with Playwright available. Set `CHROMIUM_PATH` when using a system Chromium. The capture and alternating performance scripts accept independent checkout paths. The cache-upgrade script takes directories that have already passed the student release build and Cloudflare adaptation.

```sh
node site/tools/test_exam_papers_browser.cjs
QA=docs/exam-intelligence/g10-practice/qa
node "$QA/walk-exam-routes.cjs" /tmp/served-routes.json
node "$QA/capture.cjs" /path/to/checkout /tmp/exam-captures
node "$QA/measure-interaction.cjs" /path/to/before /path/to/after /tmp/interaction.json
node "$QA/check-upgrade.cjs" /path/to/previous-stage /path/to/current-stage
```
