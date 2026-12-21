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
