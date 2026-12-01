# Exam Intelligence V1.1 release report

VER labs · Samacheer Maths · Grade 10 SSLC

## Release scope

| Deliverable | Count | Evidence |
|---|---:|---|
| Official Grade 10 paper links | 5 | Publisher URLs and PDF SHA-256 matched for March 2023–2026 and May 2022 |
| Question tags and source locators | 138 | 46 sub-items per March paper for 2024–2026, including both alternatives for questions 43 and 44 |
| Independent answer calculations or proof outcomes | 138 | SymPy, exact arithmetic, finite enumeration, symbolic identities, and analytical construction checks |
| Textbook matches cleared for the index | 9 | Eight full exercise matches and one match limited to a textbook subpart, compared with the official paper and both prescribed textbooks |
| Original bilingual solutions to cleared examination items | 10 | Authored English and Tamil steps with structured KaTeX |
| Additional original bilingual practice problems | 4 | Independently authored question contexts, worked solutions, and one verified construction diagram |
| Canonical solution candidates held out of the release | 128 | Individual reasons in the audit ledger |
| Canonical geometry solutions cleared | 0 of 9 | Proof and construction mathematics checked, with drawing findings below |
| Human teacher sign-offs | 0 | AI verification recorded separately |

The public index contains the year, question number, marks, chapter, and official PDF page for all 138 sub-items. A source reference identifies the question even when its archived solution is held. The ten published solutions are independently authored explanations. The four new practice problems identify their associated examination items as related patterns or references. The revision CSV contains filtered public metadata and publisher links. Chapter counts cover the three March papers and include offered alternatives. They describe past papers.

The prescribed source checks used the 2025 revised Grade 10 English and Tamil PDFs. Their downloaded bytes matched the book manifest. The PDF page locators below start at page 1. The publisher paper and textbook questions may vary in punctuation or phrasing. An exact exercise match requires the same mathematical task, scope, data and options.

| Exam reference | Exercise | English PDF page | Tamil PDF page |
|---|---|---:|---:|
| 2024 Q1 | 1.6 Q1 | 38 | 39 |
| 2024 Q2 | 1.6 Q11 | 39 | 40 |
| 2024 Q3 | 2.10 Q5 | 88 | 88 |
| 2024 Q4 | 2.10 Q10 | 88 | 89 |
| 2025 Q1 | 1.6 Q5 | 38 | 40 |
| 2026 Q1 | 1.6 Q8 | 38 | 40 |
| 2026 Q2 | 1.6 Q15 | 39 | 40 |
| 2026 Q3 | 2.10 Q3 | 88 | 88 |
| 2026 Q30 | 1.5 Q8(i) | 38 | 39 |

Source books [English](https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view) and [Tamil](https://drive.google.com/file/d/1BLAJHjMzbBuYesS2qL6NDEl7Tf3xmNBC/view). Official [DGE question bank](https://apply1.tndge.org/dge-notification/questbank).

## Mathematical and Tamil findings

- **2024 Q17.** Both 1 and 800 are positive integers. The archive omits `(1,800)` and `(800,1)`. Since both bases divide 800, enumerating all divisor pairs proves that these and `(2,5)` and `(5,2)` are the complete answer. The corrected bilingual solution is included.
- **2024 Q23 and 2026 Q25.** The principal radical is the absolute value of the right-hand side wherever both sides are defined. Equality as printed requires positive sine. The new practice solution explicitly distinguishes 90° and 270° and keeps the absolute value. The two exam solutions are held.
- **2025 Q25.** The exact curved surface area is `25π cm²`. The archive also labels `550/7 cm²` exact. That value follows from the approximation `π ≈ 22/7`.
- **2025 Q35.** Solving the absolute-value area equation produces two candidates. The second, 11, gives an intersection between non-adjacent sides. The only simple quadrilateral solution is −5. The archived working needs the rejection step.
- **2025 Q38.** The exact model volume is `21π cm³`. The stated 66 follows when approximating π by 22/7.
- **2026 Q14.** The symbolic probability assumes a nonempty jar and equally likely draws. Retain `p+q+r > 0` in a completed solution.
- **Tamil.** Three exact-match destinations in Exercise 2.10 lacked Tamil prompts and working in the existing chapter reader. V1.1 supplies freshly authored Tamil explanations alongside English within the examination index. Terminology reviewed for the released scope includes கார்டீசியன் பெருக்கல், இருபுறச் சார்பு, சமனிச் சார்பு, வீச்சகம், மீப்பெரு பொது வகுத்தி and இரட்டைப்படை எண். The Tamil practice wording distinguishes an even die result from an arbitrary pair and retains the absolute value in the radical solution. Archive-wide editorial review is incomplete. Among the held records, 31 still carry the V0.6 semantic flag and 56 carry its source-wording flag. The other 41 require full solution review despite passing the V0.6 bilingual checks.

## Geometry disposition

| Item | Independent check | Archived drawing disposition |
|---|---|---|
| 2024 Q34 | Parallel lines give angle-angle similarity and equal side ratios | Illustrative theorem diagram consistent with the proof |
| 2024 Q43(a) | Circle intersection yields a 4.5 cm chord, 35° vertex angle and 6 cm median | Rendered points do not realize those measurements at a common scale |
| 2024 Q43(b) | Intersect the given circle with the circle on diameter OP. Both tangents have length √55 cm | Shared renderer does not scale the circle radius to OP |
| 2025 Q34 | Equal-altitude and equal-angle area ratios yield the internal bisector theorem | Drawn CE is not parallel to DA, despite the label |
| 2025 Q43(a) | With B=(0,0), C=(8,0) and D=(6,0), the construction gives A=(60/7, 12√3/7), angle 60° and side ratio 3:1 | Drawn minor arc midpoint and triangle vertex do not both lie on the rendered circle |
| 2025 Q43(b) | Same two-circle construction gives √105 cm | Shared renderer does not scale the circle radius to OP |
| 2026 Q34 | Angle-bisector ratios multiply to one, giving concurrence by Ceva's theorem | Marked incentre and bisectors need recalculation before release |
| 2026 Q43(a) | Homothety about Q with factor 3/5 yields corresponding parallel sides and the required ratios | Existing fixed drawing realizes the checked similarity |
| 2026 Q43(b) | Same construction as 2024 Q43(b), length √55 cm | Shared renderer does not scale the circle radius to OP |

The public tangent practice uses its own 5 cm radius and 13 cm separation. The displayed tangent endpoints satisfy both circle equations and the perpendicularity condition. Its accessible description and worked construction are available in both languages.

## Publication and rollback

The release uses the metadata and original-practice path authorized by the project owner. Direct DGE booklet copies were removed from the public release, with Cloudflare redirects from old public Grade 10 PDF URLs to the relevant publisher pages for older Android builds. The protected Grade 12 package and authentication rules were preserved. Review material and publisher source downloads are outside the student build. No DGE reproduction permission or teacher certification was claimed.

The prior published Cloudflare release is associated with main commit `34e97347dd912af4ad350cc8ecf78c1ad17f9cab`. That deployment is available as a Cloudflare rollback reference. A full rollback would restore the earlier public booklet copies as well. A targeted revert of the index can preserve the source-only paper policy. [Prior Cloudflare workflow](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/46676021606)

## Reproduction

- `python docs/exam-intelligence/v1-1/build_public_index.py --check` verifies the checked-in public projection. Add `--sources DIRECTORY` with the official combined PDFs named by year to repeat source-byte and question-placement checks.
- `python docs/exam-intelligence/v1-1/verify_independent_math.py` computes the independent outcomes and verifies construction invariants. Add `--check-ledger` to compare those results with the checked-in per-record audit.
- `python -m unittest discover -s docs/exam-intelligence/v0-6 -p test_examguard_v0_4.py -v` runs the inherited mutation and equivalent-answer controls.
- `node site/tools/test_exam_papers.cjs` and `node site/tools/test_exam_papers_browser.cjs` check the release schema, both languages, mobile formula dimensions, official links, revision export, navigation, and the Grade 12 access gate.
