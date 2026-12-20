# EUREKA Gold — Chapter 2 preserved sources

## Current delivery policy — 20 December 2026

The owner has retired all 13 generated Chapter 2 videos from the student
chapter. The production reader publishes no EUREKA or GOLD Chapter 2 MP4s and
sets `eurekaVideos` and `eurekaImaginaryUnit` to `false`. The five existing
bilingual discovery activities remain available as optional Explore panels;
their 15 route bindings use lab-only metadata without video URLs, durations or
checksums. Normal builds do not open the media archives.

Original source videos, upload archives, their validation helper and the
historical provenance below are retained for possible future reuse. The build
removes the 13 exact former output filenames from reused student and teacher
reader directories before copying or generating release files. It does not
delete originals or change other chapters' media, the global Learn Through
Visuals hold, chapter access, mathematical content or teacher review gates.

Release verification must check that the retired files and player elements are
absent and no video requests occur on Chapter 2 reference routes. Keep the
existing bilingual lab arithmetic, controls, accessibility and layout checks.

## Historical publication register — superseded by the policy above

The following sections record the earlier approved video releases. Their
playback and placement instructions describe that historical release and do
not authorize video publication under the current policy.

### EUREKA Gold — videos 01–08

Original approved imaginary-unit pilot remains unchanged. Four newly approved videos arrive in the source-only archive `EUREKA-02-05-UPLOAD.zip`. Upload this exact file here. The production build reads only the known archive members, verifies each SHA-256 and writes the individual original MP4 bytes. The ZIP is not served to students. Videos 06–08 are provided in the separate source-only archive `EUREKA-06-08-UPLOAD.zip`. Both archives are independently member-checked and all eight original MP4 files are SHA-256 verified.

| Public MP4 | SHA-256 |
| --- | --- |
| imaginary-unit-v5.mp4 | bffd5164af65a03e5596f9d598f20dbcee9597d938f6649993e33ffa1d88a58b |
| eureka-02-rectangular-form.mp4 | 6265e89402f41f98768f8af349850d796a32e1b3df4c327e5958896f548310ef |
| eureka-03-equality-gold.mp4 | e94577a129fb9990c426e6e006326eafb3ee83d623152e093a6f0f553ed0d96e |
| eureka-04-addition-subtraction-revised.mp4 | eee3acbb7cfc7829da2a4598ea704e6de10fe636c8d85b19e04922e4f5e20876 |
| eureka-05-multiplication-division-inverse.mp4 | 775dde28cc4075740c462cfedb7146582378f74f01bebd9a7203d41d58077ad9 |
| eureka-06-conjugate.mp4 | 36f446d8c01d9c9c8a9d76fa93f6bf8c60884ba1ad2ebcf04fbddcc207b14eb1 |
| eureka-07-modulus.mp4 | 89ff123f917b25fc88ebd9e45ef12246123c7cfb70efedc80144e41a7fbfdc4e |
| eureka-08-triangle-inequalities.mp4 | e45a7acd8bbcb1ca14d1161b912b99b216975d7b04b5f2dfc8f9ce691a067d33 |

English on-screen text only; native click-to-play controls, no autoplay, no eager MP4 download. Reuse the same file on related pages. Place cards immediately after the key formula and before its written explanation (or after the theorem statement and before its proof). Preserve the existing chapter release boundary and global Learn Through Visuals hold. Do not relabel teacher-reviewed content or modify examples and exercises. Run required CI and verify public playback before merging/deploying.

## EUREKA 637408 — Videos 06–08

- **06 (3:23)**: conjugate definition, conjugation formulas, real/imaginary tests. Clarify reflection versus negation, including axis/zero cases.
- **07 (3:30)**: modulus definition and formulas. Retain the original Pythagoras illustration, add an original bilingual equal-radius visual, distinguish modulus from squared modulus.
- **08 (3:35)**: triangle inequality theorem and modulus formula bounds. Place this card after the two-sided bound on the formula page; explain strict bounds, zero and same/opposite-ray equality conditions before the unchanged algebraic proofs.

Archive Git blob `aaa3b91d88864a77725913c9ba1f279058a2f929` matches the original owner upload. SHA-256 `4a64c4fb7bc26c84b9eeb1a7ae326b50c7b4da5ed4850f6d860f69ca6bc825cc`. The approved videos are byte-identical H.264, 720×1280, silent, duration 628 seconds total. Local FFprobe and full decode plus sampled-frame inspection passed. Source references and existing proofs remain unchanged; additions are original instructional explanations, not new textbook transcriptions or teacher sign-off. New browser coverage includes actual playback, checksums, placement, geometry, responsive layout and bilingual parity. No changes to exercises, example solutions, Exam Mode, access policy or other grades/chapters.

### Playback regression repair
PR #721's first run (50515478934) passed the staged build and content validation but timed out during an added decode check in the pinned layout browser (CHROMIUM_PATH unset). Keep exact asset/hash, route, placement, and lazy-load assertions in that browser suite. Put the added 720×1280 and exact-duration assertions in the existing mandatory full Chrome playback verifier, which plays **every** card across all routes, rejects decoder errors and stalled playback, requires actual time advancement, verifies pause on closing, and requires all staged MP4s to have played. No test waiver or timeout extension. Independent local system Chromium 144 played the three original MP4s from in-memory byte-identical Blob sources using the lazy details-player pattern; exact durations 203/210/215 s, decoded dimensions 720×1280, no media errors, pause on collapse. This is not a substitute for the staged CI browser check. The equal-modulus diagram's origin label also touched the lower-left radius in the original layout; move only its origin label using the existing offset option. The same SVG stroke/label overlap check reproduced the issue and passed at 320, 360, 390 and 430 px after adjustment.

## GOLD Attention & Discovery 09–13

The owner upload `GOLD-Discovery-Lab-Codex-09-13.zip` is source-only. The pinned manifest in `discovery.py` binds the exact clip bytes, titles, durations and 15 routes. The production partition reads the five MP4s directly, leaving the ZIP, prompts and evidence outside both reader trees. Only the existing public Chapter 2 release can offer the English player and bilingual lab. The global visuals hold remains in place.

The original activities use the 2025 revised Grade 12 Volume I English and Tamil books. Both Drive PDF hashes match the 2025 reference register. English Drive ID `1_auJ33Wb1pI2_DxahdqJ1poiRUh6hqvm` and Tamil Drive ID `1fzvsKbCtL8QoqXO7bO-VzcPEez5L4Q2c` have the revision imprint on PDF page 2.

| Lab | Section | English printed (PDF) | Tamil printed (PDF) | MP4 SHA-256 |
| --- | --- | --- | --- | --- |
| 09 · Square roots | 2.5.2 | 71–72 (79–80) | 77–78 (85–86) | `d899bda73f284d3854b6f310c72efd6ab173a1a1843fd0ac04f10010fb7c519e` |
| 10 · Argument | 2.7.1 | 76–77 (84–85) | 82–83 (90–91) | `d0012306ee40357c6ebef55bac44627abf69c2d0e88403a117436bc0a03b1272` |
| 11 · Polar form | 2.7.1–2 | 76–77, 80–81 (84–85, 88–89) | 82–83, 86–87 (90–91, 94–95) | `2dd393712ab506c7ac9f16368fa714f52e302d075585c6311f60903d9f02f240` |
| 12 · De Moivre | 2.8.1 | 83, 87 (91, 95) | 89, 93 (97, 101) | `6e917621e06e9f476abc240b3d8e78566219ad541d833bb076f1c1dacbe298f3` |
| 13 · Roots of unity | 2.8.2–3 | 86–88 (94–96) | 92–94 (100–102) | `07dda8b02eb4800563f830f70c4d6b8150d71ef85f61b5131f8b555878ad4ec5` |

The review gives attention and ease 30% each, independent recall 20%, correctness 15% and exam relevance 5%. Each lab pairs a prediction with a controlled experiment (637408), states the reasoning and exceptions (rasipuram), and ends with a short paper challenge and check (223995). In 09 the principal square root is distinguished from the pair of solutions. In 13 the zero sum requires order at least two. The original proof panels and textbook records are unchanged. Independent Tamil editorial and teacher review remain pending. No score or student outcome has been measured.
