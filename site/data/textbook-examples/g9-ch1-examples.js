/* Class 9 · Chapter 1 · Set Language: TN SCERT 2025 Worked Examples 1.1–1.35.
 * Project EUCLID IX V1.0 — bilingual (EN + TA) authored solutions with strict KaTeX math notation,
 * Quick Solution Plan, Understand Deeply insight, and independent difficulty metadata.
 * Tamil wording is marked translationReview: "pending" pending independent editorial review.
 */
(() => {
  'use strict';

  const grade = window.TRIGGLE_CLASSES && window.TRIGGLE_CLASSES[9];
  const chapter = window.TRIGGLE_CURRICULUM && window.TRIGGLE_CURRICULUM.grades &&
    window.TRIGGLE_CURRICULUM.grades.find((g) => g.grade === 9) &&
    window.TRIGGLE_CURRICULUM.grades
      .find((g) => g.grade === 9)
      .chapters.find((c) => String(c.number) === '1');

  if (!grade || !chapter) return;
  if (!Array.isArray(grade.items)) grade.items = [];
  if (!Array.isArray(chapter.textbookQuestionIds)) chapter.textbookQuestionIds = [];

  const SOURCE_URL = 'https://drive.google.com/file/d/1WxLnjLPhAGkTylUHNFvh8UL34Z8eqC4J/view';
  const TOPIC = { en: 'Set Language', ta: 'கண மொழி' };

  const step = (en, ta, eq, latex, mathTa) => {
    const out = { en, ta, eq, math: { latex, display: true, fallback: eq } };
    if (mathTa) out.mathTa = mathTa;
    return out;
  };

  const makeRef = (enP, enPdf, taP, taPdf) =>
    `TN SCERT Standard Nine Mathematics, revised 2025, English printed p. ${enP} / PDF p. ${enPdf}, Tamil printed p. ${taP} / PDF p. ${taPdf}.`;

  const examples = [
    // Example 1.1
    {
      n: 1,
      ref: makeRef(3, 9, 3, 9),
      title: {
        en: 'Membership Symbols ∈ and ∉',
        ta: 'உறுப்பு குறியீடுகள் ∈ மற்றும் ∉'
      },
      q: {
        en: 'Consider the set A = {Ashwin, Murali Vijay, Vijay Shankar, Badrinath}. Fill in the blanks with the appropriate symbol ∈ or ∉. (i) Murali Vijay ______ A. (ii) Ashwin ______ A. (iii) Badrinath ______ A. (iv) Ganguly ______ A. (v) Tendulkar ______ A.',
        ta: 'A = {அஸ்வின், முரளி விஜய், விஜய் சங்கர், பத்ரிநாத்} என்ற கணத்தைக் கருதுக. ∈ அல்லது ∉ என்ற பொருத்தமான குறியீட்டைக் கொண்டு கோடிட்ட இடங்களை நிரப்புக. (i) முரளி விஜய் ______ A. (ii) அஸ்வின் ______ A. (iii) பத்ரிநாத் ______ A. (iv) கங்குலி ______ A. (v) டெண்டுல்கர் ______ A.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Direct membership check against a four-element listed set.'
      },
      steps: [
        step(
          'Quick Solution Plan: Check whether each named player appears inside the braces of set A; write ∈ if present and ∉ if absent.',
          'விரைவுத் தீர்வு: கொடுக்கப்பட்ட ஒவ்வொரு வீரரும் கணம் A-இன் உள்ளே உள்ளாரா எனப் பார்த்து, இருந்தால் ∈ எனவும் இல்லையெனில் ∉ எனவும் எழுதுக.',
          'A = {Ashwin, Murali Vijay, Vijay Shankar, Badrinath}',
          'A = \\{\\text{Ashwin},\\ \\text{Murali Vijay},\\ \\text{Vijay Shankar},\\ \\text{Badrinath}\\}'
        ),
        step(
          'Check (i)–(iii): Murali Vijay, Ashwin, and Badrinath are all listed inside A, so each belongs to A.',
          '(i)–(iii) சரிபார்ப்பு: முரளி விஜய், அஸ்வின், பத்ரிநாத் ஆகிய மூவரும் கணம் A-இல் உள்ளனர்; எனவே இவர்கள் மூவரும் A-இன் உறுப்புகள் ஆவர்.',
          '(i) Murali Vijay ∈ A, (ii) Ashwin ∈ A, (iii) Badrinath ∈ A',
          '\\begin{aligned} \\text{(i) Murali Vijay} &\\in A \\\\ \\text{(ii) Ashwin} &\\in A \\\\ \\text{(iii) Badrinath} &\\in A \\end{aligned}'
        ),
        step(
          'Check (iv)–(v): Ganguly and Tendulkar do not appear in the list of elements of A, so neither belongs to A.',
          '(iv)–(v) சரிபார்ப்பு: கங்குலி மற்றும் டெண்டுல்கர் ஆகியோர் கணம் A-இல் இல்லை; எனவே அவர்கள் A-இன் உறுப்புகள் அல்லர்.',
          '(iv) Ganguly ∉ A, (v) Tendulkar ∉ A',
          '\\begin{aligned} \\text{(iv) Ganguly} &\\notin A \\\\ \\text{(v) Tendulkar} &\\notin A \\end{aligned}'
        ),
        step(
          'Understand Deeply — The symbol ∈ ("belongs to") tests exact membership of an object in a set, while ∉ ("does not belong to") states that the object is outside the set.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ∈ ("உறுப்பு ஆகும்") என்ற குறியீடு ஒரு பொருள் கணத்திற்குள் உள்ளதா என்பதையும், ∉ ("உறுப்பு அல்ல") என்ற குறியீடு அது கணத்திற்கு வெளியே உள்ளதையும் குறிக்கின்றன.',
          'x ∈ A if x is an element of A; x ∉ A otherwise',
          'x \\in A \\text{ (element of } A\\text{)}, \\qquad x \\notin A \\text{ (not an element of } A\\text{)}'
        )
      ],
      answer: '(i) ∈, (ii) ∈, (iii) ∈, (iv) ∉, (v) ∉.',
      answerTa: '(i) ∈, (ii) ∈, (iii) ∈, (iv) ∉, (v) ∉.',
      answerLatex: '\\text{(i) } \\in, \\quad \\text{(ii) } \\in, \\quad \\text{(iii) } \\in, \\quad \\text{(iv) } \\notin, \\quad \\text{(v) } \\notin'
    },

    // Example 1.2
    {
      n: 2,
      ref: makeRef(4, 10, 5, 11),
      title: {
        en: 'Roster Form of Letters in a Word',
        ta: 'சொல்லின் எழுத்துகளைப் பட்டியல் முறையில் எழுதுதல்'
      },
      q: {
        en: 'Write the set of letters of the following words in Roster form: (i) ASSESSMENT (ii) PRINCIPAL.',
        ta: 'பின்வரும் சொற்களிலுள்ள எழுத்துகளின் கணத்தைப் பட்டியல் முறையில் எழுதுக: (i) ASSESSMENT (ii) PRINCIPAL.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Listing distinct letters of a word without repetition.'
      },
      steps: [
        step(
          'Quick Solution Plan: Scan each word from left to right and list every distinct letter once inside curly braces, skipping any repeated letters.',
          'விரைவுத் தீர்வு: ஒவ்வொரு சொல்லிலும் உள்ள எழுத்துகளை இடமிருந்து வலமாகப் பார்த்து, மீண்டும் வரும் எழுத்துகளைத் தவிர்த்து வெவ்வேறு எழுத்துகளை மட்டும் கண அடைப்புக்குள் எழுதுக.',
          'Distinct elements only: no duplicates in a set',
          '\\text{Set elements are distinct (no repetitions)}'
        ),
        step(
          '(i) In ASSESSMENT, S appears four times and E appears twice. Keeping each distinct letter once gives {A, S, E, M, N, T}.',
          '(i) ASSESSMENT என்ற சொல்லில் S நான்கு முறையும் E இரு முறையும் வருகின்றன. ஒவ்வொரு எழுத்தையும் ஒருமுறை மட்டும் எழுதினால் X = {A, S, E, M, N, T} கிடைக்கும்.',
          'X = {A, S, E, M, N, T}',
          'X = \\{A, S, E, M, N, T\\}'
        ),
        step(
          '(ii) In PRINCIPAL, P and I each appear twice. Keeping each distinct letter once gives {P, R, I, N, C, A, L}.',
          '(ii) PRINCIPAL என்ற சொல்லில் P மற்றும் I ஆகியவை இரு முறை வருகின்றன. ஒவ்வொரு எழுத்தையும் ஒருமுறை மட்டும் எழுதினால் Y = {P, R, I, N, C, A, L} கிடைக்கும்.',
          'Y = {P, R, I, N, C, A, L}',
          'Y = \\{P, R, I, N, C, A, L\\}'
        ),
        step(
          'Understand Deeply — In roster (tabular) form, a set records membership, not multiplicity or order: repeating an element inside braces does not create a new element.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பட்டியல் முறையில் ஒரு கணத்தில் உள்ள உறுப்புகளின் எண்ணிக்கையில் ஒரே எழுத்து மீண்டும் மீண்டும் எண்ணப்படாது; ஒவ்வொரு தனித்த உறுப்பும் ஒருமுறை மட்டுமே எழுதப்படும்.',
          'n(X) = 6, n(Y) = 7',
          'n(X) = 6, \\qquad n(Y) = 7'
        )
      ],
      answer: '(i) {A, S, E, M, N, T}; (ii) {P, R, I, N, C, A, L}.',
      answerTa: '(i) {A, S, E, M, N, T}; (ii) {P, R, I, N, C, A, L}.',
      answerLatex: '\\text{(i) } \\{A, S, E, M, N, T\\}, \\qquad \\text{(ii) } \\{P, R, I, N, C, A, L\\}'
    },

    // Example 1.3
    {
      n: 3,
      ref: makeRef(7, 13, 8, 14),
      title: {
        en: 'Cardinal Number of a Finite Set',
        ta: 'முடிவுறு கணத்தின் ஆதி எண்'
      },
      q: {
        en: 'If A = {1, 2, 3, 4, 5, 7, 9, 11}, find n(A).',
        ta: 'A = {1, 2, 3, 4, 5, 7, 9, 11} எனில், n(A) காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Counting the distinct elements of a finite set.'
      },
      steps: [
        step(
          'Quick Solution Plan: Count the distinct elements listed in set A to obtain its cardinal number n(A).',
          'விரைவுத் தீர்வு: கணம் A-இல் பட்டியலிடப்பட்டுள்ள வெவ்வேறு உறுப்புகளை எண்ணி அதன் ஆதி எண் n(A)-ஐக் காண்க.',
          'A = {1, 2, 3, 4, 5, 7, 9, 11}',
          'A = \\{1, 2, 3, 4, 5, 7, 9, 11\\}'
        ),
        step(
          'Count the elements one by one: 1, 2, 3, 4, 5, 7, 9, 11 — there are 8 distinct elements in total.',
          'உறுப்புகளை ஒவ்வொன்றாக எண்ணுக: 1, 2, 3, 4, 5, 7, 9, 11 — மொத்தம் 8 வெவ்வேறு உறுப்புகள் உள்ளன.',
          'n(A) = 8',
          'n(A) = 8'
        ),
        step(
          'Understand Deeply — The cardinal number n(A) depends only on how many distinct elements belong to A, not on the numerical value of the largest element (here 11).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒரு கணத்தின் ஆதி எண் n(A) என்பது அதில் உள்ள மொத்த வெவ்வேறு உறுப்புகளின் எண்ணிக்கையே தவிர, மிகப்பெரிய எண்ணின் மதிப்பு (11) அல்ல.',
          'n(A) = 8 (not 11)',
          'n(A) = 8'
        )
      ],
      answer: 'n(A) = 8',
      answerTa: 'n(A) = 8',
      answerLatex: 'n(A) = 8'
    },

    // Example 1.4
    {
      n: 4,
      ref: makeRef(7, 13, 8, 14),
      title: {
        en: 'Checking Equivalent Sets',
        ta: 'சமான கணங்களைச் சரிபார்த்தல்'
      },
      q: {
        en: 'Are P = {x : −3 ≤ x ≤ 0, x ∈ ℤ} and Q = The set of all prime factors of 210, equivalent sets?',
        ta: 'P = {x : −3 ≤ x ≤ 0, x ∈ ℤ} மற்றும் Q = 210 என்ற எண்ணின் பகாக் காரணிகளின் கணம் ஆகியவை சமான கணங்களா?'
      },
      difficulty: {
        level: 'easy',
        basis: 'Converting set-builder and descriptive forms to roster form and comparing cardinalities.'
      },
      steps: [
        step(
          'Quick Solution Plan: Write both P and Q in roster form, find n(P) and n(Q), and check whether n(P) = n(Q).',
          'விரைவுத் தீர்வு: P மற்றும் Q ஆகிய இரு கணங்களையும் பட்டியல் முறையில் எழுதி, n(P) மற்றும் n(Q) ஆகியவற்றைக் கண்டுபிடித்து அவை சமமா எனச் சரிபார்க்கவும்.',
          'P ≈ Q iff n(P) = n(Q)',
          'P \\approx Q \\iff n(P) = n(Q)'
        ),
        step(
          'List the integers satisfying −3 ≤ x ≤ 0 to write P in roster form, and count its elements.',
          '−3 ≤ x ≤ 0 என்ற நிபந்தனையை நிறைவு செய்யும் முழுக்களை எழுதி P-ஐப் பட்டியல் முறையில் பெற்று n(P)-ஐக் காண்க.',
          'P = {−3, −2, −1, 0} ⇒ n(P) = 4',
          'P = \\{-3, -2, -1, 0\\} \\implies n(P) = 4'
        ),
        step(
          'Factorise 210 into primes: 210 = 2 × 3 × 5 × 7. Thus Q = {2, 3, 5, 7} and n(Q) = 4.',
          '210-ஐப் பகாக் காரணிகளாகப் பிரித்தால் 210 = 2 × 3 × 5 × 7. எனவே Q = {2, 3, 5, 7} மற்றும் n(Q) = 4.',
          '210 = 2 × 3 × 5 × 7 ⇒ Q = {2, 3, 5, 7}, n(Q) = 4',
          '210 = 2 \\times 3 \\times 5 \\times 7 \\implies Q = \\{2, 3, 5, 7\\}, \\quad n(Q) = 4'
        ),
        step(
          'Since n(P) = n(Q) = 4, P and Q have the same number of elements and are equivalent sets.',
          'n(P) = n(Q) = 4 என்பதால் P மற்றும் Q ஆகியவை சம எண்ணிக்கையிலான உறுப்புகளைக் கொண்டுள்ளன; எனவே அவை சமான கணங்கள் ஆகும்.',
          'n(P) = n(Q) = 4 ⇒ P and Q are equivalent sets',
          'n(P) = n(Q) = 4 \\implies P \\approx Q'
        ),
        step(
          'Understand Deeply — Equivalent sets need not share any elements at all; only their cardinal numbers must match (whereas equal sets must have the exact same elements).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சமான கணங்களில் உறுப்புகள் ஒன்றாக இருக்க வேண்டியதில்லை; உறுப்புகளின் எண்ணிக்கை மட்டும் சமமாக இருந்தால் போதும் (சம கணங்களில் உறுப்புகளும் ஒன்றாக இருக்க வேண்டும்).',
          'n(P) = n(Q) = 4, P ≠ Q',
          'n(P) = n(Q) = 4 \\quad (\\text{equivalent, though } P \\neq Q)'
        )
      ],
      answer: 'Yes, P and Q are equivalent sets (n(P) = n(Q) = 4).',
      answerTa: 'ஆம், P மற்றும் Q ஆகியவை சமான கணங்கள் ஆகும் (n(P) = n(Q) = 4).',
      answerLatex: '\\text{Yes, } P \\text{ and } Q \\text{ are equivalent sets } (n(P) = n(Q) = 4).'
    },

    // Example 1.5
    {
      n: 5,
      ref: makeRef(8, 14, 9, 15),
      title: {
        en: 'Checking Equal Sets',
        ta: 'சம கணங்களைச் சரிபார்த்தல்'
      },
      q: {
        en: 'Are A = {x : x ∈ ℕ, 4 ≤ x ≤ 8} and B = {4, 5, 6, 7, 8} equal sets?',
        ta: 'A = {x : x ∈ ℕ, 4 ≤ x ≤ 8} மற்றும் B = {4, 5, 6, 7, 8} ஆகியவை சம கணங்களா?'
      },
      difficulty: {
        level: 'easy',
        basis: 'Converting set-builder form on natural numbers to roster form and comparing elements.'
      },
      steps: [
        step(
          'Quick Solution Plan: Write A in roster form by listing all natural numbers from 4 to 8 inclusive, then compare its elements with B.',
          'விரைவுத் தீர்வு: 4 முதல் 8 வரையிலான இயல் எண்களைப் பட்டியலிட்டு A-ஐ எழுதி, B-உடன் ஒப்பிடுக.',
          'A = B iff A and B have the exact same elements',
          'A = B \\iff \\text{every element of } A \\text{ is in } B \\text{ and vice versa}'
        ),
        step(
          'List the natural numbers x satisfying 4 ≤ x ≤ 8: they are 4, 5, 6, 7, and 8.',
          '4 ≤ x ≤ 8 என்ற நிபந்தனைக்குட்பட்ட இயல் எண்கள் 4, 5, 6, 7, 8 ஆகும்.',
          'A = {4, 5, 6, 7, 8}, B = {4, 5, 6, 7, 8}',
          'A = \\{4, 5, 6, 7, 8\\}, \\qquad B = \\{4, 5, 6, 7, 8\\}'
        ),
        step(
          'Understand Deeply — Every element of A is in B and every element of B is in A, so A = B. Equal sets are always equivalent, though the converse is not always true.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — A-இன் ஒவ்வொரு உறுப்பும் B-இலும், B-இன் ஒவ்வொரு உறுப்பும் A-இலும் உள்ளதால் A = B. சம கணங்கள் எப்போதும் சமான கணங்களாக இருக்கும்.',
          'A = B',
          'A = B'
        )
      ],
      answer: 'Yes, A and B are equal sets (A = B).',
      answerTa: 'ஆம், A மற்றும் B ஆகியவை சம கணங்கள் ஆகும் (A = B).',
      answerLatex: '\\text{Yes, } A = B.'
    },

    // Example 1.6
    {
      n: 6,
      ref: makeRef(9, 15, 10, 16),
      title: {
        en: 'Subset Symbols ⊂ and ⊄',
        ta: 'உட்கணக் குறியீடுகள் ⊂ மற்றும் ⊄'
      },
      q: {
        en: 'Insert the appropriate symbol ⊂ or ⊄ in each blank to make a true statement. (i) {10, 20, 30} ______ {10, 20, 30, 40} (ii) {p, q, r} ______ {w, x, y, z}.',
        ta: 'சரியான கூற்றாக அமைய ⊂ அல்லது ⊄ என்ற பொருத்தமான குறியீட்டை நிரப்புக. (i) {10, 20, 30} ______ {10, 20, 30, 40} (ii) {p, q, r} ______ {w, x, y, z}.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Checking whether every element of the left set lies in the right set.'
      },
      steps: [
        step(
          'Quick Solution Plan: Check if every element of the first set is contained in the second set. Use ⊂ if all are contained, and ⊄ if at least one element is missing.',
          'விரைவுத் தீர்வு: முதல் கணத்தின் அனைத்து உறுப்புகளும் இரண்டாவது கணத்தில் உள்ளனவா எனப் பார்க்கவும். அனைத்தும் இருந்தால் ⊂ எனவும், ஒன்றேனும் இல்லையெனில் ⊄ எனவும் எழுதுக.',
          'X ⊂ Y iff every x ∈ X satisfies x ∈ Y',
          'X \\subset Y \\iff (\\forall x \\in X,\\ x \\in Y)'
        ),
        step(
          '(i) Each of 10, 20, and 30 belongs to {10, 20, 30, 40}, so {10, 20, 30} ⊂ {10, 20, 30, 40}.',
          '(i) 10, 20, 30 ஆகிய அனைத்து உறுப்புகளும் {10, 20, 30, 40}-இல் உள்ளதால் {10, 20, 30} ⊂ {10, 20, 30, 40}.',
          '{10, 20, 30} ⊂ {10, 20, 30, 40}',
          '\\{10, 20, 30\\} \\subset \\{10, 20, 30, 40\\}'
        ),
        step(
          '(ii) The element p belongs to {p, q, r} but not to {w, x, y, z}, so {p, q, r} ⊄ {w, x, y, z}.',
          '(ii) p என்ற உறுப்பு {p, q, r}-இல் உள்ளது ஆனால் {w, x, y, z}-இல் இல்லை; எனவே {p, q, r} ⊄ {w, x, y, z}.',
          '{p, q, r} ⊄ {w, x, y, z}',
          '\\{p, q, r\\} \\not\\subset \\{w, x, y, z\\}'
        ),
        step(
          'Understand Deeply — A single counterexample element (like p ∉ {w, x, y, z}) is enough to disprove a subset relation.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — உட்கணம் அல்ல என்பதைக் காட்ட, முதல் கணத்தில் இருந்து இரண்டாவது கணத்தில் இல்லாத ஒரே ஒரு உறுப்பைக் காட்டினாலே போதுமானது.',
          'p ∈ {p, q, r}, p ∉ {w, x, y, z}',
          'p \\in \\{p, q, r\\} \\text{ and } p \\notin \\{w, x, y, z\\} \\implies \\not\\subset'
        )
      ],
      answer: '(i) ⊂; (ii) ⊄.',
      answerTa: '(i) ⊂; (ii) ⊄.',
      answerLatex: '\\text{(i) } \\{10, 20, 30\\} \\subset \\{10, 20, 30, 40\\}, \\qquad \\text{(ii) } \\{p, q, r\\} \\not\\subset \\{w, x, y, z\\}'
    },

    // Example 1.7
    {
      n: 7,
      ref: makeRef(9, 15, 10, 16),
      title: {
        en: 'Listing All Subsets of a Two-Element Set',
        ta: 'இரு உறுப்புகள் கொண்ட கணத்தின் அனைத்து உட்கணங்கள்'
      },
      q: {
        en: 'Write all the subsets of A = {a, b}.',
        ta: 'A = {a, b} என்ற கணத்தின் அனைத்து உட்கணங்களையும் எழுதுக.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Systematic enumeration of subsets by size (0, 1, 2).'
      },
      steps: [
        step(
          'Quick Solution Plan: List subsets by size: 0 elements (empty set ∅), 1 element ({a}, {b}), and 2 elements ({a, b}). Since n(A) = 2, expect 2² = 4 subsets.',
          'விரைவுத் தீர்வு: உறுப்புகளின் எண்ணிக்கையின் அடிப்படையில் உட்கணங்களை எழுதுக: 0 உறுப்புகள் (∅), 1 உறுப்பு ({a}, {b}), 2 உறுப்புகள் ({a, b}). n(A) = 2 என்பதால் 2² = 4 உட்கணங்கள் கிடைக்கும்.',
          'n(A) = 2 ⇒ 2² = 4 subsets',
          'n(A) = 2 \\implies n[P(A)] = 2^2 = 4'
        ),
        step(
          'Write each subset clearly: the empty set ∅, the singleton sets {a} and {b}, and the set A = {a, b} itself.',
          'ஒவ்வொரு உட்கணத்தையும் எழுதுக: வெற்றுக் கணம் ∅, ஓருறுப்புக் கணங்கள் {a}, {b} மற்றும் அதே கணம் {a, b}.',
          'Subsets of A: ∅, {a}, {b}, {a, b}',
          '\\text{Subsets of } A = \\emptyset,\\ \\{a\\},\\ \\{b\\},\\ \\{a, b\\}'
        ),
        step(
          'Understand Deeply — Every set has at least two subsets when it is non-empty: the empty set ∅ and the set itself.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — வெற்றற்ற ஒவ்வொரு கணத்திற்கும் வெற்றுக் கணம் ∅ மற்றும் அதே கணம் ஆகிய இரண்டும் எப்போதும் உட்கணங்களாக இருக்கும்.',
          '∅ ⊂ A and A ⊂ A',
          '\\emptyset \\subset A \\quad \\text{and} \\quad A \\subset A'
        )
      ],
      answer: '∅, {a}, {b}, {a, b}.',
      answerTa: '∅, {a}, {b}, {a, b}.',
      answerLatex: '\\emptyset,\\ \\{a\\},\\ \\{b\\},\\ \\{a, b\\}'
    },

    // Example 1.8
    {
      n: 8,
      ref: makeRef(10, 16, 11, 17),
      title: {
        en: 'Verifying Disjoint Sets',
        ta: 'வெட்டாக் கணங்களைச் சரிபார்த்தல்'
      },
      q: {
        en: 'Verify whether A = {20, 22, 23, 24} and B = {25, 30, 40, 45} are disjoint sets.',
        ta: 'A = {20, 22, 23, 24} மற்றும் B = {25, 30, 40, 45} ஆகியவை வெட்டாக் கணங்களா எனச் சரிபார்க்கவும்.'
      },
      diagram: { kind: 'venn', example: '1.8' },
      difficulty: {
        level: 'easy',
        basis: 'Computing intersection A ∩ B and checking if it is empty.'
      },
      steps: [
        step(
          'Quick Solution Plan: Find the intersection A ∩ B. Two sets are disjoint if and only if they share no common elements (A ∩ B = ∅).',
          'விரைவுத் தீர்வு: A ∩ B காண்க. இரு கணங்களுக்குப் பொதுவான உறுப்புகள் எதுவுமில்லை எனில் (A ∩ B = ∅) அவை வெட்டாக் கணங்கள் ஆகும்.',
          'A and B are disjoint iff A ∩ B = ∅',
          'A \\text{ and } B \\text{ are disjoint} \\iff A \\cap B = \\emptyset'
        ),
        step(
          'Compare elements of A = {20, 22, 23, 24} and B = {25, 30, 40, 45}: no element appears in both sets.',
          'A = {20, 22, 23, 24} மற்றும் B = {25, 30, 40, 45} ஆகியவற்றின் உறுப்புகளை ஒப்பிடும்போது எந்த உறுப்பும் பொதுவாக இல்லை.',
          'A ∩ B = {20, 22, 23, 24} ∩ {25, 30, 40, 45} = { } = ∅',
          'A \\cap B = \\{20, 22, 23, 24\\} \\cap \\{25, 30, 40, 45\\} = \\emptyset'
        ),
        step(
          'Understand Deeply — Visually, disjoint sets are drawn as two separate circles that do not overlap because their intersection region is empty.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — வென்படத்தில் வெட்டாக் கணங்கள் ஒன்றோடொன்று இணையாத இரு தனித்தனி வட்டங்களாகக் குறிக்கப்படுகின்றன.',
          'A ∩ B = ∅ ⇒ A and B are disjoint sets',
          'A \\cap B = \\emptyset \\implies A \\text{ and } B \\text{ are disjoint sets}'
        )
      ],
      answer: 'Yes, A and B are disjoint sets because A ∩ B = ∅.',
      answerTa: 'ஆம், A ∩ B = ∅ என்பதால் A மற்றும் B ஆகியவை வெட்டாக் கணங்கள் ஆகும்.',
      answerLatex: 'A \\cap B = \\emptyset \\implies \\text{Yes, } A \\text{ and } B \\text{ are disjoint sets.}'
    },

    // Example 1.9
    {
      n: 9,
      ref: makeRef(11, 17, 12, 18),
      title: {
        en: 'Number of Subsets and Proper Subsets',
        ta: 'உட்கணங்கள் மற்றும் தகு உட்கணங்களின் எண்ணிக்கை'
      },
      q: {
        en: 'Find the number of subsets and the number of proper subsets of a set X = {a, b, c, x, y, z}.',
        ta: 'X = {a, b, c, x, y, z} என்ற கணத்தின் உட்கணங்களின் எண்ணிக்கையையும் தகு உட்கணங்களின் எண்ணிக்கையையும் காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Direct application of 2ⁿ and 2ⁿ − 1 formulas.'
      },
      steps: [
        step(
          'Quick Solution Plan: Find n(X) = 6, then apply n[P(X)] = 2ⁿ for the number of subsets and 2ⁿ − 1 for the number of proper subsets.',
          'விரைவுத் தீர்வு: n(X) = 6 எனக் கண்டறிந்து, உட்கணங்களின் எண்ணிக்கைக்கு 2ⁿ என்ற சூத்திரத்தையும் தகு உட்கணங்களின் எண்ணிக்கைக்கு 2ⁿ − 1 என்ற சூத்திரத்தையும் பயன்படுத்துக.',
          'n(X) = 6; subsets = 2ⁿ, proper subsets = 2ⁿ − 1',
          'n(X) = 6, \\qquad n[P(X)] = 2^n, \\qquad \\text{proper subsets} = 2^n - 1'
        ),
        step(
          'Substitute n = 6 into 2ⁿ to find the total number of subsets (cardinality of the power set).',
          'n = 6 என 2ⁿ-இல் பிரதியிட்டு மொத்த உட்கணங்களின் எண்ணிக்கையைக் காண்க.',
          'n[P(X)] = 2⁶ = 64',
          'n[P(X)] = 2^6 = 64'
        ),
        step(
          'Subtract 1 (for the set X itself, which is not a proper subset) to get the number of proper subsets.',
          'X என்ற அதே கணம் தகு உட்கணம் அல்ல என்பதால் 1-ஐக் கழித்து தகு உட்கணங்களின் எண்ணிக்கையைக் காண்க.',
          'Number of proper subsets = 2⁶ − 1 = 64 − 1 = 63',
          '\\text{Number of proper subsets} = 2^6 - 1 = 64 - 1 = 63'
        ),
        step(
          'Understand Deeply — Every subset of X is formed by independently choosing "in" or "out" for each of the 6 elements (2⁶ choices). Excluding the single choice where all 6 are "in" leaves 63 proper subsets.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — X-இன் 6 உறுப்புகளில் ஒவ்வொன்றையும் சேர்க்கலாமா வேண்டாமா என 2 வழிகளில் தேர்ந்தெடுக்கலாம் (2⁶ = 64). அனைத்து உறுப்புகளையும் சேர்க்கும் X என்ற ஒரு கணத்தைத் தவிர்த்தால் 63 தகு உட்கணங்கள் கிடைக்கும்.',
          'Subsets = 64, Proper subsets = 63',
          '\\text{Subsets} = 64, \\qquad \\text{Proper subsets} = 63'
        )
      ],
      answer: 'Number of subsets = 64; Number of proper subsets = 63.',
      answerTa: 'உட்கணங்களின் எண்ணிக்கை = 64; தகு உட்கணங்களின் எண்ணிக்கை = 63.',
      answerLatex: '\\text{Number of subsets} = 64, \\qquad \\text{Number of proper subsets} = 63'
    },

    // Example 1.10
    {
      n: 10,
      ref: makeRef(13, 19, 15, 21),
      title: {
        en: 'Complement of a Set',
        ta: 'கணத்தின் நிரப்பி'
      },
      q: {
        en: 'If U = {c, d, e, f, g, h, i, j} and A = {c, d, g, j}, find A′.',
        ta: 'U = {c, d, e, f, g, h, i, j} மற்றும் A = {c, d, g, j} எனில், A′ காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Removing elements of A from the universal set U.'
      },
      steps: [
        step(
          'Quick Solution Plan: The complement A′ consists of all elements in the universal set U that do not belong to A (i.e., U − A).',
          'விரைவுத் தீர்வு: நிரப்பிக் கணம் A′ என்பது அனைத்துக் கணம் U-இல் இருந்து கணம் A-இல் இல்லாத உறுப்புகளைக் கொண்டதாகும் (அதாவது U − A).',
          'A′ = U − A = {x : x ∈ U and x ∉ A}',
          'A\' = U - A = \\{x : x \\in U \\text{ and } x \\notin A\\}'
        ),
        step(
          'Remove {c, d, g, j} from {c, d, e, f, g, h, i, j}; the remaining elements are e, f, h, i.',
          '{c, d, e, f, g, h, i, j}-இல் இருந்து {c, d, g, j}-ஐ நீக்கினால் மீதமுள்ள உறுப்புகள் e, f, h, i ஆகும்.',
          'A′ = {e, f, h, i}',
          'A\' = \\{e, f, h, i\\}'
        ),
        step(
          'Understand Deeply — Together, A and A′ partition the universal set U: they share no elements and their union is all of U, so n(A) + n(A′) = n(U) = 4 + 4 = 8.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — A மற்றும் A′ ஆகிய இரண்டும் சேர்ந்து அனைத்துக் கணம் U-ஐ முழுமையாக்குகின்றன; எனவே n(A) + n(A′) = n(U) = 4 + 4 = 8.',
          'A ∪ A′ = U and A ∩ A′ = ∅',
          'A \\cup A\' = U \\quad \\text{and} \\quad A \\cap A\' = \\emptyset'
        )
      ],
      answer: 'A′ = {e, f, h, i}',
      answerTa: 'A′ = {e, f, h, i}',
      answerLatex: 'A\' = \\{e, f, h, i\\}'
    },

    // Example 1.11
    {
      n: 11,
      ref: makeRef(14, 20, 16, 22),
      title: {
        en: 'Union of Two Sets via Venn Diagram',
        ta: 'வென்படம் மூலம் இரு கணங்களின் சேர்ப்பு'
      },
      q: {
        en: 'If P = {m, n} and Q = {m, i, j}, then represent P and Q in Venn diagram and hence find P ∪ Q.',
        ta: 'P = {m, n} மற்றும் Q = {m, i, j} எனில், P மற்றும் Q ஆகியவற்றை வென்படத்தில் குறித்து அதன் மூலம் P ∪ Q காண்க.'
      },
      diagram: { kind: 'venn', example: '1.11' },
      difficulty: {
        level: 'easy',
        basis: 'Placing common and unique elements in two overlapping circles and taking their union.'
      },
      steps: [
        step(
          'Quick Solution Plan: Place the common element m in the overlapping region P ∩ Q, place n in P only and i, j in Q only, then combine all elements in P or Q.',
          'விரைவுத் தீர்வு: பொதுவான உறுப்பு m-ஐ P ∩ Q என்ற வெட்டும் பகுதியிலும், n-ஐ P-இல் மட்டும், i, j-ஐ Q-இல் மட்டும் குறித்து, அனைத்து உறுப்புகளையும் சேர்த்து P ∪ Q எழுதுக.',
          'P = {m, n}, Q = {m, i, j}; P ∩ Q = {m}',
          'P = \\{m, n\\}, \\quad Q = \\{m, i, j\\}, \\quad P \\cap Q = \\{m\\}'
        ),
        step(
          'From the Venn diagram, collect every element inside P or Q (counting the shared element m once).',
          'வென்படத்திலிருந்து P அல்லது Q-இல் உள்ள அனைத்து உறுப்புகளையும் (பொதுவான m-ஐ ஒருமுறை மட்டும்) சேர்த்து எழுதுக.',
          'P ∪ Q = {n, m, i, j}',
          'P \\cup Q = \\{m, n, i, j\\}'
        ),
        step(
          'Understand Deeply — Placing m in the overlap prevents double-counting: n(P ∪ Q) = 4, even though n(P) + n(Q) = 2 + 3 = 5.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பொதுவான m-ஐ நடுப்பகுதியில் வைப்பதால் அது இருமுறை எண்ணப்படுவது தவிர்க்கப்படுகிறது; இதனால் n(P ∪ Q) = 4 ஆகிறது.',
          'n(P ∪ Q) = n(P) + n(Q) − n(P ∩ Q) = 2 + 3 − 1 = 4',
          'n(P \\cup Q) = 2 + 3 - 1 = 4'
        )
      ],
      answer: 'P ∪ Q = {m, n, i, j}',
      answerTa: 'P ∪ Q = {m, n, i, j}',
      answerLatex: 'P \\cup Q = \\{m, n, i, j\\}'
    },

    // Example 1.12
    {
      n: 12,
      ref: makeRef(15, 21, 17, 23),
      title: {
        en: 'Intersection of Sets Given in Set-Builder Form',
        ta: 'கணக்கட்டமைப்பு முறையிலுள்ள கணங்களின் வெட்டு'
      },
      q: {
        en: 'Let A = {x : x is an even natural number and 1 < x ≤ 12} and B = {x : x is a multiple of 3, x ∈ ℕ and x ≤ 12} be two sets. Find A ∩ B.',
        ta: 'A = {x : x என்பது ஓர் இரட்டை இயல் எண் மற்றும் 1 < x ≤ 12} மற்றும் B = {x : x என்பது 3-இன் மடங்கு, x ∈ ℕ மற்றும் x ≤ 12} எனில், A ∩ B காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Converting two set-builder sets to roster form and finding common elements.'
      },
      steps: [
        step(
          'Quick Solution Plan: Write A and B in roster form, then pick the elements that appear in both sets.',
          'விரைவுத் தீர்வு: A மற்றும் B ஆகியவற்றைப் பட்டியல் முறையில் எழுதி, இரண்டிலும் பொதுவாக உள்ள உறுப்புகளைத் தேர்ந்தெடுக்கவும்.',
          'A ∩ B = {x : x ∈ A and x ∈ B}',
          'A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}'
        ),
        step(
          'List A (even natural numbers from 2 to 12) and B (multiples of 3 up to 12).',
          'A (2 முதல் 12 வரையிலான இரட்டை இயல் எண்கள்) மற்றும் B (12 வரையிலான 3-இன் மடங்குகள்) ஆகியவற்றை எழுதுக.',
          'A = {2, 4, 6, 8, 10, 12}, B = {3, 6, 9, 12}',
          '\\begin{aligned} A &= \\{2, 4, 6, 8, 10, 12\\} \\\\ B &= \\{3, 6, 9, 12\\} \\end{aligned}'
        ),
        step(
          'Identify the common elements in A and B: 6 and 12 (the multiples of 6 up to 12).',
          'A மற்றும் B ஆகிய இரண்டிலும் உள்ள பொதுவான உறுப்புகள் 6 மற்றும் 12 ஆகும்.',
          'A ∩ B = {6, 12}',
          'A \\cap B = \\{6, 12\\}'
        ),
        step(
          'Understand Deeply — Numbers that are both even (divisible by 2) and multiples of 3 are precisely the multiples of lcm(2, 3) = 6.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரட்டை எண்ணாகவும் (2-ஆல் வகுபடும்) 3-இன் மடங்காகவும் உள்ள எண்கள் மீ.பொ.ம(2, 3) = 6-இன் மடங்குகளாகவே இருக்கும்.',
          'A ∩ B = {6, 12}',
          'A \\cap B = \\{6, 12\\}'
        )
      ],
      answer: 'A ∩ B = {6, 12}',
      answerTa: 'A ∩ B = {6, 12}',
      answerLatex: 'A \\cap B = \\{6, 12\\}'
    },

    // Example 1.13
    {
      n: 13,
      ref: makeRef(15, 21, 17, 23),
      title: {
        en: 'Intersection with the Empty Set',
        ta: 'வெற்றுக் கணத்துடன் வெட்டு'
      },
      q: {
        en: 'If A = {2, 3} and C = { }, find A ∩ C.',
        ta: 'A = {2, 3} மற்றும் C = { } எனில், A ∩ C காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Identity law A ∩ ∅ = ∅.'
      },
      steps: [
        step(
          'Quick Solution Plan: Look for elements common to A and the empty set C = { }. Since C has no elements, no element can be in both.',
          'விரைவுத் தீர்வு: A மற்றும் வெற்றுக் கணம் C = { } ஆகியவற்றிற்குப் பொதுவான உறுப்புகள் உள்ளனவா எனப் பார்க்கவும். C-இல் உறுப்புகளே இல்லாததால் பொதுவான உறுப்புகள் இருக்காது.',
          'A = {2, 3}, C = { } = ∅',
          'A = \\{2, 3\\}, \\qquad C = \\{\\ \\} = \\emptyset'
        ),
        step(
          'There is no common element between A and C, so their intersection is the empty set.',
          'A மற்றும் C-க்கு இடையே பொதுவான உறுப்பு எதுவுமில்லை; எனவே அவற்றின் வெட்டு வெற்றுக் கணமாகும்.',
          'A ∩ C = { } = ∅',
          'A \\cap C = \\{\\ \\} = \\emptyset'
        ),
        step(
          'Understand Deeply — For any set A, A ∩ ∅ = ∅: intersecting with the empty set always collapses to the empty set.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — எந்த ஒரு கணம் A-க்கும் A ∩ ∅ = ∅ ஆகும்; வெற்றுக் கணத்துடன் வெட்டு எடுத்தால் எப்போதும் வெற்றுக் கணமே கிடைக்கும்.',
          'A ∩ ∅ = ∅',
          'A \\cap \\emptyset = \\emptyset'
        )
      ],
      answer: 'A ∩ C = { } (or ∅)',
      answerTa: 'A ∩ C = { } (அல்லது ∅)',
      answerLatex: 'A \\cap C = \\emptyset'
    },

    // Example 1.14
    {
      n: 14,
      ref: makeRef(16, 22, 18, 24),
      title: {
        en: 'Difference of Two Sets A − B and B − A',
        ta: 'இரு கணங்களின் வித்தியாசம் A − B மற்றும் B − A'
      },
      q: {
        en: 'If A = {−3, −2, 1, 4} and B = {0, 1, 2, 4}, find (i) A − B (ii) B − A.',
        ta: 'A = {−3, −2, 1, 4} மற்றும் B = {0, 1, 2, 4} எனில், (i) A − B (ii) B − A ஆகியவற்றைக் காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Removing common elements from each set to compute set differences.'
      },
      steps: [
        step(
          'Quick Solution Plan: For A − B, keep elements of A that are not in B; for B − A, keep elements of B that are not in A.',
          'விரைவுத் தீர்வு: A − B காண, A-இல் இருந்து B-இல் உள்ள உறுப்புகளை நீக்கவும்; B − A காண, B-இல் இருந்து A-இல் உள்ள உறுப்புகளை நீக்கவும்.',
          'A − B = {x ∈ A : x ∉ B}, B − A = {x ∈ B : x ∉ A}',
          'A - B = \\{x \\in A : x \\notin B\\}, \\qquad B - A = \\{x \\in B : x \\notin A\\}'
        ),
        step(
          '(i) Common elements are 1 and 4. Removing 1 and 4 from A = {−3, −2, 1, 4} leaves {−3, −2}.',
          '(i) பொதுவான உறுப்புகள் 1 மற்றும் 4. A = {−3, −2, 1, 4}-இல் இருந்து 1, 4-ஐ நீக்கினால் {−3, −2} கிடைக்கும்.',
          'A − B = {−3, −2, 1, 4} − {0, 1, 2, 4} = {−3, −2}',
          'A - B = \\{-3, -2, 1, 4\\} - \\{0, 1, 2, 4\\} = \\{-3, -2\\}'
        ),
        step(
          '(ii) Removing 1 and 4 from B = {0, 1, 2, 4} leaves {0, 2}.',
          '(ii) B = {0, 1, 2, 4}-இல் இருந்து 1, 4-ஐ நீக்கினால் {0, 2} கிடைக்கும்.',
          'B − A = {0, 1, 2, 4} − {−3, −2, 1, 4} = {0, 2}',
          'B - A = \\{0, 1, 2, 4\\} - \\{-3, -2, 1, 4\\} = \\{0, 2\\}'
        ),
        step(
          'Understand Deeply — Set difference is not commutative: A − B and B − A are disjoint sets, and here A − B ≠ B − A.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கணங்களின் வித்தியாசம் பரிமாற்றுப் பண்பு கொண்டதல்ல: பொதுவாக A − B ≠ B − A, மேலும் இவை இரண்டும் வெட்டாக் கணங்களாகும்.',
          'A − B ≠ B − A',
          'A - B \\neq B - A'
        )
      ],
      answer: '(i) A − B = {−3, −2}; (ii) B − A = {0, 2}.',
      answerTa: '(i) A − B = {−3, −2}; (ii) B − A = {0, 2}.',
      answerLatex: '\\text{(i) } A - B = \\{-3, -2\\}, \\qquad \\text{(ii) } B - A = \\{0, 2\\}'
    },

    // Example 1.15
    {
      n: 15,
      ref: makeRef(16, 22, 19, 25),
      title: {
        en: 'Symmetric Difference A Δ B',
        ta: 'கணங்களின் சமச்சீர் வித்தியாசம் A Δ B'
      },
      q: {
        en: 'If A = {6, 7, 8, 9} and B = {8, 10, 12}, find A Δ B.',
        ta: 'A = {6, 7, 8, 9} மற்றும் B = {8, 10, 12} எனில், A Δ B காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Computing A − B, B − A, and their union (A − B) ∪ (B − A).'
      },
      steps: [
        step(
          'Quick Solution Plan: Use A Δ B = (A − B) ∪ (B − A): find elements only in A, elements only in B, and take their union.',
          'விரைவுத் தீர்வு: A Δ B = (A − B) ∪ (B − A) என்ற சூத்திரத்தைப் பயன்படுத்தி, A-இல் மட்டும் உள்ள உறுப்புகளையும் B-இல் மட்டும் உள்ள உறுப்புகளையும் சேர்த்து எழுதுக.',
          'A Δ B = (A − B) ∪ (B − A)',
          'A \\triangle B = (A - B) \\cup (B - A)'
        ),
        step(
          'The only common element is 8. Find A − B and B − A.',
          'பொதுவான உறுப்பு 8 மட்டுமே. எனவே A − B மற்றும் B − A ஆகியவற்றைக் காண்க.',
          'A − B = {6, 7, 9}, B − A = {10, 12}',
          'A - B = \\{6, 7, 9\\}, \\qquad B - A = \\{10, 12\\}'
        ),
        step(
          'Take the union of A − B and B − A to form A Δ B.',
          'A − B மற்றும் B − A ஆகியவற்றின் சேர்ப்பைக் கண்டு A Δ B பெறுக.',
          'A Δ B = {6, 7, 9} ∪ {10, 12} = {6, 7, 9, 10, 12}',
          'A \\triangle B = \\{6, 7, 9\\} \\cup \\{10, 12\\} = \\{6, 7, 9, 10, 12\\}'
        ),
        step(
          'Understand Deeply — Equivalently, A Δ B = (A ∪ B) − (A ∩ B): it collects all elements belonging to A or B, except those in the overlap {8}.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — A Δ B = (A ∪ B) − (A ∩ B) எனவும் கூறலாம்; அதாவது பொதுவான உறுப்பு {8}-ஐத் தவிர A அல்லது B-இல் உள்ள அனைத்து உறுப்புகளையும் கொண்ட கணம்.',
          'A Δ B = (A ∪ B) − (A ∩ B) = {6, 7, 9, 10, 12}',
          'A \\triangle B = (A \\cup B) - (A \\cap B) = \\{6, 7, 9, 10, 12\\}'
        )
      ],
      answer: 'A Δ B = {6, 7, 9, 10, 12}',
      answerTa: 'A Δ B = {6, 7, 9, 10, 12}',
      answerLatex: 'A \\triangle B = \\{6, 7, 9, 10, 12\\}'
    },

    // Example 1.16
    {
      n: 16,
      ref: makeRef(17, 23, 19, 25),
      title: {
        en: 'Representing A Δ B through Venn Diagrams',
        ta: 'வென்படம் மூலம் A Δ B-ஐக் குறித்தல்'
      },
      q: {
        en: 'Represent A Δ B through Venn diagram.',
        ta: 'வென்படம் மூலம் A Δ B-ஐக் குறிக்கவும்.'
      },
      diagram: { kind: 'venn', example: '1.16' },
      difficulty: {
        level: 'easy',
        basis: 'Shading A − B, B − A, and their union (A − B) ∪ (B − A).'
      },
      steps: [
        step(
          'Quick Solution Plan: Recall A Δ B = (A − B) ∪ (B − A). Shade A − B (left crescent), B − A (right crescent), and combine both shaded regions.',
          'விரைவுத் தீர்வு: A Δ B = (A − B) ∪ (B − A). முதலில் A − B பகுதியையும், அடுத்து B − A பகுதியையும் நிழலிட்டு, இரண்டின் சேர்ப்பாக இரு பிறைப் பகுதிகளையும் சேர்த்து நிழலிடுக.',
          'A Δ B = (A − B) ∪ (B − A)',
          'A \\triangle B = (A - B) \\cup (B - A)'
        ),
        step(
          'In the first diagram, shade A − B (the part of A outside B). In the second, shade B − A (the part of B outside A).',
          'முதல் படத்தில் A − B (B-க்கு வெளியே உள்ள A பகுதி) நிழலிடப்படுகிறது. இரண்டாவது படத்தில் B − A (A-க்கு வெளியே உள்ள B பகுதி) நிழலிடப்படுகிறது.',
          'A − B = A ∩ B′, B − A = B ∩ A′',
          'A - B = A \\cap B\', \\qquad B - A = B \\cap A\''
        ),
        step(
          'Understand Deeply — Combining both crescents shades everything in A ∪ B except the central intersection A ∩ B, illustrating A Δ B = (A ∪ B) − (A ∩ B).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு பகுதிகளையும் சேர்க்கும்போது நடுவிலுள்ள வெட்டுப் பகுதி A ∩ B தவிர A ∪ B முழுவதும் நிழலிடப்படுகிறது; இது A Δ B = (A ∪ B) − (A ∩ B) என்பதைக் காட்டுகிறது.',
          'A Δ B = (A ∪ B) − (A ∩ B)',
          'A \\triangle B = (A \\cup B) - (A \\cap B)'
        )
      ],
      answer: 'A Δ B is represented by shading both crescent regions A − B and B − A (all of A ∪ B except A ∩ B).',
      answerTa: 'A − B மற்றும் B − A ஆகிய இரு பிறைப் பகுதிகளையும் நிழலிடுவதன் மூலம் (A ∩ B தவிர A ∪ B முழுவதும்) A Δ B வென்படத்தில் குறிக்கப்படுகிறது.',
      answerLatex: 'A \\triangle B = (A - B) \\cup (B - A)'
    },

    // Example 1.17
    {
      n: 17,
      ref: makeRef(17, 23, 19, 25),
      title: {
        en: 'Reading Set Operations from a Venn Diagram',
        ta: 'வென்படத்திலிருந்து கணச் செயல்களின் உறுப்புகளை எழுதுதல்'
      },
      q: {
        en: 'From the given Venn diagram, write the elements of (i) A (ii) B (iii) A − B (iv) B − A (v) A′ (vi) B′ (vii) U.',
        ta: 'கொடுக்கப்பட்ட வென்படத்திலிருந்து பின்வரும் கணங்களின் உறுப்புகளை எழுதுக: (i) A (ii) B (iii) A − B (iv) B − A (v) A′ (vi) B′ (vii) U.'
      },
      diagram: { kind: 'venn', example: '1.17' },
      difficulty: {
        level: 'easy',
        basis: 'Reading elements from labeled regions of a two-set Venn diagram.'
      },
      steps: [
        step(
          'Quick Solution Plan: Read the elements in each region of the Venn diagram: A-only {a, i, u}, overlap A ∩ B = {e, o}, B-only {b, c}, and outside both {d, g}.',
          'விரைவுத் தீர்வு: வென்படத்தின் ஒவ்வொரு பகுதியிலிருந்தும் உறுப்புகளைப் படிக்கவும்: A-இல் மட்டும் {a, i, u}, பொதுப்பகுதி A ∩ B = {e, o}, B-இல் மட்டும் {b, c}, வெளியே {d, g}.',
          'A − B = {a, i, u}, A ∩ B = {e, o}, B − A = {b, c}, (A ∪ B)′ = {d, g}',
          'A - B = \\{a, i, u\\}, \\quad A \\cap B = \\{e, o\\}, \\quad B - A = \\{b, c\\}, \\quad (A \\cup B)\' = \\{d, g\\}'
        ),
        step(
          'Write (i) A, (ii) B, (iii) A − B, and (iv) B − A by combining or selecting the appropriate circle regions.',
          'வட்டப் பகுதிகளிலிருந்து (i) A, (ii) B, (iii) A − B, (iv) B − A ஆகியவற்றை எழுதுக.',
          'A = {a, e, i, o, u}; B = {b, c, e, o}; A − B = {a, i, u}; B − A = {b, c}',
          '\\begin{aligned} \\text{(i) } A &= \\{a, e, i, o, u\\} & \\text{(ii) } B &= \\{b, c, e, o\\} \\\\ \\text{(iii) } A - B &= \\{a, i, u\\} & \\text{(iv) } B - A &= \\{b, c\\} \\end{aligned}'
        ),
        step(
          'Write (v) A′ (everything in U outside A), (vi) B′ (everything in U outside B), and (vii) U (all elements in the rectangle).',
          'செவ்வகத்திற்குள் உள்ள அனைத்து உறுப்புகளையும் பயன்படுத்தி (v) A′, (vi) B′, (vii) U ஆகியவற்றை எழுதுக.',
          'A′ = {b, c, d, g}; B′ = {a, d, g, i, u}; U = {a, b, c, d, e, g, i, o, u}',
          '\\begin{aligned} \\text{(v) } A\' &= \\{b, c, d, g\\} \\\\ \\text{(vi) } B\' &= \\{a, d, g, i, u\\} \\\\ \\text{(vii) } U &= \\{a, b, c, d, e, g, i, o, u\\} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Notice that U splits into four disjoint regions: A − B, A ∩ B, B − A, and (A ∪ B)′; every element of U lies in exactly one of these four regions.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — அனைத்துக் கணம் U என்பது A − B, A ∩ B, B − A மற்றும் (A ∪ B)′ ஆகிய நான்கு வெட்டாப் பகுதிகளாகப் பிரிக்கப்படுகிறது.',
          '3 + 2 + 2 + 2 = 9 = n(U)',
          'n(A - B) + n(A \\cap B) + n(B - A) + n((A \\cup B)\') = 3 + 2 + 2 + 2 = 9 = n(U)'
        )
      ],
      answer: '(i) A = {a, e, i, o, u}; (ii) B = {b, c, e, o}; (iii) A − B = {a, i, u}; (iv) B − A = {b, c}; (v) A′ = {b, c, d, g}; (vi) B′ = {a, d, g, i, u}; (vii) U = {a, b, c, d, e, g, i, o, u}.',
      answerTa: '(i) A = {a, e, i, o, u}; (ii) B = {b, c, e, o}; (iii) A − B = {a, i, u}; (iv) B − A = {b, c}; (v) A′ = {b, c, d, g}; (vi) B′ = {a, d, g, i, u}; (vii) U = {a, b, c, d, e, g, i, o, u}.',
      answerLatex: '\\begin{aligned} A &= \\{a, e, i, o, u\\}, \\quad B = \\{b, c, e, o\\}, \\quad A - B = \\{a, i, u\\}, \\quad B - A = \\{b, c\\} \\\\ A\' &= \\{b, c, d, g\\}, \\quad B\' = \\{a, d, g, i, u\\}, \\quad U = \\{a, b, c, d, e, g, i, o, u\\} \\end{aligned}'
    },

    // Example 1.18
    {
      n: 18,
      ref: makeRef(17, 23, 20, 26),
      title: {
        en: 'Shading Complement Regions in Venn Diagrams',
        ta: 'வென்படங்களில் நிரப்பிக் கணங்களை நிழலிடுதல்'
      },
      q: {
        en: 'Draw Venn diagram and shade the region representing the following sets: (i) A′ (ii) (A − B)′ (iii) (A ∪ B)′.',
        ta: 'பின்வரும் கணங்களைக் குறிக்கும் பகுதிகளை வென்படம் வரைந்து நிழலிடுக: (i) A′ (ii) (A − B)′ (iii) (A ∪ B)′.'
      },
      diagram: { kind: 'venn', example: '1.18' },
      difficulty: {
        level: 'easy',
        basis: 'Shading complements of A, A − B, and A ∪ B inside U.'
      },
      steps: [
        step(
          'Quick Solution Plan: For any set X, X′ is everything inside the universal rectangle U that lies outside X.',
          'விரைவுத் தீர்வு: எந்தவொரு கணம் X-க்கும், அதன் நிரப்பி X′ என்பது அனைத்துக் கணம் U-இன் செவ்வகத்திற்குள் X-க்கு வெளியே உள்ள பகுதியாகும்.',
          'X′ = U − X',
          'X\' = U - X'
        ),
        step(
          '(i) A′: Shade the entire rectangle U except circle A (includes B − A and the outer region).',
          '(i) A′: வட்டம் A தவிர அனைத்துக் கணம் U-இன் மீதமுள்ள பகுதி முழுவதையும் நிழலிடுக.',
          'A′ = U − A',
          'A\' = U - A'
        ),
        step(
          '(ii) (A − B)′: Shade everything in U except the crescent A − B (so B and the outer region are shaded).',
          '(ii) (A − B)′: A − B என்ற பிறைப் பகுதியைத் தவிர U-இல் உள்ள மற்ற அனைத்துப் பகுதிகளையும் நிழலிடுக.',
          '(A − B)′ = U − (A − B) = A′ ∪ B',
          '(A - B)\' = U - (A - B) = A\' \\cup B'
        ),
        step(
          '(iii) (A ∪ B)′: Shade only the region of U outside both circles A and B.',
          '(iii) (A ∪ B)′: A மற்றும் B ஆகிய இரு வட்டங்களுக்கும் வெளியே உள்ள U-இன் பகுதியை மட்டும் நிழலிடுக.',
          '(A ∪ B)′ = U − (A ∪ B)',
          '(A \\cup B)\' = U - (A \\cup B)'
        ),
        step(
          'Understand Deeply — Notice the contrast: (A − B)′ leaves out only A − B, while (A ∪ B)′ leaves out both A and B completely.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (A − B)′ என்பது A − B-ஐ மட்டும் விட்டுவிடுகிறது; ஆனால் (A ∪ B)′ என்பது A மற்றும் B ஆகிய இரண்டையுமே முழுமையாக விட்டுவிடுகிறது.',
          '(A ∪ B)′ ⊂ (A − B)′',
          '(A \\cup B)\' \\subset (A - B)\''
        )
      ],
      answer: '(i) A′ shades all of U outside A; (ii) (A − B)′ shades all of U outside A − B; (iii) (A ∪ B)′ shades all of U outside A ∪ B.',
      answerTa: '(i) A′: A-க்கு வெளியே உள்ள U பகுதி; (ii) (A − B)′: A − B-க்கு வெளியே உள்ள U பகுதி; (iii) (A ∪ B)′: A ∪ B-க்கு வெளியே உள்ள U பகுதி.',
      answerLatex: '\\text{(i) } A\' = U - A, \\quad \\text{(ii) } (A - B)\' = U - (A - B), \\quad \\text{(iii) } (A \\cup B)\' = U - (A \\cup B)'
    },

    // Example 1.19
    {
      n: 19,
      ref: makeRef(20, 26, 22, 28),
      title: {
        en: 'Commutative Property of Union and Intersection',
        ta: 'சேர்ப்பு மற்றும் வெட்டின் பரிமாற்றுப் பண்பு'
      },
      q: {
        en: 'If A = {b, e, f, g} and B = {c, e, g, h}, then verify the commutative property of (i) union of sets (ii) intersection of sets.',
        ta: 'A = {b, e, f, g} மற்றும் B = {c, e, g, h} எனில், கணங்களின் (i) சேர்ப்பு (ii) வெட்டு ஆகியவற்றின் பரிமாற்றுப் பண்புகளைச் சரிபார்க்கவும்.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Computing A ∪ B, B ∪ A, A ∩ B, and B ∩ A explicitly.'
      },
      steps: [
        step(
          'Quick Solution Plan: Compute A ∪ B and B ∪ A separately to verify A ∪ B = B ∪ A; then compute A ∩ B and B ∩ A separately to verify A ∩ B = B ∩ A.',
          'விரைவுத் தீர்வு: A ∪ B மற்றும் B ∪ A ஆகியவற்றைத் தனித்தனியாகக் கண்டு அவை சமம் எனவும், A ∩ B மற்றும் B ∩ A ஆகியவற்றைத் தனித்தனியாகக் கண்டு அவை சமம் எனவும் காட்டுக.',
          'A = {b, e, f, g}, B = {c, e, g, h}',
          'A = \\{b, e, f, g\\}, \\qquad B = \\{c, e, g, h\\}'
        ),
        step(
          '(i) Compute A ∪ B and B ∪ A. Both sets contain the exact same six elements {b, c, e, f, g, h}.',
          '(i) A ∪ B மற்றும் B ∪ A காண்க. இரண்டிலும் {b, c, e, f, g, h} என்ற அதே ஆறு உறுப்புகள் உள்ளன.',
          'A ∪ B = {b, c, e, f, g, h}; B ∪ A = {b, c, e, f, g, h} ⇒ A ∪ B = B ∪ A',
          '\\begin{aligned} A \\cup B &= \\{b, c, e, f, g, h\\} \\quad \\text{--- (1)} \\\\ B \\cup A &= \\{b, c, e, f, g, h\\} \\quad \\text{--- (2)} \\\\ \\therefore A \\cup B &= B \\cup A \\end{aligned}'
        ),
        step(
          '(ii) Compute A ∩ B and B ∩ A. Both sets contain the exact same two common elements {e, g}.',
          '(ii) A ∩ B மற்றும் B ∩ A காண்க. இரண்டிலும் {e, g} என்ற அதே இரு பொதுவான உறுப்புகள் உள்ளன.',
          'A ∩ B = {e, g}; B ∩ A = {e, g} ⇒ A ∩ B = B ∩ A',
          '\\begin{aligned} A \\cap B &= \\{e, g\\} \\quad \\text{--- (3)} \\\\ B \\cap A &= \\{e, g\\} \\quad \\text{--- (4)} \\\\ \\therefore A \\cap B &= B \\cap A \\end{aligned}'
        ),
        step(
          'Understand Deeply — Union ("or") and intersection ("and") are symmetric logical conditions, so swapping A and B never changes the resulting set.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சேர்ப்பு ("அல்லது") மற்றும் வெட்டு ("மற்றும்") ஆகியவை சமச்சீரான நிபந்தனைகள் என்பதால் A மற்றும் B-ஐ இடமாற்றினாலும் விடை மாறாது.',
          'A ∪ B = B ∪ A and A ∩ B = B ∩ A',
          'A \\cup B = B \\cup A \\quad \\text{and} \\quad A \\cap B = B \\cap A'
        )
      ],
      answer: 'Verified: (i) A ∪ B = B ∪ A = {b, c, e, f, g, h}; (ii) A ∩ B = B ∩ A = {e, g}.',
      answerTa: 'சரிபார்க்கப்பட்டது: (i) A ∪ B = B ∪ A = {b, c, e, f, g, h}; (ii) A ∩ B = B ∩ A = {e, g}.',
      answerLatex: '\\text{(i) } A \\cup B = B \\cup A = \\{b, c, e, f, g, h\\}, \\qquad \\text{(ii) } A \\cap B = B \\cap A = \\{e, g\\}'
    },

    // Example 1.20
    {
      n: 20,
      ref: makeRef(21, 27, 24, 30),
      title: {
        en: 'Associative Property of Intersection of Sets',
        ta: 'கணங்களின் வெட்டின் சேர்ப்புப் பண்பு'
      },
      q: {
        en: 'If A = {−1/2, 0, 1/4, 3/4, 2}, B = {0, 1/4, 3/4, 2, 5/2} and C = {−1/2, 1/4, 1, 2, 5/2}, then verify A ∩ (B ∩ C) = (A ∩ B) ∩ C.',
        ta: 'A = {−1/2, 0, 1/4, 3/4, 2}, B = {0, 1/4, 3/4, 2, 5/2} மற்றும் C = {−1/2, 1/4, 1, 2, 5/2} எனில், A ∩ (B ∩ C) = (A ∩ B) ∩ C என்பதைச் சரிபார்க்கவும்.'
      },
      questionMath: {
        en: {
          latex: 'A = \\left\\{-\\dfrac{1}{2},\\ 0,\\ \\dfrac{1}{4},\\ \\dfrac{3}{4},\\ 2\\right\\},\\quad B = \\left\\{0,\\ \\dfrac{1}{4},\\ \\dfrac{3}{4},\\ 2,\\ \\dfrac{5}{2}\\right\\},\\quad C = \\left\\{-\\dfrac{1}{2},\\ \\dfrac{1}{4},\\ 1,\\ 2,\\ \\dfrac{5}{2}\\right\\}',
          display: true,
          fallback: 'A = {-1/2, 0, 1/4, 3/4, 2}, B = {0, 1/4, 3/4, 2, 5/2}, C = {-1/2, 1/4, 1, 2, 5/2}'
        },
        ta: {
          latex: 'A = \\left\\{-\\dfrac{1}{2},\\ 0,\\ \\dfrac{1}{4},\\ \\dfrac{3}{4},\\ 2\\right\\},\\quad B = \\left\\{0,\\ \\dfrac{1}{4},\\ \\dfrac{3}{4},\\ 2,\\ \\dfrac{5}{2}\\right\\},\\quad C = \\left\\{-\\dfrac{1}{2},\\ \\dfrac{1}{4},\\ 1,\\ 2,\\ \\dfrac{5}{2}\\right\\}',
          display: true,
          fallback: 'A = {-1/2, 0, 1/4, 3/4, 2}, B = {0, 1/4, 3/4, 2, 5/2}, C = {-1/2, 1/4, 1, 2, 5/2}'
        }
      },
      difficulty: {
        level: 'easy',
        basis: 'Computing two-stage intersections with rational elements in both groupings.'
      },
      steps: [
        step(
          'Quick Solution Plan: Evaluate the left-hand side A ∩ (B ∩ C) by finding B ∩ C first, then evaluate the right-hand side (A ∩ B) ∩ C by finding A ∩ B first, and compare.',
          'விரைவுத் தீர்வு: இடப்பக்கம் A ∩ (B ∩ C)-க்கு முதலில் B ∩ C காண்க; வலப்பக்கம் (A ∩ B) ∩ C-க்கு முதலில் A ∩ B காண்க; பின்னர் இரண்டையும் ஒப்பிடுக.',
          'Verify A ∩ (B ∩ C) = (A ∩ B) ∩ C',
          'A \\cap (B \\cap C) = (A \\cap B) \\cap C'
        ),
        step(
          'Left-hand side: First find B ∩ C = {1/4, 2, 5/2}, then intersect with A to keep elements in all three.',
          'இடப்பக்கம்: முதலில் B ∩ C = {1/4, 2, 5/2} எனக் கண்டு, அதனை A-உடன் வெட்டுக.',
          'B ∩ C = {1/4, 2, 5/2}; A ∩ (B ∩ C) = {1/4, 2}',
          '\\begin{aligned} B \\cap C &= \\left\\{\\dfrac{1}{4},\\ 2,\\ \\dfrac{5}{2}\\right\\} \\\\ A \\cap (B \\cap C) &= \\left\\{\\dfrac{1}{4},\\ 2\\right\\} \\quad \\text{--- (1)} \\end{aligned}'
        ),
        step(
          'Right-hand side: First find A ∩ B = {0, 1/4, 3/4, 2}, then intersect with C.',
          'வலப்பக்கம்: முதலில் A ∩ B = {0, 1/4, 3/4, 2} எனக் கண்டு, அதனை C-உடன் வெட்டுக.',
          'A ∩ B = {0, 1/4, 3/4, 2}; (A ∩ B) ∩ C = {1/4, 2}',
          '\\begin{aligned} A \\cap B &= \\left\\{0,\\ \\dfrac{1}{4},\\ \\dfrac{3}{4},\\ 2\\right\\} \\\\ (A \\cap B) \\cap C &= \\left\\{\\dfrac{1}{4},\\ 2\\right\\} \\quad \\text{--- (2)} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Both groupings isolate the exact elements common to all three sets A, B, and C, so A ∩ (B ∩ C) = (A ∩ B) ∩ C.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு வரிசைகளிலும் A, B, C ஆகிய மூன்று கணங்களுக்கும் பொதுவான உறுப்புகளே கிடைக்கின்றன; எனவே A ∩ (B ∩ C) = (A ∩ B) ∩ C.',
          'From (1) and (2), A ∩ (B ∩ C) = (A ∩ B) ∩ C = {1/4, 2}',
          'A \\cap (B \\cap C) = (A \\cap B) \\cap C = \\left\\{\\dfrac{1}{4},\\ 2\\right\\}'
        )
      ],
      answer: 'Verified: A ∩ (B ∩ C) = (A ∩ B) ∩ C = {1/4, 2}.',
      answerTa: 'சரிபார்க்கப்பட்டது: A ∩ (B ∩ C) = (A ∩ B) ∩ C = {1/4, 2}.',
      answerLatex: 'A \\cap (B \\cap C) = (A \\cap B) \\cap C = \\left\\{\\dfrac{1}{4},\\ 2\\right\\}'
    },

    // Example 1.21
    {
      n: 21,
      ref: makeRef(23, 29, 25, 31),
      title: {
        en: 'Distributive Property of Union over Intersection',
        ta: 'வெட்டின் மீதான சேர்ப்பின் பங்கீட்டுப் பண்பு'
      },
      q: {
        en: 'If A = {0, 2, 4, 6, 8}, B = {x : x is a prime number and x < 11} and C = {x : x ∈ ℕ and 5 ≤ x < 9}, then verify A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C).',
        ta: 'A = {0, 2, 4, 6, 8}, B = {x : x என்பது ஒரு பகா எண் மற்றும் x < 11} மற்றும் C = {x : x ∈ ℕ மற்றும் 5 ≤ x < 9} எனில், A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) என்பதைச் சரிபார்க்கவும்.'
      },
      difficulty: {
        level: 'medium',
        basis: 'Converting B and C to roster form and verifying distributivity across both sides.'
      },
      steps: [
        step(
          'Quick Solution Plan: Write B (primes < 11) and C (natural numbers 5 ≤ x < 9) in roster form, then compute LHS = A ∪ (B ∩ C) and RHS = (A ∪ B) ∩ (A ∪ C).',
          'விரைவுத் தீர்வு: B மற்றும் C ஆகியவற்றைப் பட்டியல் முறையில் எழுதி, இடப்பக்கம் A ∪ (B ∩ C) மற்றும் வலப்பக்கம் (A ∪ B) ∩ (A ∪ C) ஆகியவற்றைக் கண்டு ஒப்பிடுக.',
          'A = {0, 2, 4, 6, 8}, B = {2, 3, 5, 7}, C = {5, 6, 7, 8}',
          '\\begin{aligned} A &= \\{0, 2, 4, 6, 8\\} \\\\ B &= \\{2, 3, 5, 7\\} \\\\ C &= \\{5, 6, 7, 8\\} \\end{aligned}'
        ),
        step(
          'Left-hand side: Find B ∩ C = {5, 7}, then take the union with A.',
          'இடப்பக்கம்: முதலில் B ∩ C = {5, 7} எனக் கண்டு, அதனை A-உடன் சேர்க்கவும்.',
          'B ∩ C = {5, 7}; A ∪ (B ∩ C) = {0, 2, 4, 5, 6, 7, 8}',
          '\\begin{aligned} B \\cap C &= \\{5, 7\\} \\\\ A \\cup (B \\cap C) &= \\{0, 2, 4, 5, 6, 7, 8\\} \\quad \\text{--- (1)} \\end{aligned}'
        ),
        step(
          'Right-hand side: Find A ∪ B and A ∪ C, then take their intersection.',
          'வலப்பக்கம்: A ∪ B மற்றும் A ∪ C ஆகியவற்றைக் கண்டு, அவற்றின் வெட்டைக் காண்க.',
          'A ∪ B = {0, 2, 3, 4, 5, 6, 7, 8}; A ∪ C = {0, 2, 4, 5, 6, 7, 8}; (A ∪ B) ∩ (A ∪ C) = {0, 2, 4, 5, 6, 7, 8}',
          '\\begin{aligned} A \\cup B &= \\{0, 2, 3, 4, 5, 6, 7, 8\\} \\\\ A \\cup C &= \\{0, 2, 4, 5, 6, 7, 8\\} \\\\ (A \\cup B) \\cap (A \\cup C) &= \\{0, 2, 4, 5, 6, 7, 8\\} \\quad \\text{--- (2)} \\end{aligned}'
        ),
        step(
          'Understand Deeply — From (1) and (2), both sides equal {0, 2, 4, 5, 6, 7, 8}. Unlike arithmetic (where + does not distribute over ×), in set algebra union distributes over intersection.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (1) மற்றும் (2)-இலிருந்து இரு பக்கங்களும் {0, 2, 4, 5, 6, 7, 8} எனச் சமமாக உள்ளன. எண்கணிதத்தைப் போலல்லாமல், கண இயற்கணிதத்தில் சேர்ப்பு வெட்டின் மீது பங்கிடப்படுகிறது.',
          'A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)',
          'A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)'
        )
      ],
      answer: 'Verified: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) = {0, 2, 4, 5, 6, 7, 8}.',
      answerTa: 'சரிபார்க்கப்பட்டது: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) = {0, 2, 4, 5, 6, 7, 8}.',
      answerLatex: 'A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C) = \\{0, 2, 4, 5, 6, 7, 8\\}'
    },

    // Example 1.22
    {
      n: 22,
      ref: makeRef(23, 29, 25, 31),
      title: {
        en: 'Distributive Law A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) via Venn Diagrams',
        ta: 'வென்படம் மூலம் A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) சரிபார்த்தல்'
      },
      q: {
        en: 'Verify A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) using Venn diagrams.',
        ta: 'வென்படங்களைப் பயன்படுத்தி A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) என்பதைச் சரிபார்க்கவும்.'
      },
      diagram: { kind: 'venn', example: '1.22' },
      difficulty: {
        level: 'medium',
        basis: 'Constructing step-by-step three-set Venn diagrams for LHS and RHS.'
      },
      steps: [
        step(
          'Quick Solution Plan: Build the LHS in two stages (B ∪ C, then intersect with A) and the RHS in three stages (A ∩ B, A ∩ C, then their union), and compare the final shaded regions.',
          'விரைவுத் தீர்வு: இடப்பக்கத்தை B ∪ C மற்றும் A ∩ (B ∪ C) எனவும், வலப்பக்கத்தை A ∩ B, A ∩ C மற்றும் (A ∩ B) ∪ (A ∩ C) எனவும் வென்படங்களில் நிழலிட்டு இறுதிப் பகுதிகளை ஒப்பிடுக.',
          'LHS = A ∩ (B ∪ C), RHS = (A ∩ B) ∪ (A ∩ C)',
          '\\text{LHS} = A \\cap (B \\cup C), \\qquad \\text{RHS} = (A \\cap B) \\cup (A \\cap C)'
        ),
        step(
          'For LHS: Shade B ∪ C (all of circles B and C), then keep only the part lying inside A to obtain A ∩ (B ∪ C) — equation (1).',
          'இடப்பக்கம்: முதலில் B ∪ C-ஐ நிழலிட்டு, அதனுள் A-க்கு உட்பட்ட பகுதியை மட்டும் எடுத்து A ∩ (B ∪ C) பெறுக — (1).',
          'A ∩ (B ∪ C) ... (1)',
          'A \\cap (B \\cup C) \\quad \\text{--- (1)}'
        ),
        step(
          'For RHS: Shade A ∩ B and A ∩ C separately, then combine both shaded regions to get (A ∩ B) ∪ (A ∩ C) — equation (2).',
          'வலப்பக்கம்: A ∩ B மற்றும் A ∩ C ஆகியவற்றைத் தனித்தனியாக நிழலிட்டு, அவற்றின் சேர்ப்பாக (A ∩ B) ∪ (A ∩ C) பெறுக — (2).',
          '(A ∩ B) ∪ (A ∩ C) ... (2)',
          '(A \\cap B) \\cup (A \\cap C) \\quad \\text{--- (2)}'
        ),
        step(
          'Understand Deeply — The final shaded regions in (1) and (2) are identical (the two petals of A overlapping B or C), verifying that intersection distributes over union.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (1) மற்றும் (2)-இல் கிடைக்கும் இறுதி நிழலிட்ட பகுதிகள் முற்றிலும் ஒன்றாக உள்ளன; எனவே வெட்டு சேர்ப்பின் மீது பங்கிடப்படுகிறது.',
          'From (1) and (2), A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)',
          'A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)'
        )
      ],
      answer: 'Verified by Venn diagrams: the shaded region of A ∩ (B ∪ C) is identical to (A ∩ B) ∪ (A ∩ C).',
      answerTa: 'வென்படங்கள் மூலம் சரிபார்க்கப்பட்டது: A ∩ (B ∪ C) மற்றும் (A ∩ B) ∪ (A ∩ C) ஆகியவற்றின் நிழலிட்ட பகுதிகள் சமம்.',
      answerLatex: 'A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)'
    },

    // Example 1.23
    {
      n: 23,
      ref: makeRef(25, 31, 27, 33),
      title: {
        en: 'De Morgan’s Law for Set Difference via Venn Diagrams',
        ta: 'வென்படம் மூலம் கண வித்தியாசத்திற்கான டி மார்கன் விதி'
      },
      q: {
        en: 'Verify A − (B ∪ C) = (A − B) ∩ (A − C) using Venn diagrams.',
        ta: 'வென்படங்களைப் பயன்படுத்தி A − (B ∪ C) = (A − B) ∩ (A − C) என்பதைச் சரிபார்க்கவும்.'
      },
      diagram: { kind: 'venn', example: '1.23' },
      difficulty: {
        level: 'medium',
        basis: 'Comparing three-set Venn diagrams for A − (B ∪ C) and (A − B) ∩ (A − C).'
      },
      steps: [
        step(
          'Quick Solution Plan: Shade B ∪ C and remove it from A to show A − (B ∪ C); then shade A − B and A − C and take their overlap (A − B) ∩ (A − C).',
          'விரைவுத் தீர்வு: B ∪ C-ஐ நிழலிட்டு A-இலிருந்து நீக்கி A − (B ∪ C) பெறவும்; அடுத்து A − B மற்றும் A − C ஆகியவற்றின் பொதுப் பகுதியாக (A − B) ∩ (A − C) பெறவும்.',
          'LHS = A − (B ∪ C), RHS = (A − B) ∩ (A − C)',
          '\\text{LHS} = A - (B \\cup C), \\qquad \\text{RHS} = (A - B) \\cap (A - C)'
        ),
        step(
          'LHS: Shade B ∪ C, then shade A − (B ∪ C) — only the part of A lying outside both B and C — equation (1).',
          'இடப்பக்கம்: B ∪ C-ஐ நிழலிட்ட பின், B மற்றும் C ஆகிய இரண்டிற்கும் வெளியே உள்ள A-இன் பகுதியை மட்டும் நிழலிடுக — (1).',
          'A − (B ∪ C) ... (1)',
          'A - (B \\cup C) \\quad \\text{--- (1)}'
        ),
        step(
          'RHS: Shade A − B (part of A outside B) and A − C (part of A outside C); their intersection (A − B) ∩ (A − C) is the part of A outside both B and C — equation (2).',
          'வலப்பக்கம்: A − B மற்றும் A − C ஆகியவற்றை நிழலிட்டு, அவை இரண்டிலும் பொதுவாக உள்ள பகுதியை (A − B) ∩ (A − C) பெறுக — (2).',
          '(A − B) ∩ (A − C) ... (2)',
          '(A - B) \\cap (A - C) \\quad \\text{--- (2)}'
        ),
        step(
          'Understand Deeply — Removing B ∪ C from A is the same as removing B and also removing C, so union inside a subtraction turns into intersection outside.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — A-இலிருந்து B ∪ C-ஐ நீக்குவது என்பது B-ஐயும் C-ஐயும் நீக்குவதற்குச் சமம்; எனவே கழித்தலுக்குள் உள்ள சேர்ப்பு வெளியே வெட்டாக மாறுகிறது.',
          'A − (B ∪ C) = (A − B) ∩ (A − C)',
          'A - (B \\cup C) = (A - B) \\cap (A - C)'
        )
      ],
      answer: 'Verified by Venn diagrams: A − (B ∪ C) = (A − B) ∩ (A − C).',
      answerTa: 'வென்படங்கள் மூலம் சரிபார்க்கப்பட்டது: A − (B ∪ C) = (A − B) ∩ (A − C).',
      answerLatex: 'A - (B \\cup C) = (A - B) \\cap (A - C)'
    },

    // Example 1.24
    {
      n: 24,
      ref: makeRef(25, 31, 27, 33),
      title: {
        en: 'Verifying P − (Q ∩ R) = (P − Q) ∪ (P − R)',
        ta: 'P − (Q ∩ R) = (P − Q) ∪ (P − R) சரிபார்த்தல்'
      },
      q: {
        en: 'If P = {x : x ∈ W and 0 < x < 10}, Q = {x : x = 2n + 1, n ∈ W and n < 5} and R = {2, 3, 5, 7, 11, 13}, then verify P − (Q ∩ R) = (P − Q) ∪ (P − R).',
        ta: 'P = {x : x ∈ W மற்றும் 0 < x < 10}, Q = {x : x = 2n + 1, n ∈ W மற்றும் n < 5} மற்றும் R = {2, 3, 5, 7, 11, 13} எனில், P − (Q ∩ R) = (P − Q) ∪ (P − R) என்பதைச் சரிபார்க்கவும்.'
      },
      difficulty: {
        level: 'medium',
        basis: 'Generating roster form of Q from x = 2n + 1 and verifying De Morgan’s difference law.'
      },
      steps: [
        step(
          'Quick Solution Plan: Substitute n = 0, 1, 2, 3, 4 into x = 2n + 1 to list Q, write P in roster form, and evaluate LHS and RHS.',
          'விரைவுத் தீர்வு: x = 2n + 1-இல் n = 0, 1, 2, 3, 4 எனப் பிரதியிட்டு Q-ஐயும், P-ஐயும் பட்டியல் முறையில் எழுதி, இரு பக்கங்களையும் கணக்கிட்டு ஒப்பிடுக.',
          'P = {1, 2, 3, 4, 5, 6, 7, 8, 9}',
          'P = \\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}'
        ),
        step(
          'Find Q by substituting n = 0, 1, 2, 3, 4 into x = 2n + 1: x takes values 1, 3, 5, 7, 9.',
          'x = 2n + 1-இல் n = 0, 1, 2, 3, 4 எனப் பிரதியிட x = 1, 3, 5, 7, 9 கிடைக்கும்.',
          'Q = {1, 3, 5, 7, 9}, R = {2, 3, 5, 7, 11, 13}',
          '\\begin{aligned} n=0 \\implies x=1,\\quad n=1 \\implies x=3,\\quad n=2 \\implies x=5,\\quad n=3 \\implies x=7,\\quad n=4 \\implies x=9 \\\\ Q = \\{1, 3, 5, 7, 9\\}, \\qquad R = \\{2, 3, 5, 7, 11, 13\\} \\end{aligned}'
        ),
        step(
          'LHS: Find Q ∩ R = {3, 5, 7}, then subtract from P.',
          'இடப்பக்கம்: Q ∩ R = {3, 5, 7} எனக் கண்டு P-இலிருந்து கழிக்கவும்.',
          'Q ∩ R = {3, 5, 7}; P − (Q ∩ R) = {1, 2, 4, 6, 8, 9}',
          '\\begin{aligned} Q \\cap R &= \\{3, 5, 7\\} \\\\ P - (Q \\cap R) &= \\{1, 2, 4, 6, 8, 9\\} \\quad \\text{--- (1)} \\end{aligned}'
        ),
        step(
          'RHS: Find P − Q = {2, 4, 6, 8} and P − R = {1, 4, 6, 8, 9}, then take their union.',
          'வலப்பக்கம்: P − Q = {2, 4, 6, 8} மற்றும் P − R = {1, 4, 6, 8, 9} ஆகியவற்றின் சேர்ப்பைக் காண்க.',
          '(P − Q) ∪ (P − R) = {1, 2, 4, 6, 8, 9}',
          '\\begin{aligned} P - Q &= \\{2, 4, 6, 8\\}, \\qquad P - R = \\{1, 4, 6, 8, 9\\} \\\\ (P - Q) \\cup (P - R) &= \\{1, 2, 4, 6, 8, 9\\} \\quad \\text{--- (2)} \\end{aligned}'
        ),
        step(
          'Understand Deeply — From (1) and (2), both sides equal {1, 2, 4, 6, 8, 9}, verifying De Morgan’s second law for set difference.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (1) மற்றும் (2)-இலிருந்து இரு பக்கங்களும் {1, 2, 4, 6, 8, 9} எனச் சமமாக உள்ளன.',
          'P − (Q ∩ R) = (P − Q) ∪ (P − R) = {1, 2, 4, 6, 8, 9}',
          'P - (Q \\cap R) = (P - Q) \\cup (P - R) = \\{1, 2, 4, 6, 8, 9\\}'
        )
      ],
      answer: 'Verified: P − (Q ∩ R) = (P − Q) ∪ (P − R) = {1, 2, 4, 6, 8, 9}.',
      answerTa: 'சரிபார்க்கப்பட்டது: P − (Q ∩ R) = (P − Q) ∪ (P − R) = {1, 2, 4, 6, 8, 9}.',
      answerLatex: 'P - (Q \\cap R) = (P - Q) \\cup (P - R) = \\{1, 2, 4, 6, 8, 9\\}'
    },

    // Example 1.25
    {
      n: 25,
      ref: makeRef(26, 32, 28, 34),
      title: {
        en: 'De Morgan’s Law for Complementation via Venn Diagrams',
        ta: 'வென்படம் மூலம் நிரப்பிக்கான டி மார்கன் விதி'
      },
      q: {
        en: 'Verify (A ∪ B)′ = A′ ∩ B′ using Venn diagrams.',
        ta: 'வென்படங்களைப் பயன்படுத்தி (A ∪ B)′ = A′ ∩ B′ என்பதைச் சரிபார்க்கவும்.'
      },
      diagram: { kind: 'venn', example: '1.25' },
      difficulty: {
        level: 'medium',
        basis: 'Shading (A ∪ B)′ and A′ ∩ B′ in two-set Venn diagrams.'
      },
      steps: [
        step(
          'Quick Solution Plan: Shade A ∪ B and then its complement (A ∪ B)′ for LHS; shade A′, B′, and their overlap A′ ∩ B′ for RHS.',
          'விரைவுத் தீர்வு: இடப்பக்கத்திற்கு A ∪ B மற்றும் அதன் நிரப்பி (A ∪ B)′-ஐயும், வலப்பக்கத்திற்கு A′, B′ மற்றும் அவற்றின் வெட்டு A′ ∩ B′-ஐயும் நிழலிட்டு ஒப்பிடுக.',
          'LHS = (A ∪ B)′, RHS = A′ ∩ B′',
          '\\text{LHS} = (A \\cup B)\', \\qquad \\text{RHS} = A\' \\cap B\''
        ),
        step(
          'LHS: Shade A ∪ B (both circles), then shade everything outside A ∪ B to get (A ∪ B)′ — equation (1).',
          'இடப்பக்கம்: A ∪ B-ஐ நிழலிட்ட பின், அதற்கு வெளியே உள்ள பகுதியை நிழலிட்டு (A ∪ B)′ பெறுக — (1).',
          '(A ∪ B)′ ... (1)',
          '(A \\cup B)\' \\quad \\text{--- (1)}'
        ),
        step(
          'RHS: Shade A′ (outside A) and B′ (outside B); their intersection A′ ∩ B′ is everything outside both A and B — equation (2).',
          'வலப்பக்கம்: A′ (A-க்கு வெளியே) மற்றும் B′ (B-க்கு வெளியே) ஆகியவற்றின் பொதுப் பகுதி A′ ∩ B′ என்பது A, B இரண்டிற்கும் வெளியே உள்ள பகுதியாகும் — (2).',
          'A′ ∩ B′ ... (2)',
          'A\' \\cap B\' \\quad \\text{--- (2)}'
        ),
        step(
          'Understand Deeply — Both (1) and (2) shade the exact outer region outside both circles, verifying De Morgan’s law (A ∪ B)′ = A′ ∩ B′.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (1) மற்றும் (2) ஆகிய இரண்டும் இரு வட்டங்களுக்கும் வெளியே உள்ள ஒரே பகுதியை நிழலிடுவதால் (A ∪ B)′ = A′ ∩ B′ எனச் சரிபார்க்கப்படுகிறது.',
          '(A ∪ B)′ = A′ ∩ B′',
          '(A \\cup B)\' = A\' \\cap B\''
        )
      ],
      answer: 'Verified by Venn diagrams: (A ∪ B)′ = A′ ∩ B′.',
      answerTa: 'வென்படங்கள் மூலம் சரிபார்க்கப்பட்டது: (A ∪ B)′ = A′ ∩ B′.',
      answerLatex: '(A \\cup B)\' = A\' \\cap B\''
    },

    // Example 1.26
    {
      n: 26,
      ref: makeRef(27, 33, 29, 35),
      title: {
        en: 'Verifying Both De Morgan’s Laws for Complementation',
        ta: 'நிரப்பிக்கான டி மார்கனின் இரு விதிகளையும் சரிபார்த்தல்'
      },
      q: {
        en: 'If U = {x : x ∈ ℤ, −2 ≤ x ≤ 10}, A = {x : x = 2p + 1, p ∈ ℤ, −1 ≤ p ≤ 4}, B = {x : x = 3q + 1, q ∈ ℤ, −1 ≤ q < 4}, verify De Morgan’s laws for complementation.',
        ta: 'U = {x : x ∈ ℤ, −2 ≤ x ≤ 10}, A = {x : x = 2p + 1, p ∈ ℤ, −1 ≤ p ≤ 4}, B = {x : x = 3q + 1, q ∈ ℤ, −1 ≤ q < 4} எனில், நிரப்பிக்கான டி மார்கன் விதிகளைச் சரிபார்க்கவும்.'
      },
      difficulty: {
        level: 'medium',
        basis: 'Converting three parameterized sets to roster form and verifying both complementation laws.'
      },
      steps: [
        step(
          'Quick Solution Plan: List U, A (for p = −1, 0, 1, 2, 3, 4), and B (for q = −1, 0, 1, 2, 3) in roster form, then verify both (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.',
          'விரைவுத் தீர்வு: U, A (p = −1..4) மற்றும் B (q = −1..3) ஆகியவற்றைப் பட்டியல் முறையில் எழுதி, (A ∪ B)′ = A′ ∩ B′ மற்றும் (A ∩ B)′ = A′ ∪ B′ ஆகிய இரு விதிகளையும் சரிபார்க்கவும்.',
          'U = {−2, −1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10}',
          'U = \\{-2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}'
        ),
        step(
          'Compute A from 2p + 1 (p = −1..4) and B from 3q + 1 (q = −1..3), and find A′ and B′.',
          '2p + 1 (p = −1..4) மூலம் A-ஐயும், 3q + 1 (q = −1..3) மூலம் B-ஐயும் கண்டு, A′, B′ எழுதுக.',
          'A = {−1, 1, 3, 5, 7, 9}, B = {−2, 1, 4, 7, 10}',
          '\\begin{aligned} A &= \\{-1, 1, 3, 5, 7, 9\\}, & A\' &= \\{-2, 0, 2, 4, 6, 8, 10\\} \\\\ B &= \\{-2, 1, 4, 7, 10\\}, & B\' &= \\{-1, 0, 2, 3, 5, 6, 8, 9\\} \\end{aligned}'
        ),
        step(
          'Law (i): Compare (A ∪ B)′ and A′ ∩ B′. Both equal {0, 2, 6, 8}.',
          'விதி (i): (A ∪ B)′ மற்றும் A′ ∩ B′ ஆகியவற்றை ஒப்பிடுக. இரண்டும் {0, 2, 6, 8} எனச் சமம்.',
          'A ∪ B = {−2, −1, 1, 3, 4, 5, 7, 9, 10}; (A ∪ B)′ = {0, 2, 6, 8} = A′ ∩ B′',
          '\\begin{aligned} A \\cup B &= \\{-2, -1, 1, 3, 4, 5, 7, 9, 10\\} \\\\ (A \\cup B)\' &= \\{0, 2, 6, 8\\} = A\' \\cap B\' \\end{aligned}'
        ),
        step(
          'Law (ii): Compare (A ∩ B)′ and A′ ∪ B′. Since A ∩ B = {1, 7}, both equal U − {1, 7}.',
          'விதி (ii): A ∩ B = {1, 7} என்பதால் (A ∩ B)′ மற்றும் A′ ∪ B′ ஆகிய இரண்டும் {−2, −1, 0, 2, 3, 4, 5, 6, 8, 9, 10} எனச் சமம்.',
          'A ∩ B = {1, 7}; (A ∩ B)′ = {−2, −1, 0, 2, 3, 4, 5, 6, 8, 9, 10} = A′ ∪ B′',
          '\\begin{aligned} A \\cap B &= \\{1, 7\\} \\\\ (A \\cap B)\' &= \\{-2, -1, 0, 2, 3, 4, 5, 6, 8, 9, 10\\} = A\' \\cup B\' \\end{aligned}'
        ),
        step(
          'Understand Deeply — Notice the strict inequality q < 4 excludes q = 4 (which would give 13 ∉ U anyway). Both De Morgan laws hold.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — q < 4 என்ற நிபந்தனையால் q = 3 வரை மட்டுமே எடுக்கப்படுகிறது. இரு டி மார்கன் விதிகளும் சரிபார்க்கப்பட்டன.',
          '(A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′',
          '(A \\cup B)\' = A\' \\cap B\' \\quad \\text{and} \\quad (A \\cap B)\' = A\' \\cup B\''
        )
      ],
      answer: 'Verified both laws: (A ∪ B)′ = A′ ∩ B′ = {0, 2, 6, 8} and (A ∩ B)′ = A′ ∪ B′ = {−2, −1, 0, 2, 3, 4, 5, 6, 8, 9, 10}.',
      answerTa: 'இரு விதிகளும் சரிபார்க்கப்பட்டன: (A ∪ B)′ = A′ ∩ B′ = {0, 2, 6, 8} மற்றும் (A ∩ B)′ = A′ ∪ B′ = {−2, −1, 0, 2, 3, 4, 5, 6, 8, 9, 10}.',
      answerLatex: '\\begin{aligned} (A \\cup B)\' &= A\' \\cap B\' = \\{0, 2, 6, 8\\} \\\\ (A \\cap B)\' &= A\' \\cup B\' = \\{-2, -1, 0, 2, 3, 4, 5, 6, 8, 9, 10\\} \\end{aligned}'
    },

    // Example 1.27
    {
      n: 27,
      ref: makeRef(29, 35, 31, 37),
      title: {
        en: 'Verifying n(A ∪ B) = n(A) + n(B) − n(A ∩ B) from Venn Diagram',
        ta: 'வென்படத்திலிருந்து n(A ∪ B) = n(A) + n(B) − n(A ∩ B) சரிபார்த்தல்'
      },
      q: {
        en: 'From the Venn diagram, verify that n(A ∪ B) = n(A) + n(B) − n(A ∩ B).',
        ta: 'கொடுக்கப்பட்ட வென்படத்திலிருந்து n(A ∪ B) = n(A) + n(B) − n(A ∩ B) என்பதைச் சரிபார்க்கவும்.'
      },
      diagram: { kind: 'venn', example: '1.27' },
      difficulty: {
        level: 'easy',
        basis: 'Reading elements from a Venn diagram and checking the inclusion-exclusion identity.'
      },
      steps: [
        step(
          'Quick Solution Plan: Read A, B, A ∪ B, and A ∩ B from the Venn diagram, count their cardinalities, and compare n(A ∪ B) with n(A) + n(B) − n(A ∩ B).',
          'விரைவுத் தீர்வு: வென்படத்திலிருந்து A, B, A ∪ B, A ∩ B ஆகியவற்றின் உறுப்புகளை எழுதி, அவற்றின் ஆதி எண்களைக் கொண்டு சூத்திரத்தைச் சரிபார்க்கவும்.',
          'A = {5, 10, 15, 20}, B = {10, 20, 30, 40, 50}',
          'A = \\{5, 10, 15, 20\\}, \\qquad B = \\{10, 20, 30, 40, 50\\}'
        ),
        step(
          'List A ∪ B and A ∩ B, then write down all four cardinal numbers.',
          'A ∪ B மற்றும் A ∩ B ஆகியவற்றை எழுதி, நான்கு ஆதி எண்களையும் காண்க.',
          'A ∪ B = {5, 10, 15, 20, 30, 40, 50}; A ∩ B = {10, 20}; n(A) = 4, n(B) = 5, n(A ∪ B) = 7, n(A ∩ B) = 2',
          '\\begin{aligned} A \\cup B &= \\{5, 10, 15, 20, 30, 40, 50\\} &\\implies n(A \\cup B) &= 7 \\\\ A \\cap B &= \\{10, 20\\} &\\implies n(A \\cap B) &= 2 \\\\ n(A) &= 4, \\quad n(B) = 5 \\end{aligned}'
        ),
        step(
          'Compute n(A) + n(B) − n(A ∩ B) = 4 + 5 − 2 = 7, which matches n(A ∪ B) = 7.',
          'n(A) + n(B) − n(A ∩ B) = 4 + 5 − 2 = 7; இது n(A ∪ B) = 7-க்குச் சமம்.',
          'n(A) + n(B) − n(A ∩ B) = 4 + 5 − 2 = 7 = n(A ∪ B)',
          'n(A) + n(B) - n(A \\cap B) = 4 + 5 - 2 = 7 = n(A \\cup B)'
        ),
        step(
          'Understand Deeply — Adding n(A) + n(B) counts the overlap {10, 20} twice, so subtracting n(A ∩ B) once corrects the double count.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — n(A) + n(B) எனக் கூட்டும்போது பொதுவான {10, 20} இருமுறை எண்ணப்படுகிறது; எனவே n(A ∩ B)-ஐ ஒருமுறை கழித்துச் சரிசெய்கிறோம்.',
          '4 + 5 − 2 = 7',
          'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)'
        )
      ],
      answer: 'Verified: n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = 7.',
      answerTa: 'சரிபார்க்கப்பட்டது: n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = 7.',
      answerLatex: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B) = 7'
    },

    // Example 1.28
    {
      n: 28,
      ref: makeRef(29, 35, 31, 37),
      title: {
        en: 'Finding n(U) and n(A ∩ B) from Cardinalities',
        ta: 'ஆதி எண்களிலிருந்து n(U) மற்றும் n(A ∩ B) காணுதல்'
      },
      q: {
        en: 'If n(A) = 36, n(B) = 10, n(A ∪ B) = 40, and n(A′) = 27, find n(U) and n(A ∩ B).',
        ta: 'n(A) = 36, n(B) = 10, n(A ∪ B) = 40 மற்றும் n(A′) = 27 எனில், n(U) மற்றும் n(A ∩ B) காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Direct substitution into n(U) = n(A) + n(A′) and inclusion-exclusion.'
      },
      steps: [
        step(
          'Quick Solution Plan: Use n(U) = n(A) + n(A′) for (i) and n(A ∩ B) = n(A) + n(B) − n(A ∪ B) for (ii).',
          'விரைவுத் தீர்வு: (i)-க்கு n(U) = n(A) + n(A′) மற்றும் (ii)-க்கு n(A ∩ B) = n(A) + n(B) − n(A ∪ B) ஆகிய சூத்திரங்களைப் பயன்படுத்துக.',
          'n(A) = 36, n(B) = 10, n(A ∪ B) = 40, n(A′) = 27',
          'n(A) = 36, \\quad n(B) = 10, \\quad n(A \\cup B) = 40, \\quad n(A\') = 27'
        ),
        step(
          '(i) Add n(A) and n(A′) to get the total number of elements in U.',
          '(i) n(A) மற்றும் n(A′)-ஐக் கூட்டி U-இன் ஆதி எண்ணைக் காண்க.',
          'n(U) = n(A) + n(A′) = 36 + 27 = 63',
          'n(U) = n(A) + n(A\') = 36 + 27 = 63'
        ),
        step(
          '(ii) Rearrange the union formula to solve for n(A ∩ B).',
          '(ii) சேர்ப்புச் சூத்திரத்தை மாற்றி எழுதி n(A ∩ B)-ஐக் காண்க.',
          'n(A ∩ B) = n(A) + n(B) − n(A ∪ B) = 36 + 10 − 40 = 6',
          'n(A \\cap B) = n(A) + n(B) - n(A \\cup B) = 36 + 10 - 40 = 46 - 40 = 6'
        ),
        step(
          'Understand Deeply — Sanity check: n(A ∪ B) = 40 ≤ n(U) = 63, and n(A ∩ B) = 6 ≤ min(36, 10) = 10.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: n(A ∪ B) = 40 ≤ n(U) = 63, மேலும் n(A ∩ B) = 6 ≤ 10.',
          'n(U) = 63, n(A ∩ B) = 6',
          'n(U) = 63, \\qquad n(A \\cap B) = 6'
        )
      ],
      answer: 'n(U) = 63, n(A ∩ B) = 6.',
      answerTa: 'n(U) = 63, n(A ∩ B) = 6.',
      answerLatex: 'n(U) = 63, \\qquad n(A \\cap B) = 6'
    },

    // Example 1.29
    {
      n: 29,
      ref: makeRef(30, 36, 32, 38),
      title: {
        en: 'Verifying n(A − B) = n(A) − n(A ∩ B)',
        ta: 'n(A − B) = n(A) − n(A ∩ B) சரிபார்த்தல்'
      },
      q: {
        en: 'Let A = {b, d, e, g, h} and B = {a, e, c, h}. Verify that n(A − B) = n(A) − n(A ∩ B).',
        ta: 'A = {b, d, e, g, h} மற்றும் B = {a, e, c, h} எனில், n(A − B) = n(A) − n(A ∩ B) என்பதைச் சரிபார்க்கவும்.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Computing A − B and A ∩ B and comparing their cardinalities.'
      },
      steps: [
        step(
          'Quick Solution Plan: Find A − B and count n(A − B); then find A ∩ B, count n(A ∩ B), and subtract from n(A).',
          'விரைவுத் தீர்வு: A − B மற்றும் n(A − B) காண்க; பின்னர் A ∩ B மற்றும் n(A ∩ B) கண்டு n(A)-இலிருந்து கழித்து ஒப்பிடுக.',
          'A = {b, d, e, g, h}, B = {a, e, c, h}',
          'A = \\{b, d, e, g, h\\}, \\qquad B = \\{a, e, c, h\\}'
        ),
        step(
          'Remove elements of B ({e, h}) from A to find A − B and n(A − B).',
          'A-இலிருந்து B-இன் உறுப்புகளான {e, h}-ஐ நீக்கி A − B மற்றும் n(A − B) காண்க.',
          'A − B = {b, d, g} ⇒ n(A − B) = 3',
          'A - B = \\{b, d, g\\} \\implies n(A - B) = 3 \\quad \\text{--- (1)}'
        ),
        step(
          'Find A ∩ B = {e, h}, so n(A ∩ B) = 2, and subtract from n(A) = 5.',
          'A ∩ B = {e, h} என்பதால் n(A ∩ B) = 2. இதனை n(A) = 5-இலிருந்து கழிக்கவும்.',
          'n(A) − n(A ∩ B) = 5 − 2 = 3',
          '\\begin{aligned} A \\cap B &= \\{e, h\\} \\implies n(A \\cap B) = 2, \\quad n(A) = 5 \\\\ n(A) - n(A \\cap B) &= 5 - 2 = 3 \\quad \\text{--- (2)} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Every element of A lies either in A − B or in A ∩ B (and never in both), so n(A) = n(A − B) + n(A ∩ B).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — A-இன் ஒவ்வொரு உறுப்பும் A − B அல்லது A ∩ B ஆகிய இரண்டில் ஒன்றில் மட்டுமே இருக்கும்; எனவே n(A) = n(A − B) + n(A ∩ B).',
          'n(A − B) = n(A) − n(A ∩ B) = 3',
          'n(A - B) = n(A) - n(A \\cap B) = 3'
        )
      ],
      answer: 'Verified: n(A − B) = n(A) − n(A ∩ B) = 3.',
      answerTa: 'சரிபார்க்கப்பட்டது: n(A − B) = n(A) − n(A ∩ B) = 3.',
      answerLatex: 'n(A - B) = n(A) - n(A \\cap B) = 3'
    },

    // Example 1.30
    {
      n: 30,
      ref: makeRef(30, 36, 32, 38),
      title: {
        en: 'Two-Set Word Problem: Hockey and Cricket',
        ta: 'இரு கணப் பயன்பாட்டுக் கணக்கு: வளைகோல்பந்தாட்டம் மற்றும் மட்டைப்பந்து'
      },
      q: {
        en: 'In a school, all students play either Hockey or Cricket or both. 300 play Hockey, 250 play Cricket and 110 play both games. Find (i) the number of students who play only Hockey. (ii) the number of students who play only Cricket. (iii) the total number of students in the school.',
        ta: 'ஒரு பள்ளியில் எல்லா மாணவர்களும் வளைகோல்பந்தாட்டம் அல்லது மட்டைப்பந்து அல்லது இரண்டும் விளையாடுகிறார்கள். 300 மாணவர்கள் வளைகோல்பந்தாட்டமும், 250 மாணவர்கள் மட்டைப்பந்தும், 110 மாணவர்கள் இரண்டையும் விளையாடுகிறார்கள் எனில், (i) வளைகோல்பந்தாட்டம் மட்டும் விளையாடும் மாணவர்கள், (ii) மட்டைப்பந்து மட்டும் விளையாடும் மாணவர்கள், (iii) பள்ளியிலுள்ள மொத்த மாணவர்களின் எண்ணிக்கையைக் காண்க.'
      },
      diagram: { kind: 'venn', example: '1.30' },
      difficulty: {
        level: 'medium',
        basis: 'Two-set Venn diagram word problem with given intersection.'
      },
      steps: [
        step(
          'Quick Solution Plan: Let H be Hockey players and C be Cricket players. Subtract the 110 who play both from each total to find the "only" regions, then add all three disjoint regions.',
          'விரைவுத் தீர்வு: H (வளைகோல்பந்தாட்டம்), C (மட்டைப்பந்து) என்க. இரண்டையும் விளையாடும் 110 பேரை ஒவ்வொன்றிலிருந்தும் கழித்து "மட்டும்" பகுதிகளைக் கண்டு, மூன்று பகுதிகளையும் கூட்டவும்.',
          'n(H) = 300, n(C) = 250, n(H ∩ C) = 110',
          'n(H) = 300, \\qquad n(C) = 250, \\qquad n(H \\cap C) = 110'
        ),
        step(
          '(i) Only Hockey = n(H − C) = n(H) − n(H ∩ C) = 300 − 110 = 190.',
          '(i) வளைகோல்பந்தாட்டம் மட்டும் = n(H − C) = n(H) − n(H ∩ C) = 300 − 110 = 190.',
          'n(H − C) = 300 − 110 = 190',
          'n(H - C) = 300 - 110 = 190'
        ),
        step(
          '(ii) Only Cricket = n(C − H) = n(C) − n(H ∩ C) = 250 − 110 = 140.',
          '(ii) மட்டைப்பந்து மட்டும் = n(C − H) = n(C) − n(H ∩ C) = 250 − 110 = 140.',
          'n(C − H) = 250 − 110 = 140',
          'n(C - H) = 250 - 110 = 140'
        ),
        step(
          '(iii) Total students = n(H ∪ C) = 190 + 110 + 140 = 440 (equivalently, 300 + 250 − 110 = 440).',
          '(iii) மொத்த மாணவர்கள் = n(H ∪ C) = 190 + 110 + 140 = 440 (அல்லது 300 + 250 − 110 = 440).',
          'n(H ∪ C) = 190 + 110 + 140 = 440',
          'n(H \\cup C) = 190 + 110 + 140 = 440'
        ),
        step(
          'Understand Deeply — "300 play Hockey" includes the 110 who play both games; only 190 play Hockey exclusively.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — "300 பேர் வளைகோல்பந்தாட்டம் விளையாடுகிறார்கள்" என்பதில் இரு விளையாட்டுகளையும் விளையாடும் 110 பேரும் அடங்குவர்; எனவே தனியாக விளையாடுபவர்கள் 190 பேர் மட்டுமே.',
          '190 + 110 + 140 = 440',
          '190 + 110 + 140 = 440'
        )
      ],
      answer: '(i) Only Hockey = 190; (ii) Only Cricket = 140; (iii) Total students = 440.',
      answerTa: '(i) வளைகோல்பந்தாட்டம் மட்டும் = 190; (ii) மட்டைப்பந்து மட்டும் = 140; (iii) மொத்த மாணவர்கள் = 440.',
      answerLatex: '\\text{(i) } 190, \\qquad \\text{(ii) } 140, \\qquad \\text{(iii) } 440'
    },

    // Example 1.31
    {
      n: 31,
      ref: makeRef(31, 37, 33, 39),
      title: {
        en: 'Two-Set Word Problem: Ice Cream Flavours',
        ta: 'இரு கணப் பயன்பாட்டுக் கணக்கு: பனிக்கூழ் வகைகள்'
      },
      q: {
        en: 'In a party of 60 people, 35 had Vanilla ice cream, 30 had Chocolate ice cream. All the people had at least one ice cream. Then how many of them had (i) both Vanilla and Chocolate ice cream. (ii) only Vanilla ice cream. (iii) only Chocolate ice cream.',
        ta: 'ஒரு விருந்தில் உள்ள 60 பேரில் 35 பேர்கள் வெண்ணிலா பனிக்கூழையும், 30 பேர்கள் சாக்லேட் பனிக்கூழையும் எடுத்துக்கொண்டனர். அனைவருமே குறைந்தது ஒரு பனிக்கூழையாவது எடுத்துக்கொண்டனர் எனில், (i) இருவகைப் பனிக்கூழையும், (ii) வெண்ணிலா பனிக்கூழ் மட்டும், (iii) சாக்லேட் பனிக்கூழ் மட்டும் எடுத்துக்கொண்டவர்கள் எத்தனை பேர்?'
      },
      diagram: { kind: 'venn', example: '1.31' },
      difficulty: {
        level: 'medium',
        basis: 'Solving for the unknown intersection x in a two-set Venn diagram.'
      },
      steps: [
        step(
          'Quick Solution Plan: Let V be Vanilla and C be Chocolate, with n(V ∪ C) = 60. Let x = n(V ∩ C); sum the three disjoint regions (35 − x) + x + (30 − x) = 60 to find x.',
          'விரைவுத் தீர்வு: V (வெண்ணிலா), C (சாக்லேட்) என்க. n(V ∪ C) = 60 மற்றும் x = n(V ∩ C) எனக் கொண்டு, (35 − x) + x + (30 − x) = 60 என்ற சமன்பாட்டின் மூலம் x-ஐக் காண்க.',
          'n(V) = 35, n(C) = 30, n(V ∪ C) = 60, n(V ∩ C) = x',
          'n(V) = 35, \\quad n(C) = 30, \\quad n(V \\cup C) = 60, \\quad n(V \\cap C) = x'
        ),
        step(
          '(i) Solve (35 − x) + x + (30 − x) = 60 for x.',
          '(i) (35 − x) + x + (30 − x) = 60-ஐத் தீர்த்து x-ஐக் காண்க.',
          '65 − x = 60 ⇒ x = 5',
          '\\begin{aligned} (35 - x) + x + (30 - x) &= 60 \\\\ 65 - x &= 60 \\\\ x &= 5 \\end{aligned}'
        ),
        step(
          '(ii) Only Vanilla = 35 − x = 35 − 5 = 30. (iii) Only Chocolate = 30 − x = 30 − 5 = 25.',
          '(ii) வெண்ணிலா மட்டும் = 35 − 5 = 30. (iii) சாக்லேட் மட்டும் = 30 − 5 = 25.',
          'Only Vanilla = 30, Only Chocolate = 25',
          '\\begin{aligned} \\text{Only Vanilla} &= 35 - 5 = 30 \\\\ \\text{Only Chocolate} &= 30 - 5 = 25 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Check the partition: 30 + 5 + 25 = 60 people total. The overlap 5 is simply the excess (35 + 30) − 60.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சரிபார்ப்பு: 30 + 5 + 25 = 60 பேர். இருவகைப் பனிக்கூழையும் எடுத்தவர்கள் (35 + 30) − 60 = 5 ஆவர்.',
          '30 + 5 + 25 = 60',
          '30 + 5 + 25 = 60'
        )
      ],
      answer: '(i) Both = 5; (ii) Only Vanilla = 30; (iii) Only Chocolate = 25.',
      answerTa: '(i) இரண்டும் = 5; (ii) வெண்ணிலா மட்டும் = 30; (iii) சாக்லேட் மட்டும் = 25.',
      answerLatex: '\\text{(i) } 5, \\qquad \\text{(ii) } 30, \\qquad \\text{(iii) } 25'
    },

    // Example 1.32
    {
      n: 32,
      ref: makeRef(32, 38, 34, 40),
      title: {
        en: 'Three-Set Venn Diagram: College Sports',
        ta: 'மூன்று கண வென்படம்: கல்லூரி விளையாட்டுகள்'
      },
      q: {
        en: 'In a college, 240 students play cricket, 180 students play football, 164 students play hockey, 42 play both cricket and football, 38 play both football and hockey, 40 play both cricket and hockey and 16 play all the three games. If each student participates in at least one game, then find (i) the number of students in the college (ii) the number of students who play only one game.',
        ta: 'ஒரு கல்லூரியில் 240 மாணவர்கள் மட்டைப்பந்தும், 180 மாணவர்கள் கால்பந்தும், 164 மாணவர்கள் வளைகோல் பந்தும் விளையாடுகிறார்கள். 42 பேர் மட்டைப்பந்து மற்றும் கால்பந்தும், 38 பேர் கால்பந்து மற்றும் வளைகோல் பந்தும், 40 பேர் மட்டைப்பந்து மற்றும் வளைகோல் பந்தும், 16 பேர் மூன்று விளையாட்டுகளையும் விளையாடுகிறார்கள். ஒவ்வொரு மாணவரும் குறைந்தது ஒரு விளையாட்டிலாவது பங்கேற்கிறார் எனில், (i) கல்லூரியிலுள்ள மாணவர்களின் எண்ணிக்கை (ii) ஒரே ஒரு விளையாட்டு மட்டும் விளையாடும் மாணவர்களின் எண்ணிக்கையைக் காண்க.'
      },
      diagram: { kind: 'venn', example: '1.32' },
      difficulty: {
        level: 'difficult',
        basis: 'Filling a three-set Venn diagram from inside out (triple overlap → pairs → singles).'
      },
      steps: [
        step(
          'Quick Solution Plan: Fill the 3-set Venn diagram from the centre outward: first 16 (all three), then the three "exactly two" regions by subtracting 16, then the three "only one" regions.',
          'விரைவுத் தீர்வு: மூன்று கண வென்படத்தை மையத்திலிருந்து வெளிநோக்கி நிரப்புக: முதலில் மூன்று விளையாட்டுகளும் (16), அடுத்து இரு விளையாட்டுகள் மட்டும் (16-ஐக் கழித்து), பின்னர் ஒரு விளையாட்டு மட்டும்.',
          'n(C)=240, n(F)=180, n(H)=164, n(C∩F)=42, n(F∩H)=38, n(C∩H)=40, n(C∩F∩H)=16',
          '\\begin{aligned} n(C) &= 240,\\ n(F) = 180,\\ n(H) = 164 \\\\ n(C \\cap F) &= 42,\\ n(F \\cap H) = 38,\\ n(C \\cap H) = 40,\\ n(C \\cap F \\cap H) = 16 \\end{aligned}'
        ),
        step(
          'Compute the three "exactly two games" regions by subtracting the triple intersection 16 from each pairwise intersection.',
          'ஒவ்வொரு இரு விளையாட்டுகளின் வெட்டிலிருந்தும் மூன்று விளையாட்டுகளின் வெட்டான 16-ஐக் கழித்து, சரியாக இரு விளையாட்டுகள் மட்டும் விளையாடுவோரைக் காண்க.',
          'C&F only = 42 − 16 = 26; F&H only = 38 − 16 = 22; C&H only = 40 − 16 = 24',
          '\\begin{aligned} n(C \\cap F \\cap H\') &= 42 - 16 = 26 \\\\ n(F \\cap H \\cap C\') &= 38 - 16 = 22 \\\\ n(C \\cap H \\cap F\') &= 40 - 16 = 24 \\end{aligned}'
        ),
        step(
          'Compute the three "only one game" regions by subtracting the three inner regions of each circle.',
          'ஒவ்வொரு வட்டத்தின் மொத்தத்திலிருந்தும் அதன் உள் பகுதிகளைக் கழித்து ஒரு விளையாட்டு மட்டும் விளையாடுவோரைக் காண்க.',
          'Only C = 240 − (26 + 16 + 24) = 174; Only F = 180 − (26 + 16 + 22) = 116; Only H = 164 − (24 + 16 + 22) = 102',
          '\\begin{aligned} \\text{Only } C &= 240 - (26 + 16 + 24) = 174 \\\\ \\text{Only } F &= 180 - (26 + 16 + 22) = 116 \\\\ \\text{Only } H &= 164 - (24 + 16 + 22) = 102 \\end{aligned}'
        ),
        step(
          'Sum all 7 regions for (i) total students, and sum the 3 outer regions for (ii) students playing only one game.',
          'அனைத்து 7 பகுதிகளையும் கூட்டி (i) மொத்த மாணவர்களையும், 3 வெளிப் பகுதிகளைக் கூட்டி (ii) ஒரே ஒரு விளையாட்டு மட்டும் விளையாடுவோரையும் காண்க.',
          '(i) Total = 174 + 26 + 116 + 22 + 102 + 24 + 16 = 480; (ii) Only one = 174 + 116 + 102 = 392',
          '\\begin{aligned} \\text{(i) Total} &= 174 + 26 + 116 + 22 + 102 + 24 + 16 = 480 \\\\ \\text{(ii) Only one game} &= 174 + 116 + 102 = 392 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Cross-check with the 3-set formula: 240 + 180 + 164 − 42 − 38 − 40 + 16 = 480, confirming every region in the Venn diagram.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — 3-கணச் சூத்திரச் சரிபார்ப்பு: 240 + 180 + 164 − 42 − 38 − 40 + 16 = 480. வென்படத்தின் அனைத்துப் பகுதிகளும் சரியாக உள்ளன.',
          '240 + 180 + 164 − 42 − 38 − 40 + 16 = 480',
          '240 + 180 + 164 - 42 - 38 - 40 + 16 = 480'
        )
      ],
      answer: '(i) 480 students; (ii) 392 students.',
      answerTa: '(i) 480 மாணவர்கள்; (ii) 392 மாணவர்கள்.',
      answerLatex: '\\text{(i) } 480 \\text{ students}, \\qquad \\text{(ii) } 392 \\text{ students}'
    },

    // Example 1.33
    {
      n: 33,
      ref: makeRef(33, 39, 35, 41),
      title: {
        en: 'Three-Set Venn Diagram with Fractions and Complement',
        ta: 'பின்னங்களுடன் கூடிய மூன்று கண வென்படக் கணக்கு'
      },
      q: {
        en: 'In a residential area with 600 families, 3/5 owned scooter, 1/3 owned car, 1/4 owned bicycle, 120 families owned scooter and car, 86 owned car and bicycle while 90 families owned scooter and bicycle. If 2/15 of families owned all the three types of vehicles, then find (i) the number of families owned at least two types of vehicle. (ii) the number of families owned no vehicle.',
        ta: '600 குடும்பங்கள் உள்ள ஒரு குடியிருப்பில் 3/5 பங்கு துள்ளுந்து (scooter), 1/3 பங்கு மகிழுந்து (car), 1/4 பங்கு மிதிவண்டி (bicycle) வைத்துள்ளனர். 120 குடும்பங்கள் துள்ளுந்து மற்றும் மகிழுந்தும், 86 குடும்பங்கள் மகிழுந்து மற்றும் மிதிவண்டியும், 90 குடும்பங்கள் துள்ளுந்து மற்றும் மிதிவண்டியும், 2/15 பங்கு குடும்பங்கள் மூன்று வகை வாகனங்களையும் வைத்துள்ளனர் எனில், (i) குறைந்தது இரண்டு வகை வாகனங்களையாவது வைத்திருக்கும் குடும்பங்கள், (ii) எந்த ஒரு வாகனமும் வைத்திருக்காத குடும்பங்களின் எண்ணிக்கையைக் காண்க.'
      },
      diagram: { kind: 'venn', example: '1.33' },
      difficulty: {
        level: 'difficult',
        basis: 'Converting fractions of 600 to counts, populating a 3-set Venn diagram, and subtracting from n(U).'
      },
      steps: [
        step(
          'Quick Solution Plan: Convert each fraction of n(U) = 600 to a count, fill the 3-set Venn diagram from the centre (80) outward, then sum the "at least two" regions for (i) and subtract n(S ∪ C ∪ B) from 600 for (ii).',
          'விரைவுத் தீர்வு: n(U) = 600-இன் பின்னங்களை எண்ணிக்கையாக மாற்றி, மையத்திலிருந்து (80) வென்படத்தை நிரப்பி, (i) குறைந்தது இரண்டு மற்றும் (ii) எந்த வாகனமும் இல்லாத குடும்பங்களைக் காண்க.',
          'n(U) = 600, n(S) = 360, n(C) = 200, n(B) = 150, n(S ∩ C ∩ B) = 80',
          '\\begin{aligned} n(U) &= 600, \\quad n(S) = \\dfrac{3}{5} \\times 600 = 360, \\quad n(C) = \\dfrac{1}{3} \\times 600 = 200 \\\\ n(B) &= \\dfrac{1}{4} \\times 600 = 150, \\quad n(S \\cap C \\cap B) = \\dfrac{2}{15} \\times 600 = 80 \\end{aligned}'
        ),
        step(
          'Find the three "exactly two" regions by subtracting 80, then find the three "only one" regions.',
          '80-ஐக் கழித்து சரியாக இரு வாகனங்கள் மட்டும் உள்ள பகுதிகளையும், பின்னர் ஒரு வாகனம் மட்டும் உள்ள பகுதிகளையும் காண்க.',
          'S&C only = 40, C&B only = 6, S&B only = 10; Only S = 230, Only C = 74, Only B = 54',
          '\\begin{aligned} S \\cap C \\text{ only} &= 120 - 80 = 40, \\quad C \\cap B \\text{ only} = 86 - 80 = 6, \\quad S \\cap B \\text{ only} = 90 - 80 = 10 \\\\ \\text{Only } S &= 360 - (40 + 80 + 10) = 230 \\\\ \\text{Only } C &= 200 - (40 + 80 + 6) = 74 \\\\ \\text{Only } B &= 150 - (10 + 80 + 6) = 54 \\end{aligned}'
        ),
        step(
          '(i) At least two types of vehicle means exactly two or all three: 40 + 6 + 10 + 80 = 136.',
          '(i) குறைந்தது இரண்டு வகை வாகனங்கள் = சரியாக இரண்டு அல்லது மூன்று வாகனங்கள் = 40 + 6 + 10 + 80 = 136.',
          'At least two = 40 + 6 + 10 + 80 = 136',
          '\\text{(i) At least two} = 40 + 6 + 10 + 80 = 136'
        ),
        step(
          '(ii) No vehicle = n(U) − n(S ∪ C ∪ B) = 600 − (230 + 40 + 74 + 6 + 54 + 10 + 80) = 600 − 494 = 106.',
          '(ii) எந்த வாகனமும் இல்லாதவர்கள் = 600 − (230 + 40 + 74 + 6 + 54 + 10 + 80) = 600 − 494 = 106.',
          'No vehicle = 600 − 494 = 106',
          '\\text{(ii) No vehicle} = 600 - (230 + 40 + 74 + 6 + 54 + 10 + 80) = 600 - 494 = 106'
        ),
        step(
          'Understand Deeply — Notice that "at least two" includes the centre 80 (all three), whereas "exactly two" would be 40 + 6 + 10 = 56.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — "குறைந்தது இரண்டு" என்பதில் மூன்று வாகனங்களையும் வைத்திருக்கும் 80 குடும்பங்களும் அடங்கும்.',
          '494 + 106 = 600',
          '494 + 106 = 600'
        )
      ],
      answer: '(i) 136 families; (ii) 106 families.',
      answerTa: '(i) 136 குடும்பங்கள்; (ii) 106 குடும்பங்கள்.',
      answerLatex: '\\text{(i) } 136 \\text{ families}, \\qquad \\text{(ii) } 106 \\text{ families}'
    },

    // Example 1.34
    {
      n: 34,
      ref: makeRef(33, 39, 36, 42),
      title: {
        en: 'Finding Triple Intersection Using Three-Set Cardinality Formula',
        ta: 'மூன்று கண சூத்திரம் மூலம் மூன்று பொது உறுப்புகளின் எண்ணிக்கை காணுதல்'
      },
      q: {
        en: 'In a group of 100 students, 85 students speak Tamil, 40 students speak English, 20 students speak French, 32 speak Tamil and English, 13 speak English and French and 10 speak Tamil and French. If each student knows at least any one of these languages, then find the number of students who speak all these three languages.',
        ta: '100 மாணவர்கள் உள்ள ஒரு குழுவில், 85 மாணவர்கள் தமிழ் பேசுபவர்கள், 40 மாணவர்கள் ஆங்கிலம் பேசுபவர்கள், 20 மாணவர்கள் பிரெஞ்சு பேசுபவர்கள், 32 பேர் தமிழ் மற்றும் ஆங்கிலமும், 13 பேர் ஆங்கிலம் மற்றும் பிரெஞ்சும், 10 பேர் தமிழ் மற்றும் பிரெஞ்சும் பேசுபவர்கள். ஒவ்வொரு மாணவரும் குறைந்தது ஒரு மொழியாவது பேசுகிறார் எனில், மூன்று மொழிகளும் பேசும் மாணவர்களின் எண்ணிக்கையைக் காண்க.'
      },
      difficulty: {
        level: 'medium',
        basis: 'Direct algebraic substitution into the 3-set inclusion-exclusion formula.'
      },
      steps: [
        step(
          'Quick Solution Plan: Let A (Tamil), B (English), C (French). Since every student knows at least one language, n(A ∪ B ∪ C) = 100. Substitute into the 3-set formula and solve for n(A ∩ B ∩ C).',
          'விரைவுத் தீர்வு: A (தமிழ்), B (ஆங்கிலம்), C (பிரெஞ்சு) என்க. n(A ∪ B ∪ C) = 100 என மூன்று கணச் சூத்திரத்தில் பிரதியிட்டு n(A ∩ B ∩ C)-ஐக் காண்க.',
          'n(A∪B∪C) = 100, n(A)=85, n(B)=40, n(C)=20, n(A∩B)=32, n(B∩C)=13, n(A∩C)=10',
          '\\begin{aligned} n(A \\cup B \\cup C) &= 100, \\quad n(A) = 85, \\quad n(B) = 40, \\quad n(C) = 20 \\\\ n(A \\cap B) &= 32, \\quad n(B \\cap C) = 13, \\quad n(A \\cap C) = 10 \\end{aligned}'
        ),
        step(
          'Write the 3-set inclusion-exclusion formula and substitute the known values.',
          'மூன்று கணங்களுக்கான சேர்ப்பு-நீக்கல் சூத்திரத்தில் மதிப்புகளைப் பிரதியிடுக.',
          '100 = 85 + 40 + 20 − 32 − 13 − 10 + n(A ∩ B ∩ C)',
          '\\begin{aligned} n(A \\cup B \\cup C) &= n(A) + n(B) + n(C) - n(A \\cap B) - n(B \\cap C) - n(A \\cap C) + n(A \\cap B \\cap C) \\\\ 100 &= 85 + 40 + 20 - 32 - 13 - 10 + n(A \\cap B \\cap C) \\end{aligned}'
        ),
        step(
          'Simplify 85 + 40 + 20 − 32 − 13 − 10 = 145 − 55 = 90, and solve for n(A ∩ B ∩ C).',
          '85 + 40 + 20 − 32 − 13 − 10 = 145 − 55 = 90 எனச் சுருக்கி n(A ∩ B ∩ C)-ஐக் காண்க.',
          '100 = 90 + n(A ∩ B ∩ C) ⇒ n(A ∩ B ∩ C) = 100 − 90 = 10',
          '\\begin{aligned} 100 &= 90 + n(A \\cap B \\cap C) \\\\ n(A \\cap B \\cap C) &= 100 - 90 = 10 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Adding the three circles and subtracting the three pairwise overlaps subtracts the triple overlap too many times, so adding n(A ∩ B ∩ C) restores it.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — மூன்று கணங்களைக் கூட்டி இரு-கண வெட்டுகளைக் கழிக்கும்போது மூன்று-கண வெட்டு அதிகமாகக் கழிக்கப்படுவதால், n(A ∩ B ∩ C)-ஐ மீண்டும் கூட்டுகிறோம்.',
          '10 students speak all three languages',
          'n(A \\cap B \\cap C) = 10'
        )
      ],
      answer: '10 students speak all three languages.',
      answerTa: '10 மாணவர்கள் மூன்று மொழிகளையும் பேசுகிறார்கள்.',
      answerLatex: '10 \\text{ students speak all three languages.}'
    },

    // Example 1.35
    {
      n: 35,
      ref: makeRef(34, 40, 36, 42),
      title: {
        en: 'Three-Set Magazine Survey Using Unknown Regions',
        ta: 'தெரியாத பகுதிகளைக் கொண்டு மூன்று கண இதழ் கணக்கெடுப்பு'
      },
      q: {
        en: 'A survey was conducted among 200 magazine subscribers of three different magazines A, B and C. It was found that 75 members do not subscribe magazine A, 100 members do not subscribe magazine B, 50 members do not subscribe magazine C and 125 subscribe at least two of the three magazines. Find (i) Number of members who subscribe exactly two magazines. (ii) Number of members who subscribe only one magazine.',
        ta: 'A, B, C என்ற மூன்று வெவ்வேறு இதழ்களை வாங்கும் 200 சந்தாதாரர்களிடம் நடத்தப்பட்ட ஆய்வில், 75 நபர்கள் A இதழையும், 100 நபர்கள் B இதழையும், 50 நபர்கள் C இதழையும் வாங்குவதில்லை எனவும், 125 நபர்கள் குறைந்தது இரண்டு இதழ்களையாவது வாங்குகிறார்கள் எனவும் கண்டறியப்பட்டது எனில், (i) சரியாக இரண்டு இதழ்களை மட்டும் வாங்குபவர்கள், (ii) ஒரே ஒரு இதழை மட்டும் வாங்குபவர்களின் எண்ணிக்கையைக் காண்க.'
      },
      diagram: { kind: 'venn', example: '1.35' },
      dataTable: {
        headers: ['Magazine', 'Do not subscribe', 'Subscribe'],
        ta: { headers: ["இதழ்", "வாங்காதவர்கள்", "வாங்குபவர்கள்"] },
        rows: [
          ['A', 75, 125],
          ['B', 100, 100],
          ['C', 50, 150]
        ]
      },
      difficulty: {
        level: 'difficult',
        basis: 'Translating complement counts to set sizes and solving simultaneously for x+y+z and a+b+c.'
      },
      steps: [
        step(
          'Quick Solution Plan: Subtract each "do not subscribe" count from 200 to find n(A) = 125, n(B) = 100, n(C) = 150. Label the Venn regions a, b, c (only one), x, y, z (exactly two), and r (all three), then use x + y + z + r = 125.',
          'விரைவுத் தீர்வு: 200-இலிருந்து வாங்காதவர்களைக் கழித்து n(A) = 125, n(B) = 100, n(C) = 150 காண்க. வென்படப் பகுதிகளை a, b, c (ஒன்று மட்டும்), x, y, z (சரியாக இரண்டு), r (மூன்றும்) எனக் கொண்டு x + y + z + r = 125 சமன்பாட்டைப் பயன்படுத்துக.',
          'n(A∪B∪C) = 200, n(A) = 125, n(B) = 100, n(C) = 150, x + y + z + r = 125',
          '\\begin{aligned} n(A \\cup B \\cup C) &= 200, \\quad n(A) = 200 - 75 = 125 \\\\ n(B) &= 200 - 100 = 100, \\quad n(C) = 200 - 50 = 150 \\\\ x + y + z + r &= 125 \\quad \\text{--- (1)} \\end{aligned}'
        ),
        step(
          'Substitute n(A ∩ B) = x + r, n(B ∩ C) = y + r, n(A ∩ C) = z + r, and n(A ∩ B ∩ C) = r into the 3-set union formula to find r.',
          'n(A ∩ B) = x + r, n(B ∩ C) = y + r, n(A ∩ C) = z + r, n(A ∩ B ∩ C) = r என மூன்று கணச் சூத்திரத்தில் பிரதியிட்டு r-ஐக் காண்க.',
          '200 = 125 + 100 + 150 − (x + y + z + r) − r = 375 − 125 − r = 250 − r ⇒ r = 50',
          '\\begin{aligned} 200 &= 125 + 100 + 150 - (x + r) - (y + r) - (z + r) + r \\\\ 200 &= 375 - (x + y + z + r) - r \\\\ 200 &= 375 - 125 - r = 250 - r \\implies r = 50 \\end{aligned}'
        ),
        step(
          '(i) From (1), subscribers of exactly two magazines = x + y + z = 125 − r = 125 − 50 = 75.',
          '(i) சமன்பாடு (1)-இலிருந்து, சரியாக இரண்டு இதழ்களை மட்டும் வாங்குபவர்கள் = x + y + z = 125 − 50 = 75.',
          'x + y + z = 125 − 50 = 75',
          'x + y + z = 125 - 50 = 75'
        ),
        step(
          '(ii) Total subscribers 200 = (a + b + c) + (x + y + z + r), so subscribers of only one magazine = a + b + c = 200 − 125 = 75.',
          '(ii) மொத்த சந்தாதாரர்கள் 200 = (a + b + c) + (x + y + z + r); எனவே ஒரே ஒரு இதழை மட்டும் வாங்குபவர்கள் = a + b + c = 200 − 125 = 75.',
          'a + b + c = 200 − 125 = 75',
          'a + b + c = 200 - 125 = 75'
        ),
        step(
          'Understand Deeply — Notice we never needed the individual values of a, b, c or x, y, z: grouping them by how many magazines a subscriber takes solves both questions cleanly.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — a, b, c மற்றும் x, y, z ஆகியவற்றின் தனித்தனி மதிப்புகள் தெரியாமலேயே அவற்றின் கூட்டுத்தொகைகளைக் கொண்டு இரு வினாக்களுக்கும் தீர்வு காண முடிகிறது.',
          'Exactly two = 75, Only one = 75, All three = 50 (total 200)',
          '75 + 75 + 50 = 200'
        )
      ],
      answer: '(i) Exactly two magazines = 75; (ii) Only one magazine = 75.',
      answerTa: '(i) சரியாக இரண்டு இதழ்கள் = 75; (ii) ஒரே ஒரு இதழ் மட்டும் = 75.',
      answerLatex: '\\text{(i) } 75 \\text{ members}, \\qquad \\text{(ii) } 75 \\text{ members}'
    }
  ];

  const records = examples.map((ex) => {
    const id = `c9-1-example-1-${ex.n}`;
    chapter.textbookQuestionIds.push(id);
    const out = {
      id,
      classNum: 9,
      chapter: 1,
      kind: 'textbook-example',
      exercise: '1.examples',
      label: {
        en: `Example 1.${ex.n}`,
        ta: `எடுத்துக்காட்டு 1.${ex.n}`
      },
      title: ex.title,
      topic: TOPIC,
      q: ex.q,
      steps: ex.steps,
      answer: ex.answer,
      answerTa: ex.answerTa,
      answerMath: {
        latex: ex.answerLatex,
        display: true,
        fallback: ex.answer
      },
      edition: '2025',
      translationReview: 'pending',
      reference: ex.ref,
      sourceUrl: SOURCE_URL,
      difficulty: ex.difficulty
    };
    if (ex.questionMath) out.questionMath = ex.questionMath;
    if (ex.diagram) out.diagram = ex.diagram;
    if (ex.dataTable) out.dataTable = ex.dataTable;
    return out;
  });

  grade.items.push(...records);
})();
