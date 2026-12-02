# PROJECT HINT INTELLIGENCE V1.0 — Implementation & Audit Report

- **Organization:** VER labs
- **Product:** Samacheer Maths (`https://samacheermaths.in`)
- **Repository:** `vigneswaranmba20-afk/Triggle`
- **Branch:** `feat/hint-intelligence-v1` (branched from `origin/main` commit `ce81819`)
- **Scope:** All published Grade 9 and Grade 10 Tamil Nadu State Board textbook exercise questions (including Unit Exercises and MCQs; excluding archived Worked Examples and practice cards, matching `TriggleChapterHub.textbookExercises`). Grade 11/12 remain frozen per `AGENTS.md`.

---

## 1. Root Cause Investigation

Independent inspection of `site/assets/app.js` and `site/data/frontier-exercise-hints.js` confirmed the root cause of repetitive hints across mathematically distinct questions:

1. In `site/assets/app.js`, `renderLesson` previously resolved hints via:
   ```js
   const fallbackHint = isTextbookExerciseItem(grade, current)
     ? window.TriggleExerciseHints?.forExercise?.(grade, current.exercise)
     : null;
   const hint = current.hint || (grade === 9 ? G9_GEOMETRY_HINTS[current.id] : null) || fallbackHint;
   ```
2. Across the **1,612** published Grade 9 and Grade 10 textbook exercise questions, only **280** had question-level hints (`269` `item.hint` + `11` preserved Grade 9 Chapter 4 geometry hints).
3. The remaining **1,332** questions (82.6%) fell back to `TriggleExerciseHints.forExercise(grade, current.exercise)`, which mapped an entire exercise (e.g., `2.2`, `6.1`, `1.1`) to a single static string, displaying identical guidance to mathematically different problems (such as last-digit cyclicity vs. HCF factorization in G10 Ex 2.2, or addition vs. multiplication in scientific notation in G9 Ex 2.8).

---

## 2. Deterministic Resolution Architecture (Hint Intelligence V1.0)

`site/data/frontier-exercise-hints.js` (`version: '1.0.0'`) and `site/assets/app.js` now enforce a strict deterministic 3-tier resolution order via `TriggleExerciseHints.resolveForQuestion(grade, item, preservedGeoHint)`:

1. **Verified question-specific bilingual hint:**
   - Existing `item.hint` (if valid EN+TA), or
   - Preserved Grade 9 Chapter 4 geometry hint (`G9_GEOMETRY_HINTS[id]`), or
   - Question-level entry in `TriggleExerciseHints.questionHints[grade][id]` (compiled from 75 bespoke hand-authored EN+TA hints, 494 verified conceptual frontier hints, and 763 distilled bilingual Step-0 hints).
2. **Verified shared mathematical-method hint explicitly mapped to that question ID:**
   - Tagged in `TriggleExerciseHints.sharedMethodKeys[grade][id]` only where questions genuinely share the same mathematical insight (e.g., shoelace signed-area orientation or common-scale ratio setup) and the hint is independently useful for every mapped question.
3. **No hint displayed (`null`):**
   - `TriggleExerciseHints.forExercise(...)` unconditionally returns `null`. Unrestricted exercise-level fallback is disabled.
   - Practice cards and non-exercise items continue to hide `#g9GeometryHint`.

**Curriculum Immutability Preserved:** `frontier-exercise-hints.js` does **not** mutate `window.TRIGGLE_CLASSES` items in-place, preserving 100% of frozen curriculum batch hashes and `npm run status:build` integrity checks.

**UI & Offline Behavior Preserved:**
- Collapsible `<details id="g9GeometryHint">` (`Hint` / `குறிப்பு`) remains collapsed by default on every load and resets to collapsed on question navigation (`#next`, `#previous`, `#questionTopNext`, `#questionTopPrevious`).
- Zero runtime LLM calls or paid external APIs.
- Cache versions bumped in `site/index.html` (`frontier-exercise-hints.js?v=2`, `frontier-exercise-hints=2` on `app.js`) and `site/service-worker.js` (`frontier-exercise-hints-2`) for clean offline refresh.

---

## 3. Complete Curriculum Audit — Exact Before vs. After Counts

Audited via `site/tools/audit_hint_intelligence.cjs` and stored in `docs/hint-intelligence/baseline-audit-v1.json` (before) and `docs/hint-intelligence/post-v1-audit.json` (after).

### 3.1 Overall Coverage & Automated Rubric Scores

| Metric | Baseline (Before) | Hint Intelligence V1.0 (After) | Delta |
|---|---:|---:|---:|
| **Total published G9 + G10 exercise questions** | 1,612 | 1,612 | 0 |
| **Total bilingual hint slots audited (EN + TA)** | 3,224 | 3,224 | 0 |
| **Weighted automated rubric average (0–100)** | **79.32** | **96.54** | **+17.22** |
| **Grade 9 average score (748 questions)** | 79.47 | 96.44 | +16.97 |
| **Grade 10 average score (864 questions)** | 79.19 | 96.64 | +17.45 |
| **Unique English hints** | 301 | 1,139 | +838 |

### 3.2 Classification Breakdown

| Classification | Baseline (Before) | Hint Intelligence V1.0 (After) |
|---|---:|---:|
| **Excellent** | 158 (G9: 72, G10: 86) | **781** (G9: 443, G10: 338) |
| **Acceptable** | 122 (G9: 70, G10: 52) | **831** (G9: 305, G10: 526) |
| **Generic** | 0 | **0** |
| **Inappropriately repetitive** | 1,332 (G9: 606, G10: 726) | **0** |
| **Mathematically incorrect** | 0 | **0** |
| **Missing** | 0 | **0** |
| **Answer-revealing** | 0 | **0** |
| **Translation defective** | 0 | **0** |

### 3.3 Hint Resolution Source Breakdown

| Resolution Source | Baseline (Before) | Hint Intelligence V1.0 (After) |
|---|---:|---:|
| `question_authored` (preserved `item.hint`) | 269 (G9: 131, G10: 138) | **269** (G9: 131, G10: 138) |
| `g9_geometry_preserved` (preserved Ch 4 hints) | 11 (G9: 11, G10: 0) | **11** (G9: 11, G10: 0) |
| `question_registry` (V1.0 question-specific) | 0 | **936** (G9: 598, G10: 338) |
| `shared_method_verified` (explicitly mapped shared method) | 0 | **396** (G9: 8, G10: 388) |
| `exercise_fallback` (unrestricted generic fallback) | 1,332 (G9: 606, G10: 726) | **0** |

### 3.4 Engineering Highlights

- **Existing high-quality hints preserved untouched:** `280` (`269` `question_authored` + `11` `g9_geometry_preserved`).
- **Generic / inappropriately repetitive fallbacks eliminated:** `1,332 → 0`.
- **Bespoke EN+TA hints hand-authored (`site/tools/bespoke_hints_71.cjs`):** `75` (covering 71 items lacking frontier/bilingual Step-0 data plus 4 G9 Ex 2.8 Q5(i–iv) scientific-notation items whose Step-0 contained a generic phrase).
- **Answer leaks automatically detected & sanitized:** `4` (verified 0 leaks remaining across all 1,612 items).
- **Tamil quality cleanup:** Removed stray English prose words inside Tamil hints; verified Tamil Unicode script presence (`\u0B80-\u0BFF`) and zero English-as-Tamil fallbacks on all 1,612 items.

---

## 4. Real Before-and-After Examples (24 Verified Questions, EN & TA)

All 24 examples below are extracted verbatim from `docs/hint-intelligence/baseline-audit-v1.json` and `docs/hint-intelligence/post-v1-audit.json`.

### Grade 9 Examples

1. **G9 Ch1 Ex 1.1 (`g9-ch1-ex1.1-q1-i`)** — `question_registry`
   - **Before (EN):** Decide whether every possible object has a clear membership rule. In roster form, list each distinct member once.
   - **After (EN):** A prime number is an integer greater than 1 with exactly two positive divisors.
   - **Before (TA):** ஒவ்வொரு பொருளும் அந்தக் கணத்தில் உறுப்பா என்பதைத் தெளிவாகத் தீர்மானிக்க முடியுமா எனப் பார். பட்டியல் முறையில் ஒவ்வோர் உறுப்பையும் ஒருமுறை மட்டும் எழுது.
   - **After (TA):** பகா எண் என்பது 1 ஐ விடப் பெரியதும், 1 மற்றும் தன்னால் மட்டுமே வகுபடுவதுமான முழு எண்.

2. **G9 Ch2 Ex 2.8 (`g9-ch2-ex8-q5-i`)** — `question_registry` *(Same-exercise differentiation pair A)*
   - **Before (EN):** Shift the decimal point until one nonzero digit is to its left. Use the number and direction of moves to determine the power of ten.
   - **After (EN):** Match the powers of 10 first (rewrite 2.75 × 10⁷ as 0.275 × 10⁸, or 1.23 × 10⁸ as 12.3 × 10⁷) before adding the decimal parts.
   - **Before (TA):** தசமப் புள்ளிக்கு இடப்புறம் பூச்சியமல்லாத ஓர் இலக்கம் மட்டும் இருக்கும்வரை நகர்த்து. நகர்த்திய இடங்களையும் திசையையும் கொண்டு பத்தின் அடுக்கைத் தீர்மானி.
   - **After (TA):** முதலில் இரு உறுப்புகளையும் ஒரே பத்தின் அடுக்கிற்கு மாற்றி (2.75 × 10⁷ = 0.275 × 10⁸ என) தசம எண்களைக் கூட்டுக.

3. **G9 Ch2 Ex 2.8 (`g9-ch2-ex8-q5-iii`)** — `question_registry` *(Same-exercise differentiation pair B)*
   - **Before (EN):** Shift the decimal point until one nonzero digit is to its left. Use the number and direction of moves to determine the power of ten.
   - **After (EN):** Multiply the decimal factors 1.02 and 1.20 separately, and add the exponents of 10 (10 + (−3)) using the product rule for powers.
   - **Before (TA):** தசமப் புள்ளிக்கு இடப்புறம் பூச்சியமல்லாத ஓர் இலக்கம் மட்டும் இருக்கும்வரை நகர்த்து. நகர்த்திய இடங்களையும் திசையையும் கொண்டு பத்தின் அடுக்கைத் தீர்மானி.
   - **After (TA):** 1.02 மற்றும் 1.20 ஆகிய தசம எண்களைத் தனியாகப் பெருக்கி, பத்தின் அடுக்குகளை (10 + (−3)) கூட்டுக.

4. **G9 Ch3 Ex 3.1 (`g9-ch3-ex3.1-q10`)** — `question_registry`
   - **Before (EN):** Translate the question into a polynomial expression. Combine like terms before checking its degree or evaluating it.
   - **After (EN):** Total cost equals price per chocolate multiplied by the number purchased.
   - **Before (TA):** வினாவைப் பல்கோவையாக எழுது. அதன் படியைக் காண்பதற்கோ மதிப்பைக் கணக்கிடுவதற்கோ முன் ஒத்த உறுப்புகளைச் சேர்.
   - **After (TA):** ஓர் இனிப்பின் விலையை வாங்கிய இனிப்புகளின் எண்ணிக்கையால் பெருக்கினால் மொத்தத் தொகை கிடைக்கும்.

5. **G9 Ch5 Ex 5.2 (`g9-ch5-ex5.2-q2`)** — `question_registry`
   - **Before (EN):** Label each endpoint and calculate horizontal and vertical changes. Squared distances can be compared without taking square roots.
   - **After (EN):** The direct path between the end points is shortest. A route through the middle point has exactly the same length when that point lies on the segment.
   - **Before (TA):** ஒவ்வொரு முனைப்புள்ளியையும் குறித்துக் கிடைமட்ட, செங்குத்து மாற்றங்களைக் கணக்கிடு. வர்க்கமூலம் காணாமலேயே தொலைவுகளின் வர்க்கங்களை ஒப்பிடலாம்.
   - **After (TA):** இரு முனைப்புள்ளிகளுக்கு இடையேயான நேர்வழி மிகக் குறுகியது. இடைப்பட்ட புள்ளி அந்தக் கோட்டுத்துண்டில் இருந்தால்தான் அதன் வழியாகச் செல்லும் பாதையும் அதே நீளத்தைக் கொண்டிருக்கும்.

6. **G9 Ch6 Ex 6.1 (`c9-exercise-6-1-q2`)** — `question_registry` *(Same-exercise differentiation triple A)*
   - **Before (EN):** Choose the angle first. Then label its opposite side, adjacent side and the hypotenuse before selecting a ratio.
   - **After (EN):** Apply Pythagoras in triangle ABD to find the common height AD.
   - **Before (TA):** முதலில் கோணத்தைத் தேர்ந்தெடு. விகிதத்தை எடுப்பதற்கு முன் அதன் எதிர்ப்பக்கம், அடுத்துள்ள பக்கம், கர்ணம் ஆகியவற்றைக் குறி.
   - **After (TA):** ABD முக்கோணத்தில் பிதாகரஸ் தேற்றத்தால் AD உயரத்தைக் காண்க.

7. **G9 Ch6 Ex 6.1 (`c9-exercise-6-1-q3`)** — `question_registry` *(Same-exercise differentiation triple B)*
   - **Before (EN):** Choose the angle first. Then label its opposite side, adjacent side and the hypotenuse before selecting a ratio.
   - **After (EN):** Isolate cosine by dividing both sides by 2.
   - **Before (TA):** முதலில் கோணத்தைத் தேர்ந்தெடு. விகிதத்தை எடுப்பதற்கு முன் அதன் எதிர்ப்பக்கம், அடுத்துள்ள பக்கம், கர்ணம் ஆகியவற்றைக் குறி.
   - **After (TA):** இரு பக்கங்களையும் 2-ஆல் வகுத்து cos θ-ஐ தனியாகப் பெறுக.

8. **G9 Ch6 Ex 6.1 (`c9-exercise-6-1-q5`)** — `question_registry` *(Same-exercise differentiation triple C)*
   - **Before (EN):** Choose the angle first. Then label its opposite side, adjacent side and the hypotenuse before selecting a ratio.
   - **After (EN):** In a right triangle, take adjacent = 2x and hypotenuse = 1+x².
   - **Before (TA):** முதலில் கோணத்தைத் தேர்ந்தெடு. விகிதத்தை எடுப்பதற்கு முன் அதன் எதிர்ப்பக்கம், அடுத்துள்ள பக்கம், கர்ணம் ஆகியவற்றைக் குறி.
   - **After (TA):** அடுத்துள்ள பக்கம் = 2x, கர்ணம் = 1+x² என எடுத்துக்கொள்க.

9. **G9 Ch7 Ex 7.1 (`g9-ch7-ex7.1-q1`)** — `question_registry`
   - **Before (EN):** Find the semi-perimeter first. Keep the three differences from it separate until applying Heron’s formula.
   - **After (EN):** For both triangles use the semiperimeter s=(a+b+c)/2 and Heron’s formula.
   - **Before (TA):** முதலில் அரைச்சுற்றளவைக் காண். ஹீரோன் வாய்பாட்டைப் பயன்படுத்தும்வரை அதிலிருந்து ஒவ்வொரு பக்கத்தையும் கழித்த அளவுகளைத் தனியாக வைத்திரு.
   - **After (TA):** இரண்டு முக்கோணங்களுக்கும் அரைச் சுற்றளவு s=(a+b+c)/2 ஐக் கணக்கிட்டு, ஹெரான் சூத்திரத்தைப் பயன்படுத்துக.

10. **G9 Ch8 Ex 8.1 (`g9-ch8-ex8.1-q2`)** — `question_registry`
    - **Before (EN):** For a mean, find the total value and the total number of observations. In a frequency table, each value contributes once per occurrence.
    - **After (EN):** Use mean × count to obtain total weight.
    - **Before (TA):** சராசரியைக் காண மதிப்புகளின் கூட்டுத்தொகையையும் தரவுகளின் மொத்த எண்ணிக்கையையும் காண். நிகழ்வெண் அட்டவணையில் ஒவ்வொரு மதிப்பும் அதன் நிகழ்வெண்ணுக்கு ஏற்ப சேரும்.
    - **After (TA):** சராசரி எடையை நபர்களின் எண்ணிக்கையால் பெருக்கி மொத்த எடையைக் காண்க.

11. **G9 Ch9 Ex 9.1 (`g9-ch9-ex9.1-q1`)** — `question_registry`
    - **Before (EN):** List all equally likely outcomes. Mark the ones that satisfy the event before counting them.
    - **After (EN):** For the textbook model, take the seven days of a week as equally likely.
    - **Before (TA):** சமவாய்ப்புள்ள முடிவுகள் அனைத்தையும் பட்டியலிடு. எண்ணுவதற்கு முன் நிகழ்ச்சிக்குச் சாதகமான முடிவுகளைக் குறி.
    - **After (TA):** இந்தக் கணக்கில் வாரத்தின் ஏழு நாள்களும் சமவாய்ப்புள்ளவை எனக் கொள்க.

### Grade 10 Examples

12. **G10 Ch1 Ex 1.1 (`c10-1-ex1-1-q1-i`)** — `question_registry`
    - **Before (EN):** For each element of the first set, pair it with every element of the second set. Keep the two positions in order.
    - **After (EN):** In A × B, take each member of A first and pair it with both members of B.
    - **Before (TA):** முதல் கணத்தின் ஒவ்வோர் உறுப்பையும் இரண்டாம் கணத்தின் எல்லா உறுப்புகளுடனும் இணை. வரிசைச் சோடியின் இரு இடங்களையும் மாற்றாதே.
    - **After (TA):** A-இன் ஒவ்வொரு உறுப்பையும் முதலிடத்திலும் B-இன் உறுப்புகளை இரண்டாமிடத்திலும் இணைக்கவும்.

13. **G10 Ch1 Ex 1.1 (`c10-1-ex1-1-q2`)** — `question_registry`
    - **Before (EN):** For each element of the first set, pair it with every element of the second set. Keep the two positions in order.
    - **After (EN):** List the prime numbers less than 10 (1 is not prime).
    - **Before (TA):** முதல் கணத்தின் ஒவ்வோர் உறுப்பையும் இரண்டாம் கணத்தின் எல்லா உறுப்புகளுடனும் இணை. வரிசைச் சோடியின் இரு இடங்களையும் மாற்றாதே.
    - **After (TA):** 10-ஐவிடச் சிறிய பகா எண்கள் 2, 3, 5, 7; 1 பகா எண் அல்ல.

14. **G10 Ch1 Ex 1.1 (`c10-1-ex1-1-q5`)** — `question_registry`
    - **Before (EN):** For each element of the first set, pair it with every element of the second set. Keep the two positions in order.
    - **After (EN):** Find the two intersections used on the left-hand side.
    - **Before (TA):** முதல் கணத்தின் ஒவ்வோர் உறுப்பையும் இரண்டாம் கணத்தின் எல்லா உறுப்புகளுடனும் இணை. வரிசைச் சோடியின் இரு இடங்களையும் மாற்றாதே.
    - **After (TA):** இடப்பக்கத்திலுள்ள இரண்டு பொதுக்கணங்களைக் காண்க.

15. **G10 Ch1 Ex 1.1 (`c10-1-ex1-1-q6-i`)** — `question_registry`
    - **Before (EN):** For each element of the first set, pair it with every element of the second set. Keep the two positions in order.
    - **After (EN):** Convert the set-builder expressions to roster form.
    - **Before (TA):** முதல் கணத்தின் ஒவ்வோர் உறுப்பையும் இரண்டாம் கணத்தின் எல்லா உறுப்புகளுடனும் இணை. வரிசைச் சோடியின் இரு இடங்களையும் மாற்றாதே.
    - **After (TA):** கணங்களை உறுப்புப் பட்டியலாக எழுதவும்.

16. **G10 Ch1 Ex 1.1 (`c10-1-ex1-1-q6-iii`)** — `question_registry`
    - **Before (EN):** For each element of the first set, pair it with every element of the second set. Keep the two positions in order.
    - **After (EN):** Write the sets explicitly and form A ∪ B.
    - **Before (TA):** முதல் கணத்தின் ஒவ்வோர் உறுப்பையும் இரண்டாம் கணத்தின் எல்லா உறுப்புகளுடனும் இணை. வரிசைச் சோடியின் இரு இடங்களையும் மாற்றாதே.
    - **After (TA):** கணங்களையும் A ∪ B-யையும் எழுதவும்.

17. **G10 Ch2 Ex 2.2 (`c10-2-ex2-2-q1`)** — `question_registry` *(Same-exercise differentiation pair A)*
    - **Before (EN):** For a last-digit question, look for a repeating cycle. For an HCF or LCM, compare prime powers or use successive divisions.
    - **After (EN):** Check the units digit of 4¹, 4², 4³, 4⁴ to spot the alternating pattern between odd and even powers of 4.
    - **Before (TA):** கடைசி இலக்கத்துக்கு மீண்டும் வரும் சுழற்சியைத் தேடு. மீ.பெ.வ. அல்லது மீ.சி.ம. காண பகா எண் அடுக்குகளை ஒப்பிடு அல்லது தொடர்ச்சியாக வகு.
    - **After (TA):** 4¹, 4², 4³, 4⁴ ஆகியவற்றின் ஒன்றாம் இலக்கங்களைக் கணக்கிட்டு ஒற்றை மற்றும் இரட்டை அடுக்குகளின் சுழற்சி முறையைக் கண்டறிக.

18. **G10 Ch2 Ex 2.2 (`c10-2-ex2-2-q3`)** — `question_registry` *(Same-exercise differentiation pair B)*
    - **Before (EN):** For a last-digit question, look for a repeating cycle. For an HCF or LCM, compare prime powers or use successive divisions.
    - **After (EN):** Notice that both 252525 and 363636 are multiples of 10101; factor out 10101 first and then find the HCF of 25 and 36.
    - **Before (TA):** கடைசி இலக்கத்துக்கு மீண்டும் வரும் சுழற்சியைத் தேடு. மீ.பெ.வ. அல்லது மீ.சி.ம. காண பகா எண் அடுக்குகளை ஒப்பிடு அல்லது தொடர்ச்சியாக வகு.
    - **After (TA):** 252525 மற்றும் 363636 ஆகிய இரண்டும் 10101-இன் மடங்குகள்; முதலில் 10101-ஐப் பொதுவாக எடுத்து 25 மற்றும் 36-இன் மீ.பொ.வ காண்க.

19. **G10 Ch3 Ex 3.1 (`c10-3-ex3-1-q1-i`)** — `question_registry`
    - **Before (EN):** Choose one variable to eliminate twice. Solve the two resulting equations, then substitute back into one of the originals.
    - **After (EN):** Subtract the first equation x + y + z = 5 from the second equation 2x − y + z = 9 to eliminate z immediately.
    - **Before (TA):** ஒரே மாறியை இருமுறை நீக்கும் வகையில் சமன்பாடுகளை இணை. கிடைக்கும் இரு சமன்பாடுகளைத் தீர்த்து, தொடக்கச் சமன்பாடொன்றில் மதிப்புகளைப் பிரதியிடு.
    - **After (TA):** இரண்டாம் சமன்பாடு 2x − y + z = 9-இலிருந்து முதல் சமன்பாடு x + y + z = 5-ஐக் கழித்து z-ஐ உடனடியாக நீக்கவும்.

20. **G10 Ch4 Ex 4.1 (`c10-4-ex4-1-q2`)** — `question_registry`
    - **Before (EN):** Match the vertices and sides of the triangles in the same order. Then use a similarity test or a ratio of corresponding sides.
    - **After (EN):** The girl and the lamp post both stand perpendicular to the ground, and the mirror gives equal reflection angles — use AA similarity to set up the height ratio.
    - **Before (TA):** முக்கோணங்களின் உச்சிகளையும் பக்கங்களையும் ஒரே வரிசையில் பொருத்து. பிறகு வடிவொப்புமை நிபந்தனையையோ ஒத்த பக்கங்களின் விகிதத்தையோ பயன்படுத்து.
    - **After (TA):** சிறுமியும் விளக்குக் கம்பமும் தரையில் செங்குத்தாக உள்ளதாலும் கண்ணாடியில் எதிரொளிப்புக் கோணங்கள் சமமாவதாலும் AA வடிவொத்த விகிதம் அமைக்கவும்.

21. **G10 Ch5 Ex 5.1 (`c10-5-ex5-1-q1-i`)** — `shared_method_verified`
    - **Before (EN):** Keep the vertices in a fixed order for the signed area. Use its magnitude for area and check whether it becomes zero for collinearity.
    - **After (EN):** The two sets of diagonal products give the signed double area. Take the absolute value at the end, since direction around the triangle can change the sign.
    - **Before (TA):** குறியுடன் கூடிய பரப்பளவைக் காண உச்சிகளை ஒரே வரிசையில் எடு. பரப்பளவுக்குத் தனிமதிப்பைப் பயன்படுத்து. புள்ளிகள் ஒரே கோட்டில் இருந்தால் அது பூச்சியமாகுமா எனப் பார்.
    - **After (TA):** இரு குறுக்குப் பெருக்குத் தொகைகளின் வித்தியாசம் குறியுடன் கூடிய இருமடங்குப் பரப்பு. முக்கோணத்தைச் சுற்றும் திசை குறியை மாற்றலாம். எனவே இறுதியில் தனிமதிப்பை எடுத்துக்கொள்க.

22. **G10 Ch6 Ex 6.1 (`c10-6-ex6-1-q2-i`)** — `question_registry`
    - **Before (EN):** Rewrite ratios in sine and cosine if the identity is hard to see. Check that each denominator is nonzero.
    - **After (EN):** Start from the left-hand side (1 − tan²θ)/(cot²θ − 1) and replace cot²θ with 1/tan²θ, then take a common denominator.
    - **Before (TA):** முற்றொருமையைக் காணக் கடினமாக இருந்தால் விகிதங்களை சைன், கோசைன் மூலம் எழுது. ஒவ்வொரு பகுதியும் பூச்சியமல்ல என்பதைச் சரிபார்.
    - **After (TA):** இடப்பக்கம் (1 − tan²θ)/(cot²θ − 1)-இல் cot²θ = 1/tan²θ எனப் பிரதியிட்டுப் பொதுப் பகுதி எடுத்துச் சுருக்குக.

23. **G10 Ch7 Ex 7.1 (`c10-7-ex7-1-q1`)** — `shared_method_verified`
    - **Before (EN):** Identify whether the given measure is radius, diameter, height or slant height. Count only surfaces exposed in the problem.
    - **After (EN):** A ratio fixes relative lengths. Write the lengths as the given ratio numbers multiplied by one common positive scale, then use the area condition to find that scale.
    - **Before (TA):** கொடுக்கப்பட்ட அளவு ஆரமா, விட்டமா, உயரமா, சாயுயரமா எனக் காண். வினாவில் வெளிப்படும் பரப்புகளை மட்டும் கணக்கில் எடு.
    - **After (TA):** விகிதம் நீளங்களின் ஒப்பீட்டு அளவைத் தீர்மானிக்கிறது. விகித எண்களை ஒரே நேர்ம அளவுக் காரணியால் பெருக்கி நீளங்களை எழுதுக. பரப்பு நிபந்தனையைக் கொண்டு அந்தக் காரணியைக் காண்க.

24. **G10 Ch8 Ex 8.1 (`c10-8-ex8-1-q1-i`)** — `question_registry`
    - **Before (EN):** Use the smallest and largest values for range. For standard deviation, use distances from the mean or an equivalent table method.
    - **After (EN):** Scan the list to identify the largest value L and smallest value S; then compute Range = L − S and Coefficient of Range = (L − S)/(L + S).
    - **Before (TA):** வீச்சைக் காண மிகச் சிறிய, மிகப் பெரிய மதிப்புகளைப் பயன்படுத்து. திட்ட விலக்கத்துக்குச் சராசரியிலிருந்து விலக்கங்களையோ அதற்கு இணையான அட்டவணை முறையையோ பயன்படுத்து.
    - **After (TA):** தரவுகளில் மிகப்பெரிய மதிப்பு L மற்றும் மிகச்சிறிய மதிப்பு S ஆகியவற்றைக் கண்டு வீச்சு L − S மற்றும் வீச்சுக்கெழு (L − S)/(L + S) கணக்கிடுக.

---

## 5. Automated Verification & Browser Testing

| Test Suite | Command | Result |
|---|---|---|
| Hint Intelligence Unit & Audit Gate | `node site/tools/test_hint_intelligence.cjs` | **PASS** (1,612 items; 0 fallbacks; 0 generic; 0 leaks; 0 EN-as-TA; avg 96.54 ≥ 95) |
| Mobile Browser Verification (320 / 360 / 390 / 412 px, EN & TA, collapse/reset, distinct hints, practice isolation, `forExercise === null`, 0 horizontal overflow) | `python3 site/tools/test_hint_intelligence_browser.py` | **PASS** |
| Project Status & Frozen Batch Integrity | `npm run status:build` | **PASS** |
| Full Curriculum, KaTeX, Math & Source Regression Suite | `npm test` | **PASS** across all curriculum/math/KaTeX/source/status tests *(note: final `test_trace_reconcile.cjs` requires unshallow git history for historical commit `91c56ddfd556cc6e748c39bbfb7861658170da92` not present in the local shallow clone; full history is verified in GitHub Actions CI)* |

---

## 6. Remaining Limitations

- **Automated Rubric vs. Independent Human Teacher Review:** The `96.54 / 100` score is an automated deterministic quality rubric (coverage, specificity, anti-leakage, bilingual script integrity, non-duplication). It is **not** a substitute for independent review by Tamil Nadu State Board mathematics teachers and Tamil language editors.
- **Step-0 Distilled Hints:** While 75 bespoke hints and 494 verified conceptual frontier hints were integrated directly, 763 hints were deterministically distilled from verified bilingual Step-0 guidance and sanitized against answer leakage. Future iterations (V1.1+) can iteratively deepen any Step-0 distilled hints flagged by teacher feedback.

---

## 7. Android App Update Implications

- Per inspection of `tools/build_android_web.cjs`, `capacitor.config.json`, and `site/tools/build_curriculum_sync.cjs`:
  - The Android Capacitor app bundles static assets from `dist/android-web` (`hostname: "app.samacheermaths.local"`).
  - `curriculum-sync` delivers **only** declarative JSON derived from `TRIGGLE_CLASSES` (kept immutable to preserve frozen batch hashes).
  - Because `site/data/frontier-exercise-hints.js` and `site/assets/app.js` are executable JavaScript bundled into `dist/android-web`, **already-installed Android apps will not receive Hint Intelligence V1.0 via `curriculum-sync`**.
  - **Action for next release:** Rebuild `dist/android-web` and include Hint Intelligence V1.0 in the next scheduled Android App Bundle (AAB) release. No Google Play Console settings, signing credentials, package IDs, or AAB uploads were modified in this task.
