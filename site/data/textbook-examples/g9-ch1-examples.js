/* Class 9 · Chapter 1 · Set Language: TN SCERT 2025 Worked Examples 1.1–1.35.
 * PROJECT SOCRATES — JUNIOR EDITION V1.0 (Batch J01)
 * Bilingual (EN + TA) teaching solutions with strict KaTeX math notation,
 * Quick Solution Plan, Understand Deeply (concept, independent verification, misconceptions),
 * refined SOCRATES Venn diagrams, and independent difficulty metadata.
 * Source: 2025 revised TN SCERT Class 9 Mathematics (EN & TA), visually verified pp. 1–42.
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

  const step = (en, ta, eq, latex, latexTa, eqTa) => {
    const out = { en, ta, eq, math: { latex, display: true, fallback: eq } };
    if (latexTa) out.mathTa = { latex: latexTa, display: true, fallback: eqTa || eq };
    return out;
  };

  const im = (latex, fallback) => ({ latex, display: false, fallback });

  const makeRef = (enP, enPdf, taP, taPdf) =>
    `TN SCERT Standard Nine Mathematics, revised 2025, English printed p. ${enP} / PDF p. ${enPdf}, Tamil printed p. ${taP} / PDF p. ${taPdf}.`;

  const examples = [
    // Example 1.1
    {
      n: 1,
      ref: makeRef(3, 9, 3, 9),
      title: {
        en: 'Membership Symbols ∈ and ∉',
        ta: 'உறுப்புக் குறியீடுகள் ∈ மற்றும் ∉'
      },
      q: {
        en: 'Consider the set A = {Ashwin, Murali Vijay, Vijay Shankar, Badrinath}. Fill in the blanks with the appropriate symbol ∈ or ∉. (i) Murali Vijay ______ A. (ii) Ashwin ______ A. (iii) Badrinath ______ A. (iv) Ganguly ______ A. (v) Tendulkar ______ A',
        ta: 'A = {அஸ்வின், முரளிவிஜய், விஜய்சங்கர், பத்ரிநாத்}. கோடிட்ட இடங்களை ∈ அல்லது ∉ என்ற பொருத்தமான குறியிட்டு நிரப்புக. (i) முரளிவிஜய் ______ A. (ii) அஸ்வின் ______ A. (iii) பத்ரிநாத் ______ A. (iv) கங்குலி ______ A. (v) டெண்டுல்கர் ______ A.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Direct membership check against a four-element listed set.'
      },
      steps: [
        step(
          'Quick Solution Plan: We are asked to decide whether each named cricketer belongs to the given four-element set A. Recall that curly braces { } hold the elements of a set; write ∈ ("belongs to") if the name is listed inside A, and ∉ ("does not belong to") if it is not.',
          'விரைவுத் தீர்வு: கொடுக்கப்பட்டுள்ள நான்கு உறுப்புகள் கொண்ட கணம் A-இல் ஒவ்வொரு வீரரின் பெயரும் உள்ளதா எனச் சரிபார்க்க வேண்டும். கண அடைப்பு { }-க்குள் அந்தப் பெயர் இருந்தால் ∈ ("உறுப்பு ஆகும்") எனவும், இல்லையெனில் ∉ ("உறுப்பு அல்ல") எனவும் எழுதுவோம்.',
          'A = {Ashwin, Murali Vijay, Vijay Shankar, Badrinath}',
          '\\begin{aligned} A = \\{ &\\text{Ashwin},\\ \\text{Murali Vijay}, \\\\ &\\text{Vijay Shankar},\\ \\text{Badrinath}\\} \\end{aligned}',
          '\\begin{gathered} A = \\{ \\text{அஸ்வின்}, \\\\ \\text{முரளிவிஜய்}, \\\\ \\text{விஜய்சங்கர்},\\ \\text{பத்ரிநாத்}\\} \\end{gathered}',
          'A = {அஸ்வின், முரளிவிஜய், விஜய்சங்கர், பத்ரிநாத்}'
        ),
        step(
          'Check subparts (i)–(iii): Scan the list inside A. Murali Vijay, Ashwin, and Badrinath all appear inside the braces of A, so each is an element of A.',
          '(i)–(iii) சரிபார்ப்பு: கணம் A-இன் பட்டியலில் முரளிவிஜய், அஸ்வின், பத்ரிநாத் ஆகிய மூவரும் இடம்பெற்றுள்ளனர். ஆகவே இம்மூவரும் A-இன் உறுப்புகள் ஆவர்.',
          '(i) Murali Vijay ∈ A; (ii) Ashwin ∈ A; (iii) Badrinath ∈ A',
          '\\begin{aligned} \\text{(i) Murali Vijay} &\\in A \\\\ \\text{(ii) Ashwin} &\\in A \\\\ \\text{(iii) Badrinath} &\\in A \\end{aligned}',
          '\\begin{aligned} \\text{(i) முரளிவிஜய்} &\\in A \\\\ \\text{(ii) அஸ்வின்} &\\in A \\\\ \\text{(iii) பத்ரிநாத்} &\\in A \\end{aligned}',
          '(i) முரளிவிஜய் ∈ A; (ii) அஸ்வின் ∈ A; (iii) பத்ரிநாத் ∈ A'
        ),
        step(
          'Check subparts (iv)–(v): Ganguly and Tendulkar do not appear anywhere in the four-element list of A, so neither belongs to A.',
          '(iv)–(v) சரிபார்ப்பு: கங்குலி மற்றும் டெண்டுல்கர் ஆகிய இருவரும் A-இன் நான்கு உறுப்புகளின் பட்டியலில் இல்லை. ஆகவே இவர்கள் A-இன் உறுப்புகள் அல்லர்.',
          '(iv) Ganguly ∉ A; (v) Tendulkar ∉ A',
          '\\begin{aligned} \\text{(iv) Ganguly} &\\notin A \\\\ \\text{(v) Tendulkar} &\\notin A \\end{aligned}',
          '\\begin{aligned} \\text{(iv) கங்குலி} &\\notin A \\\\ \\text{(v) டெண்டுல்கர்} &\\notin A \\end{aligned}',
          '(iv) கங்குலி ∉ A; (v) டெண்டுல்கர் ∉ A'
        ),
        step(
          'Understand Deeply — Concept & Why It Works: A set is a well-defined collection, meaning for any object x there is an unambiguous yes/no answer to "is x in A?". The symbol ∈ links a single element on the left to a set on the right.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கருத்தும் வழிமுறையும்: கணம் என்பது நன்கு வரையறுக்கப்பட்ட தொகுப்பு; எனவே எந்தவொரு பொருளும் அதில் உள்ளதா இல்லையா என்பதைத் தெளிவாகக் கூற முடியும். ∈ என்ற குறியீடு இடப்பக்கம் உள்ள ஓர் உறுப்பை வலப்பக்கம் உள்ள கணத்துடன் இணைக்கிறது.',
          'x ∈ A (belongs to A), x ∉ A (does not belong to A)',
          '\\begin{aligned} x &\\in A \\quad (\\text{belongs to } A) \\\\ x &\\notin A \\quad (\\text{does not belong to } A) \\end{aligned}',
          '\\begin{gathered} x \\in A \\\\ (A\\text{-இன் உறுப்பு}) \\\\ x \\notin A \\\\ (A\\text{-இல் இல்லை}) \\end{gathered}',
          'x ∈ A (A-இன் உறுப்பு), x ∉ A (A-இன் உறுப்பு அல்ல)'
        ),
        step(
          'Understand Deeply — Independent Verification & Watch Out: Set A has 4 players; our 3 "∈" answers match 3 of those 4 (only Vijay Shankar was not asked) and the 2 "∉" names are outside A. Watch out: even though Ganguly and Tendulkar are famous Indian cricketers, membership depends strictly on the given set A, not outside knowledge.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பும் கவனமும்: A-இல் 4 வீரர்கள் உள்ளனர்; 3 "∈" விடைகள் அவற்றுள் மூவரைக் குறிக்கின்றன (விஜய்சங்கர் கேட்கப்படவில்லை), 2 "∉" பெயர்கள் A-இல் இல்லை. கவனம்: கங்குலி, டெண்டுல்கர் ஆகியோர் புகழ்பெற்ற வீரர்களாக இருந்தாலும், கொடுக்கப்பட்ட கணம் A-இல் உள்ளார்களா என்பதே முக்கியம்.',
          'n(A) = 4: 3 tested in A, 1 untested in A, 2 outside A',
          'n(A) = 4, \\qquad \\text{3 in } A,\\ \\text{2 not in } A',
          '\\begin{gathered} n(A) = 4, \\\\ 3 \\text{ உள்ளே},\\ 2 \\text{ வெளியே} \\end{gathered}',
          'n(A) = 4: 3 உள்ளே, 2 வெளியே'
        )
      ],
      answer: '(i) ∈, (ii) ∈, (iii) ∈, (iv) ∉, (v) ∉.',
      answerTa: '(i) ∈, (ii) ∈, (iii) ∈, (iv) ∉, (v) ∉.',
      answerLatex: '\\begin{aligned} \\text{(i) } &\\in, \\quad \\text{(ii) } \\in, \\quad \\text{(iii) } \\in \\\\ \\text{(iv) } &\\notin, \\quad \\text{(v) } \\notin \\end{aligned}'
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
        en: 'Write the set of letters of the following words in Roster form (i) ASSESSMENT (ii) PRINCIPAL',
        ta: 'பின்வரும் சொற்களிலுள்ள எழுத்துக்களின் கணத்தைப் பட்டியல் முறையில் எழுதுக (i) ASSESSMENT (ii) PRINCIPAL'
      },
      difficulty: {
        level: 'easy',
        basis: 'Listing distinct letters of a word without repetition.'
      },
      steps: [
        step(
          'Quick Solution Plan: Roster (tabular) form lists every distinct element of a set inside curly braces { } separated by commas. Scan each word from left to right and write each new letter once, skipping any letter already recorded.',
          'விரைவுத் தீர்வு: பட்டியல் முறை என்பது கணத்தின் வெவ்வேறு உறுப்புகளைக் காற்புள்ளியிட்டு கண அடைப்பு { }-க்குள் எழுதுவதாகும். ஒவ்வொரு சொல்லையும் இடமிருந்து வலமாகப் பார்த்து, ஏற்கெனவே எழுதிய எழுத்துகளைத் தவிர்த்து ஒவ்வொரு தனித்த எழுத்தையும் ஒருமுறை மட்டும் எழுதுவோம்.',
          'Roster form: list distinct elements once inside { }',
          '\\begin{aligned} &\\text{Roster form:} \\\\ &\\text{distinct elements once inside } \\{\\ \\} \\end{aligned}',
          '\\begin{gathered} \\text{பட்டியல் முறை:} \\\\ \\text{தனித்த உறுப்புகள்} \\\\ \\text{ஒருமுறை மட்டும்} \\{\\ \\} \\end{gathered}',
          'பட்டியல் முறை: தனித்த உறுப்புகள் ஒருமுறை மட்டும் { }'
        ),
        step(
          '(i) Scan ASSESSMENT (10 letters): A, S, [skip S], E, [skip S], [skip S], M, [skip E], N, T. Removing the 3 repeated S’s and 1 repeated E leaves 6 distinct letters.',
          '(i) ASSESSMENT (10 எழுத்துகள்): A, S, [S தவிர்க்க], E, [S, S தவிர்க்க], M, [E தவிர்க்க], N, T. மீண்டும் வரும் 3 S மற்றும் 1 E-ஐ நீக்கினால் 6 வெவ்வேறு எழுத்துகள் கிடைக்கும்.',
          'X = {A, S, E, M, N, T}',
          '\\text{(i) } X = \\{A, S, E, M, N, T\\}',
          '\\text{(i) } X = \\{A, S, E, M, N, T\\}'
        ),
        step(
          '(ii) Scan PRINCIPAL (9 letters): P, R, I, N, C, [skip I], [skip P], A, L. Removing the repeated I and P leaves 7 distinct letters.',
          '(ii) PRINCIPAL (9 எழுத்துகள்): P, R, I, N, C, [I தவிர்க்க], [P தவிர்க்க], A, L. மீண்டும் வரும் I மற்றும் P-ஐ நீக்கினால் 7 வெவ்வேறு எழுத்துகள் கிடைக்கும்.',
          'Y = {P, R, I, N, C, A, L}',
          '\\text{(ii) } Y = \\{P, R, I, N, C, A, L\\}',
          '\\text{(ii) } Y = \\{P, R, I, N, C, A, L\\}'
        ),
        step(
          'Understand Deeply — Concept & Independent Verification: A set only records which elements belong to it—not how many times they appear or in what order. Independent count check: ASSESSMENT has 6 unique + 4 duplicate letters = 10 total; PRINCIPAL has 7 unique + 2 duplicate letters = 9 total.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கருத்தும் தனிப்பட்ட சரிபார்ப்பும்: ஒரு கணத்தில் உறுப்புகளின் வரிசையோ அவை மீண்டும் வரும் எண்ணிக்கையோ கணத்தை மாற்றாது. சரிபார்ப்பு: ASSESSMENT = 6 தனித்த + 4 மீண்டும் வந்தவை = 10 எழுத்துகள்; PRINCIPAL = 7 தனித்த + 2 மீண்டும் வந்தவை = 9 எழுத்துகள்.',
          'n(X) = 6 (6 + 4 = 10), n(Y) = 7 (7 + 2 = 9)',
          '\\begin{aligned} n(X) &= 6 \\quad (6 + 4 = 10) \\\\ n(Y) &= 7 \\quad (7 + 2 = 9) \\end{aligned}'
        ),
        step(
          'Understand Deeply — Common Misconception: Do not write {A, S, S, E, S, S, M, E, N, T} in roster form—duplicates clutter the set and mislead students into thinking n(X) = 10 instead of 6. Also, writing the same distinct letters in alphabetical order {A, E, M, N, S, T} represents the exact same set.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: {A, S, S, E, S, S, M, E, N, T} என மீண்டும் எழுதக் கூடாது; அவ்வாறு எழுதினால் n(X) = 10 என்ற தவறான எண்ணம் தோன்றும். அதே 6 எழுத்துகளை அகரவரிசையில் {A, E, M, N, S, T} என எழுதினாலும் அது அதே கணமே.',
          '{A, S, E, M, N, T} = {A, E, M, N, S, T}',
          '\\{A, S, E, M, N, T\\} = \\{A, E, M, N, S, T\\}'
        )
      ],
      answer: '(i) X = {A, S, E, M, N, T}; (ii) Y = {P, R, I, N, C, A, L}.',
      answerTa: '(i) X = {A, S, E, M, N, T}; (ii) Y = {P, R, I, N, C, A, L}.',
      answerLatex: '\\begin{aligned} \\text{(i) } X &= \\{A, S, E, M, N, T\\} \\\\ \\text{(ii) } Y &= \\{P, R, I, N, C, A, L\\} \\end{aligned}'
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
        ta: 'A = {1, 2, 3, 4, 5, 7, 9, 11} எனில் n(A) காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Counting the distinct elements of a finite set.'
      },
      steps: [
        step(
          'Quick Solution Plan: The symbol n(A) stands for the cardinal number of set A—the exact count of distinct elements inside A. Verify that no element is repeated, then count them carefully.',
          'விரைவுத் தீர்வு: n(A) என்பது கணம் A-இன் ஆதி எண்ணை—அதாவது அதில் உள்ள வெவ்வேறு உறுப்புகளின் மொத்த எண்ணிக்கையைக்—குறிக்கும். உறுப்புகள் மீண்டும் வரவில்லை என்பதை உறுதிப்படுத்தி ஒவ்வொன்றாக எண்ணுவோம்.',
          'A = {1, 2, 3, 4, 5, 7, 9, 11}',
          'A = \\{1, 2, 3, 4, 5, 7, 9, 11\\}'
        ),
        step(
          'Count the elements of A one by one (all 8 numbers are distinct): 1 (1st), 2 (2nd), 3 (3rd), 4 (4th), 5 (5th), 7 (6th), 9 (7th), 11 (8th).',
          'கணம் A-இன் வெவ்வேறு உறுப்புகளை வரிசையாக எண்ணுக: 1 (1-வது), 2 (2-வது), 3 (3-வது), 4 (4-வது), 5 (5-வது), 7 (6-வது), 9 (7-வது), 11 (8-வது).',
          'n(A) = 8',
          'n(A) = 8'
        ),
        step(
          'Understand Deeply — Independent Verification & Common Misconception: Notice that from 1 to 11 there are 11 natural numbers, and three numbers (6, 8, 10) are missing from A: 11 − 3 = 8, confirming n(A) = 8. Watch out: never mistake the largest element (11) for the cardinal number n(A).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பும் கவனமும்: 1 முதல் 11 வரையிலான 11 இயல் எண்களில் 6, 8, 10 ஆகிய மூன்று எண்கள் A-இல் இல்லை; எனவே 11 − 3 = 8 என்பது n(A) = 8-ஐ உறுதி செய்கிறது. கவனம்: மிகப்பெரிய உறுப்பான 11-ஐ ஆதி எண் எனத் தவறாகக் கொள்ளக் கூடாது.',
          '11 − 3 = 8 ⇒ n(A) = 8 (missing 6, 8, 10)',
          'n(A) = 11 - 3 = 8',
          'n(A) = 11 - 3 = 8'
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
        ta: 'P = {x : −3 ≤ x ≤ 0, x ∈ ℤ} மற்றும் Q = 210 என்ற எண்ணின் பகாக் காரணிகளின் தொகுப்பு, இவை இரண்டும் சமான கணங்களா?'
      },
      questionMath: {
        en: [
          'Are ',
          im('P = \\{x : -3 \\le x \\le 0,\\ x \\in \\mathbb{Z}\\}', 'P = {x : −3 ≤ x ≤ 0, x ∈ ℤ}'),
          ' and ',
          im('Q =', 'Q ='),
          ' The set of all prime factors of 210, equivalent sets?'
        ],
        ta: [
          im('P = \\{x : -3 \\le x \\le 0,\\ x \\in \\mathbb{Z}\\}', 'P = {x : −3 ≤ x ≤ 0, x ∈ ℤ}'),
          ' மற்றும் ',
          im('Q =', 'Q ='),
          ' 210 என்ற எண்ணின் பகாக் காரணிகளின் தொகுப்பு, இவை இரண்டும் சமான கணங்களா?'
        ]
      },
      difficulty: {
        level: 'easy',
        basis: 'Converting set-builder and descriptive forms to roster form and comparing cardinalities.'
      },
      steps: [
        step(
          'Quick Solution Plan: Two finite sets P and Q are equivalent (written P ≈ Q) if and only if they have the same number of elements, n(P) = n(Q). Here ":" means "such that" and ℤ denotes the set of integers {..., −3, −2, −1, 0, 1, 2, ...}. Convert both P and Q to roster form and compare their cardinalities.',
          'விரைவுத் தீர்வு: இரு முடிவுறு கணங்கள் சமான கணங்கள் (P ≈ Q) ஆக இருக்க அவற்றின் ஆதி எண்கள் சமமாக இருக்க வேண்டும், அதாவது n(P) = n(Q). இங்கு ":" என்பது "எனக் கொண்டு" என்பதையும் ℤ என்பது முழுக்களின் கணத்தையும் குறிக்கும். P மற்றும் Q இரண்டையும் பட்டியல் முறையில் எழுதி n(P), n(Q)-ஐ ஒப்பிடுவோம்.',
          'P ≈ Q iff n(P) = n(Q)',
          'P \\approx Q \\iff n(P) = n(Q)'
        ),
        step(
          'List P in roster form: Because ≤ includes both endpoints, the integers from −3 up to 0 inclusive are −3, −2, −1, and 0. Counting gives n(P) = 4.',
          'P-ஐப் பட்டியல் முறையில் எழுதுக: ≤ குறியீடு எல்லை எண்களையும் உள்ளடக்குவதால் −3 முதல் 0 வரையிலான முழுக்கள் −3, −2, −1, 0 ஆகும். ஆகவே n(P) = 4.',
          'P = {−3, −2, −1, 0} ⇒ n(P) = 4',
          '\\begin{aligned} P &= \\{-3, -2, -1, 0\\} \\\\ n(P) &= 4 \\end{aligned}'
        ),
        step(
          'List Q in roster form by prime factorising 210: divide successively by primes 2, 3, 5, and 7. Thus 210 = 2 × 3 × 5 × 7, giving Q = {2, 3, 5, 7} and n(Q) = 4.',
          '210-ஐப் பகாக் காரணிகளாகப் பிரித்து Q-ஐ எழுதுக: 210 = 2 × 3 × 5 × 7. ஆகவே பகாக் காரணிகளின் கணம் Q = {2, 3, 5, 7} மற்றும் n(Q) = 4.',
          '210 = 2 × 3 × 5 × 7 ⇒ Q = {2, 3, 5, 7}, n(Q) = 4',
          '\\begin{aligned} 210 &= 2 \\times 3 \\times 5 \\times 7 \\\\ Q &= \\{2, 3, 5, 7\\} \\implies n(Q) = 4 \\end{aligned}'
        ),
        step(
          'Compare cardinalities: Since n(P) = 4 and n(Q) = 4, both sets contain the exact same number of elements, so P and Q are equivalent sets.',
          'ஆதி எண்களை ஒப்பிடுக: n(P) = 4 மற்றும் n(Q) = 4 என்பதால் இரு கணங்களும் சம எண்ணிக்கையிலான உறுப்புகளைக் கொண்டுள்ளன; எனவே P மற்றும் Q சமான கணங்கள் ஆகும்.',
          'n(P) = n(Q) = 4 ⇒ P and Q are equivalent sets',
          'n(P) = n(Q) = 4 \\implies P \\approx Q'
        ),
        step(
          'Understand Deeply — Independent Verification: Multiply the elements of Q back: 2 × 3 = 6, 6 × 5 = 30, 30 × 7 = 210, and each of 2, 3, 5, 7 is prime (1 is neither prime nor composite). For P, the count of integers from a to b inclusive is b − a + 1 = 0 − (−3) + 1 = 4.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பு: Q-இன் உறுப்புகளைத் திருப்பிப் பெருக்கினால் 2 × 3 × 5 × 7 = 210; மேலும் 2, 3, 5, 7 அனைத்தும் பகா எண்கள் (1 பகா எண் அல்ல). P-க்கு எல்லைகள் உட்பட உள்ள முழுக்களின் எண்ணிக்கை 0 − (−3) + 1 = 4.',
          '2 × 3 × 5 × 7 = 210; 0 − (−3) + 1 = 4',
          '\\begin{aligned} 2 \\times 3 \\times 5 \\times 7 &= 210 \\\\ 0 - (-3) + 1 &= 4 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Common Misconception: Equivalent sets do NOT need to share any elements at all—here P and Q have completely different elements (P ≠ Q), yet they are equivalent (P ≈ Q) because a one-to-one pairing exists between their 4 elements.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: சமான கணங்களில் உறுப்புகள் ஒன்றாக இருக்க வேண்டியதில்லை. இங்கு P மற்றும் Q-இல் ஒரே ஒரு பொது உறுப்பு கூட இல்லை (P ≠ Q); இருப்பினும் இரண்டிலும் 4 உறுப்புகள் இருப்பதால் அவை சமான கணங்கள் (P ≈ Q) ஆகும்.',
          'n(P) = n(Q) = 4 (equivalent), even though P ≠ Q',
          'P \\approx Q \\quad \\text{even though} \\quad P \\neq Q',
          'P \\neq Q \\quad \\text{ஆயினும்} \\quad P \\approx Q',
          'P ≠ Q ஆயினும் P ≈ Q'
        )
      ],
      answer: 'Yes, P and Q are equivalent sets (n(P) = n(Q) = 4).',
      answerTa: 'ஆம், P மற்றும் Q ஆகியவை சமான கணங்கள் ஆகும் (n(P) = n(Q) = 4).',
      answerLatex: '\\begin{gathered} \\text{Yes, } P \\approx Q \\\\ n(P) = n(Q) = 4 \\end{gathered}',
      answerLatexTa: '\\begin{gathered} \\text{ஆம், } P \\approx Q \\\\ n(P) = n(Q) = 4 \\end{gathered}'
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
        ta: 'A = {x : x ∈ ℕ, 4 ≤ x ≤ 8} மற்றும் B = {4, 5, 6, 7, 8} என்பது சம கணங்களா என ஆராய்க.'
      },
      questionMath: {
        en: [
          'Are ',
          im('A = \\{x : x \\in \\mathbb{N},\\ 4 \\le x \\le 8\\}', 'A = {x : x ∈ ℕ, 4 ≤ x ≤ 8}'),
          ' and ',
          im('B = \\{4, 5, 6, 7, 8\\}', 'B = {4, 5, 6, 7, 8}'),
          ' equal sets?'
        ],
        ta: [
          im('A = \\{x : x \\in \\mathbb{N},\\ 4 \\le x \\le 8\\}', 'A = {x : x ∈ ℕ, 4 ≤ x ≤ 8}'),
          ' மற்றும் ',
          im('B = \\{4, 5, 6, 7, 8\\}', 'B = {4, 5, 6, 7, 8}'),
          ' என்பது சம கணங்களா என ஆராய்க.'
        ]
      },
      difficulty: {
        level: 'easy',
        basis: 'Converting set-builder form on natural numbers to roster form and comparing elements.'
      },
      steps: [
        step(
          'Quick Solution Plan: Two sets A and B are equal (A = B) if and only if they contain the exact same elements (every element of A is in B, and every element of B is in A). Here ℕ = {1, 2, 3, ...} is the set of natural numbers. Convert A to roster form and compare element by element with B.',
          'விரைவுத் தீர்வு: இரு கணங்கள் சம கணங்கள் (A = B) ஆக இருக்க, அவை சரியாக ஒரே உறுப்புகளைக் கொண்டிருக்க வேண்டும். இங்கு ℕ = {1, 2, 3, ...} என்பது இயல் எண்களின் கணம். A-ஐப் பட்டியல் முறையில் எழுதி B-உடன் ஒப்பிடுவோம்.',
          'A = B iff A and B have the exact same elements',
          'A = B \\iff (A \\subseteq B \\text{ and } B \\subseteq A)',
          'A = B \\iff (A \\subseteq B \\text{ மற்றும் } B \\subseteq A)',
          'A = B ⇔ (A ⊆ B மற்றும் B ⊆ A)'
        ),
        step(
          'Convert A to roster form: The inequality 4 ≤ x ≤ 8 uses "≤" at both ends, so both 4 and 8 are included. The natural numbers satisfying this are 4, 5, 6, 7, and 8.',
          'A-ஐப் பட்டியல் முறையில் எழுதுக: 4 ≤ x ≤ 8 என்ற நிபந்தனையில் இருபுறமும் ≤ உள்ளதால் 4 மற்றும் 8 ஆகியவையும் சேர்க்கப்படும். எனவே A-இன் இயல் எண்கள் 4, 5, 6, 7, 8 ஆகும்.',
          'A = {4, 5, 6, 7, 8}, B = {4, 5, 6, 7, 8}',
          '\\begin{aligned} A &= \\{4, 5, 6, 7, 8\\} \\\\ B &= \\{4, 5, 6, 7, 8\\} \\end{aligned}'
        ),
        step(
          'Compare A and B: Every element of A belongs to B and every element of B belongs to A, so A = B.',
          'A மற்றும் B-ஐ ஒப்பிடுக: A-இன் ஒவ்வொரு உறுப்பும் B-இலும், B-இன் ஒவ்வொரு உறுப்பும் A-இலும் உள்ளதால் A மற்றும் B சம கணங்கள் ஆகும்.',
          'A = B',
          '\\therefore A = B'
        ),
        step(
          'Understand Deeply — Independent Verification & Watch Out: Check the boundary rule—if the condition had been strict (4 < x < 8), then A would have been {5, 6, 7} and A ≠ B. Also remember: every pair of equal sets is automatically equivalent (n(A) = n(B) = 5), though equivalent sets need not be equal.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பும் கவனமும்: எல்லைக் குறியீட்டை எப்போதும் கவனிக்கவும்—4 < x < 8 என இருந்திருந்தால் A = {5, 6, 7} ஆகி A ≠ B என்றாகியிருக்கும். மேலும் சம கணங்கள் அனைத்தும் சமான கணங்களாகும் (n(A) = n(B) = 5); ஆனால் சமான கணங்கள் அனைத்தும் சம கணங்கள் அல்ல.',
          '4 ≤ x ≤ 8 includes 4 and 8 ⇒ n(A) = n(B) = 5 and A = B',
          'n(A) = n(B) = 5 \\quad \\text{and} \\quad A = B',
          'n(A) = n(B) = 5 \\quad \\text{மற்றும்} \\quad A = B',
          'n(A) = n(B) = 5 மற்றும் A = B'
        )
      ],
      answer: 'Yes, A and B are equal sets (A = B).',
      answerTa: 'ஆம், A மற்றும் B ஆகியவை சம கணங்கள் ஆகும் (A = B).',
      answerLatex: '\\text{Yes, } A = B',
      answerLatexTa: '\\text{ஆம், } A = B'
    },

    // Example 1.6
    {
      n: 6,
      ref: makeRef(9, 15, 10, 16),
      title: {
        en: 'Subset Symbols ⊆ and ⊈',
        ta: 'உட்கணக் குறியீடுகள் ⊆ மற்றும் ⊈'
      },
      q: {
        en: 'Insert the appropriate symbol ⊆ or ⊈ in each blank to make a true statement. (i) {10, 20, 30} ______ {10, 20, 30, 40} (ii) {p, q, r} ______ {w, x, y, z}',
        ta: 'கோடிட்ட இடங்களில் ⊆ அல்லது ⊈ எனத் தகுந்த குறியிட்டு நிரப்புக. (i) {10, 20, 30} ______ {10, 20, 30, 40} (ii) {p, q, r} ______ {w, x, y, z}'
      },
      diagram: { kind: 'venn', example: '1.6' },
      difficulty: {
        level: 'easy',
        basis: 'Checking whether every element of the left set lies in the right set.'
      },
      steps: [
        step(
          'Quick Solution Plan: Set X is a subset of set Y (written X ⊆ Y) if every single element of X is also an element of Y. If even one element of X is missing from Y, then X is not a subset of Y (written X ⊈ Y). Check each element of the left-hand set against the right-hand set.',
          'விரைவுத் தீர்வு: கணம் X-இல் உள்ள ஒவ்வொரு உறுப்பும் கணம் Y-இலும் இருந்தால் X என்பது Y-இன் உட்கணம் (X ⊆ Y) ஆகும். X-இல் உள்ள ஒரே ஒரு உறுப்பு Y-இல் இல்லையென்றாலும் X ⊈ Y என எழுதுவோம். இடப்பக்கக் கணத்தின் உறுப்புகளை வலப்பக்கக் கணத்துடன் சரிபார்ப்போம்.',
          'X ⊆ Y iff every x ∈ X satisfies x ∈ Y',
          '\\begin{gathered} X \\subseteq Y \\iff \\\\ (\\text{every } x \\in X \\text{ is in } Y) \\end{gathered}',
          '\\begin{gathered} X \\subseteq Y \\\\ \\iff \\text{ஒவ்வொரு } x \\in X \\\\ \\text{உம் } Y\\text{-இல் உள்ளது} \\end{gathered}',
          'X ⊆ Y ⇔ (X-இன் ஒவ்வொரு உறுப்பும் Y-இல் உள்ளது)'
        ),
        step(
          '(i) Check 10, 20, and 30 in {10, 20, 30, 40}: 10 ∈ {10, 20, 30, 40}, 20 ∈ {10, 20, 30, 40}, and 30 ∈ {10, 20, 30, 40}. Because every element on the left belongs to the right set, the first set is a subset of the second.',
          '(i) 10, 20, 30 ஆகியவற்றை {10, 20, 30, 40}-இல் சரிபார்க்கவும்: மூன்று உறுப்புகளும் வலப்பக்கக் கணத்தில் உள்ளதால் {10, 20, 30} என்பது {10, 20, 30, 40}-இன் உட்கணம் ஆகும்.',
          '{10, 20, 30} ⊆ {10, 20, 30, 40}',
          '\\text{(i) } \\{10, 20, 30\\} \\subseteq \\{10, 20, 30, 40\\}'
        ),
        step(
          '(ii) Check {p, q, r} against {w, x, y, z}: The element p belongs to {p, q, r}, but p ∉ {w, x, y, z}. One missing element is already enough to conclude that {p, q, r} is not a subset of {w, x, y, z}.',
          '(ii) {p, q, r} மற்றும் {w, x, y, z}-ஐ ஒப்பிடவும்: p என்ற உறுப்பு {p, q, r}-இல் உள்ளது, ஆனால் {w, x, y, z}-இல் இல்லை. ஒரே ஒரு உறுப்பு இல்லாததே உட்கணமல்ல என்பதற்குப் போதுமானது.',
          '{p, q, r} ⊈ {w, x, y, z}',
          '\\text{(ii) } \\{p, q, r\\} \\nsubseteq \\{w, x, y, z\\}'
        ),
        step(
          'Understand Deeply — Concept & Independent Verification: In the Venn diagram, (i) draws {10, 20, 30} completely inside {10, 20, 30, 40} (with 40 in the outer ring), confirming n({10, 20, 30}) = 3 ≤ 4 and full containment. In (ii), the two circles are completely separate—none of p, q, or r lies inside {w, x, y, z}.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கருத்தும் சரிபார்ப்பும்: வென்படத்தில் (i)-இல் {10, 20, 30} வட்டம் முழுவதும் {10, 20, 30, 40} வட்டத்திற்குள் அடங்குகிறது. ஆனால் (ii)-இல் p, q, r எதுவுமே {w, x, y, z} வட்டத்திற்குள் இல்லை.',
          '10, 20, 30 ∈ {10, 20, 30, 40}; p, q, r ∉ {w, x, y, z}',
          '\\begin{gathered} 10, 20, 30 \\in \\{10, 20, 30, 40\\} \\\\ p \\notin \\{w, x, y, z\\} \\end{gathered}'
        ),
        step(
          'Understand Deeply — Common Misconception: Do not confuse ∈ (element-to-set) with ⊆ (set-to-set). We write 10 ∈ {10, 20, 30, 40} for a single element, but {10, 20, 30} ⊆ {10, 20, 30, 40} when comparing two sets. Also note that ⊆ allows equality, whereas ⊂ denotes a proper subset.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: ∈ (உறுப்பு → கணம்) மற்றும் ⊆ (கணம் → கணம்) ஆகியவற்றைக் குழப்பக் கூடாது. 10 ∈ {10, 20, 30, 40} என உறுப்புக்கும், {10, 20, 30} ⊆ {10, 20, 30, 40} என கணத்திற்கும் எழுத வேண்டும்.',
          '10 ∈ {10, 20, 30, 40} (element), {10} ⊆ {10, 20, 30, 40} (set)',
          '\\begin{aligned} 10 &\\in \\{10, 20, 30, 40\\} \\\\ \\{10\\} &\\subseteq \\{10, 20, 30, 40\\} \\end{aligned}'
        )
      ],
      answer: '(i) ⊆; (ii) ⊈.',
      answerTa: '(i) ⊆; (ii) ⊈.',
      answerLatex: '\\begin{gathered} \\text{(i) } \\{10, 20, 30\\} \\\\ \\subseteq \\{10, 20, 30, 40\\} \\\\ \\text{(ii) } \\{p, q, r\\} \\\\ \\nsubseteq \\{w, x, y, z\\} \\end{gathered}'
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
        ta: 'A = {a, b} என்ற கணத்தின் உட்கணங்களை எழுதுக.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Systematic enumeration of subsets by size (0, 1, 2).'
      },
      steps: [
        step(
          'Quick Solution Plan: To avoid missing any subset of A = {a, b}, list subsets systematically by size: 0 elements (the empty set ∅), 1 element (singletons), and 2 elements (the full set A). Because each of the 2 elements can be either included or excluded, we expect 2² = 4 subsets in total.',
          'விரைவுத் தீர்வு: எந்த உட்கணமும் விடுபடாமல் இருக்க, உறுப்புகளின் எண்ணிக்கை வாரியாக எழுதுவோம்: 0 உறுப்புகள் (வெற்றுக் கணம் ∅), 1 உறுப்பு (ஓருறுப்புக் கணங்கள்), 2 உறுப்புகள் (முழுக் கணம் A). n(A) = 2 என்பதால் மொத்தம் 2² = 4 உட்கணங்கள் கிடைக்கும்.',
          'n(A) = 2 ⇒ expected subsets = 2² = 4',
          'n(A) = 2 \\implies n[P(A)] = 2^2 = 4'
        ),
        step(
          'Form each subset by size: 0 elements → ∅; 1 element → {a} and {b}; 2 elements → {a, b}.',
          'உறுப்புகளின் எண்ணிக்கைப்படி உட்கணங்களை எழுதுக: 0 உறுப்புகள் → ∅; 1 உறுப்பு → {a}, {b}; 2 உறுப்புகள் → {a, b}.',
          'Subsets of A: ∅, {a}, {b}, {a, b}',
          '\\begin{aligned} \\text{0 elements:} &\\quad \\emptyset \\\\ \\text{1 element:} &\\quad \\{a\\},\\ \\{b\\} \\\\ \\text{2 elements:} &\\quad \\{a, b\\} \\end{aligned}',
          '\\begin{aligned} \\text{0 உறுப்புகள்:} &\\quad \\emptyset \\\\ \\text{1 உறுப்பு:} &\\quad \\{a\\},\\ \\{b\\} \\\\ \\text{2 உறுப்புகள்:} &\\quad \\{a, b\\} \\end{aligned}',
          '0 உறுப்புகள்: ∅; 1 உறுப்பு: {a}, {b}; 2 உறுப்புகள்: {a, b}'
        ),
        step(
          'Understand Deeply — Concept & Independent Verification: Why is the empty set ∅ a subset of A? Because ∅ has no element that could lie outside A! Counting our list gives 1 + 2 + 1 = 4 subsets, matching 2² = 4 exactly.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கருத்தும் சரிபார்ப்பும்: வெற்றுக் கணம் ∅ ஏன் A-இன் உட்கணமாகும்? ஏனெனில் A-க்கு வெளியே உள்ள எந்த உறுப்பும் ∅-இல் இல்லை! நம் பட்டியலில் 1 + 2 + 1 = 4 உட்கணங்கள் உள்ளன; இது 2² = 4-உடன் சரியாகப் பொருந்துகிறது.',
          '1 + 2 + 1 = 4 = 2²; ∅ ⊆ A and A ⊆ A',
          '1 + 2 + 1 = 4 = 2^2, \\qquad \\emptyset \\subseteq A,\\quad A \\subseteq A'
        ),
        step(
          'Understand Deeply — Common Misconception: Students often forget either ∅ or {a, b} itself, or write bare letters a, b instead of sets {a}, {b}. Every subset must be a set, so single elements must be enclosed in braces {a} and {b}, while ∅ is written without extra braces.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: வெற்றுக் கணம் ∅ அல்லது முழுக் கணம் {a, b}-ஐ மறந்துவிடுவதும், {a}, {b} என்பதற்குப் பதிலாக வெறும் a, b என எழுதுவதும் பொதுவான தவறுகள். உட்கணங்கள் எப்போதும் கணங்களாகவே எழுதப்பட வேண்டும்; ∅-ஐ {∅} என எழுதக் கூடாது.',
          '{a} ⊆ A (subset), whereas a ∈ A (element)',
          '\\{a\\} \\subseteq A, \\qquad \\emptyset \\neq \\{\\emptyset\\}'
        )
      ],
      answer: '∅, {a}, {b}, {a, b}.',
      answerTa: '∅, {a}, {b}, {a, b}.',
      answerLatex: '\\emptyset,\\quad \\{a\\},\\quad \\{b\\},\\quad \\{a, b\\}'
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
        ta: 'A = {20, 22, 23, 24} B = {25, 30, 40, 45} என்பவை வெட்டாக்கணங்களா என ஆராய்க.'
      },
      diagram: { kind: 'venn', example: '1.8' },
      difficulty: {
        level: 'easy',
        basis: 'Computing intersection A ∩ B and checking if it is empty.'
      },
      steps: [
        step(
          'Quick Solution Plan: Two sets A and B are called disjoint sets if they share no common elements—that is, their intersection A ∩ B is the empty set ∅. Compute A ∩ B to test whether any number belongs to both A and B.',
          'விரைவுத் தீர்வு: இரு கணங்களுக்குப் பொதுவான உறுப்புகள் எதுவுமே இல்லையெனில்—அதாவது அவற்றின் வெட்டு A ∩ B = ∅ எனில்—அவை வெட்டாக் கணங்கள் எனப்படும். A ∩ B கண்டு பொது உறுப்புகள் உள்ளனவா எனச் சோதிப்போம்.',
          'A and B are disjoint iff A ∩ B = ∅',
          'A \\text{ and } B \\text{ disjoint} \\iff A \\cap B = \\emptyset',
          '\\begin{gathered} A, B \\text{ வெட்டாக் கணங்கள்} \\\\ \\iff A \\cap B = \\emptyset \\end{gathered}',
          'A, B வெட்டாக் கணங்கள் ⇔ A ∩ B = ∅'
        ),
        step(
          'Compare every element of A = {20, 22, 23, 24} with B = {25, 30, 40, 45}: none of 20, 22, 23, or 24 appears in B, so the intersection has no elements.',
          'A = {20, 22, 23, 24} மற்றும் B = {25, 30, 40, 45} ஆகியவற்றை ஒப்பிடுக: 20, 22, 23, 24 ஆகிய எவையும் B-இல் இல்லை; எனவே வெட்டுக் கணம் வெற்றுக் கணமாகும்.',
          'A ∩ B = {20, 22, 23, 24} ∩ {25, 30, 40, 45} = { } = ∅',
          '\\begin{gathered} A \\cap B = \\{20, 22, 23, 24\\} \\\\ \\cap \\{25, 30, 40, 45\\} \\\\ = \\{\\ \\} = \\emptyset \\end{gathered}'
        ),
        step(
          'Since A ∩ B = ∅, conclude that A and B are disjoint sets.',
          'A ∩ B = ∅ என்பதால் A மற்றும் B ஆகியவை வெட்டாக் கணங்கள் ஆகும்.',
          'A ∩ B = ∅ ⇒ A and B are disjoint sets',
          'A \\cap B = \\emptyset \\implies A, B \\text{ are disjoint}',
          'A \\cap B = \\emptyset \\implies A, B \\text{ வெட்டாக் கணங்கள்}',
          'A ∩ B = ∅ ⇒ A, B வெட்டாக் கணங்கள்'
        ),
        step(
          'Understand Deeply — Independent Verification: Every element in A is at most 24 (max A = 24), while every element in B is at least 25 (min B = 25). Since 24 < 25, the two number ranges cannot possibly overlap, guaranteeing A ∩ B = ∅. In the Venn diagram, A and B appear as completely separate circles.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பு: A-இன் மிகப்பெரிய உறுப்பு 24; B-இன் மிகச்சிறிய உறுப்பு 25. 24 < 25 என்பதால் இவ்விரு கணங்களும் ஒருபோதும் வெட்டிக்கொள்ள முடியாது. வென்படத்தில் இவை தனித்தனி வட்டங்களாகக் காட்டப்படுகின்றன.',
          'max(A) = 24 < 25 = min(B) ⇒ A ∩ B = ∅',
          '\\max(A) = 24 < 25 = \\min(B) \\implies A \\cap B = \\emptyset'
        ),
        step(
          'Understand Deeply — Common Misconception: Do not write A ∩ B = {0} or A ∩ B = {∅}. Both {0} and {∅} have 1 element, whereas the empty set ∅ = { } has 0 elements.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: வெற்றுக் கணத்தை {0} என்றோ {∅} என்றோ எழுதக் கூடாது; அவற்றில் தலா 1 உறுப்பு உள்ளது. வெற்றுக் கணத்தை { } அல்லது ∅ என்றே எழுத வேண்டும்.',
          'n(∅) = 0, but n({0}) = 1',
          'n(\\emptyset) = 0 \\neq 1 = n(\\{0\\})'
        )
      ],
      answer: 'Yes, A and B are disjoint sets because A ∩ B = ∅.',
      answerTa: 'ஆம், A ∩ B = ∅ என்பதால் A மற்றும் B ஆகியவை வெட்டாக் கணங்கள் ஆகும்.',
      answerLatex: '\\begin{gathered} A \\cap B = \\emptyset \\\\ \\implies \\text{Yes, disjoint sets} \\end{gathered}',
      answerLatexTa: '\\begin{gathered} A \\cap B = \\emptyset \\\\ \\text{ஆம், வெட்டாக் கணங்கள்} \\end{gathered}'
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
        ta: 'X = {a, b, c, x, y, z} என்ற கணத்தின் உட்கணங்களின் எண்ணிக்கையையும், தகு உட்கணங்களின் எண்ணிக்கையையும் காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Direct application of 2ⁿ and 2ⁿ − 1 formulas.'
      },
      steps: [
        step(
          'Quick Solution Plan: We need two counts for X = {a, b, c, x, y, z}: (1) total subsets, which equals the cardinality of the power set n[P(X)] = 2ᵐ where m = n(X), and (2) proper subsets, which exclude only the set X itself: 2ᵐ − 1.',
          'விரைவுத் தீர்வு: X = {a, b, c, x, y, z} என்ற கணத்திற்கு இரு எண்ணிக்கைகளைக் காண வேண்டும்: (1) மொத்த உட்கணங்கள் = அடுக்குக் கணத்தின் ஆதி எண் n[P(X)] = 2ᵐ (இங்கு m = n(X)), (2) தகு உட்கணங்கள் = அதே கணம் X-ஐ மட்டும் நீக்கினால் 2ᵐ − 1.',
          'm = n(X) = 6; n[P(X)] = 2ᵐ, proper subsets = 2ᵐ − 1',
          '\\begin{gathered} n(X) = 6 \\\\ n[P(X)] = 2^m \\\\ \\text{proper subsets} = 2^m - 1 \\end{gathered}',
          '\\begin{gathered} n(X) = 6 \\\\ n[P(X)] = 2^m \\\\ \\text{தகு உட்கணங்கள்} \\\\ = 2^m - 1 \\end{gathered}',
          'n(X) = 6; n[P(X)] = 2ᵐ, தகு உட்கணங்கள் = 2ᵐ − 1'
        ),
        step(
          'Compute the number of subsets by substituting m = 6 into 2ᵐ: multiply 2 six times (2 × 2 × 2 × 2 × 2 × 2 = 64).',
          'm = 6 என 2ᵐ-இல் பிரதியிட்டு மொத்த உட்கணங்களின் எண்ணிக்கையைக் காண்க: 2⁶ = 2 × 2 × 2 × 2 × 2 × 2 = 64.',
          'Number of subsets = n[P(X)] = 2⁶ = 64',
          'n[P(X)] = 2^6 = 64'
        ),
        step(
          'Compute the number of proper subsets: every subset except X itself is a proper subset (since A ⊂ X requires A ⊆ X and A ≠ X), so subtract 1 from 64.',
          'தகு உட்கணங்களின் எண்ணிக்கையைக் காண்க: X என்ற அதே கணம் தவிர மற்ற அனைத்து உட்கணங்களும் தகு உட்கணங்கள் ஆகும்; எனவே 64-இலிருந்து 1-ஐக் கழிக்கவும்.',
          'Number of proper subsets = n[P(X)] − 1 = 2⁶ − 1 = 64 − 1 = 63',
          '\\begin{aligned} \\text{Proper subsets} &= 2^6 - 1 \\\\ &= 64 - 1 = 63 \\end{aligned}',
          '\\begin{gathered} \\text{தகு உட்கணங்கள்} \\\\ = 2^6 - 1 \\\\ = 64 - 1 = 63 \\end{gathered}',
          'தகு உட்கணங்கள் = 2⁶ − 1 = 64 − 1 = 63'
        ),
        step(
          'Understand Deeply — Concept & Why 2⁶ Works: To build any subset of X, make an independent yes/no choice (2 choices) for each of the 6 elements a, b, c, x, y, z. By the multiplication principle, there are 2 × 2 × 2 × 2 × 2 × 2 = 64 combinations. Independent check by subset size: 1 + 6 + 15 + 20 + 15 + 6 + 1 = 64.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஏன் 2⁶ மற்றும் தனிப்பட்ட சரிபார்ப்பு: X-இன் 6 உறுப்புகளில் ஒவ்வொன்றையும் சேர்க்கலாம் அல்லது விடலாம் (2 வழிகள்); ஆகவே 2⁶ = 64 உட்கணங்கள். அளவு வாரியான சரிபார்ப்பு: 1 + 6 + 15 + 20 + 15 + 6 + 1 = 64.',
          '1 + 6 + 15 + 20 + 15 + 6 + 1 = 64',
          '1 + 6 + 15 + 20 + 15 + 6 + 1 = 64'
        ),
        step(
          'Understand Deeply — Common Misconception: Do not compute 2⁶ as 2 × 6 = 12, and do not subtract 2 for proper subsets! The empty set ∅ IS a proper subset of X (since ∅ ⊆ X and ∅ ≠ X); only X itself is the one improper subset.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: 2⁶ என்பது 2 × 6 = 12 அல்ல, 64 ஆகும். மேலும் தகு உட்கணங்களுக்கு 2-ஐக் கழிக்கக் கூடாது—வெற்றுக் கணம் ∅ ஒரு தகு உட்கணமே; முழுக் கணம் X மட்டுமே ஒரே தகா உட்கணம்.',
          '∅ ⊂ X (proper), X ⊄ X (improper) ⇒ 64 − 1 = 63',
          '\\begin{aligned} \\emptyset &\\subset X \\quad (\\text{proper subset}) \\\\ X &\\text{ is the only improper subset} \\end{aligned}',
          '\\begin{gathered} \\emptyset \\subset X \\quad (\\text{தகு உட்கணம்}) \\\\ X \\text{ மட்டுமே தகா உட்கணம்} \\end{gathered}',
          '∅ ⊂ X (தகு உட்கணம்); X மட்டுமே ஒரே தகா உட்கணம்'
        )
      ],
      answer: 'Number of subsets = 64; Number of proper subsets = 63.',
      answerTa: 'உட்கணங்களின் எண்ணிக்கை = 64; தகு உட்கணங்களின் எண்ணிக்கை = 63.',
      answerLatex: '\\begin{aligned} \\text{Number of subsets} &= 64 \\\\ \\text{Number of proper subsets} &= 63 \\end{aligned}',
      answerLatexTa: '\\begin{gathered} \\text{உட்கணங்களின்} \\\\ \\text{எண்ணிக்கை} = 64 \\\\ \\text{தகு உட்கணங்களின்} \\\\ \\text{எண்ணிக்கை} = 63 \\end{gathered}'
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
      diagram: { kind: 'venn', example: '1.10' },
      difficulty: {
        level: 'easy',
        basis: 'Removing elements of A from the universal set U.'
      },
      steps: [
        step(
          'Quick Solution Plan: Here U is the universal set (all elements under consideration) and A′ (read "A complement" or Aᶜ) is the set of all elements in U that are NOT in A. Cross out every element of A from U; the leftover elements form A′.',
          'விரைவுத் தீர்வு: இங்கு U என்பது அனைத்துக் கணம்; A′ ("A-இன் நிரப்பிக் கணம்") என்பது U-இல் இருந்து A-இல் இல்லாத அனைத்து உறுப்புகளின் கணமாகும். U-இலிருந்து A-இன் உறுப்புகளை நீக்கினால் மீதமுள்ளவை A′ ஆகும்.',
          'A′ = U − A = {x : x ∈ U and x ∉ A}',
          'A\' = U - A = \\{x : x \\in U,\\ x \\notin A\\}'
        ),
        step(
          'Remove the elements of A = {c, d, g, j} from U = {c, d, e, f, g, h, i, j}. The remaining elements are e, f, h, and i.',
          'U = {c, d, e, f, g, h, i, j}-இலிருந்து A = {c, d, g, j} உறுப்புகளை நீக்கவும். மீதமுள்ள உறுப்புகள் e, f, h, i ஆகும்.',
          'A′ = {c, d, e, f, g, h, i, j} − {c, d, g, j} = {e, f, h, i}',
          '\\begin{gathered} A\' = \\{c, d, e, f, g, h, i, j\\} \\\\ - \\{c, d, g, j\\} \\\\ = \\{e, f, h, i\\} \\end{gathered}'
        ),
        step(
          'Understand Deeply — Concept & Independent Verification: Together, A and A′ partition the entire universal set U with zero overlap: A ∪ A′ = {c, d, g, j} ∪ {e, f, h, i} = U, A ∩ A′ = ∅, and n(A) + n(A′) = 4 + 4 = 8 = n(U). The Venn diagram shows A inside the circle and A′ shaded outside.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கருத்தும் தனிப்பட்ட சரிபார்ப்பும்: A மற்றும் A′ ஆகியவை பொது உறுப்பு இன்றி அனைத்துக் கணம் U-ஐ முழுமையாக்குகின்றன: A ∪ A′ = U, A ∩ A′ = ∅, மற்றும் n(A) + n(A′) = 4 + 4 = 8 = n(U). வென்படத்தில் வட்டத்திற்கு வெளியே நிழலிட்ட பகுதி A′ ஆகும்.',
          'A ∪ A′ = U, A ∩ A′ = ∅, n(A) + n(A′) = 4 + 4 = 8 = n(U)',
          '\\begin{gathered} A \\cup A\' = U \\\\ A \\cap A\' = \\emptyset \\\\ n(A) + n(A\') = 4 + 4 \\\\ = 8 = n(U) \\end{gathered}'
        ),
        step(
          'Understand Deeply — Common Misconception: A complement depends completely on the universal set U. Do not include letters like a or b in A′ just because they are in the alphabet—only elements that actually belong to the given U = {c, d, e, f, g, h, i, j} can belong to A′.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: நிரப்பிக் கணம் எப்போதும் கொடுக்கப்பட்ட அனைத்துக் கணம் U-ஐச் சார்ந்தது. ஆங்கில எழுத்துகள் என்பதற்காக a, b போன்ற U-இல் இல்லாத எழுத்துகளை A′-இல் சேர்க்கக் கூடாது.',
          'A′ ⊆ U (only elements of U outside A)',
          'A\' \\subseteq U, \\qquad a, b \\notin U \\implies a, b \\notin A\''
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
        en: 'If P = {m, n} and Q = {m, i, j}, then, represent P and Q in Venn diagram and hence find P ∪ Q.',
        ta: 'P = {m, n} மற்றும் Q = {m, i, j} எனில், P மற்றும் Q என்ற கணங்களை வென் படத்தில் குறித்து, அதன் மூலம் P ∪ Q காண்க.'
      },
      diagram: { kind: 'venn', example: '1.11' },
      difficulty: {
        level: 'easy',
        basis: 'Placing common and unique elements in two overlapping circles and taking their union.'
      },
      steps: [
        step(
          'Quick Solution Plan: First find any shared elements between P and Q so we know whether the circles overlap. Here m belongs to both P and Q, so draw two overlapping circles, place m in the center overlap P ∩ Q, place the remaining elements in their "only" crescents, and read P ∪ Q (all elements in P or Q or both).',
          'விரைவுத் தீர்வு: முதலில் P மற்றும் Q-க்குப் பொதுவான உறுப்பைக் காண்போம். இங்கு m இரு கணங்களிலும் உள்ளதால், வெட்டும் இரு வட்டங்களை வரைந்து, நடுப்பகுதியில் m-ஐயும், P-இல் மட்டும் n-ஐயும், Q-இல் மட்டும் i, j-ஐயும் குறித்து, இரு வட்டங்களிலும் உள்ள அனைத்து உறுப்புகளையும் சேர்த்து P ∪ Q காண்போம்.',
          'P = {m, n}, Q = {m, i, j}; common element: P ∩ Q = {m}',
          '\\begin{aligned} P &= \\{m, n\\}, \\quad Q = \\{m, i, j\\} \\\\ P \\cap Q &= \\{m\\} \\end{aligned}'
        ),
        step(
          'Place elements in the three disjoint Venn regions: P only = {n} (left crescent), overlap P ∩ Q = {m} (center lens), and Q only = {i, j} (right crescent). Shade both circles to show the union P ∪ Q.',
          'வென்படத்தின் மூன்று பகுதிகளில் உறுப்புகளைக் குறிக்கவும்: P மட்டும் = {n}, பொதுப்பகுதி P ∩ Q = {m}, Q மட்டும் = {i, j}. சேர்ப்பு P ∪ Q-ஐக் காட்ட இரு வட்டங்களையும் நிழலிடுக.',
          'P − Q = {n}, P ∩ Q = {m}, Q − P = {i, j}',
          'P - Q = \\{n\\}, \\quad P \\cap Q = \\{m\\}, \\quad Q - P = \\{i, j\\}'
        ),
        step(
          'Read P ∪ Q from the shaded Venn diagram by collecting every element inside circle P or circle Q, listing the shared element m once.',
          'நிழலிட்ட வென்படத்திலிருந்து P அல்லது Q-இல் உள்ள அனைத்து உறுப்புகளையும் (பொதுவான m-ஐ ஒருமுறை மட்டும்) சேர்த்து எழுதுக.',
          'P ∪ Q = {n, m, i, j}',
          'P \\cup Q = \\{n, m, i, j\\}'
        ),
        step(
          'Understand Deeply — Independent Verification & Watch Out: Putting m in the overlap guarantees we never write {m, n, m, i, j}. Check the cardinality identity: n(P) + n(Q) − n(P ∩ Q) = 2 + 3 − 1 = 4, which matches our 4-element set {n, m, i, j}. Also confirm P ⊆ P ∪ Q and Q ⊆ P ∪ Q.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பும் கவனமும்: பொது உறுப்பு m-ஐ நடுப்பகுதியில் வைப்பதால் m இருமுறை எழுதப்படுவதில்லை. ஆதி எண் சரிபார்ப்பு: n(P) + n(Q) − n(P ∩ Q) = 2 + 3 − 1 = 4; இது {n, m, i, j}-இன் 4 உறுப்புகளுக்குச் சமம்.',
          'n(P ∪ Q) = 2 + 3 − 1 = 4',
          'n(P \\cup Q) = n(P) + n(Q) - n(P \\cap Q) = 2 + 3 - 1 = 4'
        )
      ],
      answer: 'P ∪ Q = {n, m, i, j}',
      answerTa: 'P ∪ Q = {n, m, i, j}',
      answerLatex: 'P \\cup Q = \\{n, m, i, j\\}'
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
        ta: 'A = {x : x ஓர் இரட்டை இயல் எண் மற்றும் 1 < x ≤ 12}, B = {x : x ஆனது 3 இன் மடங்கு, x ∈ ℕ மற்றும் x ≤ 12} A ∩ B காண்க.'
      },
      questionMath: {
        en: [
          'Let ',
          im('A = \\{x : x', 'A = {x : x'),
          ' is an even natural number and ',
          im('1 < x \\le 12\\}', '1 < x ≤ 12}'),
          ' and ',
          im('B = \\{x : x', 'B = {x : x'),
          ' is a multiple of ',
          im('3,\\ x \\in \\mathbb{N}', '3, x ∈ ℕ'),
          ' and ',
          im('x \\le 12\\}', 'x ≤ 12}'),
          ' be two sets. Find ',
          im('A \\cap B', 'A ∩ B'),
          '.'
        ],
        ta: [
          im('A = \\{x : x', 'A = {x : x'),
          ' ஓர் இரட்டை இயல் எண் மற்றும் ',
          im('1 < x \\le 12\\}', '1 < x ≤ 12}'),
          ', ',
          im('B = \\{x : x', 'B = {x : x'),
          ' ஆனது 3 இன் மடங்கு, ',
          im('x \\in \\mathbb{N}', 'x ∈ ℕ'),
          ' மற்றும் ',
          im('x \\le 12\\}', 'x ≤ 12}'),
          ' ',
          im('A \\cap B', 'A ∩ B'),
          ' காண்க.'
        ]
      },
      diagram: { kind: 'venn', example: '1.12' },
      difficulty: {
        level: 'easy',
        basis: 'Converting two set-builder sets to roster form and finding common elements.'
      },
      steps: [
        step(
          'Quick Solution Plan: The symbol ∩ denotes intersection—elements that belong to BOTH A and B. Since both sets are given in set-builder form on natural numbers ℕ = {1, 2, 3, ...}, first write A and B in roster form, then pick their common elements.',
          'விரைவுத் தீர்வு: ∩ என்ற குறியீடு வெட்டுக் கணத்தை—அதாவது A மற்றும் B ஆகிய இரண்டிலும் பொதுவாக உள்ள உறுப்புகளைக்—குறிக்கும். முதலில் A மற்றும் B ஆகியவற்றைப் பட்டியல் முறையில் எழுதி, பொது உறுப்புகளைத் தேர்ந்தெடுப்போம்.',
          'A ∩ B = {x : x ∈ A and x ∈ B}',
          'A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}',
          'A \\cap B = \\{x : x \\in A \\text{ மற்றும் } x \\in B\\}',
          'A ∩ B = {x : x ∈ A மற்றும் x ∈ B}'
        ),
        step(
          'Write A and B in roster form: A takes even natural numbers with 1 < x ≤ 12 (2 up to 12 inclusive); B takes multiples of 3 in ℕ up to 12 inclusive (3 × 1, 3 × 2, 3 × 3, 3 × 4).',
          'A மற்றும் B-ஐப் பட்டியல் முறையில் எழுதுக: 1 < x ≤ 12-இல் உள்ள இரட்டை இயல் எண்கள் A = {2, 4, 6, 8, 10, 12}; 12 வரையிலான 3-இன் மடங்குகள் B = {3, 6, 9, 12}.',
          'A = {2, 4, 6, 8, 10, 12}; B = {3, 6, 9, 12}',
          '\\begin{aligned} A &= \\{2, 4, 6, 8, 10, 12\\} \\\\ B &= \\{3, 6, 9, 12\\} \\end{aligned}'
        ),
        step(
          'Pick the elements common to both A and B: only 6 and 12 appear in both lists (as shown in the highlighted overlap of the Venn diagram).',
          'A மற்றும் B ஆகிய இரண்டிலும் உள்ள பொது உறுப்புகளை எழுதுக: 6 மற்றும் 12 மட்டுமே இரு கணங்களிலும் உள்ளன (வென்படத்தின் நடுப்பகுதி).',
          'A ∩ B = {6, 12}',
          'A \\cap B = \\{6, 12\\}'
        ),
        step(
          'Understand Deeply — Independent Verification: An even natural number is a multiple of 2. Numbers that are multiples of BOTH 2 and 3 are precisely the multiples of lcm(2, 3) = 6. Between 1 and 12 inclusive, the multiples of 6 are indeed 6 and 12—matching A ∩ B = {6, 12} independently.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பு: இரட்டை எண் என்பது 2-இன் மடங்கு; 2-இன் மடங்காகவும் 3-இன் மடங்காகவும் உள்ள எண்கள் மீ.பொ.ம(2, 3) = 6-இன் மடங்குகளாகவே இருக்கும். 1 முதல் 12 வரை உள்ள 6-இன் மடங்குகள் 6, 12 மட்டுமே.',
          'lcm(2, 3) = 6 ⇒ multiples of 6 in (1, 12] are {6, 12}',
          '\\operatorname{lcm}(2, 3) = 6 \\implies A \\cap B = \\{6, 12\\}'
        ),
        step(
          'Understand Deeply — Common Misconception: Do not include 0 in A or B because 0 ∉ ℕ (natural numbers start at 1). Also check the endpoint ≤ 12: because it is "≤" and not "<", 12 must be included in both A and B, and therefore in A ∩ B.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: இயல் எண்கள் ℕ = {1, 2, 3, ...} 1-இல் தொடங்குவதால் 0-ஐச் சேர்க்கக் கூடாது. மேலும் x ≤ 12 என்பதால் 12-ஐ விட்டுவிடாமல் கட்டாயம் சேர்க்க வேண்டும்.',
          '0 ∉ ℕ; 12 ≤ 12 ⇒ 12 ∈ A ∩ B',
          '0 \\notin \\mathbb{N}, \\qquad 12 \\in A \\cap B'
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
          'Quick Solution Plan: Here C = { } is the empty (null) set ∅, which contains zero elements. The intersection A ∩ C asks for elements present in BOTH A and C; because C has no elements at all, nothing can belong to both.',
          'விரைவுத் தீர்வு: இங்கு C = { } என்பது உறுப்புகளே இல்லாத வெற்றுக் கணம் (∅) ஆகும். A ∩ C என்பது A மற்றும் C இரண்டிலும் பொதுவாக உள்ள உறுப்புகளின் கணம்; C-இல் உறுப்புகளே இல்லாததால் பொது உறுப்புகள் இருக்க வாய்ப்பில்லை.',
          'A = {2, 3}, C = { } = ∅',
          'A = \\{2, 3\\}, \\qquad C = \\{\\ \\} = \\emptyset'
        ),
        step(
          'Check each element of A: 2 ∉ C and 3 ∉ C. Since there is no common element between A and C, their intersection is the empty set.',
          'A-இன் உறுப்புகளைச் சோதிக்கவும்: 2 ∉ C மற்றும் 3 ∉ C. எனவே A மற்றும் C-க்குப் பொதுவான உறுப்புகள் எதுவுமில்லை; ஆகவே வெட்டு வெற்றுக் கணமாகும்.',
          'A ∩ C = {2, 3} ∩ { } = { } = ∅',
          'A \\cap C = \\{2, 3\\} \\cap \\{\\ \\} = \\{\\ \\} = \\emptyset'
        ),
        step(
          'Understand Deeply — Concept, Verification & Watch Out: In general, for every set A, A ∩ ∅ = ∅ (just as multiplying any number by 0 gives 0). Cardinality check: 0 ≤ n(A ∩ C) ≤ min(n(A), n(C)) = min(2, 0) = 0, forcing A ∩ C = ∅. Watch out: contrast this with union, where A ∪ ∅ = A = {2, 3}.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கருத்தும் சரிபார்ப்பும் கவனமும்: எந்தவொரு கணம் A-க்கும் A ∩ ∅ = ∅ (எந்த எண்ணையும் 0-ஆல் பெருக்கினால் 0 கிடைப்பது போல). ஆதி எண் சரிபார்ப்பு: n(A ∩ C) ≤ min(2, 0) = 0. கவனம்: சேர்ப்பில் A ∪ ∅ = A = {2, 3} ஆகும்; வெட்டையும் சேர்ப்பையும் குழப்பக் கூடாது.',
          'A ∩ ∅ = ∅, whereas A ∪ ∅ = A = {2, 3}',
          'A \\cap \\emptyset = \\emptyset, \\qquad A \\cup \\emptyset = A = \\{2, 3\\}'
        )
      ],
      answer: 'A ∩ C = { } (or ∅)',
      answerTa: 'A ∩ C = { } (அல்லது ∅)',
      answerLatex: 'A \\cap C = \\{\\ \\} = \\emptyset'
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
        ta: 'A = {−3, −2, 1, 4} மற்றும் B = {0, 1, 2, 4} எனில், (i) A − B (ii) B − A ஐக் காண்க.'
      },
      diagram: { kind: 'venn', example: '1.14' },
      difficulty: {
        level: 'easy',
        basis: 'Removing common elements from each set to compute set differences.'
      },
      steps: [
        step(
          'Quick Solution Plan: Set difference A − B ("A minus B" or "A only") keeps elements of A that are NOT in B; similarly, B − A keeps elements of B that are NOT in A. First spot the shared elements A ∩ B = {1, 4}, then remove them from A for (i) and from B for (ii).',
          'விரைவுத் தீர்வு: கண வித்தியாசம் A − B என்பது A-இல் இருந்து B-இல் இல்லாத உறுப்புகளைக் கொண்டது; B − A என்பது B-இல் இருந்து A-இல் இல்லாத உறுப்புகளைக் கொண்டது. முதலில் பொது உறுப்புகளான {1, 4}-ஐ அடையாளம் கண்டு, (i)-க்கு A-இலிருந்தும் (ii)-க்கு B-இலிருந்தும் அவற்றை நீக்குவோம்.',
          'A = {−3, −2, 1, 4}, B = {0, 1, 2, 4}; A ∩ B = {1, 4}',
          '\\begin{gathered} A = \\{-3, -2, 1, 4\\} \\\\ B = \\{0, 1, 2, 4\\} \\\\ A \\cap B = \\{1, 4\\} \\end{gathered}'
        ),
        step(
          '(i) Find A − B: Start with A = {−3, −2, 1, 4} and drop any element that also lies in B (namely 1 and 4). The leftover elements of A are −3 and −2.',
          '(i) A − B காண்க: A = {−3, −2, 1, 4}-இல் இருந்து B-இல் உள்ள 1, 4 ஆகியவற்றை நீக்கினால் மீதமுள்ளவை −3, −2 ஆகும்.',
          'A − B = {−3, −2, 1, 4} − {0, 1, 2, 4} = {−3, −2}',
          '\\begin{gathered} A - B = \\{-3, -2, 1, 4\\} \\\\ - \\{0, 1, 2, 4\\} \\\\ = \\{-3, -2\\} \\end{gathered}'
        ),
        step(
          '(ii) Find B − A: Start with B = {0, 1, 2, 4} and drop the elements that also lie in A (1 and 4). The leftover elements of B are 0 and 2.',
          '(ii) B − A காண்க: B = {0, 1, 2, 4}-இல் இருந்து A-இல் உள்ள 1, 4 ஆகியவற்றை நீக்கினால் மீதமுள்ளவை 0, 2 ஆகும்.',
          'B − A = {0, 1, 2, 4} − {−3, −2, 1, 4} = {0, 2}',
          '\\begin{gathered} B - A = \\{0, 1, 2, 4\\} \\\\ - \\{-3, -2, 1, 4\\} \\\\ = \\{0, 2\\} \\end{gathered}'
        ),
        step(
          'Understand Deeply — Concept & Independent Verification: Notice how A ∪ B partitions cleanly into three disjoint pieces: (A − B) = {−3, −2}, (A ∩ B) = {1, 4}, and (B − A) = {0, 2}. Checking sizes: n(A − B) + n(A ∩ B) = 2 + 2 = 4 = n(A), and n(B − A) + n(A ∩ B) = 2 + 2 = 4 = n(B).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கருத்தும் தனிப்பட்ட சரிபார்ப்பும்: A ∪ B என்பது மூன்று வெட்டாப் பகுதிகளாகப் பிரிகிறது: A − B = {−3, −2}, A ∩ B = {1, 4}, B − A = {0, 2}. எண்ணிக்கை சரிபார்ப்பு: 2 + 2 = 4 = n(A) மற்றும் 2 + 2 = 4 = n(B).',
          'n(A − B) + n(A ∩ B) = 2 + 2 = 4 = n(A); A − B ≠ B − A',
          '\\begin{aligned} (A - B) \\cup (A \\cap B) &= A \\\\ (B - A) \\cup (A \\cap B) &= B \\end{aligned}'
        ),
        step(
          'Understand Deeply — Common Misconception: Set difference is NOT arithmetic subtraction (do not subtract numbers like −3 − 0) and it is NOT commutative (here A − B = {−3, −2} ≠ {0, 2} = B − A). In the two-panel Venn diagram, A − B shades only the left crescent while B − A shades only the right crescent.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: கண வித்தியாசம் என்பது எண்களைக் கழிப்பது அல்ல, மேலும் இது பரிமாற்றுப் பண்பு கொண்டதல்ல (A − B ≠ B − A). இரு-பட வென்படத்தில் A − B இடது பிறையையும், B − A வலது பிறையையும் குறிக்கின்றன.',
          'A − B ≠ B − A (and (A − B) ∩ (B − A) = ∅)',
          'A - B \\neq B - A, \\qquad (A - B) \\cap (B - A) = \\emptyset'
        )
      ],
      answer: '(i) A − B = {−3, −2}; (ii) B − A = {0, 2}.',
      answerTa: '(i) A − B = {−3, −2}; (ii) B − A = {0, 2}.',
      answerLatex: '\\begin{aligned} \\text{(i) } A - B &= \\{-3, -2\\} \\\\ \\text{(ii) } B - A &= \\{0, 2\\} \\end{aligned}'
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
      diagram: { kind: 'venn', example: '1.15' },
      difficulty: {
        level: 'easy',
        basis: 'Computing A − B, B − A, and their union (A − B) ∪ (B − A).'
      },
      steps: [
        step(
          'Quick Solution Plan: The triangle symbol Δ denotes symmetric difference: A Δ B = (A − B) ∪ (B − A). It collects elements that belong to EITHER A OR B, but NOT both. First compute A − B (in A only) and B − A (in B only), then take their union.',
          'விரைவுத் தீர்வு: Δ என்ற குறியீடு சமச்சீர் வித்தியாசத்தைக் குறிக்கும்: A Δ B = (A − B) ∪ (B − A). அதாவது A அல்லது B ஆகிய இரண்டில் ஏதேனும் ஒன்றில் மட்டுமே உள்ள (இரண்டிலும் பொதுவாக இல்லாத) உறுப்புகளின் கணம். முதலில் A − B மற்றும் B − A கண்டு, பின்னர் அவற்றின் சேர்ப்பைக் காண்போம்.',
          'A Δ B = (A − B) ∪ (B − A)',
          'A \\triangle B = (A - B) \\cup (B - A)'
        ),
        step(
          'Identify the common element A ∩ B = {8}, and remove it from each set to find A − B and B − A.',
          'பொது உறுப்பு A ∩ B = {8} மட்டுமே. அதனை A மற்றும் B-இலிருந்து நீக்கி A − B மற்றும் B − A காண்க.',
          'A − B = {6, 7, 9}; B − A = {10, 12}',
          '\\begin{aligned} A - B &= \\{6, 7, 9\\} \\\\ B - A &= \\{10, 12\\} \\end{aligned}'
        ),
        step(
          'Take the union of A − B and B − A to obtain the symmetric difference A Δ B.',
          'A − B மற்றும் B − A ஆகியவற்றின் சேர்ப்பைக் கண்டு A Δ B பெறுக.',
          'A Δ B = {6, 7, 9} ∪ {10, 12} = {6, 7, 9, 10, 12}',
          '\\begin{aligned} A \\triangle B &= \\{6, 7, 9\\} \\cup \\{10, 12\\} \\\\ &= \\{6, 7, 9, 10, 12\\} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Independent Verification (Alternate Formula): Check using the equivalent formula A Δ B = (A ∪ B) − (A ∩ B). Here A ∪ B = {6, 7, 8, 9, 10, 12} and A ∩ B = {8}; dropping {8} leaves {6, 7, 9, 10, 12}, matching our answer and the shaded crescents in the Venn diagram.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பு (மாற்றுச் சூத்திரம்): A Δ B = (A ∪ B) − (A ∩ B) எனச் சரிபார்க்கலாம். A ∪ B = {6, 7, 8, 9, 10, 12} மற்றும் A ∩ B = {8}; 8-ஐ நீக்கினால் {6, 7, 9, 10, 12} கிடைக்கும்—இது வென்படத்தின் நிழலிட்ட இரு பிறைகளுடன் பொருந்துகிறது.',
          '(A ∪ B) − (A ∩ B) = {6, 7, 8, 9, 10, 12} − {8} = {6, 7, 9, 10, 12}',
          '\\begin{aligned} &(A \\cup B) - (A \\cap B) \\\\ &= \\{6, 7, 8, 9, 10, 12\\} - \\{8\\} \\\\ &= \\{6, 7, 9, 10, 12\\} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Common Misconception: Unlike plain set difference A − B, symmetric difference IS commutative (A Δ B = B Δ A), and it NEVER contains the shared element 8. A common mistake is accidentally keeping 8 (which would give A ∪ B instead of A Δ B).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: சாதாரண வித்தியாசம் A − B-ஐப் போலல்லாமல், சமச்சீர் வித்தியாசம் பரிமாற்றுப் பண்பு கொண்டது (A Δ B = B Δ A); மேலும் பொது உறுப்பு 8 இதில் ஒருபோதும் இடம் பெறாது.',
          '8 ∈ A ∩ B ⇒ 8 ∉ A Δ B; A Δ B = B Δ A',
          '8 \\notin A \\triangle B, \\qquad A \\triangle B = B \\triangle A'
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
        ta: 'A Δ B ஐ வென்படம் மூலம் வரைக.'
      },
      diagram: { kind: 'venn', example: '1.16' },
      difficulty: {
        level: 'easy',
        basis: 'Shading A − B, B − A, and their union (A − B) ∪ (B − A).'
      },
      steps: [
        step(
          'Quick Solution Plan: To draw A Δ B visually, break its definition A Δ B = (A − B) ∪ (B − A) into three clear Venn stages: first shade A − B, next shade B − A, and finally combine both shaded regions into one diagram.',
          'விரைவுத் தீர்வு: A Δ B = (A − B) ∪ (B − A) என்பதை மூன்று தெளிவான வென்படப் படிகளாக வரைவோம்: முதலில் A − B, அடுத்து B − A, இறுதியாக இரண்டையும் சேர்த்து (A − B) ∪ (B − A) நிழலிடுவோம்.',
          'A Δ B = (A − B) ∪ (B − A)',
          'A \\triangle B = (A - B) \\cup (B - A)'
        ),
        step(
          'Stage 1 & Stage 2: In a universal-set rectangle U with overlapping circles A and B, shade A − B (the left crescent of A outside B) in the first diagram, and shade B − A (the right crescent of B outside A) in the second diagram.',
          'படிகள் 1 & 2: அனைத்துக் கணம் U-க்குள் வெட்டும் இரு வட்டங்கள் A, B வரைந்து, முதல் படத்தில் A − B (B-க்கு வெளியே உள்ள A பிறை) பகுதியையும், இரண்டாவது படத்தில் B − A (A-க்கு வெளியே உள்ள B பிறை) பகுதியையும் நிழலிடுக.',
          'Stage 1: A − B (left crescent); Stage 2: B − A (right crescent)',
          'A - B = A \\cap B\', \\qquad B - A = B \\cap A\''
        ),
        step(
          'Stage 3: Take the union of both shaded regions to get A Δ B = (A − B) ∪ (B − A)—both outer crescents are shaded while the central lens A ∩ B and the exterior outside A ∪ B remain unshaded.',
          'படி 3: இரு நிழலிட்ட பகுதிகளையும் சேர்க்கவும்—A − B மற்றும் B − A ஆகிய இரு பிறைப் பகுதிகளும் நிழலிடப்பட்டு, நடு வெட்டுப் பகுதி A ∩ B மற்றும் வெளிப்பகுதி நிழலிடப்படாமல் இருக்கும்.',
          'A Δ B = (A − B) ∪ (B − A) = (A ∪ B) − (A ∩ B)',
          'A \\triangle B = (A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)'
        ),
        step(
          'Understand Deeply — Independent Verification (Test Element Check): Test one sample element in each of the 4 Venn regions: x₁ ∈ A − B (shaded: yes), x₂ ∈ A ∩ B (in both, so excluded: no), x₃ ∈ B − A (shaded: yes), x₄ outside A ∪ B (in neither: no). Exactly the two crescents pass the "in A or B, not both" rule.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பு: வென்படத்தின் 4 பகுதிகளிலும் ஓர் உறுப்பைச் சோதிப்போம்: A − B மட்டும் (உண்டு), A ∩ B இரண்டிலும் (இல்லை), B − A மட்டும் (உண்டு), வெளியே (இல்லை). எனவே இரு பிறைகளும் மட்டுமே சரியாக நிழலிடப்படுகின்றன.',
          'In A Δ B: A − B (yes), A ∩ B (no), B − A (yes), (A ∪ B)′ (no)',
          'x \\in A \\triangle B \\iff x \\in A \\cup B \\text{ and } x \\notin A \\cap B',
          'x \\in A \\triangle B \\iff x \\in A \\cup B \\text{ மற்றும் } x \\notin A \\cap B',
          'x ∈ A Δ B ⇔ x ∈ A ∪ B மற்றும் x ∉ A ∩ B'
        ),
        step(
          'Understand Deeply — Common Misconception: Do not forget to leave the middle overlap A ∩ B unshaded! Shading the middle lens too produces A ∪ B instead of A Δ B.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: நடுவிலுள்ள வெட்டுப் பகுதி A ∩ B-ஐ நிழலிடாமல் விட வேண்டும்; அதையும் சேர்த்து நிழலிட்டால் அது A Δ B அல்ல, A ∪ B ஆகிவிடும்.',
          '(A − B) ∩ (B − A) = ∅; A ∩ B is unshaded',
          '(A \\triangle B) \\cap (A \\cap B) = \\emptyset'
        )
      ],
      answer: 'A Δ B is represented by shading both crescent regions A − B and B − A (all of A ∪ B except A ∩ B).',
      answerTa: 'A − B மற்றும் B − A ஆகிய இரு பிறைப் பகுதிகளையும் நிழலிடுவதன் மூலம் (A ∩ B தவிர A ∪ B முழுவதும்) A Δ B வென்படத்தில் குறிக்கப்படுகிறது.',
      answerLatex: 'A \\triangle B = (A - B) \\cup (B - A)',
      answerLatexTa: 'A \\triangle B = (A - B) \\cup (B - A)'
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
        en: 'From the given Venn diagram, write the elements of (i) A (ii) B (iii) A − B (iv) B − A (v) A′ (vi) B′ (vii) U',
        ta: 'அருகில் உள்ள படத்தில் இருந்து பின்வருவனவற்றைக் காண்க (i) A (ii) B (iii) A − B (iv) B − A (v) A′ (vi) B′ (vii) U'
      },
      diagram: { kind: 'venn', example: '1.17' },
      difficulty: {
        level: 'easy',
        basis: 'Reading elements from labeled regions of a two-set Venn diagram.'
      },
      steps: [
        step(
          'Quick Solution Plan: First read the four non-overlapping regions of the Venn diagram carefully: A-only = {a, i, u}, shared lens A ∩ B = {e, o}, B-only = {b, c}, and outside both circles = {d, g}. Every one of the seven requested sets (i)–(vii) is built directly by combining the right regions.',
          'விரைவுத் தீர்வு: முதலில் வென்படத்தின் நான்கு வெட்டாப் பகுதிகளைத் தெளிவாகப் பிரித்துப் படிப்போம்: A மட்டும் {a, i, u}, பொதுப்பகுதி A ∩ B = {e, o}, B மட்டும் {b, c}, வெளியே {d, g}. கேட்கப்பட்ட ஏழு கணங்களும் இப்பகுதிகளின் சேர்க்கையே.',
          'A − B = {a, i, u}; A ∩ B = {e, o}; B − A = {b, c}; outside = {d, g}',
          '\\begin{gathered} A - B = \\{a, i, u\\} \\\\ A \\cap B = \\{e, o\\} \\\\ B - A = \\{b, c\\} \\\\ (A \\cup B)\' = \\{d, g\\} \\end{gathered}'
        ),
        step(
          'Read (i) A (entire circle A = A-only ∪ overlap), (ii) B (entire circle B = B-only ∪ overlap), (iii) A − B (left crescent only), and (iv) B − A (right crescent only).',
          'வட்டப் பகுதிகளிலிருந்து (i) A (முழு வட்டம் A), (ii) B (முழு வட்டம் B), (iii) A − B (இடது பிறை மட்டும்), (iv) B − A (வலது பிறை மட்டும்) ஆகியவற்றை எழுதுக.',
          '(i) A = {a, e, i, o, u}; (ii) B = {b, c, e, o}; (iii) A − B = {a, i, u}; (iv) B − A = {b, c}',
          '\\begin{aligned} \\text{(i) } A &= \\{a, e, i, o, u\\} \\\\ \\text{(ii) } B &= \\{b, c, e, o\\} \\\\ \\text{(iii) } A - B &= \\{a, i, u\\} \\\\ \\text{(iv) } B - A &= \\{b, c\\} \\end{aligned}'
        ),
        step(
          'Read (v) A′ (everything in rectangle U outside circle A = B-only ∪ outside), (vi) B′ (everything in U outside circle B = A-only ∪ outside), and (vii) U (all elements anywhere inside the rectangle).',
          'நிரப்பிக் கணங்களையும் அனைத்துக் கணத்தையும் எழுதுக: (v) A′ (வட்டம் A-க்கு வெளியே உள்ள அனைத்தும்), (vi) B′ (வட்டம் B-க்கு வெளியே உள்ள அனைத்தும்), (vii) U (செவ்வகத்திற்குள் உள்ள அனைத்து உறுப்புகளும்).',
          '(v) A′ = {b, c, d, g}; (vi) B′ = {a, d, g, i, u}; (vii) U = {a, b, c, d, e, g, i, o, u}',
          '\\begin{aligned} \\text{(v) } A\' &= \\{b, c, d, g\\} \\\\ \\text{(vi) } B\' &= \\{a, d, g, i, u\\} \\\\ \\text{(vii) } U &= \\{a, b, c, d, e, g, i, o, u\\} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Independent Verification: Verify every complement pair against U (9 elements total): n(A) + n(A′) = 5 + 4 = 9 = n(U) with A ∩ A′ = ∅, and n(B) + n(B′) = 4 + 5 = 9 = n(U) with B ∩ B′ = ∅. Also the four disjoint regions sum to 3 + 2 + 2 + 2 = 9.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பு: நிரப்பி இணைகளை U (9 உறுப்புகள்) கொண்டு சரிபார்ப்போம்: n(A) + n(A′) = 5 + 4 = 9 = n(U), மேலும் n(B) + n(B′) = 4 + 5 = 9 = n(U). நான்கு வெட்டாப் பகுதிகளின் கூடுதல் 3 + 2 + 2 + 2 = 9.',
          '3 + 2 + 2 + 2 = 9 = n(U); n(A) + n(A′) = 5 + 4 = 9',
          '\\begin{gathered} n(U) = 3 + 2 + 2 + 2 = 9 \\\\ n(A) + n(A\') = 5 + 4 = 9 \\\\ n(B) + n(B\') = 4 + 5 = 9 \\end{gathered}'
        ),
        step(
          'Understand Deeply — Common Misconception: Two classic traps occur here: (1) forgetting the overlap {e, o} when listing A or B (giving A − B instead of A), and (2) forgetting the outer elements {d, g} when writing A′, B′, or U.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: இரு பொதுவான தவறுகளைத் தவிர்க்கவும்: (1) A அல்லது B எழுதும்போது நடுப்பகுதி {e, o}-ஐ விட்டுவிடக் கூடாது; (2) A′, B′ அல்லது U எழுதும்போது வட்டங்களுக்கு வெளியே உள்ள {d, g}-ஐ மறந்துவிடக் கூடாது.',
          '{e, o} ⊆ A and {e, o} ⊆ B; {d, g} ⊆ A′ and {d, g} ⊆ B′',
          '\\{e, o\\} \\subseteq A \\cap B, \\qquad \\{d, g\\} \\subseteq A\' \\cap B\''
        )
      ],
      answer: '(i) A = {a, e, i, o, u}; (ii) B = {b, c, e, o}; (iii) A − B = {a, i, u}; (iv) B − A = {b, c}; (v) A′ = {b, c, d, g}; (vi) B′ = {a, d, g, i, u}; (vii) U = {a, b, c, d, e, g, i, o, u}.',
      answerTa: '(i) A = {a, e, i, o, u}; (ii) B = {b, c, e, o}; (iii) A − B = {a, i, u}; (iv) B − A = {b, c}; (v) A′ = {b, c, d, g}; (vi) B′ = {a, d, g, i, u}; (vii) U = {a, b, c, d, e, g, i, o, u}.',
      answerLatex: '\\begin{gathered} \\text{(i) } A = \\{a, e, i, o, u\\} \\\\ \\text{(ii) } B = \\{b, c, e, o\\} \\\\ \\text{(iii) } A - B = \\{a, i, u\\} \\\\ \\text{(iv) } B - A = \\{b, c\\} \\\\ \\text{(v) } A\' = \\{b, c, d, g\\} \\\\ \\text{(vi) } B\' = \\{a, d, g, i, u\\} \\\\ \\text{(vii) } U \\\\ = \\{a, b, c, d, e, g, i, o, u\\} \\end{gathered}'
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
        en: 'Draw Venn diagram and shade the region representing the following sets (i) A′ (ii) (A − B)′ (iii) (A ∪ B)′',
        ta: 'வென்படம் வரைந்து, பின்வரும் கணச் செயல்களை வென்படத்தில் குறிக்கவும். (i) A′ (ii) (A − B)′ (iii) (A ∪ B)′'
      },
      diagram: { kind: 'venn', example: '1.18' },
      difficulty: {
        level: 'easy',
        basis: 'Shading complements of A, A − B, and A ∪ B inside U.'
      },
      steps: [
        step(
          'Quick Solution Plan: To shade the complement X′ of any set expression X cleanly, use a two-step visual flip: first picture X inside the universal rectangle U, then shade EVERY region of U except X (and leave X blank).',
          'விரைவுத் தீர்வு: எந்தவொரு கணக் கோவை X-இன் நிரப்பி X′-ஐயும் பிழையின்றி நிழலிட இரு-படி முறையைப் பயன்படுத்துவோம்: முதலில் அனைத்துக் கணம் U-க்குள் X பகுதியை அடையாளம் கண்டு, பின்னர் X தவிர U-இன் மற்ற அனைத்துப் பகுதிகளையும் சீராக நிழலிடுவோம்.',
          'X′ = U − X (shade everything in U outside X)',
          'X\' = U - X'
        ),
        step(
          '(i) A′: Identify circle A (left circle). Shade everything inside U outside circle A—this covers both the right crescent B − A and the outer region outside A ∪ B.',
          '(i) A′: வட்டம் A-ஐத் தவிர அனைத்துக் கணம் U-இன் மீதமுள்ள பகுதி முழுவதையும் (வலது பிறை B − A மற்றும் வெளிப்பகுதி) சீராக நிழலிடுக.',
          '(i) A′ = U − A',
          '\\text{(i) } A\' = U - A'
        ),
        step(
          '(ii) (A − B)′: First identify A − B (only the left crescent of A outside B). Now flip the shading: leave ONLY that left crescent blank, and uniformly shade everything else in U—including the central overlap A ∩ B, B − A, and the exterior.',
          '(ii) (A − B)′: முதலில் A − B (B-க்கு வெளியே உள்ள A-இன் இடது பிறை) பகுதியை மட்டும் விட்டுவிட்டு, நடு வெட்டுப் பகுதி A ∩ B, B − A மற்றும் வெளிப்பகுதி அனைத்தையும் சீராக நிழலிடுக.',
          '(ii) (A − B)′ = U − (A − B) = A′ ∪ B',
          '\\text{(ii) } (A - B)\' = U - (A - B) = A\' \\cup B'
        ),
        step(
          '(iii) (A ∪ B)′: First identify A ∪ B (both circles combined). Now flip the shading: leave both circles blank and shade ONLY the outer region of U outside both A and B.',
          '(iii) (A ∪ B)′: முதலில் A ∪ B (இரு வட்டங்களும் சேர்ந்து) பகுதியை அடையாளம் கண்டு, இரு வட்டங்களையும் விட்டுவிட்டு அவற்றிற்கு வெளியே உள்ள U-இன் வெளிப்பகுதியை மட்டும் நிழலிடுக.',
          '(iii) (A ∪ B)′ = U − (A ∪ B)',
          '\\text{(iii) } (A \\cup B)\' = U - (A \\cup B)'
        ),
        step(
          'Understand Deeply — Independent Verification (Using Example 1.17’s 4 Regions): Test all three results on Example 1.17 (A − B = {a,i,u}, A ∩ B = {e,o}, B − A = {b,c}, outside = {d,g}): A′ = {b,c,d,g} (2 regions), (A − B)′ = {e,o,b,c,d,g} (3 regions—includes {e,o}!), and (A ∪ B)′ = {d,g} (1 region). Notice the nesting (A ∪ B)′ ⊆ A′ ⊆ (A − B)′.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பு: எடுத்துக்காட்டு 1.17-இன் 4 பகுதிகளில் சோதித்தால்: A′-இல் 2 பகுதிகள் ({b,c,d,g}), (A − B)′-இல் 3 பகுதிகள் ({e,o,b,c,d,g}—நடுப்பகுதியும் உண்டு!), (A ∪ B)′-இல் 1 வெளிப்பகுதி ({d,g}). ஆகவே (A ∪ B)′ ⊆ A′ ⊆ (A − B)′.',
          '(A ∪ B)′ ⊆ A′ ⊆ (A − B)′',
          '(A \\cup B)\' \\subseteq A\' \\subseteq (A - B)\''
        ),
        step(
          'Understand Deeply — Common Misconception: For (ii) (A − B)′, many students accidentally leave the overlap A ∩ B unshaded! Remember: elements in A ∩ B are NOT in A − B, so they MUST be shaded in (A − B)′.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: (ii) (A − B)′ நிழலிடும்போது பலர் நடுப்பகுதி A ∩ B-ஐ நிழலிட மறந்துவிடுகின்றனர். A ∩ B என்பது A − B-இல் இல்லாததால், அது கட்டாயம் (A − B)′-இல் நிழலிடப்பட வேண்டும்.',
          '(A ∩ B) ∩ (A − B) = ∅ ⇒ A ∩ B ⊆ (A − B)′',
          '\\begin{gathered} (A \\cap B) \\cap (A - B) = \\varnothing \\\\ A \\cap B \\subseteq (A - B)\' \\end{gathered}'
        )
      ],
      answer: '(i) A′ shades all of U outside A; (ii) (A − B)′ shades all of U outside A − B; (iii) (A ∪ B)′ shades all of U outside A ∪ B.',
      answerTa: '(i) A′: A-க்கு வெளியே உள்ள U பகுதி; (ii) (A − B)′: A − B-க்கு வெளியே உள்ள U பகுதி; (iii) (A ∪ B)′: A ∪ B-க்கு வெளியே உள்ள U பகுதி.',
      answerLatex: '\\begin{aligned} \\text{(i) } A\' &= U - A \\\\ \\text{(ii) } (A - B)\' &= U - (A - B) \\\\ \\text{(iii) } (A \\cup B)\' &= U - (A \\cup B) \\end{aligned}'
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
        ta: 'A = {b, e, f, g} மற்றும் B = {c, e, g, h} எனில், (i) கணங்களின் சேர்ப்பு (ii) கணங்களின் வெட்டுக்கான பரிமாற்றுப் பண்புகளைச் சரிபார்க்கவும்.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Computing A ∪ B, B ∪ A, A ∩ B, and B ∩ A explicitly.'
      },
      steps: [
        step(
          'Quick Solution Plan: Commutative property means changing the order of two sets does not change the result. To verify it honestly, compute each side independently—(i) A ∪ B vs B ∪ A, and (ii) A ∩ B vs B ∩ A—and show the resulting sets are identical.',
          'விரைவுத் தீர்வு: பரிமாற்றுப் பண்பு என்பது இரு கணங்களின் வரிசையை மாற்றினாலும் விடை மாறாது என்பதாகும். இதனைச் சரிபார்க்க (i) A ∪ B மற்றும் B ∪ A ஆகியவற்றையும், (ii) A ∩ B மற்றும் B ∩ A ஆகியவற்றையும் தனித்தனியே கணக்கிட்டு ஒப்பிடுவோம்.',
          'Given: A = {b, e, f, g}, B = {c, e, g, h}',
          'A = \\{b, e, f, g\\}, \\qquad B = \\{c, e, g, h\\}'
        ),
        step(
          '(i) Commutative property of union: Combine all distinct elements of A followed by B for A ∪ B, and B followed by A for B ∪ A. Both produce the exact same six elements {b, c, e, f, g, h}.',
          '(i) சேர்ப்பின் பரிமாற்றுப் பண்பு: A ∪ B மற்றும் B ∪ A ஆகியவற்றைத் தனித்தனியாகக் காண்க. இரண்டிலும் {b, c, e, f, g, h} என்ற அதே ஆறு உறுப்புகள் கிடைக்கின்றன.',
          'A ∪ B = {b, c, e, f, g, h} (1); B ∪ A = {b, c, e, f, g, h} (2) ⇒ A ∪ B = B ∪ A',
          '\\begin{aligned} A \\cup B &= \\{b, c, e, f, g, h\\} &&\\text{--- (1)} \\\\ B \\cup A &= \\{b, c, e, f, g, h\\} &&\\text{--- (2)} \\\\ \\therefore A \\cup B &= B \\cup A \\end{aligned}'
        ),
        step(
          '(ii) Commutative property of intersection: Collect elements common to A and B for A ∩ B, and elements common to B and A for B ∩ A. Both yield {e, g}.',
          '(ii) வெட்டின் பரிமாற்றுப் பண்பு: A ∩ B மற்றும் B ∩ A ஆகியவற்றைத் தனித்தனியாகக் காண்க. இரண்டிலும் {e, g} என்ற அதே இரு பொது உறுப்புகள் கிடைக்கின்றன.',
          'A ∩ B = {e, g} (3); B ∩ A = {e, g} (4) ⇒ A ∩ B = B ∩ A',
          '\\begin{aligned} A \\cap B &= \\{e, g\\} &&\\text{--- (3)} \\\\ B \\cap A &= \\{e, g\\} &&\\text{--- (4)} \\\\ \\therefore A \\cap B &= B \\cap A \\end{aligned}'
        ),
        step(
          'Understand Deeply — Concept, Verification & Watch Out: Union corresponds to logical "or" and intersection to logical "and"—both are symmetric, so swapping A and B never changes membership. Independent cardinality check: n(A) + n(B) − n(A ∩ B) = 4 + 4 − 2 = 6 = n(A ∪ B). Watch out: set difference is NOT commutative (here A − B = {b, f} ≠ {c, h} = B − A).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கருத்தும் சரிபார்ப்பும் கவனமும்: சேர்ப்பு ("அல்லது") மற்றும் வெட்டு ("மற்றும்") ஆகியவை சமச்சீரானவை. ஆதி எண் சரிபார்ப்பு: 4 + 4 − 2 = 6 = n(A ∪ B). கவனம்: கண வித்தியாசம் பரிமாற்றுப் பண்பை நிறைவு செய்யாது (A − B = {b, f} ≠ {c, h} = B − A).',
          'n(A ∪ B) = 4 + 4 − 2 = 6; note A − B ≠ B − A',
          '\\begin{gathered} n(A \\cup B) = 4 + 4 - 2 \\\\ = 6 \\\\ A - B = \\{b, f\\} \\neq \\{c, h\\} \\\\ = B - A \\end{gathered}'
        )
      ],
      answer: 'Verified: (i) A ∪ B = B ∪ A = {b, c, e, f, g, h}; (ii) A ∩ B = B ∩ A = {e, g}.',
      answerTa: 'சரிபார்க்கப்பட்டது: (i) A ∪ B = B ∪ A = {b, c, e, f, g, h}; (ii) A ∩ B = B ∩ A = {e, g}.',
      answerLatex: '\\begin{gathered} \\text{(i) } A \\cup B = B \\cup A \\\\ = \\{b, c, e, f, g, h\\} \\\\ \\text{(ii) } A \\cap B = B \\cap A \\\\ = \\{e, g\\} \\end{gathered}'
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
        ta: 'A = {−1/2, 0, 1/4, 3/4, 2}, B = {0, 1/4, 3/4, 2, 5/2} மற்றும் C = {−1/2, 1/4, 1, 2, 5/2} எனில், A ∩ (B ∩ C) = (A ∩ B) ∩ C என்பதைச் சரிபார்க்க.'
      },
      questionMath: {
        en: [
          'If ',
          im('A = \\left\\{-\\dfrac{1}{2},\\ 0,\\ \\dfrac{1}{4},\\ \\dfrac{3}{4},\\ 2\\right\\}', 'A = {−1/2, 0, 1/4, 3/4, 2}'),
          ', ',
          im('B = \\left\\{0,\\ \\dfrac{1}{4},\\ \\dfrac{3}{4},\\ 2,\\ \\dfrac{5}{2}\\right\\}', 'B = {0, 1/4, 3/4, 2, 5/2}'),
          ' and ',
          im('C = \\left\\{-\\dfrac{1}{2},\\ \\dfrac{1}{4},\\ 1,\\ 2,\\ \\dfrac{5}{2}\\right\\}', 'C = {−1/2, 1/4, 1, 2, 5/2}'),
          ', then verify ',
          im('A \\cap (B \\cap C) = (A \\cap B) \\cap C', 'A ∩ (B ∩ C) = (A ∩ B) ∩ C'),
          '.'
        ],
        ta: [
          im('A = \\left\\{-\\dfrac{1}{2},\\ 0,\\ \\dfrac{1}{4},\\ \\dfrac{3}{4},\\ 2\\right\\}', 'A = {−1/2, 0, 1/4, 3/4, 2}'),
          ', ',
          im('B = \\left\\{0,\\ \\dfrac{1}{4},\\ \\dfrac{3}{4},\\ 2,\\ \\dfrac{5}{2}\\right\\}', 'B = {0, 1/4, 3/4, 2, 5/2}'),
          ' மற்றும் ',
          im('C = \\left\\{-\\dfrac{1}{2},\\ \\dfrac{1}{4},\\ 1,\\ 2,\\ \\dfrac{5}{2}\\right\\}', 'C = {−1/2, 1/4, 1, 2, 5/2}'),
          ' எனில், ',
          im('A \\cap (B \\cap C) = (A \\cap B) \\cap C', 'A ∩ (B ∩ C) = (A ∩ B) ∩ C'),
          ' என்பதைச் சரிபார்க்க.'
        ]
      },
      difficulty: {
        level: 'easy',
        basis: 'Computing two-stage intersections with rational elements in both groupings.'
      },
      steps: [
        step(
          'Quick Solution Plan: Associative property tests whether changing parentheses (grouping) changes the triple intersection. Evaluate the brackets first on each side: for LHS find B ∩ C then intersect with A; for RHS find A ∩ B then intersect with C; finally check if both sides match.',
          'விரைவுத் தீர்வு: சேர்ப்புப் பண்பு என்பது அடைப்புக்குறிகளை மாற்றினாலும் மூன்று கணங்களின் வெட்டு மாறாது என்பதாகும். முதலில் அடைப்புக்குறிக்குள் உள்ளதைக் கணக்கிடுவோம்: இடப்பக்கத்திற்கு B ∩ C கண்டு A-உடன் வெட்டுவோம்; வலப்பக்கத்திற்கு A ∩ B கண்டு C-உடன் வெட்டுவோம்.',
          'LHS = A ∩ (B ∩ C); RHS = (A ∩ B) ∩ C',
          '\\begin{aligned} \\text{LHS} &= A \\cap (B \\cap C) \\\\ \\text{RHS} &= (A \\cap B) \\cap C \\end{aligned}',
          '\\begin{aligned} \\text{இடப்பக்கம்} &= A \\cap (B \\cap C) \\\\ \\text{வலப்பக்கம்} &= (A \\cap B) \\cap C \\end{aligned}',
          'இடப்பக்கம் = A ∩ (B ∩ C); வலப்பக்கம் = (A ∩ B) ∩ C'
        ),
        step(
          'Evaluate LHS = A ∩ (B ∩ C): Compare B and C to find their common numbers 1/4, 2, and 5/2. Now intersect {1/4, 2, 5/2} with A (noting 5/2 ∉ A): only 1/4 and 2 survive.',
          'இடப்பக்கம் A ∩ (B ∩ C): B மற்றும் C-க்குப் பொதுவான உறுப்புகள் 1/4, 2, 5/2. இதனை A-உடன் வெட்டும்போது (5/2 ∉ A என்பதால்) 1/4 மற்றும் 2 மட்டுமே கிடைக்கும்.',
          'B ∩ C = {1/4, 2, 5/2}; A ∩ (B ∩ C) = {1/4, 2} ... (1)',
          '\\begin{aligned} B \\cap C &= \\left\\{\\dfrac{1}{4},\\ 2,\\ \\dfrac{5}{2}\\right\\} \\\\ A \\cap (B \\cap C) &= \\left\\{\\dfrac{1}{4},\\ 2\\right\\} \\quad \\text{--- (1)} \\end{aligned}'
        ),
        step(
          'Evaluate RHS = (A ∩ B) ∩ C: Compare A and B to find their common numbers 0, 1/4, 3/4, and 2. Now intersect {0, 1/4, 3/4, 2} with C (noting 0, 3/4 ∉ C): only 1/4 and 2 survive.',
          'வலப்பக்கம் (A ∩ B) ∩ C: A மற்றும் B-க்குப் பொதுவான உறுப்புகள் 0, 1/4, 3/4, 2. இதனை C-உடன் வெட்டும்போது (0, 3/4 ∉ C என்பதால்) 1/4 மற்றும் 2 மட்டுமே கிடைக்கும்.',
          'A ∩ B = {0, 1/4, 3/4, 2}; (A ∩ B) ∩ C = {1/4, 2} ... (2)',
          '\\begin{aligned} A \\cap B &= \\left\\{0,\\ \\dfrac{1}{4},\\ \\dfrac{3}{4},\\ 2\\right\\} \\\\ (A \\cap B) \\cap C &= \\left\\{\\dfrac{1}{4},\\ 2\\right\\} \\quad \\text{--- (2)} \\end{aligned}'
        ),
        step(
          'Compare (1) and (2): Both groupings produce the exact same set {1/4, 2}, verifying the associative property of intersection.',
          '(1) மற்றும் (2)-ஐ ஒப்பிடுக: இரு பக்கங்களும் {1/4, 2} எனச் சமமாக உள்ளதால், வெட்டின் சேர்ப்புப் பண்பு சரிபார்க்கப்பட்டது.',
          'From (1) and (2), A ∩ (B ∩ C) = (A ∩ B) ∩ C = {1/4, 2}',
          '\\begin{gathered} A \\cap (B \\cap C) \\\\ = (A \\cap B) \\cap C = \\left\\{\\dfrac{1}{4},\\ 2\\right\\} \\end{gathered}'
        ),
        step(
          'Understand Deeply — Independent Element-by-Element Check: Check each element of A directly against all three sets: −1/2 (not in B), 0 (not in C), 1/4 (in A, B, C ✓), 3/4 (not in C), 2 (in A, B, C ✓). Regardless of grouping order, only elements present in ALL three sets survive.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பு: A-இன் ஒவ்வொரு உறுப்பையும் மூன்று கணங்களிலும் சோதிப்போம்: −1/2 (B-இல் இல்லை), 0 (C-இல் இல்லை), 1/4 (மூன்றிலும் உண்டு ✓), 3/4 (C-இல் இல்லை), 2 (மூன்றிலும் உண்டு ✓). எந்த வரிசையில் குழுவாக்கினாலும் மூன்றிலும் பொதுவான உறுப்புகளே மிஞ்சும்.',
          'Only 1/4 and 2 belong to all three sets A, B, C',
          '\\dfrac{1}{4},\\ 2 \\in A,\\ B,\\ C; \\qquad -\\dfrac{1}{2} \\notin B,\\quad 0,\\ \\dfrac{3}{4} \\notin C'
        ),
        step(
          'Understand Deeply — Common Misconception: Do not skip the intermediate set B ∩ C or A ∩ B when proving associativity, and never assume set difference is associative too—in general, (A − B) − C ≠ A − (B − C).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: சேர்ப்புப் பண்பைச் சரிபார்க்கும்போது இடைநிலை கணங்களான B ∩ C மற்றும் A ∩ B-ஐத் தெளிவாகக் காட்ட வேண்டும். மேலும் கண வித்தியாசம் பொதுவாகச் சேர்ப்புப் பண்பை நிறைவு செய்யாது: (A − B) − C ≠ A − (B − C).',
          '(A − B) − C ≠ A − (B − C) in general',
          '(A - B) - C \\neq A - (B - C)'
        )
      ],
      answer: 'Verified: A ∩ (B ∩ C) = (A ∩ B) ∩ C = {1/4, 2}.',
      answerTa: 'சரிபார்க்கப்பட்டது: A ∩ (B ∩ C) = (A ∩ B) ∩ C = {1/4, 2}.',
      answerLatex: '\\begin{gathered} A \\cap (B \\cap C) \\\\ = (A \\cap B) \\cap C = \\left\\{\\dfrac{1}{4},\\ 2\\right\\} \\end{gathered}'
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
        en: 'If A = {0, 2, 4, 6, 8}, B = {x : x is a prime number and x < 11} and C = {x : x ∈ ℕ and 5 ≤ x < 9} then verify A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C).',
        ta: 'A = {0, 2, 4, 6, 8}, B = {x : x ஒரு பகா எண் மற்றும் x < 11} மற்றும் C = {x : x ∈ ℕ மற்றும் 5 ≤ x < 9} எனில், A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) என்பதைச் சரிபார்க்க.'
      },
      questionMath: {
        en: [
          'If ',
          im('A = \\{0, 2, 4, 6, 8\\}', 'A = {0, 2, 4, 6, 8}'),
          ', ',
          im('B = \\{x : x', 'B = {x : x'),
          ' is a prime number and ',
          im('x < 11\\}', 'x < 11}'),
          ' and ',
          im('C = \\{x : x \\in \\mathbb{N}', 'C = {x : x ∈ ℕ'),
          ' and ',
          im('5 \\le x < 9\\}', '5 ≤ x < 9}'),
          ' then verify ',
          im('A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)', 'A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)'),
          '.'
        ],
        ta: [
          im('A = \\{0, 2, 4, 6, 8\\}', 'A = {0, 2, 4, 6, 8}'),
          ', ',
          im('B = \\{x : x', 'B = {x : x'),
          ' ஒரு பகா எண் மற்றும் ',
          im('x < 11\\}', 'x < 11}'),
          ' மற்றும் ',
          im('C = \\{x : x \\in \\mathbb{N}', 'C = {x : x ∈ ℕ'),
          ' மற்றும் ',
          im('5 \\le x < 9\\}', '5 ≤ x < 9}'),
          ' எனில், ',
          im('A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)', 'A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)'),
          ' என்பதைச் சரிபார்க்க.'
        ]
      },
      difficulty: {
        level: 'medium',
        basis: 'Converting B and C to roster form and verifying distributivity across both sides.'
      },
      steps: [
        step(
          'Quick Solution Plan: First convert sets B and C from set-builder form into roster form—checking strict (<) versus inclusive (≤) inequalities carefully. Then evaluate LHS = A ∪ (B ∩ C) and RHS = (A ∪ B) ∩ (A ∪ C) separately and confirm they produce the exact same set.',
          'விரைவுத் தீர்வு: முதலில் B மற்றும் C கணங்களை எல்லைக் குறியீடுகளை (< மற்றும் ≤) கவனமாகப் பார்த்து பட்டியல் முறையில் எழுதுவோம். பின்னர் இடப்பக்கம் A ∪ (B ∩ C) மற்றும் வலப்பக்கம் (A ∪ B) ∩ (A ∪ C) ஆகியவற்றைத் தனித்தனியே கணக்கிட்டு ஒப்பிடுவோம்.',
          'A = {0, 2, 4, 6, 8}; B = {2, 3, 5, 7}; C = {5, 6, 7, 8}',
          '\\begin{aligned} A &= \\{0, 2, 4, 6, 8\\} \\\\ B &= \\{2, 3, 5, 7\\} \\quad (\\text{primes} < 11) \\\\ C &= \\{5, 6, 7, 8\\} \\quad (5 \\le x < 9) \\end{aligned}',
          '\\begin{gathered} A = \\{0, 2, 4, 6, 8\\} \\\\ B = \\{2, 3, 5, 7\\} \\\\ (\\text{பகா எண்கள் } < 11) \\\\ C = \\{5, 6, 7, 8\\} \\\\ (5 \\le x < 9) \\end{gathered}',
          'A = {0, 2, 4, 6, 8}; B = {2, 3, 5, 7}; C = {5, 6, 7, 8}'
        ),
        step(
          'Evaluate LHS = A ∪ (B ∩ C): First find the common elements of B and C, which are 5 and 7. Then take the union of A = {0, 2, 4, 6, 8} with {5, 7}.',
          'இடப்பக்கம் A ∪ (B ∩ C): முதலில் B மற்றும் C-இன் வெட்டு B ∩ C = {5, 7}. இதனை A = {0, 2, 4, 6, 8}-உடன் சேர்க்கவும்.',
          'B ∩ C = {5, 7}; A ∪ (B ∩ C) = {0, 2, 4, 5, 6, 7, 8} ... (1)',
          '\\begin{gathered} B \\cap C = \\{5, 7\\} \\\\ A \\cup (B \\cap C) \\\\ = \\{0, 2, 4, 5, 6, 7, 8\\} \\\\ \\text{(1)} \\end{gathered}'
        ),
        step(
          'Evaluate RHS = (A ∪ B) ∩ (A ∪ C): First compute A ∪ B = {0, 2, 3, 4, 5, 6, 7, 8} and A ∪ C = {0, 2, 4, 5, 6, 7, 8}. Now take their intersection—3 is only in A ∪ B, while all other seven elements appear in both.',
          'வலப்பக்கம் (A ∪ B) ∩ (A ∪ C): முதலில் A ∪ B = {0, 2, 3, 4, 5, 6, 7, 8} மற்றும் A ∪ C = {0, 2, 4, 5, 6, 7, 8} காண்க. இவற்றின் பொது உறுப்புகள் {0, 2, 4, 5, 6, 7, 8} (3 மட்டும் A ∪ C-இல் இல்லை).',
          'A ∪ B = {0, 2, 3, 4, 5, 6, 7, 8}; A ∪ C = {0, 2, 4, 5, 6, 7, 8}; (A ∪ B) ∩ (A ∪ C) = {0, 2, 4, 5, 6, 7, 8} ... (2)',
          '\\begin{gathered} A \\cup B \\\\ = \\{0, 2, 3, 4, 5, 6, 7, 8\\} \\\\ A \\cup C \\\\ = \\{0, 2, 4, 5, 6, 7, 8\\} \\\\ (A \\cup B) \\cap (A \\cup C) \\\\ = \\{0, 2, 4, 5, 6, 7, 8\\} \\\\ \\text{--- (2)} \\end{gathered}'
        ),
        step(
          'Compare (1) and (2): Both sides equal {0, 2, 4, 5, 6, 7, 8}, verifying the distributive property of union over intersection.',
          '(1) மற்றும் (2)-இலிருந்து இரு பக்கங்களும் {0, 2, 4, 5, 6, 7, 8} எனச் சமம்; எனவே வெட்டின் மீதான சேர்ப்பின் பங்கீட்டுப் பண்பு சரிபார்க்கப்பட்டது.',
          'From (1) and (2), A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)',
          'A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)'
        ),
        step(
          'Understand Deeply — Concept & Why It Works: Why is 3 excluded from the final set? To be in both (A ∪ B) and (A ∪ C), an element must either belong to A, or else belong to BOTH B and C. Since 3 ∉ A and 3 ∉ C, it drops out—which is why union distributes over intersection in set algebra (even though + does not distribute over × in arithmetic!).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கருத்தும் வழிமுறையும்: (A ∪ B) மற்றும் (A ∪ C) இரண்டிலும் இருக்க, ஓர் உறுப்பு A-இல் இருக்க வேண்டும், அல்லது B மற்றும் C இரண்டிலும் இருக்க வேண்டும். எண்கணிதத்தில் கூட்டல் பெருக்கலின் மீது பங்கிடப்படாது; ஆனால் கண இயற்கணிதத்தில் சேர்ப்பு வெட்டின் மீது பங்கிடப்படுகிறது.',
          '3 ∈ B only (not in A or C) ⇒ 3 ∉ LHS and 3 ∉ RHS',
          '3 \\notin A \\text{ and } 3 \\notin C \\implies 3 \\notin \\text{LHS},\\ 3 \\notin \\text{RHS}',
          '\\begin{gathered} 3 \\notin A,\\ 3 \\notin C \\\\ \\text{இரு பக்கங்களிலும்} \\\\ 3 \\text{ இல்லை} \\end{gathered}',
          '3 ∉ A, 3 ∉ C ⇒ 3 இரு பக்கங்களிலும் இல்லை'
        ),
        step(
          'Understand Deeply — Common Misconception: Watch the three boundary traps in B and C: (1) 1 is NOT a prime number, so 1 ∉ B; (2) x < 11 is strict, so 11 ∉ B; (3) 5 ≤ x < 9 includes 5 but excludes 9, so C = {5, 6, 7, 8}.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: மூன்று எல்லைப் பிழைகளைத் தவிர்க்கவும்: (1) 1 பகா எண் அல்ல (1 ∉ B); (2) x < 11 என்பதால் 11 ∉ B; (3) 5 ≤ x < 9 என்பதால் 5 உண்டு, ஆனால் 9 இல்லை (C = {5, 6, 7, 8}).',
          '1 ∉ B (not prime), 11 ∉ B (< 11), 9 ∉ C (< 9)',
          '1 \\notin B, \\qquad 11 \\notin B, \\qquad 9 \\notin C'
        )
      ],
      answer: 'Verified: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) = {0, 2, 4, 5, 6, 7, 8}.',
      answerTa: 'சரிபார்க்கப்பட்டது: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) = {0, 2, 4, 5, 6, 7, 8}.',
      answerLatex: '\\begin{gathered} A \\cup (B \\cap C) \\\\ = (A \\cup B) \\cap (A \\cup C) \\\\ = \\{0, 2, 4, 5, 6, 7, 8\\} \\end{gathered}'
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
        ta: 'வென்படங்களைப் பயன்படுத்தி A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) என்பதைச் சரிபார்க்க.'
      },
      diagram: { kind: 'venn', example: '1.22' },
      difficulty: {
        level: 'medium',
        basis: 'Constructing step-by-step three-set Venn diagrams for LHS and RHS.'
      },
      steps: [
        step(
          'Quick Solution Plan: To verify a set identity using Venn diagrams, construct the LHS and RHS in independent multi-panel rows on identical 3-circle templates (A, B, C). Top row builds LHS: first shade B ∪ C, then intersect with A → (1). Bottom row builds RHS: shade A ∩ B, shade A ∩ C, then take their union → (2). Compare (1) and (2).',
          'விரைவுத் தீர்வு: வென்படம் மூலம் கண விதியைச் சரிபார்க்க, ஒரே மூன்று-வட்ட வடிவத்தில் இடப்பக்கத்தையும் வலப்பக்கத்தையும் தனித்தனி வரிசைகளாக வரைவோம். மேல் வரிசை (1): B ∪ C → A ∩ (B ∪ C). கீழ் வரிசை (2): A ∩ B, A ∩ C → (A ∩ B) ∪ (A ∩ C). பின்னர் (1) மற்றும் (2)-ஐ ஒப்பிடுவோம்.',
          'LHS = A ∩ (B ∪ C); RHS = (A ∩ B) ∪ (A ∩ C)',
          '\\begin{aligned} \\text{LHS} &= A \\cap (B \\cup C) \\\\ \\text{RHS} &= (A \\cap B) \\cup (A \\cap C) \\end{aligned}',
          '\\begin{gathered} \\text{இடப்பக்கம்} \\\\ = A \\cap (B \\cup C) \\\\ \\text{வலப்பக்கம்} \\\\ = (A \\cap B) \\cup (A \\cap C) \\end{gathered}',
          'இடப்பக்கம் = A ∩ (B ∪ C); வலப்பக்கம் = (A ∩ B) ∪ (A ∩ C)'
        ),
        step(
          'Build LHS (top row): Panel 1 shades all of circles B and C for B ∪ C. Panel 2 keeps only the portion of that shaded region lying inside circle A, producing A ∩ (B ∪ C) — marked (1).',
          'இடப்பக்கம் (மேல் வரிசை): முதல் படத்தில் B மற்றும் C முழுவதும் (B ∪ C) நிழலிடப்படுகிறது. இரண்டாவது படத்தில் அதனுள் வட்டம் A-க்குள் அடங்கும் பகுதியை மட்டும் எடுத்தால் A ∩ (B ∪ C) கிடைக்கும் — (1).',
          'LHS: B ∪ C → A ∩ (B ∪ C) ... (1)',
          '\\begin{aligned} \\text{LHS: } &B \\cup C \\\\ &\\longrightarrow A \\cap (B \\cup C) \\quad \\text{--- (1)} \\end{aligned}',
          '\\begin{gathered} \\text{இடப்பக்கம்: } B \\cup C \\\\ \\longrightarrow A \\cap (B \\cup C) \\quad \\text{--- (1)} \\end{gathered}',
          'இடப்பக்கம்: B ∪ C → A ∩ (B ∪ C) ... (1)'
        ),
        step(
          'Build RHS (bottom row): Panel 3 shades the lens A ∩ B; Panel 4 shades the lens A ∩ C. Panel 5 combines both shaded lenses into their union (A ∩ B) ∪ (A ∩ C) — marked (2).',
          'வலப்பக்கம் (கீழ் வரிசை): மூன்றாவது படத்தில் A ∩ B, நான்காவது படத்தில் A ∩ C தனித்தனியாக நிழலிடப்படுகின்றன. ஐந்தாவது படத்தில் இரண்டையும் சேர்க்க (A ∩ B) ∪ (A ∩ C) கிடைக்கும் — (2).',
          'RHS: A ∩ B, A ∩ C → (A ∩ B) ∪ (A ∩ C) ... (2)',
          '\\begin{gathered} \\text{RHS: } (A \\cap B),\\ (A \\cap C) \\\\ \\longrightarrow (A \\cap B) \\cup (A \\cap C) \\\\ \\text{--- (2)} \\end{gathered}',
          '\\begin{aligned} &\\text{வலப்பக்கம்: } (A \\cap B),\\ (A \\cap C) \\\\ &\\longrightarrow (A \\cap B) \\cup (A \\cap C) \\quad \\text{--- (2)} \\end{aligned}',
          'வலப்பக்கம்: (A ∩ B), (A ∩ C) → (A ∩ B) ∪ (A ∩ C) ... (2)'
        ),
        step(
          'Compare final diagrams (1) and (2): Both uniformly shade the exact same three inner subregions of A (A ∩ B only, A ∩ C only, and A ∩ B ∩ C). Hence A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).',
          'இறுதிப் படங்கள் (1) மற்றும் (2)-ஐ ஒப்பிடுக: இரண்டும் A-இன் உள்ளே B அல்லது C-உடன் வெட்டும் அதே பகுதியை முற்றிலும் சீராக நிழலிடுகின்றன. எனவே A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) சரிபார்க்கப்பட்டது.',
          'From (1) and (2), A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)',
          '\\begin{gathered} A \\cap (B \\cup C) \\\\ = (A \\cap B) \\cup (A \\cap C) \\end{gathered}'
        ),
        step(
          'Understand Deeply — Independent Verification (Test-Set Check): Test with A = {1, 2, 3, 4}, B = {2, 4, 5}, C = {3, 4, 6}. LHS: B ∪ C = {2, 3, 4, 5, 6}, so A ∩ (B ∪ C) = {2, 3, 4}. RHS: A ∩ B = {2, 4}, A ∩ C = {3, 4}, so (A ∩ B) ∪ (A ∩ C) = {2, 3, 4}. Both sides match completely!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பு (எடுத்துக்காட்டுச் சோதனை): A = {1, 2, 3, 4}, B = {2, 4, 5}, C = {3, 4, 6} எனச் சோதிப்போம். இடப்பக்கம்: A ∩ {2, 3, 4, 5, 6} = {2, 3, 4}. வலப்பக்கம்: {2, 4} ∪ {3, 4} = {2, 3, 4}. இரு பக்கங்களும் முற்றிலும் சமம்!',
          'Test: A = {1,2,3,4}, B = {2,4,5}, C = {3,4,6} ⇒ LHS = RHS = {2, 3, 4}',
          '\\begin{gathered} A \\cap (B \\cup C) = \\{2, 3, 4\\} \\\\ (A \\cap B) \\cup (A \\cap C) \\\\ = \\{2, 4\\} \\cup \\{3, 4\\} \\\\ = \\{2, 3, 4\\} \\end{gathered}'
        ),
        step(
          'Understand Deeply — Common Misconception: Do not draw only the final shaded result—in a Venn diagram proof, you MUST show the intermediate diagrams (B ∪ C, A ∩ B, A ∩ C) so the reader sees how LHS and RHS arrive at the same region independently.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: வென்பட நிரூபணத்தில் இறுதிப் படத்தை மட்டும் வரையக் கூடாது; B ∪ C, A ∩ B, A ∩ C ஆகிய இடைநிலைப் படங்களையும் வரைந்தால்தான் இரு பக்கங்களும் சமம் என்பது நிரூபிக்கப்படும்.',
          'Show all 5 panels: 2 for LHS (1) and 3 for RHS (2)',
          '\\begin{gathered} \\text{LHS (2 panels)} = (1) \\\\ \\text{RHS (3 panels)} = (2), \\\\ (1) = (2) \\end{gathered}',
          '\\begin{gathered} \\text{இடப்பக்கம் } (1) \\\\ \\text{வலப்பக்கம் } (2) \\\\ (1) = (2) \\end{gathered}',
          'இடப்பக்கம் (2 படங்கள்) = (1); வலப்பக்கம் (3 படங்கள்) = (2); (1) = (2)'
        )
      ],
      answer: 'Verified by Venn diagrams: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).',
      answerTa: 'வென்படங்கள் மூலம் சரிபார்க்கப்பட்டது: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).',
      answerLatex: '\\begin{gathered} A \\cap (B \\cup C) \\\\ = (A \\cap B) \\cup (A \\cap C) \\end{gathered}'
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
        ta: 'வென்படங்களைப் பயன்படுத்தி A − (B ∪ C) = (A − B) ∩ (A − C) என்பதைச் சரிபார்க்க.'
      },
      diagram: { kind: 'venn', example: '1.23' },
      difficulty: {
        level: 'medium',
        basis: 'Comparing three-set Venn diagrams for A − (B ∪ C) and (A − B) ∩ (A − C).'
      },
      steps: [
        step(
          'Quick Solution Plan: Verify De Morgan’s first law for set difference using two independent rows of 3-circle Venn diagrams. Top row (LHS → (1)): shade B ∪ C, then remove it from A. Bottom row (RHS → (2)): shade A − B, shade A − C, then keep only their overlap (A − B) ∩ (A − C).',
          'விரைவுத் தீர்வு: கண வித்தியாசத்திற்கான டி மார்கனின் முதல் விதியை இரு வரிசை வென்படங்களால் சரிபார்ப்போம். மேல் வரிசை (1): B ∪ C நிழலிட்டு A-இலிருந்து நீக்க A − (B ∪ C). கீழ் வரிசை (2): A − B மற்றும் A − C நிழலிட்டு அவற்றின் வெட்டு (A − B) ∩ (A − C) காண்போம்.',
          'LHS = A − (B ∪ C); RHS = (A − B) ∩ (A − C)',
          '\\begin{aligned} \\text{LHS} &= A - (B \\cup C) \\\\ \\text{RHS} &= (A - B) \\cap (A - C) \\end{aligned}',
          '\\begin{gathered} \\text{இடப்பக்கம்} \\\\ = A - (B \\cup C) \\\\ \\text{வலப்பக்கம்} \\\\ = (A - B) \\cap (A - C) \\end{gathered}',
          'இடப்பக்கம் = A − (B ∪ C); வலப்பக்கம் = (A − B) ∩ (A − C)'
        ),
        step(
          'Build LHS (top row): Panel 1 shades B ∪ C. Panel 2 starts with circle A and erases everything inside B ∪ C, leaving ONLY the outer cap of A that touches neither B nor C — marked (1).',
          'இடப்பக்கம் (மேல் வரிசை): முதல் படத்தில் B ∪ C நிழலிடப்படுகிறது. இரண்டாவது படத்தில் வட்டம் A-இல் B ∪ C-ஐ நீக்கினால், B மற்றும் C இரண்டிற்கும் வெளியே உள்ள A-இன் பகுதி மட்டுமே மிஞ்சும் — (1).',
          'LHS: B ∪ C → A − (B ∪ C) ... (1)',
          '\\begin{aligned} \\text{LHS: } &B \\cup C \\\\ &\\longrightarrow A - (B \\cup C) \\quad \\text{--- (1)} \\end{aligned}',
          '\\begin{gathered} \\text{இடப்பக்கம்: } B \\cup C \\\\ \\longrightarrow A - (B \\cup C) \\\\ \\text{--- (1)} \\end{gathered}',
          'இடப்பக்கம்: B ∪ C → A − (B ∪ C) ... (1)'
        ),
        step(
          'Build RHS (bottom row): Panel 3 shades A − B (part of A outside B); Panel 4 shades A − C (part of A outside C). Panel 5 keeps only what is shaded in BOTH Panel 3 and Panel 4, which is the part of A outside both B and C — marked (2).',
          'வலப்பக்கம் (கீழ் வரிசை): மூன்றாவது படத்தில் A − B (B-க்கு வெளியே உள்ள A), நான்காவது படத்தில் A − C (C-க்கு வெளியே உள்ள A). ஐந்தாவது படத்தில் இவ்விரண்டின் பொதுப்பகுதி (A − B) ∩ (A − C) என்பது B, C இரண்டிற்கும் வெளியே உள்ள A பகுதியே — (2).',
          'RHS: A − B, A − C → (A − B) ∩ (A − C) ... (2)',
          '\\begin{gathered} \\text{RHS: } (A - B),\\ (A - C) \\\\ \\longrightarrow (A - B) \\cap (A - C) \\\\ \\text{--- (2)} \\end{gathered}',
          '\\begin{aligned} &\\text{வலப்பக்கம்: } (A - B),\\ (A - C) \\\\ &\\longrightarrow (A - B) \\cap (A - C) \\quad \\text{--- (2)} \\end{aligned}',
          'வலப்பக்கம்: (A − B), (A − C) → (A − B) ∩ (A − C) ... (2)'
        ),
        step(
          'Compare (1) and (2): Both final diagrams shade the exact same "A only" region, verifying A − (B ∪ C) = (A − B) ∩ (A − C).',
          '(1) மற்றும் (2)-ஐ ஒப்பிடுக: இரு இறுதிப் படங்களும் "A மட்டும்" என்ற ஒரே பகுதியை நிழலிடுகின்றன; ஆகவே A − (B ∪ C) = (A − B) ∩ (A − C) சரிபார்க்கப்பட்டது.',
          'From (1) and (2), A − (B ∪ C) = (A − B) ∩ (A − C)',
          '\\begin{gathered} A - (B \\cup C) \\\\ = (A - B) \\cap (A - C) \\end{gathered}'
        ),
        step(
          'Understand Deeply — Why Union Flips to Intersection & Independent Check: Saying an element is in A and NOT in (B or C) means it is in A, NOT in B, AND NOT in C—so ∪ inside subtraction turns into ∩ outside! Test with A = {1, 2, 3, 4}, B = {2, 4}, C = {3, 4}: LHS = A − {2, 3, 4} = {1}; RHS = {1, 3} ∩ {1, 2} = {1}.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சேர்ப்பு ஏன் வெட்டாக மாறுகிறது & சரிபார்ப்பு: B அல்லது C-இல் இல்லை என்பதன் பொருள் B-இலும் இல்லை மற்றும் C-இலும் இல்லை என்பதே! சோதனை: A = {1, 2, 3, 4}, B = {2, 4}, C = {3, 4} எனில் இடப்பக்கம் = {1}, வலப்பக்கம் = {1, 3} ∩ {1, 2} = {1}.',
          'Test: A = {1,2,3,4}, B = {2,4}, C = {3,4} ⇒ LHS = RHS = {1}',
          '\\begin{aligned} &A - (B \\cup C) \\\\ &= \\{1, 2, 3, 4\\} - \\{2, 3, 4\\} = \\{1\\} \\\\ &(A - B) \\cap (A - C) \\\\ &= \\{1, 3\\} \\cap \\{1, 2\\} = \\{1\\} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Common Misconception: Never distribute subtraction naively as A − (B ∪ C) = (A − B) ∪ (A − C)! On our test sets, (A − B) ∪ (A − C) = {1, 2, 3} ≠ {1}. De Morgan’s rule ALWAYS flips ∪ ↔ ∩.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: A − (B ∪ C) = (A − B) ∪ (A − C) எனத் தவறாக எழுதக் கூடாது! நம் சோதனைக் கணங்களில் (A − B) ∪ (A − C) = {1, 2, 3} ≠ {1}. டி மார்கன் விதியில் ∪ எப்போதும் ∩ ஆக மாறும்.',
          'A − (B ∪ C) = {1} ≠ {1, 2, 3} = (A − B) ∪ (A − C)',
          '\\begin{gathered} A - (B \\cup C) = \\{1\\} \\\\ \\{1\\} \\ne \\{1, 2, 3\\} \\\\ = (A - B) \\cup (A - C) \\end{gathered}'
        )
      ],
      answer: 'Verified by Venn diagrams: A − (B ∪ C) = (A − B) ∩ (A − C).',
      answerTa: 'வென்படங்கள் மூலம் சரிபார்க்கப்பட்டது: A − (B ∪ C) = (A − B) ∩ (A − C).',
      answerLatex: '\\begin{gathered} A - (B \\cup C) \\\\ = (A - B) \\cap (A - C) \\end{gathered}'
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
        en: 'If P = {x : x ∈ 𝕎 and 0 < x < 10}, Q = {x : x = 2n + 1, n ∈ 𝕎 and n < 5} and R = {2, 3, 5, 7, 11, 13}, then verify P − (Q ∩ R) = (P − Q) ∪ (P − R)',
        ta: 'P = {x : x ∈ 𝕎 மற்றும் 0 < x < 10}, Q = {x : x = 2n + 1, n ∈ 𝕎 மற்றும் n < 5} மற்றும் R = {2, 3, 5, 7, 11, 13} எனில், P − (Q ∩ R) = (P − Q) ∪ (P − R) என்பதைச் சரிபார்க்க.'
      },
      questionMath: {
        en: [
          'If ',
          im('P = \\{x : x \\in \\mathbb{W}', 'P = {x : x ∈ 𝕎'),
          ' and ',
          im('0 < x < 10\\}', '0 < x < 10}'),
          ', ',
          im('Q = \\{x : x = 2n + 1,\\ n \\in \\mathbb{W}', 'Q = {x : x = 2n + 1, n ∈ 𝕎'),
          ' and ',
          im('n < 5\\}', 'n < 5}'),
          ' and ',
          im('R = \\{2, 3, 5, 7, 11, 13\\}', 'R = {2, 3, 5, 7, 11, 13}'),
          ', then verify ',
          im('P - (Q \\cap R) = (P - Q) \\cup (P - R)', 'P − (Q ∩ R) = (P − Q) ∪ (P − R)')
        ],
        ta: [
          im('P = \\{x : x \\in \\mathbb{W}', 'P = {x : x ∈ 𝕎'),
          ' மற்றும் ',
          im('0 < x < 10\\}', '0 < x < 10}'),
          ', ',
          im('Q = \\{x : x = 2n + 1,\\ n \\in \\mathbb{W}', 'Q = {x : x = 2n + 1, n ∈ 𝕎'),
          ' மற்றும் ',
          im('n < 5\\}', 'n < 5}'),
          ' மற்றும் ',
          im('R = \\{2, 3, 5, 7, 11, 13\\}', 'R = {2, 3, 5, 7, 11, 13}'),
          ' எனில், ',
          im('P - (Q \\cap R) = (P - Q) \\cup (P - R)', 'P − (Q ∩ R) = (P − Q) ∪ (P − R)'),
          ' என்பதைச் சரிபார்க்க.'
        ]
      },
      difficulty: {
        level: 'medium',
        basis: 'Generating roster form of Q from x = 2n + 1 and verifying De Morgan’s difference law.'
      },
      steps: [
        step(
          'Quick Solution Plan: Here 𝕎 = {0, 1, 2, 3, ...} is the set of whole numbers (which starts at 0!). First list P (whole numbers strictly between 0 and 10) and Q (by substituting n = 0, 1, 2, 3, 4 into x = 2n + 1). Then compute LHS = P − (Q ∩ R) and RHS = (P − Q) ∪ (P − R) separately.',
          'விரைவுத் தீர்வு: இங்கு 𝕎 = {0, 1, 2, 3, ...} என்பது முழு எண்களின் கணம் (0-இல் தொடங்கும்!). முதலில் P (0-க்கும் 10-க்கும் இடைப்பட்ட முழு எண்கள்) மற்றும் Q (x = 2n + 1-இல் n = 0, 1, 2, 3, 4 பிரதியிட்டு) ஆகியவற்றைப் பட்டியல் முறையில் எழுதி, இரு பக்கங்களையும் கணக்கிடுவோம்.',
          '𝕎 = {0, 1, 2, ...}; P = {1, 2, 3, 4, 5, 6, 7, 8, 9}',
          '\\begin{aligned} \\mathbb{W} &= \\{0, 1, 2, 3, \\ldots\\} \\\\ P &= \\{1, 2, 3, 4, 5, 6, 7, 8, 9\\} \\end{aligned}'
        ),
        step(
          'Generate Q from x = 2n + 1 for every whole number n < 5 (that is, n = 0, 1, 2, 3, 4): we get 1, 3, 5, 7, 9.',
          'n < 5 என்ற முழு எண்களான n = 0, 1, 2, 3, 4-ஐ x = 2n + 1-இல் பிரதியிட்டு Q-ஐக் காண்க: x = 1, 3, 5, 7, 9.',
          'n = 0→1, 1→3, 2→5, 3→7, 4→9 ⇒ Q = {1, 3, 5, 7, 9}; R = {2, 3, 5, 7, 11, 13}',
          '\\begin{aligned} n = 0 &\\implies x = 2(0) + 1 = 1 \\\\ n = 1 &\\implies x = 2(1) + 1 = 3 \\\\ n = 2 &\\implies x = 2(2) + 1 = 5 \\\\ n = 3 &\\implies x = 2(3) + 1 = 7 \\\\ n = 4 &\\implies x = 2(4) + 1 = 9 \\\\ Q &= \\{1, 3, 5, 7, 9\\} \\\\ R &= \\{2, 3, 5, 7, 11, 13\\} \\end{aligned}'
        ),
        step(
          'Evaluate LHS = P − (Q ∩ R): First find Q ∩ R = {3, 5, 7} (odd primes in both Q and R). Removing {3, 5, 7} from P = {1, 2, 3, 4, 5, 6, 7, 8, 9} leaves {1, 2, 4, 6, 8, 9}.',
          'இடப்பக்கம் P − (Q ∩ R): முதலில் Q ∩ R = {3, 5, 7}. இதனை P = {1, 2, 3, 4, 5, 6, 7, 8, 9}-இலிருந்து நீக்கினால் {1, 2, 4, 6, 8, 9} கிடைக்கும்.',
          'Q ∩ R = {3, 5, 7}; P − (Q ∩ R) = {1, 2, 4, 6, 8, 9} ... (1)',
          '\\begin{gathered} Q \\cap R = \\{3, 5, 7\\} \\\\ P - (Q \\cap R) \\\\ = \\{1, 2, 4, 6, 8, 9\\} \\\\ \\text{--- (1)} \\end{gathered}'
        ),
        step(
          'Evaluate RHS = (P − Q) ∪ (P − R): Remove Q = {1, 3, 5, 7, 9} from P to get P − Q = {2, 4, 6, 8}; remove R’s elements inside P ({2, 3, 5, 7}) from P to get P − R = {1, 4, 6, 8, 9}. Their union is {1, 2, 4, 6, 8, 9}.',
          'வலப்பக்கம் (P − Q) ∪ (P − R): P − Q = {2, 4, 6, 8} மற்றும் P − R = {1, 4, 6, 8, 9} (11, 13 ஆகியவை P-இல் இல்லை). இவற்றின் சேர்ப்பு {1, 2, 4, 6, 8, 9}.',
          'P − Q = {2, 4, 6, 8}; P − R = {1, 4, 6, 8, 9}; (P − Q) ∪ (P − R) = {1, 2, 4, 6, 8, 9} ... (2)',
          '\\begin{gathered} P - Q = \\{2, 4, 6, 8\\} \\\\ P - R = \\{1, 4, 6, 8, 9\\} \\\\ (P - Q) \\cup (P - R) \\\\ = \\{1, 2, 4, 6, 8, 9\\} \\\\ \\text{--- (2)} \\end{gathered}'
        ),
        step(
          'Compare (1) and (2): Both sides equal {1, 2, 4, 6, 8, 9}, verifying De Morgan’s second law for set difference.',
          '(1) மற்றும் (2)-இலிருந்து இரு பக்கங்களும் {1, 2, 4, 6, 8, 9} எனச் சமமாக உள்ளன; எனவே கண வித்தியாசத்திற்கான டி மார்கனின் இரண்டாவது விதி சரிபார்க்கப்பட்டது.',
          'From (1) and (2), P − (Q ∩ R) = (P − Q) ∪ (P − R)',
          'P - (Q \\cap R) = (P - Q) \\cup (P - R)'
        ),
        step(
          'Understand Deeply — Independent Verification & Concept: Notice that P has 9 elements and Q ∩ R = {3, 5, 7} ⊆ P has 3 elements, so P − (Q ∩ R) MUST have 9 − 3 = 6 elements—matching {1, 2, 4, 6, 8, 9}! Also 11 and 13 lie outside P, so subtracting R from P never puts 11 or 13 into P − R.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பும் கருத்தும்: P-இல் 9 உறுப்புகளும் Q ∩ R ⊆ P-இல் 3 உறுப்புகளும் உள்ளதால், P − (Q ∩ R)-இல் 9 − 3 = 6 உறுப்புகள் இருக்க வேண்டும்—{1, 2, 4, 6, 8, 9} சரியாகப் பொருந்துகிறது. மேலும் 11, 13 ஆகியவை P-இல் இல்லாததால் P − R-இல் வராது.',
          'n(P) − n(Q ∩ R) = 9 − 3 = 6 = n({1, 2, 4, 6, 8, 9})',
          'n(P) - n(Q \\cap R) = 9 - 3 = 6'
        ),
        step(
          'Understand Deeply — Common Misconception: Two frequent mistakes happen in Q and P: (1) forgetting n = 0 in Q (because n ∈ 𝕎 includes 0, giving x = 1 ∈ Q!), and (2) accidentally including 0 or 10 in P even though 0 < x < 10 has strict inequalities.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: இரு முக்கியப் பிழைகளைத் தவிர்க்கவும்: (1) n ∈ 𝕎 என்பதால் n = 0-ஐ எடுத்து x = 1-ஐ Q-இல் சேர்க்க மறக்கக் கூடாது; (2) 0 < x < 10 என்பதால் P-இல் 0 மற்றும் 10-ஐச் சேர்க்கக் கூடாது.',
          '0 ∈ 𝕎 ⇒ n = 0 gives x = 1 ∈ Q; 0, 10 ∉ P',
          'n = 0 \\in \\mathbb{W} \\implies 1 \\in Q; \\qquad 0,\\ 10 \\notin P'
        )
      ],
      answer: 'Verified: P − (Q ∩ R) = (P − Q) ∪ (P − R) = {1, 2, 4, 6, 8, 9}.',
      answerTa: 'சரிபார்க்கப்பட்டது: P − (Q ∩ R) = (P − Q) ∪ (P − R) = {1, 2, 4, 6, 8, 9}.',
      answerLatex: '\\begin{gathered} P - (Q \\cap R) \\\\ = (P - Q) \\cup (P - R) \\\\ = \\{1, 2, 4, 6, 8, 9\\} \\end{gathered}'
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
        ta: 'வென்படங்களைப் பயன்படுத்திச் சரிபார் : (A ∪ B)′ = A′ ∩ B′'
      },
      diagram: { kind: 'venn', example: '1.25' },
      difficulty: {
        level: 'medium',
        basis: 'Shading (A ∪ B)′ and A′ ∩ B′ in two-set Venn diagrams.'
      },
      steps: [
        step(
          'Quick Solution Plan: Verify De Morgan’s first law for complementation with two rows of 2-set Venn diagrams inside universal set U. Top row (LHS → (1)): shade A ∪ B, then shade everything outside it for (A ∪ B)′. Bottom row (RHS → (2)): shade A′, shade B′, then keep only the region shaded in BOTH for A′ ∩ B′.',
          'விரைவுத் தீர்வு: நிரப்பிக்கான டி மார்கனின் முதல் விதியை அனைத்துக் கணம் U-க்குள் இரு வரிசை வென்படங்களால் சரிபார்ப்போம். மேல் வரிசை (1): A ∪ B → (A ∪ B)′. கீழ் வரிசை (2): A′, B′ → A′ ∩ B′. இரு இறுதி நிழலிட்ட பகுதிகளையும் ஒப்பிடுவோம்.',
          'LHS = (A ∪ B)′; RHS = A′ ∩ B′',
          '\\begin{aligned} \\text{LHS} &= (A \\cup B)\' \\\\ \\text{RHS} &= A\' \\cap B\' \\end{aligned}',
          '\\begin{aligned} \\text{இடப்பக்கம்} &= (A \\cup B)\' \\\\ \\text{வலப்பக்கம்} &= A\' \\cap B\' \\end{aligned}',
          'இடப்பக்கம் = (A ∪ B)′; வலப்பக்கம் = A′ ∩ B′'
        ),
        step(
          'Build LHS (top row): Panel 1 shades A ∪ B (both circles combined). Panel 2 takes its complement inside U, shading ONLY the exterior region outside both circles — marked (1).',
          'இடப்பக்கம் (மேல் வரிசை): முதல் படத்தில் A ∪ B (இரு வட்டங்களும்) நிழலிடப்படுகிறது. இரண்டாவது படத்தில் அதன் நிரப்பி (A ∪ B)′ என்பது இரு வட்டங்களுக்கும் வெளியே உள்ள வெளிப்பகுதி மட்டுமே — (1).',
          'LHS: A ∪ B → (A ∪ B)′ ... (1)',
          '\\begin{aligned} \\text{LHS: } &A \\cup B \\\\ &\\longrightarrow (A \\cup B)\' \\quad \\text{--- (1)} \\end{aligned}',
          '\\begin{gathered} \\text{இடப்பக்கம்: } A \\cup B \\\\ \\longrightarrow (A \\cup B)\' \\quad \\text{--- (1)} \\end{gathered}',
          'இடப்பக்கம்: A ∪ B → (A ∪ B)′ ... (1)'
        ),
        step(
          'Build RHS (bottom row): Panel 3 shades A′ (all of U outside A); Panel 4 shades B′ (all of U outside B). Panel 5 takes their intersection A′ ∩ B′—keeping only the region outside BOTH A and B — marked (2).',
          'வலப்பக்கம் (கீழ் வரிசை): மூன்றாவது படத்தில் A′ (A-க்கு வெளியே), நான்காவது படத்தில் B′ (B-க்கு வெளியே). ஐந்தாவது படத்தில் அவற்றின் வெட்டு A′ ∩ B′ என்பது A, B இரண்டிற்கும் வெளியே உள்ள பகுதியே — (2).',
          'RHS: A′, B′ → A′ ∩ B′ ... (2)',
          '\\begin{aligned} \\text{RHS: } &A\',\\ B\' \\\\ &\\longrightarrow A\' \\cap B\' \\quad \\text{--- (2)} \\end{aligned}',
          '\\begin{gathered} \\text{வலப்பக்கம்: } A\',\\ B\' \\\\ \\longrightarrow A\' \\cap B\' \\quad \\text{--- (2)} \\end{gathered}',
          'வலப்பக்கம்: A′, B′ → A′ ∩ B′ ... (2)'
        ),
        step(
          'Compare (1) and (2): Both final panels shade the exact same outer region outside A and B, verifying (A ∪ B)′ = A′ ∩ B′.',
          '(1) மற்றும் (2)-இலிருந்து இரு இறுதிப் படங்களும் A, B ஆகிய இரு வட்டங்களுக்கும் வெளியே உள்ள ஒரே பகுதியை நிழலிடுவதால் (A ∪ B)′ = A′ ∩ B′ சரிபார்க்கப்பட்டது.',
          'From (1) and (2), (A ∪ B)′ = A′ ∩ B′',
          '(A \\cup B)\' = A\' \\cap B\''
        ),
        step(
          'Understand Deeply — Independent Verification (Concrete Check): Test on U = {1, 2, 3, 4}, A = {1, 2}, B = {2, 3}. LHS: A ∪ B = {1, 2, 3} ⇒ (A ∪ B)′ = {4}. RHS: A′ = {3, 4}, B′ = {1, 4} ⇒ A′ ∩ B′ = {4}. In everyday language: "neither in A nor in B" is the exact same as "not in A AND not in B".',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பு: U = {1, 2, 3, 4}, A = {1, 2}, B = {2, 3} எனச் சோதிப்போம். இடப்பக்கம்: (A ∪ B)′ = {4}. வலப்பக்கம்: A′ ∩ B′ = {3, 4} ∩ {1, 4} = {4}. "A அல்லது B-இல் இல்லை" என்பது "A-இலும் இல்லை மற்றும் B-இலும் இல்லை" என்பதற்குச் சமம்.',
          'U = {1,2,3,4}, A = {1,2}, B = {2,3} ⇒ (A ∪ B)′ = {4} = A′ ∩ B′',
          '\\begin{aligned} (A \\cup B)\' &= \\{1, 2, 3\\}\' = \\{4\\} \\\\ A\' \\cap B\' &= \\{3, 4\\} \\cap \\{1, 4\\} \\\\ &= \\{4\\} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Common Misconception: Never write (A ∪ B)′ = A′ ∪ B′! In our test set, A′ ∪ B′ = {1, 3, 4} ≠ {4}. Taking a complement across parentheses always flips ∪ to ∩ (and ∩ to ∪).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: (A ∪ B)′ = A′ ∪ B′ எனத் தவறாக எழுதக் கூடாது! நம் சோதனையில் A′ ∪ B′ = {1, 3, 4} ≠ {4}. நிரப்பி எடுக்கும்போது ∪ எப்போதும் ∩ ஆக மாறும்.',
          '(A ∪ B)′ ≠ A′ ∪ B′; complement flips ∪ ↔ ∩',
          '(A \\cup B)\' \\neq A\' \\cup B\''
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
        ta: 'U = {x : x ∈ ℤ, −2 ≤ x ≤ 10}, A = {x : x = 2p + 1, p ∈ ℤ, −1 ≤ p ≤ 4}, B = {x : x = 3q + 1, q ∈ ℤ, −1 ≤ q < 4} என்ற கணங்களுக்குக் கணநிரப்பிக்கான டி மார்கன் விதிகளைச் சரிபார்க்க.'
      },
      questionMath: {
        en: [
          'If ',
          im('U = \\{x : x \\in \\mathbb{Z},', 'U = {x : x ∈ ℤ,'),
          ' ',
          im('-2 \\le x \\le 10\\}', '−2 ≤ x ≤ 10}'),
          ', ',
          im('A = \\{x : x = 2p + 1,', 'A = {x : x = 2p + 1,'),
          ' ',
          im('p \\in \\mathbb{Z},\\ -1 \\le p \\le 4\\}', 'p ∈ ℤ, −1 ≤ p ≤ 4}'),
          ', ',
          im('B = \\{x : x = 3q + 1,', 'B = {x : x = 3q + 1,'),
          ' ',
          im('q \\in \\mathbb{Z},\\ -1 \\le q < 4\\}', 'q ∈ ℤ, −1 ≤ q < 4}'),
          ', verify De Morgan’s laws for complementation.'
        ],
        ta: [
          im('U = \\{x : x \\in \\mathbb{Z},', 'U = {x : x ∈ ℤ,'),
          ' ',
          im('-2 \\le x \\le 10\\}', '−2 ≤ x ≤ 10}'),
          ', ',
          im('A = \\{x : x = 2p + 1,', 'A = {x : x = 2p + 1,'),
          ' ',
          im('p \\in \\mathbb{Z},\\ -1 \\le p \\le 4\\}', 'p ∈ ℤ, −1 ≤ p ≤ 4}'),
          ', ',
          im('B = \\{x : x = 3q + 1,', 'B = {x : x = 3q + 1,'),
          ' ',
          im('q \\in \\mathbb{Z},\\ -1 \\le q < 4\\}', 'q ∈ ℤ, −1 ≤ q < 4}'),
          ' என்ற கணங்களுக்குக் கணநிரப்பிக்கான டி மார்கன் விதிகளைச் சரிபார்க்க.'
        ]
      },
      difficulty: {
        level: 'medium',
        basis: 'Converting three parameterized sets to roster form and verifying both complementation laws.'
      },
      steps: [
        step(
          'Quick Solution Plan: De Morgan’s laws for complementation are TWO identities: (i) (A ∪ B)′ = A′ ∩ B′ and (ii) (A ∩ B)′ = A′ ∪ B′. First convert U, A, and B from set-builder rules on integers ℤ into roster form, then compute A′, B′, and check both laws independently.',
          'விரைவுத் தீர்வு: கண நிரப்பிக்கான டி மார்கன் விதிகள் இரண்டு: (i) (A ∪ B)′ = A′ ∩ B′ மற்றும் (ii) (A ∩ B)′ = A′ ∪ B′. முதலில் முழுக்கள் ℤ-இன் அடிப்படையில் U, A, B-ஐப் பட்டியல் முறையில் எழுதி, A′, B′ கண்டு இரு விதிகளையும் தனித்தனியாகச் சரிபார்ப்போம்.',
          'U = {−2, −1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10}',
          '\\begin{aligned} U = \\{&-2, -1, 0, 1, 2, 3, \\\\ &4, 5, 6, 7, 8, 9, 10\\} \\end{aligned}'
        ),
        step(
          'Generate A and B in roster form: For A, plug p = −1, 0, 1, 2, 3, 4 into 2p + 1 → {−1, 1, 3, 5, 7, 9}. For B, notice q < 4 is STRICT, so plug q = −1, 0, 1, 2, 3 into 3q + 1 → {−2, 1, 4, 7, 10}.',
          'A மற்றும் B-ஐப் பட்டியல் முறையில் காண்க: A-க்கு p = −1, 0, 1, 2, 3, 4-ஐ 2p + 1-இல் பிரதியிட {−1, 1, 3, 5, 7, 9}. B-க்கு q < 4 என்பதால் q = −1, 0, 1, 2, 3-ஐ 3q + 1-இல் பிரதியிட {−2, 1, 4, 7, 10}.',
          'A = {−1, 1, 3, 5, 7, 9}; B = {−2, 1, 4, 7, 10}',
          '\\begin{aligned} A &= \\{-1, 1, 3, 5, 7, 9\\} \\\\ B &= \\{-2, 1, 4, 7, 10\\} \\end{aligned}'
        ),
        step(
          'Find A′ = U − A and B′ = U − B by removing A and B respectively from the 13-element universal set U.',
          '13 உறுப்புகள் கொண்ட U-இலிருந்து A மற்றும் B-ஐத் தனித்தனியே நீக்கி A′ மற்றும் B′ காண்க.',
          'A′ = {−2, 0, 2, 4, 6, 8, 10}; B′ = {−1, 0, 2, 3, 5, 6, 8, 9}',
          '\\begin{aligned} A\' &= \\{-2, 0, 2, 4, 6, 8, 10\\} \\\\ B\' &= \\{-1, 0, 2, 3, 5, 6, 8, 9\\} \\end{aligned}'
        ),
        step(
          'Verify Law (i): (A ∪ B)′ = A′ ∩ B′. First compute A ∪ B = {−2, −1, 1, 3, 4, 5, 7, 9, 10}, so its complement in U is {0, 2, 6, 8} — (1). Next intersect A′ and B′: their common elements are {0, 2, 6, 8} — (2). Since (1) = (2), Law (i) holds.',
          'விதி (i): (A ∪ B)′ = A′ ∩ B′ சரிபார்ப்பு. A ∪ B = {−2, −1, 1, 3, 4, 5, 7, 9, 10} என்பதால் (A ∪ B)′ = {0, 2, 6, 8} — (1). மேலும் A′ ∩ B′ = {0, 2, 6, 8} — (2). (1) = (2) என்பதால் விதி (i) சரிபார்க்கப்பட்டது.',
          'A ∪ B = {−2, −1, 1, 3, 4, 5, 7, 9, 10}; (A ∪ B)′ = {0, 2, 6, 8} (1); A′ ∩ B′ = {0, 2, 6, 8} (2)',
          '\\begin{gathered} A \\cup B = \\{-2, -1, 1, 3, 4, \\\\ 5, 7, 9, 10\\} \\\\ (A \\cup B)\' = \\{0, 2, 6, 8\\} \\\\ \\text{--- (1)} \\\\ A\' \\cap B\' = \\{0, 2, 6, 8\\} \\\\ \\text{--- (2)} \\\\ \\therefore (A \\cup B)\' = A\' \\cap B\' \\end{gathered}'
        ),
        step(
          'Verify Law (ii): (A ∩ B)′ = A′ ∪ B′. First compute A ∩ B = {1, 7}, so its complement in U drops only 1 and 7 — (3). Next take the union A′ ∪ B′ — it contains every element of U except 1 and 7 — (4). Since (3) = (4), Law (ii) holds.',
          'விதி (ii): (A ∩ B)′ = A′ ∪ B′ சரிபார்ப்பு. A ∩ B = {1, 7} என்பதால் (A ∩ B)′ என்பது 1, 7 தவிர U-இன் மற்ற 11 உறுப்புகள் — (3). A′ ∪ B′-இலும் அதே 11 உறுப்புகள் உள்ளன — (4). எனவே விதி (ii) சரிபார்க்கப்பட்டது.',
          'A ∩ B = {1, 7}; (A ∩ B)′ = {−2, −1, 0, 2, 3, 4, 5, 6, 8, 9, 10} = A′ ∪ B′',
          '\\begin{gathered} A \\cap B = \\{1, 7\\} \\\\ (A \\cap B)\' = \\{-2, -1, 0, 2, 3, \\\\ 4, 5, 6, 8, 9, 10\\} \\\\ \\text{(3)} \\\\ A\' \\cup B\' = \\{-2, -1, 0, 2, 3, \\\\ 4, 5, 6, 8, 9, 10\\} \\\\ \\text{(4)} \\\\ \\therefore (A \\cap B)\' = A\' \\cup B\' \\end{gathered}'
        ),
        step(
          'Understand Deeply — Independent Cardinality Verification: Check every complement sum against n(U) = 13: n(A) + n(A′) = 6 + 7 = 13, n(B) + n(B′) = 5 + 8 = 13, n(A ∪ B) + n((A ∪ B)′) = 9 + 4 = 13, and n(A ∩ B) + n((A ∩ B)′) = 2 + 11 = 13. Every single set is accounted for with zero missing or extra integers!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட ஆதி எண் சரிபார்ப்பு: n(U) = 13-உடன் அனைத்தையும் சரிபார்ப்போம்: n(A)+n(A′) = 6+7 = 13, n(B)+n(B′) = 5+8 = 13, n(A∪B)+n((A∪B)′) = 9+4 = 13, n(A∩B)+n((A∩B)′) = 2+11 = 13.',
          '6 + 7 = 13; 5 + 8 = 13; 9 + 4 = 13; 2 + 11 = 13',
          '\\begin{aligned} 6 + 7 &= 13, \\qquad 5 + 8 = 13 \\\\ 9 + 4 &= 13, \\qquad 2 + 11 = 13 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Common Misconception: Notice the subtle difference between −1 ≤ p ≤ 4 (includes p = 4, giving 2(4)+1 = 9) and −1 ≤ q < 4 (STRICT < 4, stopping at q = 3, giving 3(3)+1 = 10; q = 4 would give 13 ∉ U!). Always check whether each bound is ≤ or <.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: −1 ≤ p ≤ 4-இல் p = 4 சேரும்; ஆனால் −1 ≤ q < 4-இல் q = 3 வரை மட்டுமே வரும் (q = 4 எடுத்தால் 3(4)+1 = 13 வரும், அது U-இல் கூட இல்லை!).',
          'p ∈ {−1, 0, 1, 2, 3, 4}; q ∈ {−1, 0, 1, 2, 3} (q = 4 gives 13 ∉ U)',
          'q = 4 \\implies 3(4) + 1 = 13 \\notin U'
        )
      ],
      answer: 'Verified both laws: (i) (A ∪ B)′ = A′ ∩ B′ = {0, 2, 6, 8}; (ii) (A ∩ B)′ = A′ ∪ B′ = {−2, −1, 0, 2, 3, 4, 5, 6, 8, 9, 10}.',
      answerTa: 'இரு விதிகளும் சரிபார்க்கப்பட்டன: (i) (A ∪ B)′ = A′ ∩ B′ = {0, 2, 6, 8}; (ii) (A ∩ B)′ = A′ ∪ B′ = {−2, −1, 0, 2, 3, 4, 5, 6, 8, 9, 10}.',
      answerLatex: '\\begin{gathered} \\text{(i) } (A \\cup B)\' = A\' \\cap B\' \\\\ = \\{0, 2, 6, 8\\} \\\\ \\text{(ii) } (A \\cap B)\' = A\' \\cup B\' \\\\ = \\{-2, -1, 0, 2, 3, \\\\ 4, 5, 6, 8, 9, 10\\} \\end{gathered}'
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
        en: 'From the Venn diagram, verify that n(A ∪ B) = n(A) + n(B) − n(A ∩ B)',
        ta: 'கொடுக்கப்பட்டுள்ள வென்படத்தில் இருந்து n(A ∪ B) = n(A) + n(B) − n(A ∩ B) என்பதை சரிபார்க்க'
      },
      diagram: { kind: 'venn', example: '1.27' },
      difficulty: {
        level: 'easy',
        basis: 'Reading elements from a Venn diagram and checking the inclusion-exclusion identity.'
      },
      steps: [
        step(
          'Quick Solution Plan: Read the elements of A, B, A ∪ B, and A ∩ B directly from the Venn diagram, count their cardinalities n(A), n(B), n(A ∪ B), and n(A ∩ B), and verify that both sides of the inclusion-exclusion formula give the same number.',
          'விரைவுத் தீர்வு: வென்படத்திலிருந்து A, B, A ∪ B மற்றும் A ∩ B கணங்களைப் பட்டியலிட்டு, அவற்றின் ஆதி எண்களைக் கணக்கிட்டு n(A ∪ B) = n(A) + n(B) − n(A ∩ B) சமன்பாட்டின் இரு பக்கங்களையும் ஒப்பிடுவோம்.',
          'From Venn diagram: A = {5, 10, 15, 20}; B = {10, 20, 30, 40, 50}',
          '\\begin{aligned} A &= \\{5, 10, 15, 20\\} \\\\ B &= \\{10, 20, 30, 40, 50\\} \\end{aligned}'
        ),
        step(
          'Write A ∪ B (all elements in either circle) and A ∩ B (the highlighted overlap), and count all four cardinal numbers.',
          'A ∪ B (இரு வட்டங்களிலும் உள்ள அனைத்து உறுப்புகள்) மற்றும் A ∩ B (பொது உறுப்புகள்) ஆகியவற்றை எழுதி, நான்கு ஆதி எண்களையும் காண்க.',
          'A ∪ B = {5, 10, 15, 20, 30, 40, 50} ⇒ n(A ∪ B) = 7; A ∩ B = {10, 20} ⇒ n(A ∩ B) = 2; n(A) = 4, n(B) = 5',
          '\\begin{gathered} A \\cup B = \\{5, 10, 15, 20, \\\\ 30, 40, 50\\} \\\\ A \\cap B = \\{10, 20\\} \\\\ n(A) = 4, \\quad n(B) = 5 \\\\ n(A \\cup B) = 7, \\\\ n(A \\cap B) = 2 \\end{gathered}'
        ),
        step(
          'Compare LHS and RHS: LHS = n(A ∪ B) = 7 — (1). RHS = n(A) + n(B) − n(A ∩ B) = 4 + 5 − 2 = 7 — (2). Since (1) = (2), the identity is verified.',
          'இரு பக்கங்களையும் ஒப்பிடுக: இடப்பக்கம் n(A ∪ B) = 7 — (1); வலப்பக்கம் n(A) + n(B) − n(A ∩ B) = 4 + 5 − 2 = 7 — (2). (1) = (2) என்பதால் சூத்திரம் சரிபார்க்கப்பட்டது.',
          'LHS = 7 (1); RHS = 4 + 5 − 2 = 7 (2) ⇒ verified',
          '\\begin{gathered} n(A \\cup B) = 7 \\quad \\text{--- (1)} \\\\ n(A) + n(B) - n(A \\cap B) \\\\ = 4 + 5 - 2 \\\\ = 7 \\quad \\text{--- (2)} \\\\ \\therefore n(A \\cup B) \\\\ = n(A) + n(B) \\\\ - n(A \\cap B) \\end{gathered}'
        ),
        step(
          'Understand Deeply — Why Subtract n(A ∩ B) & Independent Check: When we add n(A) + n(B) = 4 + 5 = 9, the overlap elements 10 and 20 get counted TWICE (once inside A, once inside B). Subtracting n(A ∩ B) = 2 once removes the duplicate count. Independent check by adding the three disjoint regions directly: 2 + 2 + 3 = 7.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஏன் n(A ∩ B)-ஐக் கழிக்கிறோம் & சரிபார்ப்பு: n(A) + n(B) = 4 + 5 = 9 எனக் கூட்டும்போது 10, 20 இருமுறை எண்ணப்படுகின்றன; எனவே n(A ∩ B) = 2-ஐ ஒருமுறை கழிக்கிறோம். மூன்று வெட்டாப் பகுதிகளின் நேரடிக் கூடுதல்: 2 + 2 + 3 = 7.',
          'Disjoint region sum: n(A − B) + n(A ∩ B) + n(B − A) = 2 + 2 + 3 = 7',
          '\\begin{gathered} n(A - B) + n(A \\cap B) \\\\ + n(B - A) \\\\ = 2 + 2 + 3 = 7 \\end{gathered}'
        ),
        step(
          'Understand Deeply — Common Misconception: Do not read A as only {5, 15}! The elements 10 and 20 inside the middle lens belong to circle A AND circle B, so n(A) = 4 (not 2) and n(B) = 5 (not 3).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: A என்பதை {5, 15} என மட்டும் படிக்கக் கூடாது; நடுப்பகுதி {10, 20} என்பது A-க்கும் B-க்கும் பொதுவானது, எனவே n(A) = 4 மற்றும் n(B) = 5.',
          'n(A) = 2 + 2 = 4, n(B) = 2 + 3 = 5',
          'n(A) = 2 + 2 = 4, \\qquad n(B) = 2 + 3 = 5'
        )
      ],
      answer: 'Verified: n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = 7.',
      answerTa: 'சரிபார்க்கப்பட்டது: n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = 7.',
      answerLatex: '\\begin{gathered} n(A \\cup B) \\\\ = n(A) + n(B) \\\\ - n(A \\cap B) \\\\ = 7 \\end{gathered}'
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
        en: 'If n(A) = 36, n(B) = 10, n(A ∪ B) = 40, and n(A′) = 27 find n(U) and n(A ∩ B).',
        ta: 'n(A) = 36, n(B) = 10, n(A ∪ B) = 40, மற்றும் n(A′) = 27 எனில், n(U) மற்றும் n(A ∩ B) காண்க.'
      },
      diagram: { kind: 'venn', example: '1.28' },
      difficulty: {
        level: 'easy',
        basis: 'Direct substitution into n(U) = n(A) + n(A′) and inclusion-exclusion.'
      },
      steps: [
        step(
          'Quick Solution Plan: We are given four cardinal numbers and asked for two unknowns: n(U) and n(A ∩ B). Because A and A′ partition U with no overlap, n(U) = n(A) + n(A′). And rearranging n(A ∪ B) = n(A) + n(B) − n(A ∩ B) isolates n(A ∩ B) = n(A) + n(B) − n(A ∪ B).',
          'விரைவுத் தீர்வு: நான்கு ஆதி எண்கள் கொடுக்கப்பட்டுள்ளன; n(U) மற்றும் n(A ∩ B) காண வேண்டும். A மற்றும் A′ சேர்ந்து U-ஐ உருவாக்குவதால் n(U) = n(A) + n(A′). மேலும் சேர்ப்புச் சூத்திரத்தை மாற்றி எழுதி n(A ∩ B) = n(A) + n(B) − n(A ∪ B) காண்போம்.',
          'Given: n(A) = 36, n(B) = 10, n(A ∪ B) = 40, n(A′) = 27',
          '\\begin{aligned} n(A) &= 36, \\quad n(B) = 10 \\\\ n(A \\cup B) &= 40, \\quad n(A\') = 27 \\end{aligned}'
        ),
        step(
          '(i) Find n(U): Every element of the universal set U lies either inside A or outside A (in A′), so add n(A) and n(A′).',
          '(i) n(U) காண்க: U-இன் ஒவ்வொரு உறுப்பும் A-க்கு உள்ளே அல்லது A-க்கு வெளியே (A′) இருப்பதால் n(A) மற்றும் n(A′)-ஐக் கூட்டுக.',
          'n(U) = n(A) + n(A′) = 36 + 27 = 63',
          'n(U) = n(A) + n(A\') = 36 + 27 = 63'
        ),
        step(
          '(ii) Find n(A ∩ B): Substitute n(A) = 36, n(B) = 10, and n(A ∪ B) = 40 into n(A ∩ B) = n(A) + n(B) − n(A ∪ B).',
          '(ii) n(A ∩ B) காண்க: n(A ∩ B) = n(A) + n(B) − n(A ∪ B) என்ற சூத்திரத்தில் கொடுக்கப்பட்ட மதிப்புகளைப் பிரதியிடுக.',
          'n(A ∩ B) = 36 + 10 − 40 = 46 − 40 = 6',
          '\\begin{gathered} n(A \\cap B) \\\\ = n(A) + n(B) \\\\ - n(A \\cup B) \\\\ = 36 + 10 - 40 \\\\ = 46 - 40 = 6 \\end{gathered}'
        ),
        step(
          'Understand Deeply — Independent Venn-Region Verification: Fill all four regions of U using our answers: A-only = 36 − 6 = 30, overlap = 6, B-only = 10 − 6 = 4, and outside both = 63 − 40 = 23. Now check every given fact: n(A) = 30 + 6 = 36 ✓, n(B) = 6 + 4 = 10 ✓, n(A ∪ B) = 30 + 6 + 4 = 40 ✓, n(A′) = 4 + 23 = 27 ✓, and total = 30 + 6 + 4 + 23 = 63 ✓.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட வென்படச் சரிபார்ப்பு: நான்கு பகுதிகளையும் நிரப்புவோம்: A மட்டும் = 30, இரண்டும் = 6, B மட்டும் = 4, வெளியே = 63 − 40 = 23. அனைத்து நிபந்தனைகளும் பொருந்துகின்றன: n(A) = 30+6 = 36 ✓, n(B) = 6+4 = 10 ✓, n(A′) = 4+23 = 27 ✓, மொத்தம் = 63 ✓.',
          '30 + 6 + 4 + 23 = 63; n(A′) = 4 + 23 = 27',
          '\\begin{gathered} n(A - B) = 30, \\\\ n(B - A) = 4 \\\\ n((A \\cup B)\') = 23 \\\\ 30 + 6 + 4 + 23 = 63 \\\\ = n(U) \\end{gathered}'
        ),
        step(
          'Understand Deeply — Common Misconception: Do not assume n(U) = n(A ∪ B) = 40! Here 23 elements lie outside both A and B inside U. Also do not subtract n(A) − n(A′) instead of adding them.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: n(U) = n(A ∪ B) = 40 எனக் கருதக் கூடாது; இரு வட்டங்களுக்கும் வெளியே 23 உறுப்புகள் U-இல் உள்ளன. மேலும் n(U) காண n(A) மற்றும் n(A′)-ஐக் கூட்ட வேண்டும், கழிக்கக் கூடாது.',
          'n(A ∪ B) = 40 < 63 = n(U); 23 elements lie outside A ∪ B',
          'n(A \\cup B) = 40 < 63 = n(U)'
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
        ta: 'A = {b, d, e, g, h} மற்றும் B = {a, e, c, h} எனில், n(A − B) = n(A) − n(A ∩ B) என்பதைச் சரிபார்க்க.'
      },
      diagram: { kind: 'venn', example: '1.29' },
      difficulty: {
        level: 'easy',
        basis: 'Computing A − B and A ∩ B and comparing their cardinalities.'
      },
      steps: [
        step(
          'Quick Solution Plan: To verify n(A − B) = n(A) − n(A ∩ B), compute LHS by listing A − B and counting its elements, then compute RHS by finding A ∩ B and subtracting n(A ∩ B) from n(A).',
          'விரைவுத் தீர்வு: n(A − B) = n(A) − n(A ∩ B) என்பதைச் சரிபார்க்க, இடப்பக்கத்திற்கு A − B மற்றும் n(A − B) காண்போம்; வலப்பக்கத்திற்கு A ∩ B, n(A ∩ B), n(A) ஆகியவற்றைக் கண்டு கழித்து ஒப்பிடுவோம்.',
          'Given: A = {b, d, e, g, h}, B = {a, e, c, h}',
          'A = \\{b, d, e, g, h\\}, \\qquad B = \\{a, e, c, h\\}'
        ),
        step(
          'Evaluate LHS = n(A − B): Remove every element of B that appears in A (namely e and h) from A = {b, d, e, g, h}. That leaves A − B = {b, d, g}, which has 3 elements — (1).',
          'இடப்பக்கம் n(A − B): A = {b, d, e, g, h}-இலிருந்து B-இன் உறுப்புகளான e, h-ஐ நீக்கினால் A − B = {b, d, g}; எனவே n(A − B) = 3 — (1).',
          'A − B = {b, d, g} ⇒ n(A − B) = 3 ... (1)',
          '\\begin{aligned} A - B &= \\{b, d, g\\} \\\\ n(A - B) &= 3 \\quad \\text{--- (1)} \\end{aligned}'
        ),
        step(
          'Evaluate RHS = n(A) − n(A ∩ B): The common elements of A and B are A ∩ B = {e, h}, so n(A ∩ B) = 2, while n(A) = 5. Subtracting gives 5 − 2 = 3 — (2).',
          'வலப்பக்கம் n(A) − n(A ∩ B): பொது உறுப்புகள் A ∩ B = {e, h} என்பதால் n(A ∩ B) = 2, மேலும் n(A) = 5. கழித்தால் 5 − 2 = 3 — (2).',
          'A ∩ B = {e, h} ⇒ n(A ∩ B) = 2, n(A) = 5; n(A) − n(A ∩ B) = 5 − 2 = 3 ... (2)',
          '\\begin{gathered} A \\cap B = \\{e, h\\} \\\\ n(A \\cap B) = 2,\\quad n(A) = 5 \\\\ n(A) - n(A \\cap B) \\\\ = 5 - 2 = 3 \\quad \\text{--- (2)} \\end{gathered}'
        ),
        step(
          'Compare (1) and (2): Both sides equal 3, verifying n(A − B) = n(A) − n(A ∩ B).',
          '(1) மற்றும் (2)-இலிருந்து இரு பக்கங்களும் 3 எனச் சமம்; ஆகவே n(A − B) = n(A) − n(A ∩ B) சரிபார்க்கப்பட்டது.',
          'From (1) and (2), n(A − B) = n(A) − n(A ∩ B) = 3',
          '\\begin{gathered} n(A - B) \\\\ = n(A) - n(A \\cap B) = 3 \\end{gathered}'
        ),
        step(
          'Understand Deeply — Concept, Verification & Watch Out: In the Venn diagram, circle A splits cleanly into two non-overlapping pieces: A − B (3 elements) and A ∩ B (2 elements), so n(A) = n(A − B) + n(A ∩ B) ⇒ 5 = 3 + 2. Watch out: NEVER write n(A − B) = n(A) − n(B)! Here n(A) − n(B) = 5 − 4 = 1 ≠ 3, because elements a and c of B were never in A to begin with.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — கருத்தும் தவிர்க்க வேண்டிய தவறும்: வென்படத்தில் வட்டம் A என்பது A − B (3) மற்றும் A ∩ B (2) என இரு வெட்டாப் பகுதிகளாகப் பிரிகிறது (5 = 3 + 2). கவனம்: n(A − B) = n(A) − n(B) என ஒருபோதும் எழுதக் கூடாது! இங்கு n(A) − n(B) = 5 − 4 = 1 ≠ 3.',
          'n(A) − n(B) = 5 − 4 = 1 ≠ 3 = n(A − B)',
          'n(A - B) = 3 \\neq 1 = n(A) - n(B)'
        )
      ],
      answer: 'Verified: n(A − B) = n(A) − n(A ∩ B) = 3.',
      answerTa: 'சரிபார்க்கப்பட்டது: n(A − B) = n(A) − n(A ∩ B) = 3.',
      answerLatex: '\\begin{gathered} n(A - B) \\\\ = n(A) - n(A \\cap B) = 3 \\end{gathered}'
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
        en: 'In a school, all students play either Hockey or Cricket or both. 300 play Hockey, 250 play Cricket and 110 play both games. Find (i) the number of students who play only Hockey. (ii) the number of students who play only Cricket. (iii) the total number of students in the School.',
        ta: 'ஒரு பள்ளியில் எல்லா மாணவர்களும் வளைகோல்பந்தாட்டம் அல்லது மட்டைப் பந்து அல்லது இரண்டும் விளையாடுகிறார்கள். 300 மாணவர்கள் வளைகோல்பந்தாட்டத்தையும் 250 மாணவர்கள் மட்டைப் பந்து விளையாட்டையும், 110 மாணவர்கள் இரண்டையும் விளையாடுகிறார்கள் எனில் (i) எத்தனை மாணவர்கள் வளைகோல்பந்தாட்டம் மட்டும் விளையாடுகிறார்கள். (ii) எத்தனை மாணவர்கள் மட்டைப் பந்து மட்டும் விளையாடுகிறார்கள். (iii) பள்ளியில் உள்ள மொத்த மாணவர்களின் எண்ணிக்கையைக் காண்க.'
      },
      diagram: { kind: 'venn', example: '1.30' },
      difficulty: {
        level: 'medium',
        basis: 'Two-set Venn diagram word problem with given intersection.'
      },
      steps: [
        step(
          'Quick Solution Plan: Let H be the set of Hockey players and C be the set of Cricket players. Because EVERY student plays at least one game, the total students equals n(H ∪ C). Fill the Venn diagram from the middle outward: put 110 in the overlap H ∩ C, then subtract 110 from each circle total to get the "only" regions.',
          'விரைவுத் தீர்வு: H = வளைகோல்பந்தாட்டம், C = மட்டைப்பந்து விளையாடுவோர் என்க. எல்லா மாணவர்களும் குறைந்தது ஒரு விளையாட்டையாவது விளையாடுவதால் மொத்த மாணவர்கள் = n(H ∪ C). வென்படத்தின் நடுப்பகுதியில் 110 எனக் குறித்து, ஒவ்வொரு வட்டத்திலிருந்தும் 110-ஐக் கழித்து "மட்டும்" பகுதிகளைக் காண்போம்.',
          'n(H) = 300, n(C) = 250, n(H ∩ C) = 110',
          'n(H) = 300, \\quad n(C) = 250, \\quad n(H \\cap C) = 110'
        ),
        step(
          '(i) Students who play only Hockey = n(H − C): Subtract the 110 students who play both games from the 300 Hockey players.',
          '(i) வளைகோல்பந்தாட்டம் மட்டும் விளையாடுவோர் = n(H − C): வளைகோல்பந்தாட்டம் விளையாடும் 300 பேரில் இரண்டையும் விளையாடும் 110 பேரைக் கழிக்கவும்.',
          'n(H − C) = n(H) − n(H ∩ C) = 300 − 110 = 190',
          '\\begin{aligned} n(H - C) &= n(H) - n(H \\cap C) \\\\ &= 300 - 110 = 190 \\end{aligned}'
        ),
        step(
          '(ii) Students who play only Cricket = n(C − H): Subtract the 110 students who play both games from the 250 Cricket players.',
          '(ii) மட்டைப்பந்து மட்டும் விளையாடுவோர் = n(C − H): மட்டைப்பந்து விளையாடும் 250 பேரில் இரண்டையும் விளையாடும் 110 பேரைக் கழிக்கவும்.',
          'n(C − H) = n(C) − n(H ∩ C) = 250 − 110 = 140',
          '\\begin{aligned} n(C - H) &= n(C) - n(H \\cap C) \\\\ &= 250 - 110 = 140 \\end{aligned}'
        ),
        step(
          '(iii) Total students in the school = n(H ∪ C): Add the three non-overlapping regions of the Venn diagram: only Hockey (190) + both (110) + only Cricket (140).',
          '(iii) பள்ளியில் உள்ள மொத்த மாணவர்கள் = n(H ∪ C): வென்படத்தின் மூன்று வெட்டாப் பகுதிகளையும் கூட்டுக: வளைகோல்பந்தாட்டம் மட்டும் (190) + இரண்டும் (110) + மட்டைப்பந்து மட்டும் (140).',
          'n(H ∪ C) = 190 + 110 + 140 = 440',
          'n(H \\cup C) = 190 + 110 + 140 = 440'
        ),
        step(
          'Understand Deeply — Independent Verification (Aliter / Formula Method): Check (iii) directly using the inclusion-exclusion formula without the Venn regions: n(H ∪ C) = n(H) + n(C) − n(H ∩ C) = 300 + 250 − 110 = 550 − 110 = 440. Also check each circle sum: 190 + 110 = 300 ✓ and 140 + 110 = 250 ✓.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பு (மாற்று முறை): சேர்ப்பு-நீக்கல் சூத்திரத்தால் நேராகச் சரிபார்ப்போம்: n(H ∪ C) = 300 + 250 − 110 = 440. ஒவ்வொரு வட்டத்தின் கூடுதலும் சரியாக உள்ளது: 190 + 110 = 300 ✓, 140 + 110 = 250 ✓.',
          'n(H ∪ C) = 300 + 250 − 110 = 440',
          'n(H \\cup C) = 300 + 250 - 110 = 440'
        ),
        step(
          'Understand Deeply — Common Misconception: "300 play Hockey" does NOT mean 300 play ONLY Hockey—it includes the 110 who also play Cricket! Adding 300 + 250 + 110 = 660 or 300 + 250 = 550 double-counts the 110 dual players.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: "300 பேர் வளைகோல்பந்தாட்டம் விளையாடுகிறார்கள்" என்பது வளைகோல்பந்தாட்டம் மட்டும் அல்ல; அதில் இரு விளையாட்டுகளையும் விளையாடும் 110 பேரும் அடங்குவர்! 300 + 250 = 550 எனக் கூட்டினால் அந்த 110 பேர் இருமுறை எண்ணப்படுவார்கள்.',
          '300 includes the 110 dual players ⇒ Only Hockey = 190, not 300',
          '190 + 110 = 300, \\qquad 140 + 110 = 250'
        )
      ],
      answer: '(i) Only Hockey = 190; (ii) Only Cricket = 140; (iii) Total students = 440.',
      answerTa: '(i) வளைகோல்பந்தாட்டம் மட்டும் = 190; (ii) மட்டைப்பந்து மட்டும் = 140; (iii) மொத்த மாணவர்கள் = 440.',
      answerLatex: '\\begin{aligned} \\text{(i) Only Hockey} &= 190 \\\\ \\text{(ii) Only Cricket} &= 140 \\\\ \\text{(iii) Total students} &= 440 \\end{aligned}',
      answerLatexTa: '\\begin{gathered} \\text{(i) } n(H - C) = 190 \\\\ \\text{(ii) } n(C - H) = 140 \\\\ \\text{(iii) } n(H \\cup C) = 440 \\end{gathered}'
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
        en: 'In a party of 60 people, 35 had Vanilla ice cream, 30 had Chocolate ice cream. All the people had at least one ice cream. Then how many of them had, (i) both Vanilla and Chocolate ice cream. (ii) only Vanilla ice cream. (iii) only Chocolate ice cream.',
        ta: 'ஒரு விருந்தில் 60 பேர் கலந்து கொண்டனர். அதில் 35 பேர் வெண்ணிலா பனிக்கூழ் (vennila ice cream) மற்றும் 30 பேர் சாக்லேட் பனிக்கூழ் (chocolate ice cream) எடுத்துக்கொண்டனர். பங்கேற்றவர்களில் அனைவரும் குறைந்தபட்சம் ஒரு வகைப் பனிக்கூழையாவது எடுத்துக் கொண்டால், (i) வெண்ணிலா மற்றும் சாக்லேட் என இரண்டு வகைப் பனிக் கூழையும் எடுத்துக்கொண்டவர்கள், (ii) வெண்ணிலா பனிக்கூழ் மட்டும் எடுத்துக்கொண்டவர்கள் மற்றும் (iii) சாக்லேட் பனிக்கூழ் மட்டும் எடுத்துக்கொண்டவர்கள் எண்ணிக்கையைக் காண்க.'
      },
      diagram: { kind: 'venn', example: '1.31' },
      difficulty: {
        level: 'medium',
        basis: 'Solving for the unknown intersection x in a two-set Venn diagram.'
      },
      steps: [
        step(
          'Quick Solution Plan: Let V be Vanilla and C be Chocolate. Since everyone had at least one flavour, nobody is outside V ∪ C, so n(V ∪ C) = 60. Let x = n(V ∩ C) be the unknown number who had BOTH flavours; then the three disjoint Venn regions are (35 − x), x, and (30 − x), and their sum must equal 60.',
          'விரைவுத் தீர்வு: V (வெண்ணிலா), C (சாக்லேட்) என்க. அனைவரும் குறைந்தது ஒரு பனிக்கூழையாவது எடுத்ததால் n(V ∪ C) = 60. இருவகைப் பனிக்கூழையும் எடுத்தவர்கள் x = n(V ∩ C) என்க; மூன்று வெட்டாப் பகுதிகளான (35 − x), x, (30 − x) ஆகியவற்றின் கூடுதல் 60-க்குச் சமம்.',
          'n(V) = 35, n(C) = 30, n(V ∪ C) = 60; let n(V ∩ C) = x',
          '\\begin{aligned} n(V) &= 35, \\quad n(C) = 30 \\\\ n(V \\cup C) &= 60, \\quad n(V \\cap C) = x \\end{aligned}'
        ),
        step(
          '(i) Solve for x (people who had both flavours): Sum the three disjoint Venn regions and set equal to 60.',
          '(i) இருவகைப் பனிக்கூழையும் எடுத்துக்கொண்டவர்கள் (x): மூன்று வெட்டாப் பகுதிகளின் கூடுதலை 60-க்குச் சமப்படுத்தி x-ஐத் தீர்க்கவும்.',
          '(35 − x) + x + (30 − x) = 60 ⇒ 65 − x = 60 ⇒ x = 5',
          '\\begin{gathered} (35 - x) + x + (30 - x) \\\\ = 60 \\\\ 65 - x = 60 \\\\ x = 65 - 60 = 5 \\end{gathered}'
        ),
        step(
          '(ii) Only Vanilla = 35 − x: Substitute x = 5 to find people who had only Vanilla.',
          '(ii) வெண்ணிலா மட்டும் = 35 − x: x = 5 எனப் பிரதியிட்டு வெண்ணிலா மட்டும் எடுத்தவர்களைக் காண்க.',
          'Only Vanilla = 35 − x = 35 − 5 = 30',
          '\\text{(ii) Only Vanilla} = 35 - 5 = 30',
          '\\text{(ii) வெண்ணிலா மட்டும்} = 35 - 5 = 30',
          '(ii) வெண்ணிலா மட்டும் = 35 − 5 = 30'
        ),
        step(
          '(iii) Only Chocolate = 30 − x: Substitute x = 5 to find people who had only Chocolate.',
          '(iii) சாக்லேட் மட்டும் = 30 − x: x = 5 எனப் பிரதியிட்டு சாக்லேட் மட்டும் எடுத்தவர்களைக் காண்க.',
          'Only Chocolate = 30 − x = 30 − 5 = 25',
          '\\text{(iii) Only Chocolate} = 30 - 5 = 25',
          '\\text{(iii) சாக்லேட் மட்டும்} = 30 - 5 = 25',
          '(iii) சாக்லேட் மட்டும் = 30 − 5 = 25'
        ),
        step(
          'Understand Deeply — Independent Verification (Why x = 5 Makes Instant Sense): 35 + 30 = 65 ice creams were eaten by only 60 people—the extra 65 − 60 = 5 MUST be the people who ate both flavours! Check all three regions: 30 + 5 + 25 = 60 total, 30 + 5 = 35 Vanilla ✓, and 25 + 5 = 30 Chocolate ✓.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பு: 60 பேருக்கு 35 + 30 = 65 பனிக்கூழ்கள் வழங்கப்பட்டன; அதிகப்படியான 65 − 60 = 5 பேர் கண்டிப்பாக இருவகைப் பனிக்கூழையும் எடுத்தவர்களே! பகுதி சரிபார்ப்பு: 30 + 5 + 25 = 60 ✓, 30 + 5 = 35 ✓, 25 + 5 = 30 ✓.',
          '(35 + 30) − 60 = 5; 30 + 5 + 25 = 60',
          '\\begin{aligned} n(V \\cap C) &= 35 + 30 - 60 = 5 \\\\ 30 + 5 + 25 &= 60 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Common Misconception: Notice that "at least one ice cream" is what guarantees zero people sit outside the circles (so n(V ∪ C) = 60). Also do not forget to compute (ii) and (iii) after solving x = 5.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: "குறைந்தது ஒரு பனிக்கூழையாவது" என்ற நிபந்தனையாலேயே வெளியே எவரும் இல்லை (n(V ∪ C) = 60) எனக் கொள்ள முடிகிறது. x = 5 கண்டவுடன் நிறுத்திவிடாமல் (ii) மற்றும் (iii)-ஐயும் கணக்கிட வேண்டும்.',
          'n((V ∪ C)′) = 0 ⇒ n(V ∪ C) = 60',
          'n((V \\cup C)\') = 0 \\implies n(V \\cup C) = 60'
        )
      ],
      answer: '(i) Both = 5; (ii) Only Vanilla = 30; (iii) Only Chocolate = 25.',
      answerTa: '(i) இரண்டும் = 5; (ii) வெண்ணிலா மட்டும் = 30; (iii) சாக்லேட் மட்டும் = 25.',
      answerLatex: '\\begin{aligned} \\text{(i) Both} &= 5 \\\\ \\text{(ii) Only Vanilla} &= 30 \\\\ \\text{(iii) Only Chocolate} &= 25 \\end{aligned}',
      answerLatexTa: '\\begin{gathered} \\text{(i) } n(V \\cap C) = 5 \\\\ \\text{(ii) } n(V - C) = 30 \\\\ \\text{(iii) } n(C - V) = 25 \\end{gathered}'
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
        en: 'In a college, 240 students play cricket, 180 students play football, 164 students play hockey, 42 play both cricket and football, 38 play both football and hockey, 40 play both cricket and hockey and 16 play all the three games. If each student participate in atleast one game, then find (i) the number of students in the college (ii) the number of students who play only one game.',
        ta: 'ஒரு கல்லூரியில் உள்ள மாணவர்களில், 240 மாணவர்கள் மட்டைப்பந்தும் (cricket), 180 மாணவர்கள் கால்பந்தும் (football), 164 மாணவர்கள் வளைகோல் பந்தும் (hockey), 42 பேர் மட்டைப்பந்து மற்றும் கால்பந்தும், 38 பேர் கால்பந்து மற்றும் வளைகோல் பந்தும், 40 பேர் மட்டைப் பந்து மற்றும் வளைகோல் பந்தும், 16 பேர் மூன்று விளையாட்டுகளும் விளையாடுகிறார்கள். ஒவ்வொரு மாணவரும் குறைந்தது ஒரு விளையாட்டிலாவது பங்கேற்கிறார் எனில், (i) கல்லூரியில் உள்ள மொத்த மாணவர்களின் எண்ணிக்கை. (ii) ஒரே ஒரு விளையாட்டு மட்டும் விளையாடும் மாணவர்களின் எண்ணிக்கை ஆகியவற்றைக் காண்க.'
      },
      diagram: { kind: 'venn', example: '1.32' },
      difficulty: {
        level: 'difficult',
        basis: 'Filling a three-set Venn diagram from inside out (triple overlap → pairs → singles).'
      },
      steps: [
        step(
          'Quick Solution Plan: Let C (Cricket), F (Football), and H (Hockey) be the three sets. Always populate a 3-set Venn diagram from the INSIDE OUT: (1) start with the center triple overlap 16, (2) subtract 16 from each pairwise intersection to get the three "exactly two" petals, (3) subtract all three inner parts of each circle to get the three "only one" regions.',
          'விரைவுத் தீர்வு: C (மட்டைப்பந்து), F (கால்பந்து), H (வளைகோல் பந்து) என்க. மூன்று கண வென்படத்தை எப்போதும் மையத்திலிருந்து வெளிநோக்கி நிரப்ப வேண்டும்: (1) மையம் (மூன்றும் = 16), (2) இரு விளையாட்டுகள் மட்டும் (ஒவ்வொரு ஜோடியிலிருந்தும் 16-ஐக் கழித்து), (3) ஒரு விளையாட்டு மட்டும்.',
          'n(C)=240, n(F)=180, n(H)=164; n(C∩F)=42, n(F∩H)=38, n(C∩H)=40; n(C∩F∩H)=16',
          '\\begin{gathered} n(C) = 240,\\quad n(F) = 180 \\\\ n(H) = 164 \\\\ n(C \\cap F \\cap H) = 16 \\\\ n(C \\cap F) = 42, \\\\ n(F \\cap H) = 38 \\\\ n(C \\cap H) = 40 \\end{gathered}'
        ),
        step(
          'Step 1 — Fill the three "exactly two games" regions: Because each pairwise figure (42, 38, 40) includes the 16 students who play all three games, subtract 16 from each.',
          'படி 1 — சரியாக இரு விளையாட்டுகள் மட்டும் விளையாடுவோர்: 42, 38, 40 ஆகியவற்றில் மூன்று விளையாட்டுகளையும் விளையாடும் 16 பேரும் அடங்கியுள்ளதால், ஒவ்வொன்றிலிருந்தும் 16-ஐக் கழிக்கவும்.',
          'C&F only = 42 − 16 = 26; F&H only = 38 − 16 = 22; C&H only = 40 − 16 = 24',
          '\\begin{aligned} C \\cap F \\text{ only} &= 42 - 16 = 26 \\\\ F \\cap H \\text{ only} &= 38 - 16 = 22 \\\\ C \\cap H \\text{ only} &= 40 - 16 = 24 \\end{aligned}',
          '\\begin{aligned} C, F \\text{ மட்டும்} &= 42 - 16 = 26 \\\\ F, H \\text{ மட்டும்} &= 38 - 16 = 22 \\\\ C, H \\text{ மட்டும்} &= 40 - 16 = 24 \\end{aligned}',
          'C, F மட்டும் = 26; F, H மட்டும் = 22; C, H மட்டும் = 24'
        ),
        step(
          'Step 2 — Fill the three "only one game" regions: From each circle total, subtract the three inner regions belonging to that circle.',
          'படி 2 — ஒரே ஒரு விளையாட்டு மட்டும் விளையாடுவோர்: ஒவ்வொரு வட்டத்தின் மொத்தத்திலிருந்தும் அதனுள் உள்ள மூன்று உள் பகுதிகளைக் கழிக்கவும்.',
          'Only C = 240 − (26 + 16 + 24) = 174; Only F = 180 − (26 + 16 + 22) = 116; Only H = 164 − (24 + 16 + 22) = 102',
          '\\begin{gathered} \\text{Only } C \\\\ = 240 - (26 + 16 + 24) \\\\ = 174 \\\\ \\text{Only } F \\\\ = 180 - (26 + 16 + 22) \\\\ = 116 \\\\ \\text{Only } H \\\\ = 164 - (24 + 16 + 22) \\\\ = 102 \\end{gathered}',
          '\\begin{gathered} C \\text{ மட்டும்} \\\\ = 240 - (26 + 16 + 24) \\\\ = 174 \\\\ F \\text{ மட்டும்} \\\\ = 180 - (26 + 16 + 22) \\\\ = 116 \\\\ H \\text{ மட்டும்} \\\\ = 164 - (24 + 16 + 22) \\\\ = 102 \\end{gathered}',
          'C மட்டும் = 174; F மட்டும் = 116; H மட்டும் = 102'
        ),
        step(
          'Step 3 — Answer (i) and (ii): Since every student plays at least one game, (i) total students is the sum of all 7 disjoint Venn regions; (ii) students playing only one game is the sum of the 3 outer regions.',
          'படி 3 — (i) மற்றும் (ii) விடைகள்: எல்லா மாணவர்களும் குறைந்தது ஒரு விளையாட்டிலாவது பங்கேற்பதால் (i) மொத்த மாணவர்கள் = 7 பகுதிகளின் கூடுதல்; (ii) ஒரு விளையாட்டு மட்டும் = 3 வெளிப் பகுதிகளின் கூடுதல்.',
          '(i) Total = 174 + 26 + 116 + 22 + 102 + 24 + 16 = 480; (ii) Only one game = 174 + 116 + 102 = 392',
          '\\begin{gathered} \\text{(i) Total} \\\\ = 174 + 26 + 116 + 22 \\\\ + 102 + 24 + 16 = 480 \\\\ \\text{(ii) Only one} \\\\ = 174 + 116 + 102 \\\\ = 392 \\end{gathered}',
          '\\begin{gathered} \\text{(i) மொத்தம்} \\\\ = 174 + 26 + 116 + 22 \\\\ + 102 + 24 + 16 = 480 \\\\ \\text{(ii) ஒன்று மட்டும்} \\\\ = 174 + 116 + 102 \\\\ = 392 \\end{gathered}',
          '(i) மொத்தம் = 480; (ii) ஒன்று மட்டும் = 392'
        ),
        step(
          'Understand Deeply — Independent Verification (3-Set Formula): Verify (i) using n(C ∪ F ∪ H) = n(C) + n(F) + n(H) − n(C ∩ F) − n(F ∩ H) − n(C ∩ H) + n(C ∩ F ∩ H) = (240 + 180 + 164) − (42 + 38 + 40) + 16 = 584 − 120 + 16 = 480 ✓. Also verify category breakdown: only one (392) + exactly two (26 + 22 + 24 = 72) + all three (16) = 392 + 72 + 16 = 480 ✓.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பு (3-கணச் சூத்திரம்): 240 + 180 + 164 − 42 − 38 − 40 + 16 = 584 − 120 + 16 = 480 ✓. வகைப் பிரிப்புச் சரிபார்ப்பு: ஒன்று மட்டும் (392) + சரியாக இரண்டு (72) + மூன்றும் (16) = 480 ✓.',
          '584 − 120 + 16 = 480; 392 + 72 + 16 = 480',
          '\\begin{gathered} n(C \\cup F \\cup H) \\\\ = 584 - 120 + 16 = 480 \\\\ 392 + 72 + 16 = 480 \\end{gathered}'
        ),
        step(
          'Understand Deeply — Common Misconception: Never put the raw pairwise numbers 42, 38, 40 directly into the Venn petals! Because "42 play both cricket and football" includes the 16 who also play hockey, failing to subtract 16 makes every circle sum too large.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: 42, 38, 40 ஆகிய எண்களை அப்படியே வென்படப் பகுதிகளில் எழுதக் கூடாது; மூன்றையும் விளையாடும் 16 பேரைக் கழித்த பின்னரே (26, 22, 24) குறிக்க வேண்டும்.',
          '42 includes 16 ⇒ C & F only = 26 (not 42)',
          '42 - 16 = 26, \\quad 38 - 16 = 22, \\quad 40 - 16 = 24'
        )
      ],
      answer: '(i) 480 students; (ii) 392 students.',
      answerTa: '(i) 480 மாணவர்கள்; (ii) 392 மாணவர்கள்.',
      answerLatex: '\\begin{aligned} \\text{(i) } &480 \\text{ students} \\\\ \\text{(ii) } &392 \\text{ students} \\end{aligned}',
      answerLatexTa: '\\begin{aligned} \\text{(i) } &480 \\text{ மாணவர்கள்} \\\\ \\text{(ii) } &392 \\text{ மாணவர்கள்} \\end{aligned}'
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
        en: 'In a residential area with 600 families 3/5 owned scooter, 1/3 owned car, 1/4 owned bicycle, 120 families owned scooter and car, 86 owned car and bicycle while 90 families owned scooter and bicycle. If 2/15 of families owned all the three types of vehicles, then find (i) the number of families owned atleast two types of vehicle. (ii) the number of families owned no vehicle.',
        ta: '600 குடும்பங்கள் உள்ள ஒரு குடியிருப்பில் 3/5 பங்கு துள்ளுந்து (scooter), 1/3 பங்கு மகிழுந்து (car), 1/4 பங்கு மிதிவண்டி (bicycle) வைத்துள்ளனர். 120 குடும்பங்கள் துள்ளுந்து மற்றும் மகிழுந்தும், 86 குடும்பங்கள் மகிழுந்து மற்றும் மிதிவண்டியும், 90 குடும்பங்கள் துள்ளுந்து மற்றும் மிதிவண்டியும் 2/15 பங்கு குடும்பங்கள் மூன்று வகை வாகனங்களையும் வைத்திருக்கிறார்கள் எனில், (i) குறைந்தது இரண்டு வகை வாகனங்களை வைத்திருக்கும் குடும்பங்களின் எண்ணிக்கை, (ii) எந்த ஒரு வாகனமும் வைத்திருக்காத குடும்பங்களின் எண்ணிக்கை ஆகியவற்றைக் காண்க.'
      },
      questionMath: {
        en: [
          'In a residential area with 600 families ',
          im('\\dfrac{3}{5}', '3/5'),
          ' owned scooter, ',
          im('\\dfrac{1}{3}', '1/3'),
          ' owned car, ',
          im('\\dfrac{1}{4}', '1/4'),
          ' owned bicycle, 120 families owned scooter and car, 86 owned car and bicycle while 90 families owned scooter and bicycle. If ',
          im('\\dfrac{2}{15}', '2/15'),
          ' of families owned all the three types of vehicles, then find (i) the number of families owned atleast two types of vehicle. (ii) the number of families owned no vehicle.'
        ],
        ta: [
          '600 குடும்பங்கள் உள்ள ஒரு குடியிருப்பில் ',
          im('\\dfrac{3}{5}', '3/5'),
          ' பங்கு துள்ளுந்து (scooter), ',
          im('\\dfrac{1}{3}', '1/3'),
          ' பங்கு மகிழுந்து (car), ',
          im('\\dfrac{1}{4}', '1/4'),
          ' பங்கு மிதிவண்டி (bicycle) வைத்துள்ளனர். 120 குடும்பங்கள் துள்ளுந்து மற்றும் மகிழுந்தும், 86 குடும்பங்கள் மகிழுந்து மற்றும் மிதிவண்டியும், 90 குடும்பங்கள் துள்ளுந்து மற்றும் மிதிவண்டியும் ',
          im('\\dfrac{2}{15}', '2/15'),
          ' பங்கு குடும்பங்கள் மூன்று வகை வாகனங்களையும் வைத்திருக்கிறார்கள் எனில், (i) குறைந்தது இரண்டு வகை வாகனங்களை வைத்திருக்கும் குடும்பங்களின் எண்ணிக்கை, (ii) எந்த ஒரு வாகனமும் வைத்திருக்காத குடும்பங்களின் எண்ணிக்கை ஆகியவற்றைக் காண்க.'
        ]
      },
      diagram: { kind: 'venn', example: '1.33' },
      difficulty: {
        level: 'difficult',
        basis: 'Converting fractions of 600 to counts, populating a 3-set Venn diagram, and subtracting from n(U).'
      },
      steps: [
        step(
          'Quick Solution Plan: Let S (Scooter), C (Car), and B (Bicycle) be subsets of the universal set U with n(U) = 600. First convert every fraction of 600 into an exact family count. Then fill the 3-set Venn diagram from the center (80) outward to answer (i) "at least two" (2 or 3 types) and (ii) "no vehicle" = n(U) − n(S ∪ C ∪ B).',
          'விரைவுத் தீர்வு: அனைத்துக் கணம் n(U) = 600; S (துள்ளுந்து), C (மகிழுந்து), B (மிதிவண்டி) என்க. முதலில் 600-இன் பின்னப் பங்குகளைக் குடும்ப எண்ணிக்கையாக மாற்றுவோம். பின்னர் மையத்திலிருந்து (80) வென்படத்தை நிரப்பி (i) குறைந்தது இரண்டு வகை (2 அல்லது 3) மற்றும் (ii) வாகனமில்லாத குடும்பங்களைக் காண்போம்.',
          'n(U) = 600; n(S) = 360, n(C) = 200, n(B) = 150, n(S ∩ C ∩ B) = 80',
          '\\begin{aligned} n(U) &= 600 \\\\ n(S) &= \\dfrac{3}{5} \\times 600 = 360 \\\\ n(C) &= \\dfrac{1}{3} \\times 600 = 200 \\\\ n(B) &= \\dfrac{1}{4} \\times 600 = 150 \\\\ n(S \\cap C \\cap B) &= \\dfrac{2}{15} \\times 600 = 80 \\end{aligned}'
        ),
        step(
          'Fill the three "exactly two" regions by subtracting 80 from each pairwise count (120, 86, 90), then fill the three "only one" regions by subtracting each circle’s three inner regions.',
          'ஒவ்வொரு ஜோடி எண்ணிக்கையிலிருந்தும் 80-ஐக் கழித்து சரியாக இரண்டு வகை வாகனங்கள் மட்டும் உள்ள பகுதிகளையும், பின்னர் ஒரு வகை வாகனம் மட்டும் உள்ள பகுதிகளையும் காண்க.',
          'S&C only = 40, C&B only = 6, S&B only = 10; Only S = 230, Only C = 74, Only B = 54',
          '\\begin{gathered} S \\cap C \\text{ only} = 120 - 80 \\\\ = 40 \\\\ C \\cap B \\text{ only} = 86 - 80 \\\\ = 6 \\\\ S \\cap B \\text{ only} = 90 - 80 \\\\ = 10 \\\\ \\text{Only } S \\\\ = 360 - (40 + 80 + 10) \\\\ = 230 \\\\ \\text{Only } C \\\\ = 200 - (40 + 80 + 6) \\\\ = 74 \\\\ \\text{Only } B \\\\ = 150 - (10 + 80 + 6) \\\\ = 54 \\end{gathered}',
          '\\begin{aligned} S, C \\text{ மட்டும்} &= 120 - 80 = 40 \\\\ C, B \\text{ மட்டும்} &= 86 - 80 = 6 \\\\ S, B \\text{ மட்டும்} &= 90 - 80 = 10 \\\\ S \\text{ மட்டும்} &= 360 - 130 = 230 \\\\ C \\text{ மட்டும்} &= 200 - 126 = 74 \\\\ B \\text{ மட்டும்} &= 150 - 96 = 54 \\end{aligned}',
          'S, C மட்டும் = 40, C, B மட்டும் = 6, S, B மட்டும் = 10; S மட்டும் = 230, C மட்டும் = 74, B மட்டும் = 54'
        ),
        step(
          '(i) Families owning at least two types of vehicle = (exactly two) + (all three): add the three pairwise-only petals and the triple center.',
          '(i) குறைந்தது இரண்டு வகை வாகனங்களை வைத்திருக்கும் குடும்பங்கள் = (சரியாக இரண்டு) + (மூன்றும்): மூன்று ஜோடிப் பகுதிகளையும் மைய 80-ஐயும் கூட்டுக.',
          '(i) At least two = 40 + 6 + 10 + 80 = 136',
          '\\text{(i) At least two} = 40 + 6 + 10 + 80 = 136',
          '\\text{(i) குறைந்தது இரண்டு} = 40 + 6 + 10 + 80 = 136',
          '(i) குறைந்தது இரண்டு = 40 + 6 + 10 + 80 = 136'
        ),
        step(
          '(ii) Families owning no vehicle = n(U) − n(S ∪ C ∪ B): First sum all 7 regions inside the three circles (494 families own at least one vehicle), then subtract from 600.',
          '(ii) எந்த ஒரு வாகனமும் வைத்திருக்காத குடும்பங்கள் = n(U) − n(S ∪ C ∪ B): மூன்று வட்டங்களின் 7 பகுதிகளின் கூடுதல் 494; இதனை 600-இலிருந்து கழிக்கவும்.',
          'n(S ∪ C ∪ B) = 230 + 40 + 74 + 6 + 54 + 10 + 80 = 494; No vehicle = 600 − 494 = 106',
          '\\begin{gathered} n(S \\cup C \\cup B) \\\\ = 230 + 40 + 74 + 6 \\\\ + 54 + 10 + 80 = 494 \\\\ \\text{(ii) No vehicle} \\\\ = 600 - 494 = 106 \\end{gathered}',
          '\\begin{gathered} n(S \\cup C \\cup B) \\\\ = 230 + 40 + 74 + 6 \\\\ + 54 + 10 + 80 = 494 \\\\ \\text{(ii) வாகனமில்லை} \\\\ 600 - 494 = 106 \\end{gathered}',
          'n(S ∪ C ∪ B) = 494; (ii) வாகனமில்லை = 600 − 494 = 106'
        ),
        step(
          'Understand Deeply — Independent Verification (3-Set Formula): Check n(S ∪ C ∪ B) directly: 360 + 200 + 150 − 120 − 86 − 90 + 80 = 710 − 296 + 80 = 494 ✓. Then outside = 600 − 494 = 106 ✓, and check every category sums to 600: only one (230 + 74 + 54 = 358) + at least two (136) + none (106) = 358 + 136 + 106 = 600 ✓.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பு: 3-கணச் சூத்திரம்: 360 + 200 + 150 − 120 − 86 − 90 + 80 = 710 − 296 + 80 = 494 ✓. முழு வகைச் சரிபார்ப்பு: ஒன்று மட்டும் (358) + குறைந்தது இரண்டு (136) + எதுவுமில்லை (106) = 600 ✓.',
          '710 − 296 + 80 = 494; 358 + 136 + 106 = 600',
          '\\begin{aligned} 710 - 296 + 80 &= 494 \\\\ 358 + 136 + 106 &= 600 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Common Misconception: Do not confuse "at least two" (40 + 6 + 10 + 80 = 136, which INCLUDES all three = 80) with "exactly two" (40 + 6 + 10 = 56). Also notice 494 < 600, so unlike Example 1.32, here 106 families sit outside all three circles inside U.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: "குறைந்தது இரண்டு" (40 + 6 + 10 + 80 = 136) என்பதில் மூன்று வாகனங்களையும் வைத்திருக்கும் 80 குடும்பங்களும் அடங்கும்; "சரியாக இரண்டு" (56) என்பது வேறு.',
          'At least two = 56 + 80 = 136 ≠ 56 (exactly two)',
          '\\text{At least two} = 56 + 80 = 136 \\neq 56',
          '\\text{குறைந்தது இரண்டு} = 56 + 80 = 136 \\neq 56',
          'குறைந்தது இரண்டு = 56 + 80 = 136 ≠ 56'
        )
      ],
      answer: '(i) 136 families; (ii) 106 families.',
      answerTa: '(i) 136 குடும்பங்கள்; (ii) 106 குடும்பங்கள்.',
      answerLatex: '\\begin{aligned} \\text{(i) } &136 \\text{ families} \\\\ \\text{(ii) } &106 \\text{ families} \\end{aligned}',
      answerLatexTa: '\\begin{aligned} \\text{(i) } &136 \\text{ குடும்பங்கள்} \\\\ \\text{(ii) } &106 \\text{ குடும்பங்கள்} \\end{aligned}'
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
        en: 'In a group of 100 students, 85 students speak Tamil, 40 students speak English, 20 students speak French, 32 speak Tamil and English, 13 speak English and French and 10 speak Tamil and French. If each student knows atleast any one of these languages, then find the number of students who speak all these three languages.',
        ta: '100 மாணவர்கள் உள்ள ஒரு குழுவில், 85 மாணவர்கள் தமிழ் பேசுபவர்கள், 40 மாணவர்கள் ஆங்கிலம் பேசுபவர்கள், 20 மாணவர்கள் பிரெஞ்சு பேசுபவர்கள், 32 பேர் தமிழ் மற்றும் ஆங்கிலமும், 13 பேர் ஆங்கிலம் மற்றும் பிரெஞ்சும், 10 பேர் தமிழ் மற்றும் பிரெஞ்சும் பேசுபவர்கள். ஒவ்வொரு மாணவரும் குறைந்தது ஒரு மொழியாவது பேசுகிறார் எனில், மூன்று மொழிகளும் பேசும் மாணவர்களின் எண்ணிக்கையைக் காண்க.'
      },
      diagram: { kind: 'venn', example: '1.34' },
      difficulty: {
        level: 'medium',
        basis: 'Direct algebraic substitution into the 3-set inclusion-exclusion formula.'
      },
      steps: [
        step(
          'Quick Solution Plan: Let A (Tamil), B (English), and C (French) be the three sets of speakers. Because every student speaks at least one language, n(A ∪ B ∪ C) = 100. We know every term in the 3-set inclusion-exclusion formula EXCEPT n(A ∩ B ∩ C), so direct substitution solves for it in one clean equation.',
          'விரைவுத் தீர்வு: A (தமிழ்), B (ஆங்கிலம்), C (பிரெஞ்சு) என்க. ஒவ்வொரு மாணவரும் குறைந்தது ஒரு மொழியாவது பேசுவதால் n(A ∪ B ∪ C) = 100. மூன்று கணச் சூத்திரத்தில் n(A ∩ B ∩ C) தவிர மற்ற அனைத்து மதிப்புகளும் தெரிந்துள்ளதால், நேராகப் பிரதியிட்டுக் காண்போம்.',
          'n(A∪B∪C) = 100; n(A) = 85, n(B) = 40, n(C) = 20; n(A∩B) = 32, n(B∩C) = 13, n(A∩C) = 10',
          '\\begin{gathered} n(A \\cup B \\cup C) = 100 \\\\ n(A) = 85,\\quad n(B) = 40 \\\\ n(C) = 20 \\\\ n(A \\cap B) = 32, \\\\ n(B \\cap C) = 13 \\\\ n(A \\cap C) = 10 \\end{gathered}'
        ),
        step(
          'Write the 3-set inclusion-exclusion identity and substitute all seven known numbers.',
          'மூன்று கணங்களுக்கான சேர்ப்பு-நீக்கல் சூத்திரத்தை எழுதி கொடுக்கப்பட்ட மதிப்புகளைப் பிரதியிடுக.',
          'n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C); 100 = 85 + 40 + 20 − 32 − 13 − 10 + n(A∩B∩C)',
          '\\begin{gathered} n(A \\cup B \\cup C) \\\\ = n(A) + n(B) + n(C) \\\\ - n(A \\cap B) - n(B \\cap C) \\\\ - n(A \\cap C) \\\\ + n(A \\cap B \\cap C) \\\\ 100 = 85 + 40 + 20 - 32 \\\\ - 13 - 10 \\\\ + n(A \\cap B \\cap C) \\end{gathered}'
        ),
        step(
          'Combine the positive terms (85 + 40 + 20 = 145) and the subtracted terms (32 + 13 + 10 = 55), simplify 145 − 55 = 90, and solve for n(A ∩ B ∩ C).',
          'கூட்டல் உறுப்புகளை (85 + 40 + 20 = 145) மற்றும் கழித்தல் உறுப்புகளை (32 + 13 + 10 = 55) சுருக்கி, 145 − 55 = 90 எனப் பெற்று n(A ∩ B ∩ C)-ஐக் காண்க.',
          '100 = 145 − 55 + n(A ∩ B ∩ C) = 90 + n(A ∩ B ∩ C) ⇒ n(A ∩ B ∩ C) = 10',
          '\\begin{gathered} 100 = 145 - 55 \\\\ + n(A \\cap B \\cap C) \\\\ 100 = 90 \\\\ + n(A \\cap B \\cap C) \\\\ n(A \\cap B \\cap C) \\\\ = 100 - 90 = 10 \\end{gathered}'
        ),
        step(
          'Understand Deeply — Independent Venn-Region Verification: Populate all 7 regions of the Venn diagram using n(A ∩ B ∩ C) = 10: A&B only = 32 − 10 = 22, B&C only = 13 − 10 = 3, A&C only = 10 − 10 = 0; Only A = 85 − 32 = 53, Only B = 40 − 35 = 5, Only C = 20 − 13 = 7. Every single region is ≥ 0, and their total is 53 + 5 + 7 + 22 + 3 + 0 + 10 = 100 ✓!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட வென்படச் சரிபார்ப்பு: n(A ∩ B ∩ C) = 10 எனக் கொண்டு 7 பகுதிகளையும் நிரப்புவோம்: A&B மட்டும் = 22, B&C மட்டும் = 3, A&C மட்டும் = 0; A மட்டும் = 53, B மட்டும் = 5, C மட்டும் = 7. அனைத்துப் பகுதிகளும் ≥ 0 மற்றும் கூடுதல் 53 + 5 + 7 + 22 + 3 + 0 + 10 = 100 ✓!',
          '53 + 5 + 7 + 22 + 3 + 0 + 10 = 100 (all 7 regions ≥ 0)',
          '53 + 5 + 7 + 22 + 3 + 0 + 10 = 100'
        ),
        step(
          'Understand Deeply — Why + n(A ∩ B ∩ C) Has a Plus Sign & Common Misconception: Someone who speaks all three languages is counted +3 times in n(A) + n(B) + n(C), then subtracted −3 times in −n(A∩B) − n(B∩C) − n(A∩C), leaving 3 − 3 = 0! Adding +n(A ∩ B ∩ C) restores them once. Never put a minus sign before n(A ∩ B ∩ C)!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஏன் + n(A ∩ B ∩ C) கூட்டப்படுகிறது: மூன்று மொழிகளும் பேசும் மாணவர் முதலில் 3 முறை கூட்டப்பட்டு, இரு-கண வெட்டுகளில் 3 முறை கழிக்கப்படுவதால் (3 − 3 = 0) முற்றிலும் நீங்கிவிடுகிறார்; அவரை ஒருமுறை சேர்க்கவே + n(A ∩ B ∩ C) கூட்டப்படுகிறது. அதற்கு முன் கழித்தல் குறி போடக் கூடாது!',
          'Triple overlap count: 3 − 3 + 1 = 1',
          '3 - 3 + 1 = 1 \\implies +\\,n(A \\cap B \\cap C)'
        )
      ],
      answer: '10 students speak all three languages.',
      answerTa: '10 மாணவர்கள் மூன்று மொழிகளையும் பேசுகிறார்கள்.',
      answerLatex: '\\begin{gathered} n(A \\cap B \\cap C) = 10 \\\\ \\text{(students speaking all} \\\\ \\text{three languages)} \\end{gathered}',
      answerLatexTa: '\\begin{gathered} n(A \\cap B \\cap C) = 10 \\\\ \\text{(மூன்று மொழிகளும்} \\\\ \\text{பேசும் மாணவர்கள்)} \\end{gathered}'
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
        en: 'A survey was conducted among 200 magazine subscribers of three different magazines A, B and C. It was found that 75 members do not subscribe magazine A, 100 members do not subscribe magazine B, 50 members do not subscribe magazine C and 125 subscribe atleast two of the three magazines. Find (i) Number of members who subscribe exactly two magazines. (ii) Number of members who subscribe only one magazine.',
        ta: 'A, B மற்றும் C என்ற மூன்று வெவ்வேறு வகையான இதழ்கள் வாங்கும் 200 சந்தாதாரர்களிடம் நடத்தப்பட்ட ஆய்வில், 75 நபர்கள் A என்ற இதழை வாங்குவதில்லை எனவும், 100 நபர்கள் B என்ற இதழை வாங்குவதில்லை எனவும், 50 நபர்கள் C என்ற இதழை வாங்குவதில்லை எனவும், 125 நபர்கள் குறைந்தது இரண்டு இதழ்களாவது வாங்குவதாகவும் கண்டறியப்பட்டது. அதில், (i) சரியாக இரண்டு இதழ்களை வாங்கும் சந்தாதாரர்களின் எண்ணிக்கை, (ii) ஒரே ஓர் இதழை மட்டும் வாங்கும் சந்தாதாரர்களின் எண்ணிக்கை ஆகியவற்றைக் காண்க.'
      },
      diagram: { kind: 'venn', example: '1.35' },
      dataTable: {
        headers: ['Magazine', 'Do not subscribe', 'Subscribe'],
        ta: { headers: ['இதழ்', 'வாங்காதவர்கள்', 'வாங்குபவர்கள்'] },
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
          'Quick Solution Plan: First convert the three "do not subscribe" (complement) numbers into actual subscribers by subtracting from 200: n(A) = 125, n(B) = 100, n(C) = 150. Label the 7 Venn regions as a, b, c (only one), x, y, z (exactly two), and r (all three). Notice we do NOT need each letter separately—we only need the grouped sums (x + y + z) and (a + b + c)!',
          'விரைவுத் தீர்வு: முதலில் "வாங்காதவர்கள்" (நிரப்பி) எண்ணிக்கையை 200-இலிருந்து கழித்து n(A) = 125, n(B) = 100, n(C) = 150 எனக் காண்போம். வென்படப் பகுதிகளை a, b, c (ஒன்று மட்டும்), x, y, z (சரியாக இரண்டு), r (மூன்றும்) என்க. தனித்தனி மதிப்புகள் தேவையில்லை—(x + y + z) மற்றும் (a + b + c) கூட்டுத்தொகைகளே போதும்!',
          'n(A∪B∪C) = 200; n(A) = 125, n(B) = 100, n(C) = 150; x + y + z + r = 125 ... (1)',
          '\\begin{aligned} n(A \\cup B \\cup C) &= 200 \\\\ n(A) &= 200 - 75 = 125 \\\\ n(B) &= 200 - 100 = 100 \\\\ n(C) &= 200 - 50 = 150 \\\\ x + y + z + r &= 125 \\quad \\text{--- (1)} \\end{aligned}'
        ),
        step(
          'Express the three pairwise intersections in terms of x, y, z, and r: n(A ∩ B) = x + r, n(B ∩ C) = y + r, n(A ∩ C) = z + r, and n(A ∩ B ∩ C) = r. Substitute these into the 3-set union formula, group (x + y + z + r) = 125 from (1), and solve for r.',
          'n(A ∩ B) = x + r, n(B ∩ C) = y + r, n(A ∩ C) = z + r, n(A ∩ B ∩ C) = r என மூன்று கணச் சூத்திரத்தில் பிரதியிட்டு, (1)-இன் படி x + y + z + r = 125 எனப் பயன்படுத்தி r-ஐக் காண்க.',
          '200 = 125 + 100 + 150 − (x + r) − (y + r) − (z + r) + r = 375 − (x + y + z + r) − r = 250 − r ⇒ r = 50',
          '\\begin{aligned} 200 &= 125 + 100 + 150 - (x + r) \\\\ &\\quad - (y + r) - (z + r) + r \\\\ 200 &= 375 - (x + y + z + r) - r \\\\ 200 &= 375 - 125 - r = 250 - r \\\\ r &= 250 - 200 = 50 \\end{aligned}'
        ),
        step(
          '(i) Subscribers of exactly two magazines = x + y + z: Substitute r = 50 into equation (1), x + y + z + r = 125.',
          '(i) சரியாக இரண்டு இதழ்களை மட்டும் வாங்கும் சந்தாதாரர்கள் = x + y + z: சமன்பாடு (1)-இல் r = 50 எனப் பிரதியிடுக.',
          'x + y + z + 50 = 125 ⇒ x + y + z = 75',
          '\\begin{aligned} x + y + z + 50 &= 125 \\\\ x + y + z &= 125 - 50 = 75 \\end{aligned}'
        ),
        step(
          '(ii) Subscribers of only one magazine = a + b + c: All 200 magazine subscribers belong to either "only one" (a + b + c) or "at least two" (x + y + z + r = 125). Subtract 125 from 200.',
          '(ii) ஒரே ஓர் இதழை மட்டும் வாங்கும் சந்தாதாரர்கள் = a + b + c: மொத்த 200 சந்தாதாரர்களும் "ஒன்று மட்டும்" (a + b + c) அல்லது "குறைந்தது இரண்டு" (125) ஆகியவற்றில் அடங்குவர்.',
          '(a + b + c) + (x + y + z + r) = 200 ⇒ a + b + c = 200 − 125 = 75',
          '\\begin{gathered} (a + b + c) \\\\ + (x + y + z + r) = 200 \\\\ a + b + c + 125 = 200 \\\\ a + b + c = 75 \\end{gathered}'
        ),
        step(
          'Understand Deeply — Independent Verification (Total Subscriptions Balance!): Count total magazine subscriptions in two independent ways! Way 1 (by magazine): n(A) + n(B) + n(C) = 125 + 100 + 150 = 375 subscriptions. Way 2 (by subscriber type): 1 × (only one) + 2 × (exactly two) + 3 × (all three) = 1(75) + 2(75) + 3(50) = 75 + 150 + 150 = 375 ✓! And total subscribers = 75 + 75 + 50 = 200 ✓!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தனிப்பட்ட சரிபார்ப்பு (மொத்த சந்தா சமநிலை!): மொத்த இதழ் சந்தாக்களை இரு வழிகளில் எண்ணுவோம். வழி 1 (இதழ் வாரியாக): 125 + 100 + 150 = 375. வழி 2 (சந்தாதாரர் வாரியாக): 1(75) + 2(75) + 3(50) = 75 + 150 + 150 = 375 ✓! மேலும் மொத்த சந்தாதாரர்கள்: 75 + 75 + 50 = 200 ✓!',
          '1(75) + 2(75) + 3(50) = 375 = 125 + 100 + 150; 75 + 75 + 50 = 200',
          '\\begin{aligned} 1(75) + 2(75) + 3(50) &= 375 \\\\ 125 + 100 + 150 &= 375 \\\\ 75 + 75 + 50 &= 200 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Common Misconception: Two classic traps occur here: (1) using 75, 100, 50 directly as n(A), n(B), n(C) instead of reading "do NOT subscribe" and subtracting from 200, and (2) writing −(x + r) − (y + r) − (z + r) + r as −(x + y + z + r) and forgetting the extra −r term (since −3r + r = −2r = −r − r)!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தவிர்க்க வேண்டிய தவறு: (1) 75, 100, 50 ஆகியவை "வாங்காதவர்கள்" (நிரப்பி), எனவே 200-இலிருந்து கழிக்காமல் நேரடியாக n(A), n(B), n(C) என எடுக்கக் கூடாது; (2) −3r + r = −2r என்பதால் −(x + y + z + r) போக இன்னும் ஒரு −r மீதம் இருக்கும் என்பதை மறக்கக் கூடாது!',
          '−(x + r) − (y + r) − (z + r) + r = −(x + y + z + r) − r',
          '-(x+r) - (y+r) - (z+r) + r = -(x+y+z+r) - r'
        )
      ],
      answer: '(i) Exactly two magazines = 75; (ii) Only one magazine = 75.',
      answerTa: '(i) சரியாக இரண்டு இதழ்கள் = 75; (ii) ஒரே ஓர் இதழ் மட்டும் = 75.',
      answerLatex: '\\begin{gathered} \\text{(i) Exactly two} = 75 \\\\ \\text{(ii) Exactly one} = 75 \\end{gathered}',
      answerLatexTa: '\\begin{gathered} \\text{(i) சரியாக இரண்டு} = 75 \\\\ \\text{(ii) ஒன்று மட்டும்} = 75 \\end{gathered}'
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
    if (ex.answerLatexTa) out.answerMath.ta = { latex: ex.answerLatexTa, display: true, fallback: ex.answerTa };
    if (ex.diagram) out.diagram = ex.diagram;
    if (ex.dataTable) out.dataTable = ex.dataTable;
    return out;
  });

  grade.items.push(...records);
})();
