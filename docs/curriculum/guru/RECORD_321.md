# Record 321 · Class 12 Chapter 2 · Detailed Mode

Rajeswaran supplied the method requirements recorded in the owner handoff. Route mapping, mathematical checks, bilingual wording, transfer selection and domain safeguards are editorial. The owner confirmed Rajeswaran’s approval of the changes in QA build `5a6b2a028c809b9a` and requested production deployment. The 18 corresponding Chapter 2 fingerprints were updated after matching the approved build. Existing assessment holds remain in force.

## Source crosswalk

Consulted the 2025 revised Higher Secondary Second Year Mathematics Volume I PDFs on Drive, [English](https://drive.google.com/file/d/1_auJ33Wb1pI2_DxahdqJ1poiRUh6hqvm/view) and [Tamil](https://drive.google.com/file/d/1fzvsKbCtL8QoqXO7bO-VzcPEez5L4Q2c/view). The files are Class_12_Mathematics_English_Volume_1_2025_Edition-www.tntextbooks.in.pdf and its Tamil counterpart. Entries below give printed / PDF pages. The extracted PDF text displaces some signs and overlines. The bilingual source records and question prompts preserve these symbols. No source prompt was edited.

| ID | Route after g12-ch2- | EN | TA | Detailed Mode result |
|---|---|---|---|---|
| 321-01 | ex2.4-q7-i | 65/73 | 71/79 | Stop at the negative conjugate identity and zero real part. |
| 321-02 | ex2.4-q7-ii | 65/73 | 71/79 | The printed fractions reduce to 2−i and 2+i before conjugation. |
| 321-03 | example-2.8 | 64/72 | 70/78 | Sum and difference proofs. The second pair reduces to 2±3i. |
| 321-04 | example-2.12 | 69/77 | 75/83 | The unit reciprocal sum has modulus 1. Example 2.1 concerns powers of i. |
| 321-05 | example-2.13 | 69/77 | 75/83 | Combined bounds 3 and 7. Preserve the circle illustration. |
| 321-06 | ex2.5-q4 | 72/80 | 78/86 | Lengths 3 and 10 give 7 and 13. |
| 321-07 | ex2.5-q5 | 72/80 | 78/86 | The square still has unit length. Bounds 2 and 4. |
| 321-08 | example-2.15 | 70/78 | 76/84 | Both positive r and the nonzero sum are printed hypotheses. |
| 321-09 | ex2.5-q7 | 72/80 | 78/86 | Reciprocal and direct proofs both give 6. Retain the earlier squared-modulus proof separately. |
| 321-10 | example-2.16 | 71/79 | 77/85 | Verify zero and the three distinct cube roots of unity. |
| 321-11 | example-2.17 | 72/80 | 78/86 | 6−8i gives ±√2(2−i). |
| 321-12 | ex2.5-q10-i | 72/80 | 78/86 | 4+3i gives ±(3+i)/√2. |
| 321-13 | ex2.5-q10-ii | 72/80 | 78/86 | −6+8i gives ±√2(1+2i). |
| 321-14 | ex2.5-q10-iii | 72/80 | 78/86 | −5−12i gives ±(2−3i). |
| Transfer | ex2.5-q2, ex2.5-q6 | 72/80 | 78/86 | Unit reciprocal proof and simultaneous bounds 8 and 12. Q9 already handles zero and checks sufficiency. |

## Branch addendum

| ID | Route after g12-ch2- | EN | TA | Outcome |
|---|---|---|---|---|
| 321-A01 | example-2.2 | 58/66 | 64/72 | Complete equality and elimination give (2,1). |
| 321-A02 | ex2.2-q3 | 58/66 | 64/72 | Complete equality and elimination give (−1,1). |
| 321-A03 | example-2.5 | 63/71 | 69/77 | Preserved. The [published solution image](https://img.brainkart.com/imagebk40/MV2xnAo.jpg) and [textbook mirror](https://cdn1.byjus.com/wp-content/uploads/2019/04/Tamilnadu-Board-Class-12-Maths-Chapter-2.pdf) use the same cross-multiplication and rationalisation as the reader. The denominator excludes 5i and substitution confirms 2+3i. Attribution to the missing screenshot is unresolved. |

## Reproduction

Build outside the checkout with `python development/g12/build.py --curriculum-check /tmp/record321/site/g12-preview`. Run `node site/tools/guru_audit.cjs /tmp/record321/site/g12-preview --record-321` for the edited records and `--g12-ch2` for the separate chapter audit. The baseline has stale editorial reviews outside this scope, beginning with Example 2.31. Run `python -m unittest discover -s development/g12 -p test_record321.py`. Serve the local build on loopback and run `node development/g12/test_record321.cjs "$READER_URL" chromium` and repeat with WebKit using the lowercase engine name. The URL ends in /site/g12-preview/. Keep this curriculum build local.

## 25 December 2026 · Complex Numbers

Rajeswaran’s written instructions in PROJECT GURU and the accompanying Record 321 addendum prescribe the five methods below. The two proof photographs were unavailable. The conjugate expansions, independent checks and new arc diagram are editorial. The earlier approval applies only to the build named above. The owner subsequently approved the 42 revisions in commit `7149c7b9` and requested public deployment. The fresh reference `684b11c2928d0b42` matches the Teacher View question bank byte for byte. Only these 42 Chapter 2 content fingerprints were updated.

The [authoring module](../../../development/g12/edition2025/record321_dec25.py) applies the revisions to both the public and teacher editions before the release check. This records the owner’s release approval. It does not claim separate Tamil certification, new official marks or an additional independent review. Access rules, questions, subdivisions, answer choices and holds are unchanged.

### Coverage

All IDs follow `g12-ch2-`. Both languages use the same mathematical displays. D means Detailed, E means Exam. Each suffix after a shared question stem identifies a separate route. The 42 routes include 14 examples and 28 exercise parts. Example 2.35 appears under two principles.

| Rule | IDs | Modes and decisions |
|---|---|---|
| C2-01 | example-2.17, ex2.5-q10-i, ii, iii | D uses the explicit modulus, signed roots, their squares and the real-input cases. The component method remains available in D and is the concise E method. |
| C2-02 | example-2.19, example-2.20, ex2.6-q4-i, ii, iii, ex2.9-q7 | D/E compare the boundary with the standard circle. The strict interior excludes the boundary in 2.20. The closed disk includes it in Q7. |
| C2-02 | example-2.36 | D identifies the origin and radius before rotation. E rotates directly. |
| C2-03 | example-2.22, example-2.23, example-2.24, example-2.31, example-2.35, ex2.4-q6-i, ii, ex2.7-q1-i, ii, iii, iv, ex2.8-q2, ex2.9-q16, q17, q20, q24 | D/E use the signed coordinates and the acute reference angle. The interval is (−π,π]. E preserves concise powers. In Q1(iv) keep the reciprocal via the conjugate. |
| C2-03 | ex2.8-q9-i, ii, iii | E distinguishes the fourth-quadrant starting angle from the rotation. D already derives it once in the common working. |
| C2-04 | example-2.27, ex2.7-q6 | D/E justify the components by polar form. In 2.27 the printed request is to prove the circle equation. D includes the stronger converse and open upper semicircle. Q6 uses equal positive components and the condition 2y−x−2 > 0. |
| C2-04 | ex2.9-q14 | D explains the zero real part. An imaginary quotient alone does not select an upper arc. |
| C2-05 | example-2.32, example-2.33, example-2.34, example-2.35, ex2.8-q5, ex2.9-q22 | D enumerates all indices. E retains concise working and the original marks. Keep exact polar answers at the nonstandard angles in 2.35, all three methods in Q5 and the product check in Q22. |
| C2-05 | example-2.16, ex2.5-q9, ex2.8-q6, ex2.9-q25 | D adds the relevant root calculation on the nonzero branch or after normalisation. E retains the algebraic method. Q25 has one distinct zero and no polar argument. |

Inspected all 148 routes. Cartesian requests in Example 2.21 and Exercise 2.6 Q3 and Q5 retain Cartesian answers. Given polar angles, conjugation, complementary-angle identities and rotations do not require a fresh rectangular argument. Exercise 2.7 Q3(ii) is a held statement about inverse tangents modulo a half turn. Exercise 2.8 Q4 retains its branch restrictions. Identities involving a given root of unity do not ask for enumeration. No exercise, question or exam section was added.

### Source and checks

Reopened the two Drive Volume I books linked above and checked the revised 2025 imprint in both. The [route crosswalk](chapter2-coverage.csv) lists the English and Tamil PDF pages. Subtract eight for printed pages. The relevant pairs (EN / TA PDF) are 73/79, 79/85, 80/86, 82/88, 83/89, 86/92, 87/93, 88/94, 90/96, 91/97, 93/99, 97/103, 98/104, 99/105, 100/106, 101/107, 102/108 and 103/109. Exercise 2.9 Q24 starts on English PDF 102 and Tamil PDF 109. Use the signed quadrant rule even where the book uses the equivalent reversed subtraction. The printed tangent at a right angle in 2.27 is undefined.

Run the existing curriculum and production builds in separate empty directories outside the checkout. Run `python development/g12/test_record321_dec25.py <production-reader>` for independent algebra, root, source and release checks. Compare the curriculum bank with the production teacher bank. The authenticated CI session in `test_live_reader.mjs` checks the five anchors in both languages. The GURU editorial register tracks the solution evidence independently of the production teacher-approval registry.
