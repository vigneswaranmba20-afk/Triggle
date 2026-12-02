# Exam Intelligence V2.0

Samacheer Maths · VER labs · December 2026

[Production](https://samacheermaths.in/site/exam-papers/) · [Branch](https://github.com/vigneswaranmba20-afk/Triggle/tree/feat/exam-intelligence-v2)

## Interface and baseline

The production baseline showed five cards, then a separate preparation interface with four filters, a frequency table, and a CSV action. It listed 138 records and offered ten answers from that list without the original question beside each answer. The full page measured 4,602 CSS px high at 390 × 844 and 3,309 CSS px at 1,440 × 1,000. A student looking for chapter practice had to find the preparation section before they could choose a chapter.

Two visible paths now lead directly to papers or the chapter cards used by Grades 9 and 10. Year and session lead each paper card. A paper links to the publisher PDF at the start of Mathematics, and a chapter links to in-app questions and to exact pages in the publisher PDFs. Question links identify one original question at a time and the worked answer opens below it.

| View | Before | After |
|---|---|---|
| Mobile paper list | [390 px, production baseline](screenshots/before-mobile.png) | [390 px, V2](screenshots/after-mobile.png) |
| Desktop paper list | [1,440 px, production baseline](screenshots/before-desktop.png) | [1,440 px, V2](screenshots/after-desktop.png) |
| Chapter practice | | [Tamil chapter cards](screenshots/after-chapters-ta.png) |
| Question and answer | | [English options and fraction](screenshots/after-question-en.png) · [Tamil proof and working](screenshots/after-question-ta.png) |

## Content and sources

| Main Class 10 examination | Combined DGE PDF pages | Source records | Readable original questions | Worked answers |
|---|---:|---:|---:|---:|
| March 2026 | 77–87 | 46 | 4 | 4 |
| March 2025 | 83–93 | 46 | 1 | 1 |
| March 2024 | 17–27 | 46 | 5 | 5 |
| March 2023 | 17–28 | — | 0 | 0 |
| May 2022 | 81–91 | — | 0 | 0 |
| Total | 5 publisher PDFs | 138 | 10 | 10 |

- All five downloads are publisher-hosted Class 10 Mathematics question papers in bilingual examination booklets. All five byte counts, SHA-256 hashes, booklet codes and Mathematics page ranges matched the manifest. The browser opens the PDF at the verified page. The paper view explains how to save the full booklet from the PDF viewer.
- The 138 catalogue records cover 44 numbered questions and two extra OR alternatives per paper for 2024–2026. The 128 source-only items retain links from both paper and chapter views. These records do not supply a standalone prompt or solution. The archive contains zero additional public classes, standalone official marking schemes, supplementary papers or model papers in this release.
- All ten question transcriptions and VER labs worked answers are available in both languages. Two chapter groups have in-app worked exam questions. All eight have PDF question locators. Four existing bilingual related practice questions remain labelled separately, with a construction figure and descriptions in both languages.
- Rechecked scanned DGE page images in both mediums and independently computed the answers listed below. The DGE March 2026 Q1 print shows no comma between the two ordered pairs and the in-app transcription preserves that detail. The existing construction diagram belongs to an original related practice problem. None of the ten in-app examination questions requires a diagram.
- Reopened the two 2025-revised Grade 10 PDF textbooks via Google Drive and inspected the relevant Exercise 1.5/1.6 and 2.10 page images. Nine existing textbook links were checked against the equivalent printed task. Eight full matches can show an examination reference in the web textbook reader. One partial match is identified only as the textbook subpart. Three Exercise 2.10 reader targets still lack corresponding Tamil questions and worked answers, so Tamil shows the verified exercise reference without linking into a different medium. [English textbook](https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view) · [Tamil textbook](https://drive.google.com/file/d/1BLAJHjMzbBuYesS2qL6NDEl7Tf3xmNBC/view)
- V2 introduces the ten original question excerpts requested by the owner. Full booklet files continue to be served by DGE. The archived V1.1 ledger documents the prior release scope and the absence of written DGE reproduction permission. The independent review here was an engineering and AI-assisted mathematical review. [DGE question bank](https://apply1.tndge.org/dge-notification/questbank)

| Original question | Independent verification |
|---|---|
| 2024 Q1 and Q2, PDF p.18 | `6 ÷ 2 = 3` for the Cartesian product, and equal cardinality gives `7` for the bijection |
| 2024 Q3 and Q4, PDF p.18 | `2³ × 3² × 5 × 7 = 2520`; 15 symmetric pairs plus the middle term gives `31m` |
| 2024 Q17, PDF p.21 | Tested every pair of positive divisors of 800. Solutions are `(1,800), (800,1), (2,5), (5,2)` |
| 2025 Q1, PDF p.84 | Squares of 2, 3, 5, 7 and 11 give the range `{4,9,25,49,121}` |
| 2026 Q1, Q2 and Q3, PDF p.78 | Identity gives `(8,6)`; cubic terms cancel to leave `6x² + 2`; `gcd(65,117) = 13` gives `m = 2` |
| 2026 Q30, PDF p.84 | Both orders of composition equal `3x²` |
| Original related practice | Kept the verified answers. Added the zero-sine boundary to the square-root explanation and laid out the existing HCF equation on two lines for 320 px readers |

## Locked design decisions

| Decision | Status | Implementation |
|---|---|---|
| 01 · Grade 9/10 consistency | Implemented | Shared Bond Light, VER Glyph, chapter-card and math styles. Home, language, breadcrumbs and arrow navigation match the learning site. |
| 02 · Two pathways | Implemented | Past Papers is the default. Practise by Chapter offers eight chapter cards. |
| 03 · Year and session | Implemented | Five newest-first session cards with actual medium, source page range and verified answer availability. |
| 04 · Question first | Implemented for verified content | Complete prompts and options, marks, KaTeX, untimed disclosure, back and adjacent questions. The four related problems remain reachable in chapter practice. |
| 05 · Student terminology | Implemented | The frequency table, CSV action and technical filters leave the student interface. Original archive data and source locators remain. |
| 06 · Tamil and English | Implemented for verified content | Bilingual routes, controls, sources, study state, the 10 original questions and 10 worked answers. Three textbook destinations have the Tamil limitation documented above. |
| 07 · Trust and sources | Implemented | Separate official paper, exact question, VER labs answer and related practice labels. Source-only questions open the DGE page. Only full textbook matches get exam labels. |
| 08 · Learner control | Implemented | Default untimed study. Students can immediately reveal the full reasoning. No additional deeper explanation has been verified for these ten questions. |
| 09 · Mobile and accessibility | Implemented | Reflow, self-hosted Tamil and KaTeX, 48 px core controls, named PDF links, keyboard focus, formula scroll where required at enlarged text. |
| 10 · Navigation and recovery | Implemented | Addressable paper/chapter/question, Back restores list focus, refresh preserves language and disclosure, explicit recovery from missing routes and transient fetch failures. |

## Student walkthroughs

These are simulated journeys using browser automation and separate review passes.

| Case | Expected behaviour and likely confusion | Design and observed evidence | Result |
|---|---|---|---|
| 1 · First visit | Start from an obvious paper or chapter. The old preparation link obscured chapter practice. | Two named navigation links at the top on all six viewport widths. The March 2026 card and direct PDF link are visible at 390 px. | Pass |
| 2 · Interrupted study | Refresh or Back to a selected question without collapsing an open answer. | Selected paper, question and disclosure persisted through a reload. Next followed by Back restored the question and disclosure, and Back to paper restored focus to the original row. | Pass |
| 3 · Tamil medium | Know whether the document and reader are available in Tamil. | Paper medium stayed bilingual in both locales. Ran every in-app question and answer in Tamil and verified English-only textbook destinations were withheld in Tamil. | Pass |
| 4 · Anxious student | Read the question and reveal help without submitting or starting a timer. | Enter activated the disclosure and exposed its expanded state. No submission or timing controls intervened. | Pass |
| 5 · Needs explanation | See full data and options, then follow the solution. | All ten complete questions preceded their own working. Verified the 2026 composition proof and original practice construction. | Pass |
| 6 · PDF only | Open the right file quickly and know where to save it. | Direct card action requested the publisher URL and page fragment. Five PDF responses matched the manifest. Download uses the browser PDF viewer. | Pass |
| 7 · Ten-minute revision | Choose a chapter and tell which questions can be practised in-app. | Chapter cards expose worked counts. Algebra showed a clear answer limitation and 25 correct-topic PDF links. Relations and Functions showed six in-app questions. | Pass |
| 8 · Full exam | Opt in to a timer if that feature exists. | The full publisher paper is accessible. The product supplies untimed practice. | Not Applicable |
| 9 · Weak connection | See progress and retry without losing access to independent resources. | Browser test held the catalogue request to expose a slow status and then aborted it before a successful retry. A separate practice fetch failure left all five publisher links accessible. | Pass |
| 10 · Shared phone | Switch language and open the public class without an account. | Public Class 10 and the language toggle worked from fresh sessions. The protected Class 12 state remained distinct and no login was required for Class 10. | Pass |
| 11 · Small screen | Read maths, Tamil and optional figures without horizontal page scrolling. | Tested 320/360/390/412/768/1440 px. Independent 320 px review at 200% text checked 38 routes and found full page reflow. Overflowing formulas received keyboard focus. | Pass |
| 12 · Assistive technology | Identify actions, move by keyboard and expose the question and maths to assistive software. | Keyboard Enter, semantic navigation, MathML, live error/status, PDF labels and Chromium accessibility trees checked. Six views had zero axe WCAG A/AA violations. Physical TalkBack and a screen-reader session were outside this test. | Partial |
| 13 · Incomplete content | Understand what the archive actually provides. | Verified three partial papers, two PDF-only sessions, source-only question links, eight chapter cards and distinct related practice. | Pass |
| 14 · Shared link | Reach a specific question and recover from a bad URL. | Navigated direct English/Tamil URLs for all ten questions and all four related problems. An invalid question displayed a clear selection action. Old preparation/related fragment links open the new views. | Pass |

## Weighted engineering assessment

| Dimension | Score / 4 | Weighted | Evidence or deduction |
|---|---:|---:|---|
| Finding the intended paper or chapter | 4 | 20 | Two direct paths. Five paper cards and eight chapter cards with usable source links. |
| Familiarity and navigation consistency | 4 | 10 | Reused visual system, chapter cards, Home, math notation and reader navigation. |
| Labels and action hierarchy | 4 | 10 | Session is primary. Official PDF and practice actions have distinct names, including accessible session context. |
| Tamil/English continuity | 4 | 10 | All new in-app material is bilingual and routes, language and disclosure persist. Textbook coverage limits are displayed. |
| Question reading and mathematical clarity | 4 | 15 | DGE options, complete prompts, verified working and scalable mathematical notation. |
| Learner control and useful help | 3 | 7.50 | Untimed disclosure and full steps. Further independently authored explanations have limited coverage. |
| Accessibility | 3 | 7.50 | Keyboard, axe and accessibility-tree validation. Physical assistive-technology coverage is pending. |
| Source and completeness transparency | 4 | 5 | Verified page ranges, marks and partial-coverage statements. |
| Connection and download reliability | 3 | 3.75 | Loading and retry verified. Saving uses a browser PDF viewer and depends on publisher availability. |
| Navigation recovery | 3 | 3.75 | Back, refresh, invalid routes and reset tested. Restoration across independently closed tabs was not assessed. |
| Total | | **92.50 / 100** | Simulated scenario and engineering score |

## Engineering and release evidence

- Repeatable gates include `node site/tools/test_exam_papers.cjs`, `node site/tools/test_exam_papers_browser.cjs`, `npm test`, `npm run test:browser`, `python docs/exam-intelligence/v1-1/build_public_index.py --check --sources <official-pdf-directory>`, and `python docs/exam-intelligence/v1-1/verify_independent_math.py --check-ledger`.
- The independent examiner confirmed all ten bilingual source-and-answer pairs and the five publisher PDF ranges. It identified a text enlargement overflow and a related-practice domain condition, both corrected. The browser checks use Chromium and English/Tamil sessions. They supply no empirical student satisfaction measure.
- `npm run android:test` passed 12/12 and `npm run android:e2e` passed 27/27 using the web bundle. The generated Android web bundle and its sync manifest contained only Grades 9 and 10, with no Exam V2 files or textbook exam reference script. Website exam references are installed by the Cloudflare website adaptation. The shared Android build sources, routes, signing and package configuration stayed outside the change.
- The Grade 12 reviewer files and authentication policy remain as before. The adapted-release tests check that anonymous exam HTML, manifest and PDF requests receive 401, then check that the normal reviewer unlock gives access to those same five protected papers.
- The GitHub pull request and Cloudflare deployment run are the release records. Merge, publish and fresh production smoke results are recorded independently there.

© 2026 VER labs
