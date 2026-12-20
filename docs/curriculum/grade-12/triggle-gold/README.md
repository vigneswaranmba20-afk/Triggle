# Grade 12 mathematics · Chapters 3–6

## Permanent methodology for future revisions

Apply [PROJECT GOLD — Rajeswaran’s Mathematical Teaching Methodology](../../gold/README.md) when generating, reviewing and validating solution changes. Its 17 standards are additive to this register and the existing GURU requirements. Preserve teacher-selected valid methods and corresponding worked-example consistency, and identify independently added safeguards separately. Exam Mode under `223995` retains concise essential steps and documented official marking alignment where available; Detailed Mode under `rasipuram` explains those steps and keeps Answer immediately above “How it works”. The requirements and historical evidence below remain intact; the new standards confer no additional teacher approval.

The register covers 488 reader routes, representing 157 examples and 264 numbered exercises. Subparts have distinct routes. The comparison point is main at `ae9639256ec81a2deb94d4d19c43fc13f5ae1f3d`.

## Reading the changes

* `development/g12/edition2025/gold_exam.py` derives a separate script from each of the 481 scored overlays. Its explicit selections refer to mathematical spans in individual headings. It keeps the same stage weights and adds the conditions and proof transitions the short script needs. The original overlay, Detailed Mode notes, method choices and derivation offsets remain available.
* Six questions use an unscored disclosure. The four holds in both languages are 3.7 Q7, 3.7 Q8, 4.5 Q5 and 5.6 Q6. The Tamil-only holds are 3.7 Q9 and 5.6 Q15. There are separate practice exclusions for 14 of the 80 MCQs. These leave 66 eligible for Learn mode. The two equivalent options at 4.6 Q10 remain accepted in the reader.
* The interactive proof at 6.1 Q9 keeps its separate route, diagram, two sliders in Detailed Mode and existing March 2025 reference. The other scripts label step marks as suggestions. References for 4.9(i), 4.17(iv) and 4.21(ii) apply only to those parts. Existing ECHO tags retain the historical totals. Keys and textbook files remain private.
* The special cases include nonzero common scale (3.5), vertical lines (3.14), negative secants (4.15), inverse principal branches (4.18), periods and excluded denominators (4.23), checking both roots (4.28), both ellipse orientations (5.15), rounding once (5.39), linear independence (6.3 Q7), skew lines (6.4 Q8) and both plane orientations (6.6 Q1).
* `development/g12/gold/diagrams.py` computes 132 new and 21 revised external SVGs. Two inline vector figures and the pilot account for the other three upgrades. Required sketches remain in the examination view. Supporting figures appear in the detailed plan or the relevant stage. The build rejects colliding external labels. Browser checks cover the rendered captions, dimensions and enlargement controls.
* Formula containers reserve room above and below the KaTeX display. Long indivisible groups use authored layouts. Source TeX stays in the annotation. The reader retains horizontal scroll and keyboard support for indivisible math.

## Reproducing the checks

Build the reference and current readers separately with the repository dependencies installed. The example below assumes that the reference checkout is available at `$BASELINE`.

```sh
python "$BASELINE/development/g12/build.py" --production "$TMPDIR/before"
python development/g12/build.py --production "$TMPDIR/after"
python development/g12/gold/test_assignment.py "$TMPDIR/after" "$TMPDIR/before"
python development/g12/gold/test_worked.py "$TMPDIR/after"
python development/g12/test_rasipuram_corrections.py "$TMPDIR/after"
python development/g12/test_rasipuram_practice.py "$TMPDIR/after"
python development/g12/build.py --curriculum-check "$TMPDIR/qa"
python development/g12/socrates_preflight.py --build "$TMPDIR/qa" --chapter 3 --chapter 4 --chapter 5 --chapter 6
```

The chapter preflight runs the existing exercise mathematics suites. The worked-example checks use exact calculations, symbolic identities, geometric invariants and numerical witnesses. A numerical witness tests a specific case. It does not establish a general identity. Review the corresponding derivation for that purpose. The scope test compares the complete source, options, answers and Detailed Mode fields to the reference and checks the 22 priority cases against the built data.

The companion evidence package contains the route ledger with protected hashes, the 96 historical references, individual visual decisions, snapshots and test logs. It records the measurement scope and any remaining exceptions. No review badge, publication permission or teacher status changes here.
