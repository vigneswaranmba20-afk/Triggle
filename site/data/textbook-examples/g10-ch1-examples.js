/* Class 10 · Chapter 1 · Relations and Functions: TN SCERT 2025 Worked Examples 1.1–1.24.
 * Project EUREKA V1.0 — bilingual (EN + TA) authored solutions with strict KaTeX math notation,
 * Quick Solution Plan, Understand Deeply insight, and independent difficulty metadata.
 * Tamil wording is marked translationReview: "pending" pending independent editorial review.
 */
(() => {
  'use strict';

  const grade = window.TRIGGLE_CLASSES && window.TRIGGLE_CLASSES[10];
  const chapter = window.TRIGGLE_CURRICULUM && window.TRIGGLE_CURRICULUM.grades &&
    window.TRIGGLE_CURRICULUM.grades.find((g) => g.grade === 10) &&
    window.TRIGGLE_CURRICULUM.grades
      .find((g) => g.grade === 10)
      .chapters.find((c) => String(c.number) === '1');

  if (!grade || !chapter) return;
  if (!Array.isArray(grade.items)) grade.items = [];
  if (!Array.isArray(chapter.textbookQuestionIds)) chapter.textbookQuestionIds = [];

  const SOURCE_URL = 'https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view';
  const TOPIC = { en: 'Relations and Functions', ta: 'உறவுகளும் சார்புகளும்' };

  const step = (en, ta, eq, latex) => ({
    en,
    ta,
    eq,
    math: { latex, display: true, fallback: eq }
  });

  const makeRef = (enP, enPdf, taP, taPdf) =>
    `TN SCERT Standard Ten Mathematics, revised 2025, English printed p. ${enP} / PDF p. ${enPdf}, Tamil printed p. ${taP} / PDF p. ${taPdf}.`;

  const examples = [
    // Example 1.1
    {
      n: 1,
      ref: makeRef(4, 10, 4, 10),
      title: {
        en: 'Cartesian Product and Cardinality Check',
        ta: 'கார்ட்டீசியன் பெருக்கல் மற்றும் உறுப்பு எண்ணிக்கை சரிபார்ப்பு'
      },
      q: {
        en: 'If A = {1, 3, 5} and B = {2, 3}, then (i) find A × B and B × A. (ii) Is A × B = B × A? If not, why? (iii) Show that n(A × B) = n(B × A) = n(A) × n(B).',
        ta: 'A = {1, 3, 5}, B = {2, 3} எனில், (i) A × B மற்றும் B × A-ஐக் காண்க. (ii) A × B = B × A ஆகுமா? இல்லையெனில் ஏன்? (iii) n(A × B) = n(B × A) = n(A) × n(B) எனக் காட்டுக.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Direct enumeration of ordered pairs for two small finite sets and counting cardinalities.'
      },
      steps: [
        step(
          'Quick Solution Plan: Pair every element of A with every element of B to form A × B, reverse the roles for B × A, compare ordered pairs to check equality, and count elements to verify the cardinality identity.',
          'விரைவுத் தீர்வு: A-இன் ஒவ்வொரு உறுப்பையும் B-இன் ஒவ்வொரு உறுப்புடனும் இணைத்து A × B-ஐயும், வரிசையை மாற்றி B × A-ஐயும் எழுதி, வரிசைச் சோடிகளை ஒப்பிட்டு, உறுப்புகளின் எண்ணிக்கையைச் சரிபார்க்கவும்.',
          'A = {1, 3, 5}, B = {2, 3}; n(A) = 3, n(B) = 2',
          '\\begin{aligned} A &= \\{1, 3, 5\\}, \\quad B = \\{2, 3\\} \\\\ n(A) &= 3, \\quad n(B) = 2 \\end{aligned}'
        ),
        step(
          '(i) Form all ordered pairs (a, b) with a ∈ A and b ∈ B for A × B, and all ordered pairs (b, a) with b ∈ B and a ∈ A for B × A.',
          '(i) a ∈ A, b ∈ B என அனைத்து வரிசைச் சோடிகள் (a, b) கொண்டு A × B-ஐயும், b ∈ B, a ∈ A என அனைத்து (b, a) கொண்டு B × A-ஐயும் எழுதுக.',
          'A × B = {(1, 2), (1, 3), (3, 2), (3, 3), (5, 2), (5, 3)}; B × A = {(2, 1), (2, 3), (2, 5), (3, 1), (3, 3), (3, 5)}',
          '\\begin{aligned} A \\times B &= \\{(1,2), (1,3), (3,2), (3,3), (5,2), (5,3)\\} \\\\ B \\times A &= \\{(2,1), (2,3), (2,5), (3,1), (3,3), (3,5)\\} \\end{aligned}'
        ),
        step(
          '(ii) Compare the two sets of ordered pairs. Because order matters in an ordered pair, (1, 2) ≠ (2, 1) and (1, 3) ≠ (3, 1), so A × B ≠ B × A.',
          '(ii) இரு வரிசைச் சோடிக் கணங்களையும் ஒப்பிடுக. வரிசைச் சோடியில் வரிசை முக்கியம் என்பதால் (1, 2) ≠ (2, 1), (1, 3) ≠ (3, 1) ஆகும்; எனவே A × B ≠ B × A.',
          '(1, 2) ≠ (2, 1), (1, 3) ≠ (3, 1) ⇒ A × B ≠ B × A',
          '(1, 2) \\neq (2, 1), \\quad (1, 3) \\neq (3, 1) \\implies A \\times B \\neq B \\times A'
        ),
        step(
          '(iii) Count the pairs in each product and compare with n(A) × n(B). Both products have 6 ordered pairs, matching 3 × 2 = 6.',
          '(iii) இரு பெருக்கல்களிலும் உள்ள வரிசைச் சோடிகளை எண்ணி n(A) × n(B)-உடன் ஒப்பிடுக. இரண்டிலும் 6 உறுப்புகள் உள்ளன; இது 3 × 2 = 6-க்கு சமம்.',
          'n(A × B) = 6, n(B × A) = 6, n(A) × n(B) = 3 × 2 = 6',
          '\\begin{aligned} n(A \\times B) &= 6, \\quad n(B \\times A) = 6 \\\\ n(A) \\times n(B) &= 3 \\times 2 = 6 \\\\ \\therefore n(A \\times B) &= n(B \\times A) = n(A) \\times n(B) \\end{aligned}'
        ),
        step(
          'Understand Deeply — Cartesian multiplication is generally non-commutative (A × B ≠ B × A when A ≠ B and both are non-empty), yet the number of pairs is always the same because integer multiplication is commutative: n(A) · n(B) = n(B) · n(A).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — வெற்றற்ற கணங்கள் A ≠ B எனில் கார்ட்டீசியன் பெருக்கல் பொதுவாக பரிமாற்றுப் பண்பு கொண்டதல்ல (A × B ≠ B × A). ஆனால் முழு எண் பெருக்கல் பரிமாற்றுப் பண்பு கொண்டதால் உறுப்பு எண்ணிக்கை எப்போதும் சமமாகும்: n(A) · n(B) = n(B) · n(A).',
          'A × B ≠ B × A (when A ≠ B), but n(A × B) = n(B × A) = n(A)n(B)',
          'A \\times B \\neq B \\times A \\text{ (for } A \\neq B\\text{)}, \\quad \\text{but } n(A \\times B) = n(B \\times A) = n(A) \\cdot n(B)'
        )
      ],
      answer: '(i) A × B = {(1, 2), (1, 3), (3, 2), (3, 3), (5, 2), (5, 3)}, B × A = {(2, 1), (2, 3), (2, 5), (3, 1), (3, 3), (3, 5)}; (ii) No, A × B ≠ B × A because (1, 2) ≠ (2, 1), etc.; (iii) n(A × B) = n(B × A) = n(A) × n(B) = 6.',
      answerTa: '(i) A × B = {(1, 2), (1, 3), (3, 2), (3, 3), (5, 2), (5, 3)}, B × A = {(2, 1), (2, 3), (2, 5), (3, 1), (3, 3), (3, 5)}; (ii) இல்லை, (1, 2) ≠ (2, 1) போன்றவற்றால் A × B ≠ B × A; (iii) n(A × B) = n(B × A) = n(A) × n(B) = 6.',
      answerLatex: '\\begin{aligned} \\text{(i) } A \\times B &= \\{(1,2),(1,3),(3,2),(3,3),(5,2),(5,3)\\} \\\\ B \\times A &= \\{(2,1),(2,3),(2,5),(3,1),(3,3),(3,5)\\} \\\\ \\text{(ii) } A \\times B &\\neq B \\times A \\quad \\text{(iii) } n(A \\times B) = n(B \\times A) = n(A) \\times n(B) = 6 \\end{aligned}'
    },

    // Example 1.2
    {
      n: 2,
      ref: makeRef(4, 10, 5, 11),
      title: {
        en: 'Recovering Sets A and B from A × B',
        ta: 'A × B-இலிருந்து A மற்றும் B கணங்களைக் காணுதல்'
      },
      q: {
        en: 'If A × B = {(3, 2), (3, 4), (5, 2), (5, 4)}, then find A and B.',
        ta: 'A × B = {(3, 2), (3, 4), (5, 2), (5, 4)} எனில், A மற்றும் B-ஐக் காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Extracting distinct first coordinates for A and distinct second coordinates for B.'
      },
      steps: [
        step(
          'Quick Solution Plan: Collect all distinct first coordinates of the ordered pairs in A × B to form set A, and all distinct second coordinates to form set B.',
          'விரைவுத் தீர்வு: A × B-இல் உள்ள வரிசைச் சோடிகளின் வெவ்வேறு முதல் உறுப்புகளைத் தொகுத்து A கணத்தையும், வெவ்வேறு இரண்டாம் உறுப்புகளைத் தொகுத்து B கணத்தையும் எழுதவும்.',
          'A × B = {(3, 2), (3, 4), (5, 2), (5, 4)}',
          'A \\times B = \\{(3, 2), (3, 4), (5, 2), (5, 4)\\}'
        ),
        step(
          'Extract the first coordinate from each ordered pair: 3, 3, 5, 5. Removing duplicates gives A = {3, 5}.',
          'ஒவ்வொரு வரிசைச் சோடியின் முதல் உறுப்புகளை எடுத்துக்கொள்க: 3, 3, 5, 5. திரும்ப வருவதை நீக்கினால் A = {3, 5}.',
          'A = {3, 5}',
          'A = \\{a \\mid (a, b) \\in A \\times B\\} = \\{3, 5\\}'
        ),
        step(
          'Extract the second coordinate from each ordered pair: 2, 4, 2, 4. Removing duplicates gives B = {2, 4}.',
          'ஒவ்வொரு வரிசைச் சோடியின் இரண்டாம் உறுப்புகளை எடுத்துக்கொள்க: 2, 4, 2, 4. திரும்ப வருவதை நீக்கினால் B = {2, 4}.',
          'B = {2, 4}',
          'B = \\{b \\mid (a, b) \\in A \\times B\\} = \\{2, 4\\}'
        ),
        step(
          'Understand Deeply — Because every element of A is paired with every element of B in a complete Cartesian product, we can verify our answer by checking n(A) × n(B) = 2 × 2 = 4 = n(A × B).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — முழுமையான கார்ட்டீசியன் பெருக்கலில் A-இன் ஒவ்வொரு உறுப்பும் B-இன் ஒவ்வொரு உறுப்புடனும் இணைக்கப்படும். எனவே n(A) × n(B) = 2 × 2 = 4 = n(A × B) என விடையை உறுதிப்படுத்தலாம்.',
          'n(A) × n(B) = 2 × 2 = 4 = n(A × B)',
          'n(A) \\times n(B) = 2 \\times 2 = 4 = n(A \\times B)'
        )
      ],
      answer: 'A = {3, 5} and B = {2, 4}',
      answerTa: 'A = {3, 5} மற்றும் B = {2, 4}',
      answerLatex: 'A = \\{3, 5\\}, \\quad B = \\{2, 4\\}'
    },

    // Example 1.3
    {
      n: 3,
      ref: makeRef(4, 10, 5, 11),
      title: {
        en: 'Distributive Laws of Cartesian Product',
        ta: 'கார்ட்டீசியன் பெருக்கலின் பங்கீட்டுப் பண்புகள்'
      },
      q: {
        en: 'Let A = {x ∈ N | 1 < x < 4}, B = {x ∈ W | 0 ≤ x < 2} and C = {x ∈ N | x < 3}. Then verify that (i) A × (B ∪ C) = (A × B) ∪ (A × C) and (ii) A × (B ∩ C) = (A × B) ∩ (A × C).',
        ta: 'A = {x ∈ N | 1 < x < 4}, B = {x ∈ W | 0 ≤ x < 2} மற்றும் C = {x ∈ N | x < 3} என்க. (i) A × (B ∪ C) = (A × B) ∪ (A × C) (ii) A × (B ∩ C) = (A × B) ∩ (A × C) என்பனவற்றைச் சரிபார்க்க.'
      },
      difficulty: {
        level: 'medium',
        basis: 'Requires converting three set-builder definitions (distinguishing N and W) before verifying two distributive identities.'
      },
      steps: [
        step(
          'Quick Solution Plan: First convert A, B, and C from set-builder form into roster form carefully (noting W includes 0 while N starts at 1). Then compute LHS and RHS separately for both identities.',
          'விரைவுத் தீர்வு: முதலில் A, B, C கணங்களைப் பட்டியல் வடிவில் எழுதுக (W என்பது 0-இல் தொடங்கும்; N என்பது 1-இல் தொடங்கும்). பின்னர் இரு சமன்பாடுகளுக்கும் இடப்பக்கம், வலப்பக்கம் தனித்தனியே கணக்கிட்டு ஒப்பிடுக.',
          'A = {2, 3}, B = {0, 1}, C = {1, 2}',
          '\\begin{aligned} A &= \\{x \\in \\mathbb{N} \\mid 1 < x < 4\\} = \\{2, 3\\} \\\\ B &= \\{x \\in \\mathbb{W} \\mid 0 \\le x < 2\\} = \\{0, 1\\} \\\\ C &= \\{x \\in \\mathbb{N} \\mid x < 3\\} = \\{1, 2\\} \\end{aligned}'
        ),
        step(
          'Compute the common building blocks A × B and A × C, which will be used in both parts.',
          'இரு பகுதிகளிலும் பயன்படும் A × B மற்றும் A × C ஆகியவற்றை முதலில் கணக்கிடுக.',
          'A × B = {(2, 0), (2, 1), (3, 0), (3, 1)}; A × C = {(2, 1), (2, 2), (3, 1), (3, 2)}',
          '\\begin{aligned} A \\times B &= \\{2, 3\\} \\times \\{0, 1\\} = \\{(2,0), (2,1), (3,0), (3,1)\\} \\\\ A \\times C &= \\{2, 3\\} \\times \\{1, 2\\} = \\{(2,1), (2,2), (3,1), (3,2)\\} \\end{aligned}'
        ),
        step(
          '(i) Find B ∪ C = {0, 1, 2} and compute A × (B ∪ C). Compare with (A × B) ∪ (A × C). Both give the exact same 6 ordered pairs.',
          '(i) B ∪ C = {0, 1, 2} எனக் கொண்டு A × (B ∪ C) காண்க. இதனை (A × B) ∪ (A × C)-உடன் ஒப்பிடுக. இரண்டிலும் ஒரே 6 வரிசைச் சோடிகள் கிடைக்கின்றன.',
          'A × (B ∪ C) = (A × B) ∪ (A × C) = {(2, 0), (2, 1), (2, 2), (3, 0), (3, 1), (3, 2)}',
          '\\begin{aligned} B \\cup C &= \\{0, 1\\} \\cup \\{1, 2\\} = \\{0, 1, 2\\} \\\\ A \\times (B \\cup C) &= \\{(2,0), (2,1), (2,2), (3,0), (3,1), (3,2)\\} \\\\ (A \\times B) \\cup (A \\times C) &= \\{(2,0), (2,1), (2,2), (3,0), (3,1), (3,2)\\} \\end{aligned}'
        ),
        step(
          '(ii) Find B ∩ C = {1} and compute A × (B ∩ C). Compare with (A × B) ∩ (A × C). Both give the exact same 2 ordered pairs.',
          '(ii) B ∩ C = {1} எனக் கொண்டு A × (B ∩ C) காண்க. இதனை (A × B) ∩ (A × C)-உடன் ஒப்பிடுக. இரண்டிலும் ஒரே 2 வரிசைச் சோடிகள் கிடைக்கின்றன.',
          'A × (B ∩ C) = (A × B) ∩ (A × C) = {(2, 1), (3, 1)}',
          '\\begin{aligned} B \\cap C &= \\{0, 1\\} \\cap \\{1, 2\\} = \\{1\\} \\\\ A \\times (B \\cap C) &= \\{2, 3\\} \\times \\{1\\} = \\{(2,1), (3,1)\\} \\\\ (A \\times B) \\cap (A \\times C) &= \\{(2,1), (3,1)\\} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Just as multiplication distributes over addition in arithmetic, the Cartesian product distributes over both set union (∪) and set intersection (∩) for any three sets A, B, and C. Always watch strict (<) vs. inclusive (≤) inequalities and N vs. W when listing sets.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — எண்கணிதத்தில் பெருக்கல் கூட்டலின் மேல் பங்கிடுவது போல, எந்த மூன்று கணங்களுக்கும் கார்ட்டீசியன் பெருக்கல் சேர்ப்பு (∪) மற்றும் வெட்டு (∩) இரண்டின் மீதும் பங்கிடும். பட்டியலிடும்போது < மற்றும் ≤, N மற்றும் W வேறுபாடுகளைக் கவனிக்க வேண்டும்.',
          'LHS = RHS for both (i) and (ii)',
          '\\begin{aligned} A \\times (B \\cup C) &= (A \\times B) \\cup (A \\times C) \\\\ A \\times (B \\cap C) &= (A \\times B) \\cap (A \\times C) \\end{aligned}'
        )
      ],
      answer: '(i) Verified: both sides = {(2, 0), (2, 1), (2, 2), (3, 0), (3, 1), (3, 2)}; (ii) Verified: both sides = {(2, 1), (3, 1)}.',
      answerTa: '(i) சரிபார்க்கப்பட்டது: இரு பக்கங்களும் = {(2, 0), (2, 1), (2, 2), (3, 0), (3, 1), (3, 2)}; (ii) சரிபார்க்கப்பட்டது: இரு பக்கங்களும் = {(2, 1), (3, 1)}.',
      answerLatex: '\\begin{aligned} \\text{(i) } &A \\times (B \\cup C) = (A \\times B) \\cup (A \\times C) = \\{(2,0),(2,1),(2,2),(3,0),(3,1),(3,2)\\} \\\\ \\text{(ii) } &A \\times (B \\cap C) = (A \\times B) \\cap (A \\times C) = \\{(2,1),(3,1)\\} \\end{aligned}'
    },

    // Example 1.4
    {
      n: 4,
      ref: makeRef(8, 14, 9, 15),
      title: {
        en: 'Testing Whether Given Sets Are Relations from A to B',
        ta: 'கொடுக்கப்பட்ட கணங்கள் A-லிருந்து B-க்கான உறவுகளா எனச் சரிபார்த்தல்'
      },
      q: {
        en: 'Let A = {3, 4, 7, 8} and B = {1, 7, 10}. Which of the following sets are relations from A to B? (i) R₁ = {(3, 7), (4, 7), (7, 10), (8, 1)} (ii) R₂ = {(3, 1), (4, 12)} (iii) R₃ = {(3, 7), (4, 10), (7, 7), (7, 8), (8, 11), (8, 7), (8, 10)}.',
        ta: 'A = {3, 4, 7, 8} மற்றும் B = {1, 7, 10} எனில், கீழ் உள்ள கணங்களில் எவை A-லிருந்து B-க்கு ஆன உறவைக் குறிக்கின்றது? (i) R₁ = {(3, 7), (4, 7), (7, 10), (8, 1)} (ii) R₂ = {(3, 1), (4, 12)} (iii) R₃ = {(3, 7), (4, 10), (7, 7), (7, 8), (8, 11), (8, 7), (8, 10)}.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Checking subset membership R ⊆ A × B by inspecting first and second coordinates of each pair.'
      },
      steps: [
        step(
          'Quick Solution Plan: A set R is a relation from A to B if and only if R ⊆ A × B (every first coordinate is in A and every second coordinate is in B). List A × B and test each set.',
          'விரைவுத் தீர்வு: R ⊆ A × B ஆக இருந்தால் மட்டுமே R என்பது A-லிருந்து B-க்கான உறவாகும் (அதாவது முதல் உறுப்பு A-இலும் இரண்டாம் உறுப்பு B-இலும் இருக்க வேண்டும்). A × B-ஐ எழுதி ஒவ்வொரு கணத்தையும் சரிபார்க்கவும்.',
          'A × B = {(3, 1), (3, 7), (3, 10), (4, 1), (4, 7), (4, 10), (7, 1), (7, 7), (7, 10), (8, 1), (8, 7), (8, 10)}',
          '\\begin{aligned} A \\times B = \\{&(3,1),(3,7),(3,10),(4,1),(4,7),(4,10), \\\\ &(7,1),(7,7),(7,10),(8,1),(8,7),(8,10)\\} \\end{aligned}'
        ),
        step(
          '(i) Check R₁ = {(3, 7), (4, 7), (7, 10), (8, 1)}. Every pair belongs to A × B, so R₁ ⊆ A × B. Therefore R₁ is a relation from A to B.',
          '(i) R₁ = {(3, 7), (4, 7), (7, 10), (8, 1)}-இல் உள்ள அனைத்து வரிசைச் சோடிகளும் A × B-இல் உள்ளன. எனவே R₁ ⊆ A × B; R₁ என்பது A-லிருந்து B-க்கான உறவு ஆகும்.',
          'R₁ ⊆ A × B ⇒ R₁ is a relation from A to B',
          'R_1 \\subseteq A \\times B \\implies R_1 \\text{ is a relation from } A \\text{ to } B'
        ),
        step(
          '(ii) Check R₂ = {(3, 1), (4, 12)}. Here (4, 12) ∈ R₂, but 12 ∉ B so (4, 12) ∉ A × B. Therefore R₂ is not a relation from A to B.',
          '(ii) R₂ = {(3, 1), (4, 12)}-இல் (4, 12) ∈ R₂, ஆனால் 12 ∉ B என்பதால் (4, 12) ∉ A × B. எனவே R₂ என்பது A-லிருந்து B-க்கான உறவு அல்ல.',
          '(4, 12) ∈ R₂, but (4, 12) ∉ A × B ⇒ R₂ is not a relation',
          '(4, 12) \\in R_2, \\quad (4, 12) \\notin A \\times B \\implies R_2 \\not\\subseteq A \\times B'
        ),
        step(
          '(iii) Check R₃. Here (7, 8) ∈ R₃ and (8, 11) ∈ R₃, but neither 8 nor 11 belongs to B, so (7, 8) ∉ A × B and (8, 11) ∉ A × B. Therefore R₃ is not a relation from A to B.',
          '(iii) R₃-இல் (7, 8) ∈ R₃ மற்றும் (8, 11) ∈ R₃, ஆனால் 8, 11 ஆகியவை B-இல் இல்லை என்பதால் (7, 8) ∉ A × B மற்றும் (8, 11) ∉ A × B. எனவே R₃ என்பது A-லிருந்து B-க்கான உறவு அல்ல.',
          '(7, 8) ∈ R₃, (8, 11) ∈ R₃, but not in A × B ⇒ R₃ is not a relation',
          '(7, 8), (8, 11) \\in R_3, \\quad (7, 8), (8, 11) \\notin A \\times B \\implies R_3 \\not\\subseteq A \\times B'
        ),
        step(
          'Understand Deeply — You do not even need to list all of A × B when checking large sets: just one pair (a, b) with a ∉ A or b ∉ B immediately disproves R ⊆ A × B.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பெரிய கணங்களுக்கு முழு A × B-ஐயும் எழுதத் தேவையில்லை: a ∉ A அல்லது b ∉ B கொண்ட ஒரே ஒரு வரிசைச் சோடி இருந்தாலே R ⊆ A × B இல்லை என உடனடியாக நிரூபிக்கலாம்.',
          'R ⊆ A × B ⇔ ∀(a, b) ∈ R, a ∈ A and b ∈ B',
          'R \\subseteq A \\times B \\iff \\forall (a, b) \\in R, \\; a \\in A \\text{ and } b \\in B'
        )
      ],
      answer: '(i) R₁ is a relation from A to B; (ii) R₂ is not a relation from A to B; (iii) R₃ is not a relation from A to B.',
      answerTa: '(i) R₁ என்பது A-லிருந்து B-க்கான உறவு ஆகும்; (ii) R₂ உறவு அல்ல; (iii) R₃ உறவு அல்ல.',
      answerLatex: '\\begin{aligned} \\text{(i) } &R_1 \\text{ is a relation from } A \\text{ to } B \\\\ \\text{(ii) } &R_2 \\text{ is not a relation} \\quad \\text{(iii) } R_3 \\text{ is not a relation} \\end{aligned}'
    },

    // Example 1.5
    {
      n: 5,
      ref: makeRef(9, 15, 9, 15),
      title: {
        en: 'Representing an Arrow-Diagram Relation and Finding Domain & Range',
        ta: 'அம்புக்குறிப் பட உறவை எழுதி சார்பகம், வீச்சகம் காணுதல்'
      },
      q: {
        en: 'The arrow diagram (Fig. 1.10) shows a relationship R between P = {5, 6, 7, 8} and Q = {3, 4, 5}, with arrows 5 → 3, 6 → 4, and 7 → 5 (and no arrow from 8). Write the relation in (i) Set-builder form, (ii) Roster form, and (iii) find the domain and range of R.',
        ta: 'படத்தில் (படம் 1.10) காட்டப்பட்டுள்ள அம்புக்குறிப் படமானது P = {5, 6, 7, 8} மற்றும் Q = {3, 4, 5} கணங்களுக்கான உறவைக் (5 → 3, 6 → 4, 7 → 5; 8-க்கு அம்புக்குறி இல்லை) குறிக்கின்றது. இந்த உறவை (i) கணகட்டமைப்பு முறை, (ii) பட்டியல் முறைகளில் எழுதுக. (iii) R-இன் சார்பகம் மற்றும் வீச்சகத்தைக் காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Reading ordered pairs from an arrow diagram, spotting the linear rule y = x − 2, and identifying domain vs. set P.'
      },
      steps: [
        step(
          'Quick Solution Plan: Read each arrow x → y from P to Q to see the pattern relating x and y, write the rule in set-builder form, list the pairs in roster form, and collect the linked inputs (domain) and outputs (range).',
          'விரைவுத் தீர்வு: P-இலிருந்து Q-க்குச் செல்லும் ஒவ்வொரு அம்புக்குறியையும் (x → y) கவனித்து அவற்றிற்கிடையேயான விதியைக் கண்டறிந்து, கணகட்டமைப்பு மற்றும் பட்டியல் வடிவில் எழுதி, இணைக்கப்பட்ட உறுப்புகளிலிருந்து சார்பகம் மற்றும் வீச்சகத்தைக் காணவும்.',
          'Arrows: 5 → 3, 6 → 4, 7 → 5 (notice 3 = 5 − 2, 4 = 6 − 2, 5 = 7 − 2)',
          '5 \\mapsto 3 = 5 - 2, \\quad 6 \\mapsto 4 = 6 - 2, \\quad 7 \\mapsto 5 = 7 - 2'
        ),
        step(
          '(i) In every pair (x, y), the second element is 2 less than the first: y = x − 2 with x ∈ P and y ∈ Q. Write this in set-builder form.',
          '(i) ஒவ்வொரு சோடியிலும் இரண்டாம் உறுப்பு முதல் உறுப்பை விட 2 குறைவு: y = x − 2, x ∈ P, y ∈ Q. இதைக் கணகட்டமைப்பு முறையில் எழுதுக.',
          'R = {(x, y) | y = x − 2, x ∈ P, y ∈ Q}',
          'R = \\{(x, y) \\mid y = x - 2, \\; x \\in P, \\; y \\in Q\\}'
        ),
        step(
          '(ii) List the three arrows directly as ordered pairs to get the roster form.',
          '(ii) மூன்று அம்புக்குறிகளையும் வரிசைச் சோடிகளாகப் பட்டியலிடுக.',
          'R = {(5, 3), (6, 4), (7, 5)}',
          'R = \\{(5, 3), (6, 4), (7, 5)\\}'
        ),
        step(
          '(iii) The domain of R is the set of first coordinates of pairs in R (excluding 8 since 8 has no arrow), and the range of R is the set of second coordinates.',
          '(iii) R-இன் சார்பகம் என்பது R-இல் உள்ள முதல் உறுப்புகளின் கணம் (8-க்கு அம்புக்குறி இல்லாததால் அது சார்பகத்தில் வராது); வீச்சகம் என்பது இரண்டாம் உறுப்புகளின் கணம்.',
          'Domain of R = {5, 6, 7}; Range of R = {3, 4, 5}',
          '\\text{Domain of } R = \\{5, 6, 7\\}, \\quad \\text{Range of } R = \\{3, 4, 5\\}'
        ),
        step(
          'Understand Deeply — For a relation R from P to Q, the domain can be a proper subset of P! Here 8 ∈ P has no partner in Q (since 8 − 2 = 6 ∉ Q), so Domain(R) = {5, 6, 7} ⊂ P.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒரு உறவில் சார்பகம் என்பது முதல் கணம் P-இன் தகு உட்கணமாக இருக்கலாம்! இங்கு 8 − 2 = 6 ∉ Q என்பதால் 8-க்கு இணை இல்லை; ஆகவே R-இன் சார்பகம் {5, 6, 7} மட்டுமே.',
          '8 − 2 = 6 ∉ Q ⇒ 8 ∉ Domain(R)',
          '8 - 2 = 6 \\notin Q \\implies 8 \\notin \\text{Domain}(R)'
        )
      ],
      answer: '(i) R = {(x, y) | y = x − 2, x ∈ P, y ∈ Q}; (ii) R = {(5, 3), (6, 4), (7, 5)}; (iii) Domain = {5, 6, 7}, Range = {3, 4, 5}.',
      answerTa: '(i) R = {(x, y) | y = x − 2, x ∈ P, y ∈ Q}; (ii) R = {(5, 3), (6, 4), (7, 5)}; (iii) சார்பகம் = {5, 6, 7}, வீச்சகம் = {3, 4, 5}.',
      answerLatex: '\\begin{aligned} \\text{(i) } R &= \\{(x, y) \\mid y = x - 2, \\; x \\in P, \\; y \\in Q\\} \\\\ \\text{(ii) } R &= \\{(5, 3), (6, 4), (7, 5)\\} \\\\ \\text{(iii) } \\text{Domain} &= \\{5, 6, 7\\}, \\quad \\text{Range} = \\{3, 4, 5\\} \\end{aligned}'
    },

    // Example 1.6
    {
      n: 6,
      ref: makeRef(12, 18, 13, 19),
      title: {
        en: 'Verifying a Function and Identifying Domain, Co-domain, and Range',
        ta: 'சார்பு என நிறுவுதல் மற்றும் சார்பகம், துணைச்சார்பகம், வீச்சகம் காணுதல்'
      },
      q: {
        en: 'Let X = {1, 2, 3, 4}, Y = {2, 4, 6, 8, 10}, and R = {(1, 2), (2, 4), (3, 6), (4, 8)}. Show that R is a function and find its domain, co-domain, and range.',
        ta: 'X = {1, 2, 3, 4}, Y = {2, 4, 6, 8, 10} மற்றும் R = {(1, 2), (2, 4), (3, 6), (4, 8)} எனில், R ஆனது ஒரு சார்பு எனக் காட்டுக. மேலும் அதன் சார்பகம், துணைச்சார்பகம் மற்றும் வீச்சகத்தைக் காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Checking uniqueness of image for every element of X and reading domain, co-domain, and range.'
      },
      steps: [
        step(
          'Quick Solution Plan: Verify that every element of X appears as a first coordinate in R exactly once with a unique image in Y. Then read off Domain = X, Co-domain = Y, and Range = set of actual images.',
          'விரைவுத் தீர்வு: X-இன் ஒவ்வொரு உறுப்பும் R-இல் ஒரே ஒருமுறை மட்டும் வந்து Y-இல் தனித்த நிழல் உருவைப் பெறுகிறதா எனச் சரிபார்த்து, சார்பகம் (X), துணைச்சார்பகம் (Y), வீச்சகம் ஆகியவற்றை எழுதவும்.',
          '1 ↦ 2, 2 ↦ 4, 3 ↦ 6, 4 ↦ 8',
          '1 \\mapsto 2, \\quad 2 \\mapsto 4, \\quad 3 \\mapsto 6, \\quad 4 \\mapsto 8'
        ),
        step(
          'Check the function condition: for each x ∈ X = {1, 2, 3, 4}, there exists one and only one y ∈ Y such that (x, y) ∈ R. No element of X is left unmapped and no element has two images. Hence R is a function.',
          'சார்பு நிபந்தனையைச் சரிபார்க்க: X = {1, 2, 3, 4}-இன் ஒவ்வொரு x-க்கும் Y-இல் ஒரே ஒரு நிழல் உரு y மட்டுமே உள்ளது. எந்த உறுப்பும் விடுபடவில்லை, இரு நிழல் உருக்களும் இல்லை. எனவே R ஒரு சார்பு ஆகும்.',
          'Every x ∈ X has a unique image y ∈ Y ⇒ R is a function',
          '\\forall x \\in X, \\; \\exists!\\, y \\in Y \\text{ such that } (x, y) \\in R \\implies R \\text{ is a function}'
        ),
        step(
          'Identify the three sets: Domain is the full input set X, Co-domain is the full target set Y, and Range is the set of second coordinates actually reached (note 10 is in Y but not in the range).',
          'மூன்று கணங்களை எழுதுக: சார்பகம் = X, துணைச்சார்பகம் = Y, வீச்சகம் = இணைக்கப்பட்ட நிழல் உருக்களின் கணம் (10 என்பது Y-இல் உள்ளது, ஆனால் வீச்சகத்தில் இல்லை).',
          'Domain = {1, 2, 3, 4}; Co-domain = {2, 4, 6, 8, 10}; Range = {2, 4, 6, 8}',
          '\\begin{aligned} \\text{Domain} &= X = \\{1, 2, 3, 4\\} \\\\ \\text{Co-domain} &= Y = \\{2, 4, 6, 8, 10\\} \\\\ \\text{Range} &= \\{2, 4, 6, 8\\} \\end{aligned}'
        ),
        step(
          'Understand Deeply — The range of a function is always a subset of its co-domain (Range ⊆ Co-domain). Unused elements in the co-domain like 10 do not prevent a relation from being a function.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — ஒரு சார்பின் வீச்சகம் எப்போதும் அதன் துணைச்சார்பகத்தின் உட்கணமாகும் (வீச்சகம் ⊆ துணைச்சார்பகம்). துணைச்சார்பகத்தில் 10 போன்ற உறுப்பு இணைக்கப்படாமல் இருப்பது சார்பு ஆவதைத் தடுக்காது.',
          'Range = {2, 4, 6, 8} ⊆ {2, 4, 6, 8, 10} = Co-domain',
          '\\text{Range} = \\{2, 4, 6, 8\\} \\subseteq \\{2, 4, 6, 8, 10\\} = \\text{Co-domain}'
        )
      ],
      answer: 'R is a function; Domain = {1, 2, 3, 4}, Co-domain = {2, 4, 6, 8, 10}, Range = {2, 4, 6, 8}.',
      answerTa: 'R ஒரு சார்பு ஆகும்; சார்பகம் = {1, 2, 3, 4}, துணைச்சார்பகம் = {2, 4, 6, 8, 10}, வீச்சகம் = {2, 4, 6, 8}.',
      answerLatex: '\\begin{aligned} &R \\text{ is a function;} \\quad \\text{Domain} = \\{1,2,3,4\\}, \\\\ &\\text{Co-domain} = \\{2,4,6,8,10\\}, \\quad \\text{Range} = \\{2,4,6,8\\} \\end{aligned}'
    },

    // Example 1.7
    {
      n: 7,
      ref: makeRef(12, 18, 13, 19),
      title: {
        en: 'Evaluating a Quadratic Relation and Testing If It Is a Function',
        ta: 'இருபடி உறவின் உறுப்புகளைப் பட்டியலிட்டு சார்பா எனச் சரிபார்த்தல்'
      },
      q: {
        en: 'A relation f : X → Y is defined by f(x) = x² − 2, where X = {−2, −1, 0, 3} and Y = R. (i) List the elements of f. (ii) Is f a function?',
        ta: 'f : X → Y என்ற உறவானது f(x) = x² − 2 என வரையறுக்கப்படுகிறது. இங்கு X = {−2, −1, 0, 3} மற்றும் Y = R எனக் கொண்டால், (i) f-இன் உறுப்புகளைப் பட்டியலிடுக. (ii) f ஒரு சார்பாகுமா?'
      },
      difficulty: {
        level: 'easy',
        basis: 'Substituting four integer values into x² − 2 and verifying each input yields a single real output.'
      },
      steps: [
        step(
          'Quick Solution Plan: Substitute each x ∈ X = {−2, −1, 0, 3} into f(x) = x² − 2 to form the ordered pairs (x, f(x)), then check whether every x ∈ X has a unique image in R.',
          'விரைவுத் தீர்வு: X = {−2, −1, 0, 3}-இன் ஒவ்வொரு x மதிப்பையும் f(x) = x² − 2-இல் பிரதியிட்டு (x, f(x)) வரிசைச் சோடிகளைப் பட்டியலிட்டு, ஒவ்வொரு உறுப்பிற்கும் ஒரே ஒரு நிழல் உரு உள்ளதா எனச் சரிபார்க்கவும்.',
          'f(x) = x² − 2 for x ∈ {−2, −1, 0, 3}',
          'f(x) = x^2 - 2, \\quad x \\in \\{-2, -1, 0, 3\\}'
        ),
        step(
          '(i) Evaluate f(x) at each element of X carefully (remembering that squaring a negative number gives a positive number).',
          '(i) X-இன் ஒவ்வொரு உறுப்பிற்கும் f(x) மதிப்பைக் கணக்கிடுக (எதிர் எண்ணின் வர்க்கம் மிகை எண் ஆகும்).',
          'f(−2) = 2, f(−1) = −1, f(0) = −2, f(3) = 7',
          '\\begin{aligned} f(-2) &= (-2)^2 - 2 = 4 - 2 = 2 \\\\ f(-1) &= (-1)^2 - 2 = 1 - 2 = -1 \\\\ f(0) &= 0^2 - 2 = -2 \\\\ f(3) &= 3^2 - 2 = 9 - 2 = 7 \\end{aligned}'
        ),
        step(
          'Write f as a set of ordered pairs (x, f(x)).',
          'கணக்கிடப்பட்ட மதிப்புகளை வரிசைச் சோடிகளின் கணமாக எழுதுக.',
          'f = {(−2, 2), (−1, −1), (0, −2), (3, 7)}',
          'f = \\{(-2, 2), (-1, -1), (0, -2), (3, 7)\\}'
        ),
        step(
          '(ii) Every element of the domain X = {−2, −1, 0, 3} has one and only one image in Y = R. Therefore, f is a function.',
          '(ii) சார்பகம் X = {−2, −1, 0, 3}-இன் ஒவ்வொரு உறுப்பிற்கும் Y = R-இல் ஒரே ஒரு நிழல் உரு உள்ளது. எனவே f ஒரு சார்பு ஆகும்.',
          'Each x ∈ X has a unique image in R ⇒ f is a function',
          '\\forall x \\in X, \\; f(x) \\in \\mathbb{R} \\text{ is unique} \\implies f \\text{ is a function}'
        ),
        step(
          'Understand Deeply — A formula like x² − 2 produces a single deterministic output for every real input x, so it always defines a function into R (even if two different inputs like −2 and 2 shared the same output, it would still be a function!).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — x² − 2 போன்ற சூத்திரம் ஒவ்வொரு மெய் எண்ணிற்கும் ஒரே ஒரு வெளியீட்டைத் தருவதால் அது எப்போதும் ஒரு சார்பாகும் (வெவ்வேறு உள்ளீடுகளுக்கு ஒரே நிழல் உரு கிடைத்தாலும் அது சார்பே!).',
          'Unique output per input ⇒ valid function',
          'x \\mapsto x^2 - 2 \\text{ gives one unique value per } x \\in X'
        )
      ],
      answer: '(i) f = {(−2, 2), (−1, −1), (0, −2), (3, 7)}; (ii) Yes, f is a function.',
      answerTa: '(i) f = {(−2, 2), (−1, −1), (0, −2), (3, 7)}; (ii) ஆம், f ஒரு சார்பு ஆகும்.',
      answerLatex: '\\text{(i) } f = \\{(-2, 2), (-1, -1), (0, -2), (3, 7)\\}; \\quad \\text{(ii) } f \\text{ is a function.}'
    },

    // Example 1.8
    {
      n: 8,
      ref: makeRef(12, 18, 14, 20),
      title: {
        en: 'Identifying Functions Among Three Given Relations',
        ta: 'கொடுக்கப்பட்ட மூன்று உறவுகளில் எவை சார்புகள் எனக் காணுதல்'
      },
      q: {
        en: 'If X = {−5, 1, 3, 4} and Y = {a, b, c}, then which of the following relations are functions from X to Y? (i) R₁ = {(−5, a), (1, a), (3, b)} (ii) R₂ = {(−5, b), (1, b), (3, a), (4, c)} (iii) R₃ = {(−5, a), (1, a), (3, b), (4, c), (1, b)}.',
        ta: 'X = {−5, 1, 3, 4} மற்றும் Y = {a, b, c} எனில், X-லிருந்து Y-க்கு பின்வரும் உறவுகளில் எவை சார்பாகும்? (i) R₁ = {(−5, a), (1, a), (3, b)} (ii) R₂ = {(−5, b), (1, b), (3, a), (4, c)} (iii) R₃ = {(−5, a), (1, a), (3, b), (4, c), (1, b)}.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Checking the two rules of a function: every domain element is mapped, and none is mapped twice.'
      },
      steps: [
        step(
          'Quick Solution Plan: Test each relation against the two function rules on X = {−5, 1, 3, 4}: (1) every element of X must have an image in Y, and (2) no element of X may have more than one image.',
          'விரைவுத் தீர்வு: X = {−5, 1, 3, 4}-இன் மீது சார்புக்கான இரு நிபந்தனைகளையும் சரிபார்க்கவும்: (1) X-இன் அனைத்து உறுப்புகளுக்கும் Y-இல் நிழல் உரு இருக்க வேண்டும், (2) எந்த உறுப்பிற்கும் ஒன்றுக்கு மேற்பட்ட நிழல் உருக்கள் இருக்கக் கூடாது.',
          'X = {−5, 1, 3, 4}, Y = {a, b, c}',
          'X = \\{-5, 1, 3, 4\\}, \\quad Y = \\{a, b, c\\}'
        ),
        step(
          '(i) In R₁ = {(−5, a), (1, a), (3, b)}, the element 4 ∈ X does not appear as a first coordinate, so 4 has no image in Y. Therefore R₁ is not a function.',
          '(i) R₁ = {(−5, a), (1, a), (3, b)}-இல் 4 ∈ X என்ற உறுப்பிற்கு Y-இல் நிழல் உரு இல்லை. எனவே R₁ சார்பாகாது.',
          '4 ∈ X has no image in Y ⇒ R₁ is not a function',
          '4 \\in X \\text{ has no image in } Y \\implies R_1 \\text{ is not a function}'
        ),
        step(
          '(ii) In R₂ = {(−5, b), (1, b), (3, a), (4, c)}, every element −5, 1, 3, 4 of X has a unique image in Y (−5 ↦ b, 1 ↦ b, 3 ↦ a, 4 ↦ c). Therefore R₂ is a function.',
          '(ii) R₂ = {(−5, b), (1, b), (3, a), (4, c)}-இல் X-இன் ஒவ்வொரு உறுப்பிற்கும் (−5 ↦ b, 1 ↦ b, 3 ↦ a, 4 ↦ c) Y-இல் ஒரே ஒரு நிழல் உரு உள்ளது. எனவே R₂ ஒரு சார்பாகும்.',
          '−5 ↦ b, 1 ↦ b, 3 ↦ a, 4 ↦ c ⇒ R₂ is a function',
          '-5 \\mapsto b, \\; 1 \\mapsto b, \\; 3 \\mapsto a, \\; 4 \\mapsto c \\implies R_2 \\text{ is a function}'
        ),
        step(
          '(iii) In R₃ = {(−5, a), (1, a), (3, b), (4, c), (1, b)}, the element 1 ∈ X has two different images a and b in Y. Therefore R₃ is not a function.',
          '(iii) R₃ = {(−5, a), (1, a), (3, b), (4, c), (1, b)}-இல் 1 ∈ X என்ற உறுப்பிற்கு a மற்றும் b என இரு வேறு நிழல் உருக்கள் உள்ளன. எனவே R₃ சார்பாகாது.',
          '(1, a) ∈ R₃ and (1, b) ∈ R₃ with a ≠ b ⇒ R₃ is not a function',
          '(1, a), (1, b) \\in R_3 \\text{ with } a \\neq b \\implies R_3 \\text{ is not a function}'
        ),
        step(
          'Understand Deeply — Notice in R₂ that both −5 and 1 map to b, which is completely allowed (many-to-one is a valid function). What is forbidden is an unmapped input (as in R₁) or one input splitting to two outputs (as in R₃).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — R₂-இல் −5 மற்றும் 1 ஆகிய இரண்டும் b-க்கு இணைவது அனுமதிக்கப்படும் (பலவற்றிற்கு ஒன்று என்பது சார்பே). ஆனால் உள்ளீடு விடுபடுவது (R₁) அல்லது ஒரு உள்ளீடு இரு வெளியீடுகளுக்குப் பிரிவது (R₃) சார்பாகாது.',
          'Many-to-one (R₂) is allowed; unmapped input (R₁) and one-to-many (R₃) are not',
          '\\text{Only } R_2 \\text{ satisfies: every } x \\in X \\text{ has a unique image in } Y'
        )
      ],
      answer: '(i) R₁ is not a function; (ii) R₂ is a function; (iii) R₃ is not a function.',
      answerTa: '(i) R₁ சார்பாகாது; (ii) R₂ ஒரு சார்பாகும்; (iii) R₃ சார்பாகாது.',
      answerLatex: '\\text{(i) } R_1 \\text{ is not a function; (ii) } R_2 \\text{ is a function; (iii) } R_3 \\text{ is not a function.}'
    },

    // Example 1.9
    {
      n: 9,
      ref: makeRef(13, 19, 14, 20),
      title: {
        en: 'Evaluating f(1), f(x + 1), and f(x) + f(1)',
        ta: 'f(1), f(x + 1), மற்றும் f(x) + f(1) மதிப்புகளைக் காணுதல்'
      },
      q: {
        en: 'Given f(x) = 2x − x², find (i) f(1) (ii) f(x + 1) (iii) f(x) + f(1).',
        ta: 'f(x) = 2x − x² எனக் கொடுக்கப்பட்டுள்ளது எனில், (i) f(1) (ii) f(x + 1) (iii) f(x) + f(1) ஆகியவற்றைக் காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Algebraic substitution into a quadratic polynomial and binomial expansion.'
      },
      steps: [
        step(
          'Quick Solution Plan: Substitute x = 1 for part (i), replace every x by (x + 1) and expand for part (ii), and add the expression for f(x) to the numerical value f(1) for part (iii).',
          'விரைவுத் தீர்வு: (i)-க்கு x = 1 எனவும், (ii)-க்கு x-க்குப் பதிலாக (x + 1) எனவும் பிரதியிட்டு சுருக்கவும்; (iii)-க்கு f(x) உடன் f(1)-இன் மதிப்பைக் கூட்டவும்.',
          'f(x) = 2x − x²',
          'f(x) = 2x - x^2'
        ),
        step(
          '(i) Substitute x = 1 into f(x) = 2x − x².',
          '(i) f(x) = 2x − x²-இல் x = 1 எனப் பிரதியிடுக.',
          'f(1) = 2(1) − (1)² = 2 − 1 = 1',
          'f(1) = 2(1) - (1)^2 = 2 - 1 = 1'
        ),
        step(
          '(ii) Replace x by (x + 1), expand (x + 1)² = x² + 2x + 1, and simplify carefully with the minus sign.',
          '(ii) x-க்குப் பதிலாக (x + 1) எனப் பிரதியிட்டு (x + 1)² = x² + 2x + 1 என விரித்து கழித்தல் குறியுடன் கவனமாகச் சுருக்குக.',
          'f(x + 1) = 2(x + 1) − (x + 1)² = 2x + 2 − (x² + 2x + 1) = −x² + 1',
          '\\begin{aligned} f(x + 1) &= 2(x + 1) - (x + 1)^2 \\\\ &= 2x + 2 - (x^2 + 2x + 1) \\\\ &= 2x + 2 - x^2 - 2x - 1 \\\\ &= -x^2 + 1 \\end{aligned}'
        ),
        step(
          '(iii) Add f(x) and f(1) directly using f(1) = 1 from part (i).',
          '(iii) பகுதி (i)-இலிருந்து f(1) = 1 என்பதைப் பயன்படுத்தி f(x) + f(1)-ஐக் காண்க.',
          'f(x) + f(1) = (2x − x²) + 1 = −x² + 2x + 1',
          'f(x) + f(1) = (2x - x^2) + 1 = -x^2 + 2x + 1'
        ),
        step(
          'Understand Deeply — Comparing (ii) and (iii) reveals a classic algebra trap: f(x + 1) = −x² + 1 whereas f(x) + f(1) = −x² + 2x + 1. In general, f(a + b) ≠ f(a) + f(b) — never distribute a function name over addition!',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (ii) மற்றும் (iii)-ஐ ஒப்பிடும்போது f(x + 1) ≠ f(x) + f(1) எனத் தெளிவாகிறது. பொதுவாக f(a + b) ≠ f(a) + f(b); எனவே சார்புக் குறியீட்டைக் கூட்டலின் மீது பங்கிடக் கூடாது.',
          'f(x + 1) ≠ f(x) + f(1); in general f(a + b) ≠ f(a) + f(b)',
          'f(x + 1) = -x^2 + 1 \\neq -x^2 + 2x + 1 = f(x) + f(1)'
        )
      ],
      answer: '(i) f(1) = 1; (ii) f(x + 1) = −x² + 1; (iii) f(x) + f(1) = −x² + 2x + 1.',
      answerTa: '(i) f(1) = 1; (ii) f(x + 1) = −x² + 1; (iii) f(x) + f(1) = −x² + 2x + 1.',
      answerLatex: '\\text{(i) } f(1) = 1, \\quad \\text{(ii) } f(x+1) = -x^2 + 1, \\quad \\text{(iii) } f(x) + f(1) = -x^2 + 2x + 1'
    },

    // Example 1.10
    {
      n: 10,
      ref: makeRef(15, 21, 16, 22),
      title: {
        en: 'Vertical Line Test on Four Given Graphs',
        ta: 'குத்துக்கோடு சோதனை மூலம் சார்பு வரைபடங்களைத் தீர்மானித்தல்'
      },
      q: {
        en: 'Using the vertical line test, determine which of the following curves represent a function: Fig. 1.18(a) a closed horizontal oval/loop cut by a vertical line at P and Q; Fig. 1.18(b) an upward-opening parabola cut at a single point P; Fig. 1.18(c) a leftward-opening curve cut at P and Q; Fig. 1.18(d) a triangular zigzag wave cut at a single point P.',
        ta: 'குத்துக்கோடு சோதனையைப் பயன்படுத்திப் பின்வரும் வரைபடங்களில் எவை சார்பினைக் குறிக்கும் எனத் தீர்மானிக்கவும்: படம் 1.18(i) ஒரு குத்துக்கோடு P, Q ஆகிய இரு புள்ளிகளில் வெட்டும் மூடிய நீள்வட்ட வளைவரை; படம் 1.18(ii) ஒரே ஒரு புள்ளி P-இல் வெட்டும் மேல்நோக்கிய பரவளையம்; படம் 1.18(iii) P, Q இரு புள்ளிகளில் வெட்டும் இடதுநோக்கிய வளைவரை; படம் 1.18(iv) ஒரே ஒரு புள்ளி P-இல் வெட்டும் முக்கோண அலை வளைவரை.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Applying the vertical line test geometrically to four standard curve shapes.'
      },
      steps: [
        step(
          'Quick Solution Plan: Recall the vertical line test — a graph represents a function if and only if every vertical line intersects the curve at most once. Check the number of intersection points for each of the four curves.',
          'விரைவுத் தீர்வு: குத்துக்கோடு சோதனையின்படி, எந்தவொரு குத்துக்கோடும் வளைவரையை அதிகபட்சமாக ஒரே ஒரு புள்ளியில் வெட்டினால் மட்டுமே அது சார்பாகும். நான்கு வரைபடங்களிலும் வெட்டுப் புள்ளிகளின் எண்ணிக்கையைச் சரிபார்க்கவும்.',
          'Vertical line meets curve at ≤ 1 point ⇒ Function; ≥ 2 points ⇒ Not a function',
          '\\text{Intersections with any vertical line } \\le 1 \\iff \\text{Function}'
        ),
        step(
          'Inspect Fig. 1.18(a) and Fig. 1.18(c): in both graphs, a vertical line intersects the curve at two distinct points P and Q, meaning one x-value has two y-values. Hence neither represents a function.',
          'படம் 1.18(i) மற்றும் படம் 1.18(iii)-ஐக் கவனிக்க: இரண்டிலும் ஒரு குத்துக்கோடு வளைவரையை P மற்றும் Q என இரு புள்ளிகளில் வெட்டுகிறது (ஒரு x-க்கு இரு y மதிப்புகள்). எனவே இவை சார்புகளைக் குறிக்காது.',
          'Fig. 1.18(a) and Fig. 1.18(c): vertical line cuts at 2 points (P, Q) ⇒ Not functions',
          '\\text{Fig. 1.18(a), (c): } 2 \\text{ intersections } (P, Q) \\implies \\text{Not a function}'
        ),
        step(
          'Inspect Fig. 1.18(b) (upward parabola) and Fig. 1.18(d) (triangular wave): every vertical line meets each curve in at most one point P. Hence both represent functions.',
          'படம் 1.18(ii) (மேல்நோக்கிய பரவளையம்) மற்றும் படம் 1.18(iv) (முக்கோண அலை)-ஐக் கவனிக்க: எந்தக் குத்துக்கோடும் வளைவரையை அதிகபட்சமாக ஒரே ஒரு புள்ளி P-இல் மட்டுமே வெட்டுகிறது. எனவே இவை சார்புகளைக் குறிக்கும்.',
          'Fig. 1.18(b) and Fig. 1.18(d): vertical line cuts at ≤ 1 point (P) ⇒ Functions',
          '\\text{Fig. 1.18(b), (d): } \\le 1 \\text{ intersection } (P) \\implies \\text{Function}'
        ),
        step(
          'Understand Deeply — A vertical line x = c fixes one input c. If it hits the curve at P(c, y₁) and Q(c, y₂) with y₁ ≠ y₂, that visually shows a single input producing two outputs, violating the definition of a function.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — x = c என்ற குத்துக்கோடு ஒரு குறிப்பிட்ட உள்ளீடு c-ஐக் குறிக்கும். அது P(c, y₁), Q(c, y₂) என இரு புள்ளிகளில் வெட்டினால், ஒரே உள்ளீட்டிற்கு இரு வெளியீடுகள் உள்ளன என்று பொருள்; இது சார்பின் வரையறைக்கு முரணானது.',
          'x = c hits (c, y₁) and (c, y₂) with y₁ ≠ y₂ ⇒ fails uniqueness',
          'x = c \\text{ meets } (c, y_1), (c, y_2) \\text{ with } y_1 \\neq y_2 \\implies \\text{Not a function}'
        )
      ],
      answer: 'Fig. 1.18(b) and Fig. 1.18(d) represent functions; Fig. 1.18(a) and Fig. 1.18(c) do not represent functions.',
      answerTa: 'படம் 1.18(ii) மற்றும் படம் 1.18(iv) சார்புகளைக் குறிக்கும்; படம் 1.18(i) மற்றும் படம் 1.18(iii) சார்புகளைக் குறிக்காது.',
      answerLatex: '\\begin{aligned} &\\text{Functions: Fig. 1.18(b) and Fig. 1.18(d)} \\\\ &\\text{Not functions: Fig. 1.18(a) and Fig. 1.18(c)} \\end{aligned}'
    },

    // Example 1.11
    {
      n: 11,
      ref: makeRef(16, 22, 17, 23),
      title: {
        en: 'Four Representations of a Linear Function',
        ta: 'ஒரு சார்பை நான்கு முறைகளில் குறித்தல்'
      },
      q: {
        en: 'Let A = {1, 2, 3, 4} and B = {2, 5, 8, 11, 14} be two sets. Let f : A → B be a function given by f(x) = 3x − 1. Represent this function (i) by arrow diagram (ii) in a table form (iii) as a set of ordered pairs (iv) in a graphical form.',
        ta: 'A = {1, 2, 3, 4} மற்றும் B = {2, 5, 8, 11, 14} என்பன இரு கணங்கள் என்க. f : A → B எனும் சார்பு f(x) = 3x − 1 எனக் கொடுக்கப்பட்டுள்ளது. இச்சார்பினைக் கொண்டு (i) அம்புக்குறிப் படம் (ii) அட்டவணை (iii) வரிசைச் சோடிகளின் கணம் (iv) வரைபடம் ஆகியவற்றைக் குறிக்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Computing four outputs of a linear rule and presenting them across all four standard representations.'
      },
      steps: [
        step(
          'Quick Solution Plan: Evaluate f(x) = 3x − 1 for each x ∈ A = {1, 2, 3, 4}, then express the resulting four input-output pairs as an arrow diagram, table, set of ordered pairs, and plotted points on the XY-plane.',
          'விரைவுத் தீர்வு: A = {1, 2, 3, 4}-இன் ஒவ்வொரு உறுப்பிற்கும் f(x) = 3x − 1 மதிப்பைக் கணக்கிட்டு, கிடைக்கும் நான்கு இணைகளையும் அம்புக்குறிப் படம், அட்டவணை, வரிசைச் சோடிகளின் கணம் மற்றும் XY-தளப் புள்ளிகளாகக் குறிக்கவும்.',
          'f(1) = 2, f(2) = 5, f(3) = 8, f(4) = 11',
          '\\begin{aligned} f(1) &= 3(1) - 1 = 2, & f(2) &= 3(2) - 1 = 5 \\\\ f(3) &= 3(3) - 1 = 8, & f(4) &= 3(4) - 1 = 11 \\end{aligned}'
        ),
        step(
          '(i) Arrow diagram: Draw two ovals A = {1, 2, 3, 4} and B = {2, 5, 8, 11, 14} with arrows 1 → 2, 2 → 5, 3 → 8, and 4 → 11 (element 14 in B receives no arrow).',
          '(i) அம்புக்குறிப் படம்: A = {1, 2, 3, 4} மற்றும் B = {2, 5, 8, 11, 14} என இரு வட்டங்களில் 1 → 2, 2 → 5, 3 → 8, 4 → 11 என அம்புக்குறிகள் வரைக (B-இல் உள்ள 14-க்கு அம்புக்குறி இல்லை).',
          'Arrow diagram: 1 → 2, 2 → 5, 3 → 8, 4 → 11 (14 ∈ B unmapped)',
          '1 \\mapsto 2, \\quad 2 \\mapsto 5, \\quad 3 \\mapsto 8, \\quad 4 \\mapsto 11 \\quad (14 \\in B \\text{ unmapped})'
        ),
        step(
          '(ii) Table form: Place the domain elements x in the top row and their images f(x) directly beneath them.',
          '(ii) அட்டவணை வடிவம்: முதல் வரிசையில் x மதிப்புகளையும், அதன் கீழ் வரிசையில் f(x) மதிப்புகளையும் அமைக்கவும்.',
          'x: 1, 2, 3, 4 | f(x): 2, 5, 8, 11',
          '\\begin{array}{c|cccc} x & 1 & 2 & 3 & 4 \\\\ \\hline f(x) & 2 & 5 & 8 & 11 \\end{array}'
        ),
        step(
          '(iii) Set of ordered pairs and (iv) Graphical form: Write the four pairs as a roster set and plot the four discrete points (1, 2), (2, 5), (3, 8), (4, 11) in the first quadrant of the XY-plane.',
          '(iii) வரிசைச் சோடிகளின் கணம் மற்றும் (iv) வரைபடம்: நான்கு இணைகளையும் வரிசைச் சோடிக் கணமாக எழுதி, XY-தளத்தில் (1, 2), (2, 5), (3, 8), (4, 11) ஆகிய நான்கு தனித்த புள்ளிகளைக் குறிக்கவும்.',
          'f = {(1, 2), (2, 5), (3, 8), (4, 11)}; Graph: plot points (1, 2), (2, 5), (3, 8), (4, 11)',
          'f = \\{(1, 2), (2, 5), (3, 8), (4, 11)\\}'
        ),
        step(
          'Understand Deeply — Because the domain A = {1, 2, 3, 4} is finite, the graph consists of 4 isolated points (not a continuous line joining them), even though all 4 points happen to lie along the line y = 3x − 1.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சார்பகம் A = {1, 2, 3, 4} முடிவுறு கணம் என்பதால், இச்சார்பின் வரைபடம் 4 தனித்த புள்ளிகள் மட்டுமே (இவற்றை இணைக்கும் தொடர்ச்சியான நேர்க்கோடு அல்ல); எனினும் அவை y = 3x − 1 என்ற கோட்டின் மேல் அமைகின்றன.',
          'Finite domain A ⇒ 4 discrete plotted points on y = 3x − 1',
          'A \\text{ finite} \\implies \\text{graph is the 4 discrete points } (1,2),(2,5),(3,8),(4,11)'
        )
      ],
      answer: '(i) Arrow diagram: 1 → 2, 2 → 5, 3 → 8, 4 → 11 (14 ∈ B unmapped); (ii) Table: (x, f(x)) = (1, 2), (2, 5), (3, 8), (4, 11); (iii) f = {(1, 2), (2, 5), (3, 8), (4, 11)}; (iv) Plot the points (1, 2), (2, 5), (3, 8), (4, 11) on the XY-plane.',
      answerTa: '(i) அம்புக்குறிப் படம்: 1 → 2, 2 → 5, 3 → 8, 4 → 11 (14-க்கு அம்புக்குறி இல்லை); (ii) அட்டவணை: x = 1, 2, 3, 4 → f(x) = 2, 5, 8, 11; (iii) f = {(1, 2), (2, 5), (3, 8), (4, 11)}; (iv) XY-தளத்தில் (1, 2), (2, 5), (3, 8), (4, 11) புள்ளிகளைக் குறிக்கவும்.',
      answerLatex: '\\begin{aligned} &f = \\{(1,2),(2,5),(3,8),(4,11)\\} \\\\ &\\begin{array}{c|cccc} x & 1 & 2 & 3 & 4 \\\\ \\hline f(x) & 2 & 5 & 8 & 11 \\end{array} \\end{aligned}'
    },

    // Example 1.12
    {
      n: 12,
      ref: makeRef(20, 26, 21, 27),
      title: {
        en: 'Horizontal Line Test for One-One Functions',
        ta: 'கிடைமட்டக்கோடு சோதனை மூலம் ஒன்றுக்கொன்றான சார்புகளைக் காணுதல்'
      },
      q: {
        en: 'Using the horizontal line test, determine which of the following functions are one-one: Fig. 1.35(a) a decreasing straight line cut by a horizontal line at one point P; Fig. 1.35(b) a U-shaped curve cut by a horizontal line at two points P and Q; Fig. 1.35(c) a strictly increasing S-shaped curve cut by a horizontal line at one point P.',
        ta: 'கிடைமட்டக்கோடு சோதனையைப் பயன்படுத்தி, கீழ்க்காணும் சார்புகளில் எவை ஒன்றுக்கொன்றானவை எனக் காண்க: படம் 1.35(i) கிடைமட்டக்கோடு ஒரே புள்ளி P-இல் வெட்டும் குறையும் நேர்க்கோடு; படம் 1.35(ii) கிடைமட்டக்கோடு P, Q இரு புள்ளிகளில் வெட்டும் U-வடிவ வளைவரை; படம் 1.35(iii) கிடைமட்டக்கோடு ஒரே புள்ளி P-இல் வெட்டும் கூடும் S-வடிவ வளைவரை.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Applying the horizontal line test geometrically to distinguish one-one from many-one graphs.'
      },
      steps: [
        step(
          'Quick Solution Plan: Recall the horizontal line test — a function graph is one-one (injective) if and only if every horizontal line intersects the curve at most once. Check each of the three graphs.',
          'விரைவுத் தீர்வு: கிடைமட்டக்கோடு சோதனையின்படி, எந்தவொரு கிடைமட்டக்கோடும் வளைவரையை அதிகபட்சமாக ஒரே ஒரு புள்ளியில் வெட்டினால் மட்டுமே அச்சார்பு ஒன்றுக்கொன்றானதாகும். மூன்று வரைபடங்களையும் சரிபார்க்கவும்.',
          'Horizontal line meets curve at ≤ 1 point ⇒ One-one; ≥ 2 points ⇒ Not one-one',
          '\\text{Intersections with any horizontal line } \\le 1 \\iff \\text{One-one function}'
        ),
        step(
          'Inspect Fig. 1.35(a) and Fig. 1.35(c): every horizontal line intersects each curve at only one point P. Thus distinct x-values always give distinct y-values, so both represent one-one functions.',
          'படம் 1.35(i) மற்றும் படம் 1.35(iii)-ஐக் கவனிக்க: ஒரு கிடைமட்டக்கோடு இவ்விரு வளைவரைகளையும் அதிகபட்சமாக ஒரே ஒரு புள்ளி P-இல் மட்டுமே வெட்டுகிறது. எனவே இவை ஒன்றுக்கொன்றான சார்புகளைக் குறிக்கும்.',
          'Fig. 1.35(a) and Fig. 1.35(c): horizontal line cuts at 1 point (P) ⇒ One-one',
          '\\text{Fig. 1.35(a), (c): } 1 \\text{ intersection } (P) \\implies \\text{One-one function}'
        ),
        step(
          'Inspect Fig. 1.35(b): a horizontal line intersects the U-shaped curve at two points P and Q, meaning two different inputs share the same output y. Hence it is not a one-one function.',
          'படம் 1.35(ii)-ஐக் கவனிக்க: ஒரு கிடைமட்டக்கோடு வளைவரையை P மற்றும் Q என இரு புள்ளிகளில் வெட்டுகிறது. இரு வெவ்வேறு x மதிப்புகளுக்கு ஒரே y மதிப்பு உள்ளதால் இது ஒன்றுக்கொன்றான சார்பு அல்ல.',
          'Fig. 1.35(b): horizontal line cuts at 2 points (P, Q) ⇒ Not one-one',
          '\\text{Fig. 1.35(b): } 2 \\text{ intersections } (P, Q) \\implies \\text{Not one-one}'
        ),
        step(
          'Understand Deeply — Contrast the two line tests: the Vertical Line Test checks whether a graph is a function at all (one output per input), while the Horizontal Line Test checks whether a function is one-one (at most one input per output).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இரு சோதனைகளையும் ஒப்பிடுக: குத்துக்கோடு சோதனை வரைபடம் ஒரு சார்பா என்பதைச் சோதிக்கும் (ஒரு உள்ளீட்டிற்கு ஒரு வெளியீடு); கிடைமட்டக்கோடு சோதனை அச்சார்பு ஒன்றுக்கொன்றானதா என்பதைச் சோதிக்கும் (ஒரு வெளியீட்டிற்கு அதிகபட்சம் ஒரு உள்ளீடு).',
          'Vertical test → is it a function?; Horizontal test → is it one-one?',
          'y = k \\text{ meets } (x_1, k), (x_2, k) \\text{ with } x_1 \\neq x_2 \\implies \\text{Many-one}'
        )
      ],
      answer: 'Fig. 1.35(a) and Fig. 1.35(c) represent one-one functions; Fig. 1.35(b) does not represent a one-one function.',
      answerTa: 'படம் 1.35(i) மற்றும் படம் 1.35(iii) ஒன்றுக்கொன்றான சார்புகளைக் குறிக்கும்; படம் 1.35(ii) ஒன்றுக்கொன்றான சார்பு அல்ல.',
      answerLatex: '\\begin{aligned} &\\text{One-one: Fig. 1.35(a) and Fig. 1.35(c)} \\\\ &\\text{Not one-one: Fig. 1.35(b)} \\end{aligned}'
    },

    // Example 1.13
    {
      n: 13,
      ref: makeRef(21, 27, 22, 28),
      title: {
        en: 'Showing a Finite Function Is One-One but Not Onto',
        ta: 'சார்பு ஒன்றுக்கொன்றானது ஆனால் மேல்சார்பு இல்லை என நிறுவுதல்'
      },
      q: {
        en: 'Let A = {1, 2, 3}, B = {4, 5, 6, 7} and f = {(1, 4), (2, 5), (3, 6)} be a function from A to B. Show that f is one-one but not an onto function.',
        ta: 'A = {1, 2, 3}, B = {4, 5, 6, 7} மற்றும் f = {(1, 4), (2, 5), (3, 6)} ஆனது A-லிருந்து B-க்கான சார்பு ஆகும். f ஆனது ஒன்றுக்கு ஒன்றான சார்பு ஆனால் மேல்சார்பு இல்லை எனக் காட்டுக.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Direct verification of distinct images for injectivity and an unmapped co-domain element for non-surjectivity.'
      },
      steps: [
        step(
          'Quick Solution Plan: Verify that distinct elements of A map to distinct elements of B (proving one-one), then find at least one element of B that has no pre-image in A (proving not onto).',
          'விரைவுத் தீர்வு: A-இன் வெவ்வேறு உறுப்புகளுக்கு B-இல் வெவ்வேறு நிழல் உருக்கள் உள்ளன எனக் காட்டி ஒன்றுக்கொன்றானதை நிறுவி, B-இல் முன் உரு இல்லாத ஒரு உறுப்பைக் காட்டி மேல்சார்பு இல்லை என நிரூபிக்கவும்.',
          'f(1) = 4, f(2) = 5, f(3) = 6; Range(f) = {4, 5, 6}',
          'f(1) = 4, \\quad f(2) = 5, \\quad f(3) = 6, \\quad \\text{Range}(f) = \\{4, 5, 6\\}'
        ),
        step(
          'Check one-one: The three distinct elements 1, 2, 3 in A have three distinct images 4, 5, 6 in B. No two inputs share the same image, so f is a one-one function.',
          'ஒன்றுக்கொன்றானதா எனச் சரிபார்க்க: A-இன் வெவ்வேறு உறுப்புகள் 1, 2, 3-க்கு B-இல் 4, 5, 6 என வெவ்வேறு நிழல் உருக்கள் உள்ளன. எனவே f ஒன்றுக்கு ஒன்றான சார்பு ஆகும்.',
          '1 ≠ 2 ≠ 3 ⇒ f(1) ≠ f(2) ≠ f(3) ⇒ f is one-one',
          'f(1) = 4, \\; f(2) = 5, \\; f(3) = 6 \\text{ are all distinct} \\implies f \\text{ is one-one}'
        ),
        step(
          'Check onto: The co-domain is B = {4, 5, 6, 7}, whereas Range(f) = {4, 5, 6}. The element 7 ∈ B has no pre-image in A, so Range(f) ≠ B. Therefore f is not onto.',
          'மேல்சார்பா எனச் சரிபார்க்க: துணைச்சார்பகம் B = {4, 5, 6, 7}, ஆனால் வீச்சகம் = {4, 5, 6}. 7 ∈ B-க்கு A-இல் முன் உரு இல்லை என்பதால் வீச்சகம் ≠ B. எனவே f மேல்சார்பு இல்லை.',
          '7 ∈ B has no pre-image in A ⇒ Range(f) ≠ B ⇒ f is not onto',
          '7 \\in B \\text{ has no pre-image in } A \\implies \\text{Range}(f) = \\{4,5,6\\} \\neq B \\implies f \\text{ is not onto}'
        ),
        step(
          'Understand Deeply — Whenever n(A) < n(B) for finite sets (here 3 < 4), no function from A to B can EVER be onto, because 3 inputs can hit at most 3 distinct elements of B, leaving at least one element of B uncovered.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — முடிவுறு கணங்களில் n(A) < n(B) எனில் (இங்கு 3 < 4), A-லிருந்து B-க்கு எந்தச் சார்பும் மேல்சார்பாக இருக்க முடியாது; ஏனெனில் 3 உறுப்புகள் அதிகபட்சம் B-இன் 3 உறுப்புகளை மட்டுமே அடைய முடியும்.',
          'n(A) = 3 < 4 = n(B) ⇒ onto is impossible',
          'n(A) = 3 < 4 = n(B) \\implies \\text{no onto function } A \\to B \\text{ exists}'
        )
      ],
      answer: 'f is one-one (distinct elements of A have distinct images 4, 5, 6) but not onto (7 ∈ B has no pre-image in A).',
      answerTa: 'f ஒன்றுக்கு ஒன்றான சார்பு (வெவ்வேறு உறுப்புகளுக்கு வெவ்வேறு நிழல் உருக்கள் 4, 5, 6 உள்ளன), ஆனால் மேல்சார்பு இல்லை (7 ∈ B-க்கு முன் உரு இல்லை).',
      answerLatex: 'f \\text{ is one-one, but not onto (since } 7 \\in B \\text{ has no pre-image in } A\\text{).}'
    },

    // Example 1.14
    {
      n: 14,
      ref: makeRef(21, 27, 22, 28),
      title: {
        en: 'Finding the Co-domain B of an Onto Function',
        ta: 'மேல்சார்பின் துணைச்சார்பகம் B-ஐக் காணுதல்'
      },
      q: {
        en: 'If A = {−2, −1, 0, 1, 2} and f : A → B is an onto function defined by f(x) = x² + x + 1, then find B.',
        ta: 'A = {−2, −1, 0, 1, 2} மற்றும் f : A → B என்ற சார்பானது f(x) = x² + x + 1 எனும் மேல்சார்பு எனில், B-ஐக் காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Evaluating a quadratic function on 5 domain values and using the definition of onto (B = Range of f).'
      },
      steps: [
        step(
          'Quick Solution Plan: Since f : A → B is given to be an onto function, its co-domain B must equal its range. Evaluate f(x) = x² + x + 1 for every x ∈ A and collect all distinct values.',
          'விரைவுத் தீர்வு: f : A → B மேல்சார்பு என்பதால், துணைச்சார்பகம் B = f-இன் வீச்சகம் ஆகும். A-இன் ஒவ்வொரு உறுப்பிற்கும் f(x) = x² + x + 1 மதிப்பைக் கணக்கிட்டு வெவ்வேறு மதிப்புகளைத் தொகுக்கவும்.',
          'f is onto ⇒ B = Range(f) = {f(x) | x ∈ A}',
          'f \\text{ is onto} \\implies B = \\text{Range}(f) = \\{f(x) \\mid x \\in A\\}'
        ),
        step(
          'Compute f(x) = x² + x + 1 for each element of A = {−2, −1, 0, 1, 2}.',
          'A = {−2, −1, 0, 1, 2}-இன் ஒவ்வொரு உறுப்பிற்கும் f(x) = x² + x + 1 மதிப்பைக் கணக்கிடுக.',
          'f(−2) = 3, f(−1) = 1, f(0) = 1, f(1) = 3, f(2) = 7',
          '\\begin{aligned} f(-2) &= (-2)^2 + (-2) + 1 = 4 - 2 + 1 = 3 \\\\ f(-1) &= (-1)^2 + (-1) + 1 = 1 - 1 + 1 = 1 \\\\ f(0) &= 0^2 + 0 + 1 = 1 \\\\ f(1) &= 1^2 + 1 + 1 = 3 \\\\ f(2) &= 2^2 + 2 + 1 = 7 \\end{aligned}'
        ),
        step(
          'Collect the distinct outputs without repetition to form the range, which equals B because f is onto.',
          'திரும்ப வரும் மதிப்புகளை ஒருமுறை மட்டும் எழுதி வீச்சகத்தை அமைக்கவும்; f மேல்சார்பு என்பதால் அதுவே B ஆகும்.',
          'B = Range(f) = {1, 3, 7}',
          'B = \\text{Range}(f) = \\{1, 3, 7\\}'
        ),
        step(
          'Understand Deeply — Notice that f(−1) = f(0) = 1 and f(−2) = f(1) = 3, so f is many-one yet still onto B = {1, 3, 7}. Onto only requires every element of B to be hit at least once, not exclusively once.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — f(−1) = f(0) = 1 மற்றும் f(−2) = f(1) = 3 எனப் பல உறுப்புகள் ஒரே நிழல் உருவைப் பெற்றாலும், B = {1, 3, 7}-இன் ஒவ்வொரு உறுப்பும் குறைந்தது ஒருமுறை இணைக்கப்படுவதால் f மேல்சார்பு ஆகும்.',
          'f(−1) = f(0) = 1 and f(−2) = f(1) = 3 ⇒ many-one and onto',
          'f(-1) = f(0) = 1, \\; f(-2) = f(1) = 3 \\implies f \\text{ is many-one and onto}'
        )
      ],
      answer: 'B = {1, 3, 7}',
      answerTa: 'B = {1, 3, 7}',
      answerLatex: 'B = \\{1, 3, 7\\}'
    },

    // Example 1.15
    {
      n: 15,
      ref: makeRef(21, 27, 22, 28),
      title: {
        en: 'Images, Pre-images, and Type of a Linear Function on N',
        ta: 'நிழல் உருக்கள், முன் உருக்கள் மற்றும் சார்பின் வகையைக் காணுதல்'
      },
      q: {
        en: 'Let f be a function f : N → N be defined by f(x) = 3x + 2, x ∈ N. (i) Find the images of 1, 2, 3. (ii) Find the pre-images of 29, 53. (iii) Identify the type of function.',
        ta: 'f : N → N என்ற சார்பானது f(x) = 3x + 2, x ∈ N என வரையறுக்கப்பட்டால், (i) 1, 2, 3-யின் நிழல் உருக்களைக் காண்க. (ii) 29 மற்றும் 53-யின் முன் உருக்களைக் காண்க. (iii) சார்பின் வகையைக் காண்க.'
      },
      difficulty: {
        level: 'medium',
        basis: 'Combines forward evaluation, inverse solving for pre-images, and classifying injectivity/surjectivity on an infinite domain N.'
      },
      steps: [
        step(
          'Quick Solution Plan: Evaluate f(x) directly for images in (i), solve f(x) = y for x to find pre-images in (ii), and check both one-one and onto on N = {1, 2, 3, ...} for (iii).',
          'விரைவுத் தீர்வு: (i)-இல் நேரடியாக f(x) மதிப்புகளையும், (ii)-இல் f(x) = y எனச் சமன்படுத்தி x மதிப்புகளையும் கண்டு, (iii)-இல் N = {1, 2, 3, ...} மீது ஒன்றுக்கொன்றானதா மற்றும் மேல்சார்பா என ஆராயவும்.',
          'f : N → N, f(x) = 3x + 2',
          'f : \\mathbb{N} \\to \\mathbb{N}, \\quad f(x) = 3x + 2'
        ),
        step(
          '(i) Substitute x = 1, 2, 3 into f(x) = 3x + 2 to find their images.',
          '(i) f(x) = 3x + 2-இல் x = 1, 2, 3 எனப் பிரதியிட்டு நிழல் உருக்களைக் காண்க.',
          'f(1) = 5, f(2) = 8, f(3) = 11',
          '\\begin{aligned} f(1) &= 3(1) + 2 = 5 \\\\ f(2) &= 3(2) + 2 = 8 \\\\ f(3) &= 3(3) + 2 = 11 \\end{aligned}'
        ),
        step(
          '(ii) To find the pre-image of 29, solve 3x + 2 = 29; for the pre-image of 53, solve 3x + 2 = 53.',
          '(ii) 29-இன் முன் உருவிற்கு 3x + 2 = 29 எனவும், 53-இன் முன் உருவிற்கு 3x + 2 = 53 எனவும் தீர்க்கவும்.',
          '3x + 2 = 29 ⇒ x = 9; 3x + 2 = 53 ⇒ x = 17',
          '\\begin{aligned} 3x + 2 = 29 &\\implies 3x = 27 \\implies x = 9 \\\\ 3x + 2 = 53 &\\implies 3x = 51 \\implies x = 17 \\end{aligned}'
        ),
        step(
          '(iii) For any x₁, x₂ ∈ N, f(x₁) = f(x₂) ⇒ 3x₁ + 2 = 3x₂ + 2 ⇒ x₁ = x₂, so f is one-one. However, Range(f) = {5, 8, 11, 14, ...} is a proper subset of the co-domain N (for example, 1, 2, 3, 4, 6 ∈ N have no pre-image in N). Thus f is not onto, i.e., f is an into function.',
          '(iii) f(x₁) = f(x₂) ⇒ 3x₁ + 2 = 3x₂ + 2 ⇒ x₁ = x₂ என்பதால் f ஒன்றுக்கு ஒன்றான சார்பு. ஆனால் வீச்சகம் {5, 8, 11, 14, ...} என்பது துணைச்சார்பகம் N-இன் தகு உட்கணம் (1, 2, 3, 4 போன்றவற்றிற்கு முன் உரு இல்லை). எனவே f மேல்சார்பு அல்ல, அதாவது உட்சார்பு ஆகும்.',
          'f is one-one; Range(f) = {5, 8, 11, ...} ⊂ N ⇒ f is into (not onto)',
          '\\begin{aligned} f(x_1) = f(x_2) &\\implies 3x_1 + 2 = 3x_2 + 2 \\implies x_1 = x_2 \\quad (\\text{one-one}) \\\\ \\text{Range}(f) &= \\{5, 8, 11, 14, \\dots\\} \\subsetneq \\mathbb{N} \\quad (\\text{into / not onto}) \\end{aligned}'
        ),
        step(
          'Understand Deeply — Changing the domain and co-domain can change the type of a function! The very same rule f(x) = 3x + 2 is one-one and into on N → N, but would be a bijection (one-one and onto) on R → R because (y − 2)/3 is always a real number, though not always a natural number.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — சார்பகம் மற்றும் துணைச்சார்பகம் மாறினால் சார்பின் வகையும் மாறும்! இதே f(x) = 3x + 2 என்பது N → N-இல் ஒன்றுக்கொன்றான உட்சார்பு, ஆனால் R → R-இல் இருபுறச் சார்பாகும்; ஏனெனில் (y − 2)/3 எப்போதும் மெய் எண் ஆனால் எப்போதும் இயல் எண் அல்ல.',
          'x = (y − 2)/3 ∈ N only when y = 5, 8, 11, ...',
          'x = \\dfrac{y - 2}{3} \\in \\mathbb{N} \\text{ only for } y \\in \\{5, 8, 11, 14, \\dots\\}'
        )
      ],
      answer: '(i) Images of 1, 2, 3 are 5, 8, 11 respectively; (ii) Pre-images of 29 and 53 are 9 and 17 respectively; (iii) f is a one-one and into function.',
      answerTa: '(i) 1, 2, 3-இன் நிழல் உருக்கள் முறையே 5, 8, 11; (ii) 29 மற்றும் 53-இன் முன் உருக்கள் முறையே 9 மற்றும் 17; (iii) f ஒன்றுக்கு ஒன்றான மற்றும் உட்சார்பு ஆகும்.',
      answerLatex: '\\begin{aligned} &\\text{(i) } 5, 8, 11 \\quad \\text{(ii) } 9, 17 \\\\ &\\text{(iii) } f \\text{ is a one-one and into function.} \\end{aligned}'
    },

    // Example 1.16
    {
      n: 16,
      ref: makeRef(22, 28, 23, 29),
      title: {
        en: 'Forensic Height Model Using a Linear One-One Function',
        ta: 'தடயவியல் உயரக் கணக்கீடு — ஒன்றுக்கொன்றான நேரியல் சார்பு'
      },
      q: {
        en: 'Forensic scientists can determine the height (in cm) of a person based on the length of the thigh bone. They usually do so using the function h(b) = 2.47b + 54.10 where b is the length of the thigh bone. (i) Verify the function h is one-one or not. (ii) Also find the height of a person if the length of his thigh bone is 50 cm. (iii) Find the length of the thigh bone if the height of a person is 147.96 cm.',
        ta: 'தடயவியல் விஞ்ஞானிகள், தொடை எலும்புகளைக் கொண்டு ஒருவருடைய உயரத்தை (செ.மீட்டரில்) கணக்கிடுகிறார்கள். அவர்கள் பொதுவாக h(b) = 2.47b + 54.10 என்ற சார்பை இதற்குப் பயன்படுத்துகிறார்கள். இங்கு b ஆனது தொடை எலும்பின் நீளமாகும். (i) h ஆனது ஒன்றுக்கு ஒன்றானதா எனச் சரிபார்க்க. (ii) தொடை எலும்பின் நீளம் 50 செ.மீ எனில், அந்த நபரின் உயரத்தைக் காண்க. (iii) நபரின் உயரம் 147.96 செ.மீ எனில், அவர் தொடை எலும்பின் நீளத்தைக் காண்க.'
      },
      difficulty: {
        level: 'medium',
        basis: 'Real-world linear model requiring algebraic proof of injectivity and decimal arithmetic for forward and inverse queries.'
      },
      steps: [
        step(
          'Quick Solution Plan: Prove h is one-one by assuming h(b₁) = h(b₂) and deducing b₁ = b₂; substitute b = 50 for (ii); and solve 2.47b + 54.10 = 147.96 for b in (iii).',
          'விரைவுத் தீர்வு: h(b₁) = h(b₂) எனக் கொண்டு b₁ = b₂ என நிறுவி (i)-ஐயும், b = 50 எனப் பிரதியிட்டு (ii)-ஐயும், 2.47b + 54.10 = 147.96-ஐத் தீர்த்து (iii)-ஐயும் காணவும்.',
          'h(b) = 2.47b + 54.10',
          'h(b) = 2.47b + 54.10'
        ),
        step(
          '(i) Assume h(b₁) = h(b₂). Subtract 54.10 from both sides and divide by 2.47 to get b₁ = b₂. Hence h is a one-one function.',
          '(i) h(b₁) = h(b₂) என்க. இருபுறமும் 54.10-ஐக் கழித்து 2.47-ஆல் வகுத்தால் b₁ = b₂ கிடைக்கும். எனவே h ஒன்றுக்கு ஒன்றான சார்பு ஆகும்.',
          '2.47b₁ + 54.10 = 2.47b₂ + 54.10 ⇒ 2.47b₁ = 2.47b₂ ⇒ b₁ = b₂',
          '\\begin{aligned} h(b_1) &= h(b_2) \\\\ 2.47b_1 + 54.10 &= 2.47b_2 + 54.10 \\\\ 2.47b_1 &= 2.47b_2 \\\\ \\implies b_1 &= b_2 \\quad (\\therefore h \\text{ is one-one}) \\end{aligned}'
        ),
        step(
          '(ii) Substitute b = 50 cm into h(b) = 2.47b + 54.10.',
          '(ii) b = 50 செ.மீ என h(b)-இல் பிரதியிடுக.',
          'h(50) = 2.47(50) + 54.10 = 123.50 + 54.10 = 177.6 cm',
          'h(50) = 2.47(50) + 54.10 = 123.50 + 54.10 = 177.6\\text{ cm}'
        ),
        step(
          '(iii) Set h(b) = 147.96 and solve for b.',
          '(iii) h(b) = 147.96 என வைத்து b-இன் மதிப்பைக் காண்க.',
          '2.47b + 54.10 = 147.96 ⇒ 2.47b = 93.86 ⇒ b = 93.86 / 2.47 = 38 cm',
          '\\begin{aligned} 2.47b + 54.10 &= 147.96 \\\\ 2.47b &= 147.96 - 54.10 = 93.86 \\\\ b &= \\dfrac{93.86}{2.47} = 38\\text{ cm} \\end{aligned}'
        ),
        step(
          'Understand Deeply — Why does injectivity (one-one) matter in forensic science? Because h is one-one, each height corresponds to a single unique thigh-bone length (and vice versa), making inverse estimation in part (iii) unambiguous.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — தடயவியலில் ஒன்றுக்கொன்றான தன்மை ஏன் முக்கியம்? h ஒன்றுக்கொன்றான சார்பாக இருப்பதால் ஒவ்வொரு உயரத்திற்கும் ஒரே ஒரு தொடை எலும்பு நீளம் மட்டுமே பொருந்தும்; இதனால் பகுதி (iii)-இல் எதிர் கணக்கீடு துல்லியமாகிறது.',
          'h(b) = mb + c with m = 2.47 ≠ 0 is always one-one',
          'h(b) = 2.47b + 54.10 \\text{ has slope } 2.47 \\neq 0 \\implies \\text{strictly increasing and one-one}'
        )
      ],
      answer: '(i) h is a one-one function; (ii) Height = 177.6 cm; (iii) Length of the thigh bone = 38 cm.',
      answerTa: '(i) h ஒன்றுக்கு ஒன்றான சார்பு ஆகும்; (ii) உயரம் = 177.6 செ.மீ; (iii) தொடை எலும்பின் நீளம் = 38 செ.மீ.',
      answerLatex: '\\text{(i) } h \\text{ is one-one;} \\quad \\text{(ii) } 177.6\\text{ cm;} \\quad \\text{(iii) } 38\\text{ cm}'
    },

    // Example 1.17
    {
      n: 17,
      ref: makeRef(23, 29, 25, 31),
      title: {
        en: 'Finding Unknown Coordinates of Ordered Pairs in a Linear Function',
        ta: 'நேரியல் சார்பின் வரிசைச் சோடிகளில் உள்ள a, b மதிப்புகளைக் காணுதல்'
      },
      q: {
        en: 'Let f be a function from R to R defined by f(x) = 3x − 5. Find the values of a and b given that (a, 4) and (1, b) belong to f.',
        ta: 'f ஆனது R-லிருந்து R-க்கு ஆன சார்பு. மேலும் அது f(x) = 3x − 5 என வரையறுக்கப்படுகிறது. (a, 4) மற்றும் (1, b) என்பன f-இன் உறுப்புகள் எனில், a மற்றும் b-யின் மதிப்புகளைக் காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Translating ordered-pair membership (x, y) ∈ f into f(x) = y and solving simple linear equations.'
      },
      steps: [
        step(
          'Quick Solution Plan: Since (x, y) ∈ f means f(x) = y, turn (a, 4) ∈ f into f(a) = 4 to solve for a, and turn (1, b) ∈ f into f(1) = b to compute b.',
          'விரைவுத் தீர்வு: (x, y) ∈ f என்றால் f(x) = y என்று பொருள். எனவே (a, 4)-இலிருந்து f(a) = 4 எனக் கொண்டு a-ஐயும், (1, b)-இலிருந்து f(1) = b எனக் கொண்டு b-ஐயும் காணவும்.',
          'f = {(x, 3x − 5) | x ∈ R}',
          'f = \\{(x, 3x - 5) \\mid x \\in \\mathbb{R}\\}'
        ),
        step(
          'Use (a, 4) ∈ f: the image of a is 4, so f(a) = 4. Substitute x = a into f(x) = 3x − 5 and solve for a.',
          '(a, 4) ∈ f என்பதால் a-இன் நிழல் உரு 4 ஆகும்; அதாவது f(a) = 4. இதிலிருந்து a-ஐக் காண்க.',
          'f(a) = 4 ⇒ 3a − 5 = 4 ⇒ 3a = 9 ⇒ a = 3',
          '\\begin{aligned} f(a) = 4 &\\implies 3a - 5 = 4 \\\\ &\\implies 3a = 9 \\\\ &\\implies a = 3 \\end{aligned}'
        ),
        step(
          'Use (1, b) ∈ f: the image of 1 is b, so f(1) = b. Substitute x = 1 into f(x) = 3x − 5.',
          '(1, b) ∈ f என்பதால் 1-இன் நிழல் உரு b ஆகும்; அதாவது f(1) = b. இதிலிருந்து b-ஐக் காண்க.',
          'b = f(1) = 3(1) − 5 = 3 − 5 = −2',
          'b = f(1) = 3(1) - 5 = 3 - 5 = -2'
        ),
        step(
          'Understand Deeply — In an ordered pair (x, y) belonging to a function f, the first entry is always the input (pre-image) and the second entry is the output (image). Finding a was an inverse question (given output 4), whereas finding b was a direct evaluation (given input 1).',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — (x, y) ∈ f என்ற வரிசைச் சோடியில் முதல் உறுப்பு உள்ளீடு (முன் உரு), இரண்டாம் உறுப்பு வெளியீடு (நிழல் உரு). a காண்பது வெளியீட்டிலிருந்து உள்ளீட்டைக் காணும் எதிர் கணக்கு; b காண்பது நேரடிப் பிரதியிடல்.',
          'Check: f(3) = 3(3) − 5 = 4 and f(1) = 3(1) − 5 = −2',
          '\\text{Check: } f(3) = 3(3) - 5 = 4, \\quad f(1) = 3(1) - 5 = -2'
        )
      ],
      answer: 'a = 3 and b = −2',
      answerTa: 'a = 3 மற்றும் b = −2',
      answerLatex: 'a = 3, \\quad b = -2'
    },

    // Example 1.18
    {
      n: 18,
      ref: makeRef(24, 30, 25, 31),
      title: {
        en: 'Evaluating a Three-Piece Piecewise Function',
        ta: 'மூன்று இடைவெளிகளில் வரையறுக்கப்பட்ட சார்பின் மதிப்புகளைக் காணுதல்'
      },
      q: {
        en: 'If the function f : R → R is defined by f(x) = 2x + 7 for x < −2; f(x) = x² − 2 for −2 ≤ x < 3; and f(x) = 3x − 2 for x ≥ 3, then find the values of (i) f(4), (ii) f(−2), (iii) f(4) + 2f(1), and (iv) [f(1) − 3f(4)] / f(−3).',
        ta: 'சார்பு f : R → R ஆனது x < −2 எனில் f(x) = 2x + 7; −2 ≤ x < 3 எனில் f(x) = x² − 2; x ≥ 3 எனில் f(x) = 3x − 2 என வரையறுக்கப்பட்டால், (i) f(4), (ii) f(−2), (iii) f(4) + 2f(1), (iv) [f(1) − 3f(4)] / f(−3) ஆகியவற்றின் மதிப்புகளைக் காண்க.'
      },
      difficulty: {
        level: 'medium',
        basis: 'Requires selecting the correct branch at boundary points (x = −2) and combining multiple branch evaluations in a fraction.'
      },
      steps: [
        step(
          'Quick Solution Plan: Partition the real line into three intervals — Interval I: x < −2 (use 2x + 7), Interval II: −2 ≤ x < 3 (use x² − 2), Interval III: x ≥ 3 (use 3x − 2). For each input, locate its interval first, then evaluate.',
          'விரைவுத் தீர்வு: மெய் எண் கோட்டை மூன்று இடைவெளிகளாகப் பிரித்துக் கொள்க — I: x < −2 (2x + 7), II: −2 ≤ x < 3 (x² − 2), III: x ≥ 3 (3x − 2). ஒவ்வொரு x மதிப்பும் எந்த இடைவெளியில் உள்ளது எனக் கண்டு அந்தச் சூத்திரத்தைப் பயன்படுத்தவும்.',
          'f(x) = { 2x + 7 (x < −2); x² − 2 (−2 ≤ x < 3); 3x − 2 (x ≥ 3) }',
          'f(x) = \\begin{cases} 2x + 7, & x < -2 \\\\ x^2 - 2, & -2 \\le x < 3 \\\\ 3x - 2, & x \\ge 3 \\end{cases}'
        ),
        step(
          '(i) Since x = 4 ≥ 3, it lies in Interval III, so use f(x) = 3x − 2. (ii) Since −2 ≤ −2 < 3, x = −2 lies in Interval II (not Interval I, because I has strict < −2), so use f(x) = x² − 2.',
          '(i) x = 4 ≥ 3 என்பதால் இது மூன்றாம் இடைவெளியில் உள்ளது; f(x) = 3x − 2 பயன்படுத்துக. (ii) −2 ≤ −2 < 3 என்பதால் x = −2 இரண்டாம் இடைவெளியில் உள்ளது; f(x) = x² − 2 பயன்படுத்துக.',
          'f(4) = 3(4) − 2 = 10; f(−2) = (−2)² − 2 = 4 − 2 = 2',
          '\\begin{aligned} \\text{(i) } &x = 4 \\ge 3 \\implies f(4) = 3(4) - 2 = 10 \\\\ \\text{(ii) } &-2 \\le -2 < 3 \\implies f(-2) = (-2)^2 - 2 = 4 - 2 = 2 \\end{aligned}'
        ),
        step(
          '(iii) For f(1), x = 1 lies in Interval II (−2 ≤ 1 < 3), so f(1) = 1² − 2 = −1. Combine with f(4) = 10.',
          '(iii) x = 1 இரண்டாம் இடைவெளியில் (−2 ≤ 1 < 3) உள்ளதால் f(1) = 1² − 2 = −1. இதனுடன் f(4) = 10-ஐப் பிரதியிடுக.',
          'f(1) = 1² − 2 = −1; f(4) + 2f(1) = 10 + 2(−1) = 8',
          '\\begin{aligned} f(1) &= 1^2 - 2 = -1 \\\\ f(4) + 2f(1) &= 10 + 2(-1) = 10 - 2 = 8 \\end{aligned}'
        ),
        step(
          '(iv) For f(−3), x = −3 < −2 lies in Interval I, so f(−3) = 2(−3) + 7 = 1. Substitute f(1) = −1, f(4) = 10, and f(−3) = 1 into the fraction.',
          '(iv) x = −3 < −2 முதல் இடைவெளியில் உள்ளதால் f(−3) = 2(−3) + 7 = 1. f(1) = −1, f(4) = 10, f(−3) = 1 ஆகியவற்றைப் பின்னத்தில் பிரதியிடுக.',
          'f(−3) = 2(−3) + 7 = 1; [f(1) − 3f(4)] / f(−3) = [−1 − 3(10)] / 1 = −31',
          '\\begin{aligned} f(-3) &= 2(-3) + 7 = -6 + 7 = 1 \\\\ \\dfrac{f(1) - 3f(4)}{f(-3)} &= \\dfrac{-1 - 3(10)}{1} = \\dfrac{-1 - 30}{1} = -31 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Boundary points like x = −2 and x = 3 are the most common source of exam mistakes in piecewise functions. Always check which branch carries the inclusive sign (≤ or ≥): here x = −2 belongs strictly to the middle branch, and x = 3 belongs to the third branch.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — துண்டுச் சார்புகளில் x = −2, x = 3 போன்ற எல்லைப் புள்ளிகளில் ≤ அல்லது ≥ குறியீடு எந்தப் பிரிவில் உள்ளது என்பதைக் கவனமாகப் பார்க்க வேண்டும்: இங்கு x = −2 நடுப் பிரிவிலும், x = 3 மூன்றாம் பிரிவிலும் அடங்கும்.',
          'x = −2 → branch II (−2 ≤ x < 3); x = 3 → branch III (x ≥ 3)',
          '-2 \\in [-2, 3), \\quad 3 \\in [3, \\infty)'
        )
      ],
      answer: '(i) f(4) = 10; (ii) f(−2) = 2; (iii) f(4) + 2f(1) = 8; (iv) [f(1) − 3f(4)] / f(−3) = −31.',
      answerTa: '(i) f(4) = 10; (ii) f(−2) = 2; (iii) f(4) + 2f(1) = 8; (iv) [f(1) − 3f(4)] / f(−3) = −31.',
      answerLatex: '\\text{(i) } 10, \\quad \\text{(ii) } 2, \\quad \\text{(iii) } 8, \\quad \\text{(iv) } -31'
    },

    // Example 1.19
    {
      n: 19,
      ref: makeRef(26, 32, 28, 34),
      title: {
        en: 'Computing Two-Function Compositions f ∘ g and g ∘ f',
        ta: 'இரு சார்புகளின் சேர்ப்புகள் f ∘ g மற்றும் g ∘ f காணுதல்'
      },
      q: {
        en: 'Find f ∘ g and g ∘ f when f(x) = 2x + 1 and g(x) = x² − 2.',
        ta: 'f(x) = 2x + 1 மற்றும் g(x) = x² − 2 எனில், f ∘ g மற்றும் g ∘ f-ஐக் காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Direct substitution for function composition with one linear and one quadratic function.'
      },
      steps: [
        step(
          'Quick Solution Plan: Apply the definition (f ∘ g)(x) = f(g(x)) by substituting g(x) into f, and (g ∘ f)(x) = g(f(x)) by substituting f(x) into g, then simplify both polynomials.',
          'விரைவுத் தீர்வு: (f ∘ g)(x) = f(g(x)) என்பதில் g(x)-ஐ f-இலும், (g ∘ f)(x) = g(f(x)) என்பதில் f(x)-ஐ g-இலும் பிரதியிட்டு இரு பல்லுறுப்புக்கோவைகளையும் சுருக்கவும்.',
          'f(x) = 2x + 1, g(x) = x² − 2',
          'f(x) = 2x + 1, \\quad g(x) = x^2 - 2'
        ),
        step(
          'Compute (f ∘ g)(x) = f(g(x)): replace x in f(x) = 2x + 1 with g(x) = x² − 2.',
          '(f ∘ g)(x) = f(g(x))-ஐக் கணக்கிடுக: f(x) = 2x + 1-இல் x-க்குப் பதிலாக x² − 2 எனப் பிரதியிடுக.',
          '(f ∘ g)(x) = f(x² − 2) = 2(x² − 2) + 1 = 2x² − 4 + 1 = 2x² − 3',
          '\\begin{aligned} (f \\circ g)(x) &= f(g(x)) = f(x^2 - 2) \\\\ &= 2(x^2 - 2) + 1 \\\\ &= 2x^2 - 4 + 1 = 2x^2 - 3 \\end{aligned}'
        ),
        step(
          'Compute (g ∘ f)(x) = g(f(x)): replace x in g(x) = x² − 2 with f(x) = 2x + 1, and expand (2x + 1)².',
          '(g ∘ f)(x) = g(f(x))-ஐக் கணக்கிடுக: g(x) = x² − 2-இல் x-க்குப் பதிலாக 2x + 1 எனப் பிரதியிட்டு (2x + 1)²-ஐ விரிக்கவும்.',
          '(g ∘ f)(x) = g(2x + 1) = (2x + 1)² − 2 = 4x² + 4x + 1 − 2 = 4x² + 4x − 1',
          '\\begin{aligned} (g \\circ f)(x) &= g(f(x)) = g(2x + 1) \\\\ &= (2x + 1)^2 - 2 \\\\ &= (4x^2 + 4x + 1) - 2 = 4x^2 + 4x - 1 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Here f ∘ g = 2x² − 3 while g ∘ f = 4x² + 4x − 1, clearly showing that f ∘ g ≠ g ∘ f. Function composition is generally NOT commutative because applying the operations in reverse order changes the result.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — இங்கு f ∘ g = 2x² − 3 மற்றும் g ∘ f = 4x² + 4x − 1 என வெவ்வேறு விடைகள் கிடைக்கின்றன; ஆகவே f ∘ g ≠ g ∘ f. சார்புகளின் சேர்ப்பு பொதுவாக பரிமாற்றுப் பண்பு கொண்டதல்ல.',
          'f ∘ g = 2x² − 3 ≠ 4x² + 4x − 1 = g ∘ f',
          '(f \\circ g)(x) = 2x^2 - 3 \\neq 4x^2 + 4x - 1 = (g \\circ f)(x)'
        )
      ],
      answer: 'f ∘ g(x) = 2x² − 3 and g ∘ f(x) = 4x² + 4x − 1 (so f ∘ g ≠ g ∘ f).',
      answerTa: 'f ∘ g(x) = 2x² − 3 மற்றும் g ∘ f(x) = 4x² + 4x − 1 (எனவே f ∘ g ≠ g ∘ f).',
      answerLatex: '(f \\circ g)(x) = 2x^2 - 3, \\quad (g \\circ f)(x) = 4x^2 + 4x - 1'
    },

    // Example 1.20
    {
      n: 20,
      ref: makeRef(27, 33, 28, 34),
      title: {
        en: 'Decomposing a Radical Function into a Composition of Two Functions',
        ta: 'வர்க்கமூலச் சார்பை இரு சார்புகளின் சேர்ப்பாகக் குறித்தல்'
      },
      q: {
        en: 'Represent the function f(x) = √(2x² − 5x + 3) as a composition of two functions.',
        ta: 'f(x) = √(2x² − 5x + 3)-ஐ இரு சார்புகளின் சேர்ப்பாகக் குறிக்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Recognizing the inner polynomial and outer square-root function in a composite expression.'
      },
      steps: [
        step(
          'Quick Solution Plan: Look at the order of operations acting on x — first the quadratic polynomial 2x² − 5x + 3 is evaluated (inner function f₂), and then its square root is taken (outer function f₁).',
          'விரைவுத் தீர்வு: x-இன் மீது செயல்படும் வரிசையைக் கவனிக்கவும் — முதலில் 2x² − 5x + 3 என்ற இருபடிக் கோவை (உட்சார்பு f₂) கணக்கிடப்பட்டு, பின்னர் அதன் வர்க்கமூலம் (வெளிச்சார்பு f₁) எடுக்கப்படுகிறது.',
          'f(x) = √(2x² − 5x + 3)',
          'f(x) = \\sqrt{2x^2 - 5x + 3}'
        ),
        step(
          'Define the inner function f₂(x) = 2x² − 5x + 3 and the outer function f₁(x) = √x.',
          'உட்சார்பை f₂(x) = 2x² − 5x + 3 எனவும், வெளிச்சார்பை f₁(x) = √x எனவும் வரையறுப்போம்.',
          'f₂(x) = 2x² − 5x + 3 and f₁(x) = √x',
          'f_2(x) = 2x^2 - 5x + 3 \\quad \\text{and} \\quad f_1(x) = \\sqrt{x}'
        ),
        step(
          'Compose f₁ with f₂ to verify that (f₁ ∘ f₂)(x) reproduces f(x).',
          'f₁ மற்றும் f₂ ஆகியவற்றைச் சேர்த்து (f₁ ∘ f₂)(x) = f(x) என்பதைச் சரிபார்க்கவும்.',
          'f(x) = √(2x² − 5x + 3) = √(f₂(x)) = f₁(f₂(x)) = (f₁ ∘ f₂)(x)',
          '\\begin{aligned} f(x) &= \\sqrt{2x^2 - 5x + 3} = \\sqrt{f_2(x)} \\\\ &= f_1\\bigl(f_2(x)\\bigr) = (f_1 \\circ f_2)(x) \\end{aligned}'
        ),
        step(
          'Understand Deeply — A real square root needs a nonnegative input. The two factors below have the same sign, or one is zero, when x ≤ 1 or x ≥ 3/2. These are the inputs for the composition.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — மெய்யெண் வர்க்கமூலத்தின் உள்ளீடு எதிர்மமற்றதாக இருக்க வேண்டும். x ≤ 1 அல்லது x ≥ 3/2 எனில் கீழேயுள்ள இரு காரணிகளும் ஒரே குறியுடையவை அல்லது ஒரு காரணி பூச்சியம். இவையே சேர்ப்புச் சார்பின் உள்ளீடுகள்.',
          '2x² − 5x + 3 = (x − 1)(2x − 3) ≥ 0 when x ≤ 1 or x ≥ 3/2',
          '\\begin{aligned}2x^2-5x+3&=(x-1)(2x-3)\\\\ (x-1)(2x-3)&\\ge 0\\quad\\text{if } x\\le 1\\text{ or } x\\ge\\tfrac{3}{2}\\end{aligned}'
        )
      ],
      answer: 'f = f₁ ∘ f₂, where f₁(t) = √t and f₂(x) = 2x² − 5x + 3. Domain of f: x ≤ 1 or x ≥ 3/2.',
      answerTa: 'f₁(t) = √t மற்றும் f₂(x) = 2x² − 5x + 3 எனில் f = f₁ ∘ f₂. f-இன் சார்பகம்: x ≤ 1 அல்லது x ≥ 3/2.',
      answerLatex: '\\begin{aligned}f&=f_1\\circ f_2\\\\ f_1(t)&=\\sqrt{t},\\quad f_2(x)=2x^2-5x+3\\\\ x&\\in(-\\infty,1]\\cup[\\tfrac32,\\infty)\\end{aligned}'
    },

    // Example 1.21
    {
      n: 21,
      ref: makeRef(27, 33, 28, 34),
      title: {
        en: 'Finding Unknown Parameter k When f ∘ g = g ∘ f',
        ta: 'f ∘ g = g ∘ f எனும்போது k-இன் மதிப்பைக் காணுதல்'
      },
      q: {
        en: 'If f(x) = 3x − 2, g(x) = 2x + k, and if f ∘ g = g ∘ f, then find the value of k.',
        ta: 'f(x) = 3x − 2, g(x) = 2x + k மற்றும் f ∘ g = g ∘ f எனில், k-யின் மதிப்பைக் காண்க.'
      },
      difficulty: {
        level: 'medium',
        basis: 'Computing two symbolic linear compositions with parameter k and equating them to solve for k.'
      },
      steps: [
        step(
          'Quick Solution Plan: Compute both (f ∘ g)(x) and (g ∘ f)(x) in terms of x and k, set them equal, cancel the matching 6x terms, and solve the resulting linear equation for k.',
          'விரைவுத் தீர்வு: (f ∘ g)(x) மற்றும் (g ∘ f)(x) இரண்டையும் x, k வடிவில் கணக்கிட்டு சமப்படுத்தி, இருபுறமும் உள்ள 6x உறுப்புகளை நீக்கி k-இன் மதிப்பைக் காணவும்.',
          'f(x) = 3x − 2, g(x) = 2x + k, and f ∘ g = g ∘ f',
          'f(x) = 3x - 2, \\quad g(x) = 2x + k, \\quad f \\circ g = g \\circ f'
        ),
        step(
          'Compute (f ∘ g)(x) = f(g(x)) by substituting g(x) = 2x + k into f(x) = 3x − 2.',
          'f(x) = 3x − 2-இல் g(x) = 2x + k எனப் பிரதியிட்டு (f ∘ g)(x)-ஐக் காண்க.',
          '(f ∘ g)(x) = f(2x + k) = 3(2x + k) − 2 = 6x + 3k − 2',
          '\\begin{aligned} (f \\circ g)(x) &= f(g(x)) = f(2x + k) \\\\ &= 3(2x + k) - 2 = 6x + 3k - 2 \\end{aligned}'
        ),
        step(
          'Compute (g ∘ f)(x) = g(f(x)) by substituting f(x) = 3x − 2 into g(x) = 2x + k.',
          'g(x) = 2x + k-இல் f(x) = 3x − 2 எனப் பிரதியிட்டு (g ∘ f)(x)-ஐக் காண்க.',
          '(g ∘ f)(x) = g(3x − 2) = 2(3x − 2) + k = 6x − 4 + k',
          '\\begin{aligned} (g \\circ f)(x) &= g(f(x)) = g(3x - 2) \\\\ &= 2(3x - 2) + k = 6x - 4 + k \\end{aligned}'
        ),
        step(
          'Equate (f ∘ g)(x) = (g ∘ f)(x) and solve for k.',
          '(f ∘ g)(x) = (g ∘ f)(x) எனச் சமப்படுத்தி k-இன் மதிப்பைக் காண்க.',
          '6x + 3k − 2 = 6x − 4 + k ⇒ 2k = −2 ⇒ k = −1',
          '\\begin{aligned} 6x + 3k - 2 &= 6x - 4 + k \\\\ 3k - k &= -4 + 2 \\\\ 2k &= -2 \\implies k = -1 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Although composition is not commutative in general, two linear functions can commute for one special constant k! Substituting k = −1 gives both compositions equal to 6x − 5 for every x.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பொதுவாக சேர்ப்பு பரிமாற்றுப் பண்பு கொண்டதல்ல என்றாலும், ஒரு குறிப்பிட்ட k மதிப்பிற்கு இரு நேரியல் சார்புகள் பரிமாறிக் கொள்ளலாம்! k = −1 எனப் பிரதியிட்டால் இரு சேர்ப்புகளும் 6x − 5 எனச் சமமாகும்.',
          'Check for k = −1: f ∘ g(x) = 6x − 5 and g ∘ f(x) = 6x − 5',
          'k = -1 \\implies (f \\circ g)(x) = (g \\circ f)(x) = 6x - 5'
        )
      ],
      answer: 'k = −1',
      answerTa: 'k = −1',
      answerLatex: 'k = -1'
    },

    // Example 1.22
    {
      n: 22,
      ref: makeRef(27, 33, 29, 35),
      title: {
        en: 'Solving a Self-Composition Equation f ∘ f(k) = 5',
        ta: 'தன்னுடன் சார்புச் சேர்ப்பு சமன்பாடு f ∘ f(k) = 5-ஐத் தீர்த்தல்'
      },
      q: {
        en: 'Find k if f ∘ f(k) = 5 where f(k) = 2k − 1.',
        ta: 'f ∘ f(k) = 5, f(k) = 2k − 1 எனில், k-யின் மதிப்பைக் காண்க.'
      },
      difficulty: {
        level: 'easy',
        basis: 'Applying a linear function to itself once and solving a one-step linear equation.'
      },
      steps: [
        step(
          'Quick Solution Plan: Compute the self-composition (f ∘ f)(k) = f(f(k)) by feeding 2k − 1 back into f, set the simplified expression equal to 5, and solve for k.',
          'விரைவுத் தீர்வு: (f ∘ f)(k) = f(f(k)) என்பதில் 2k − 1-ஐ மீண்டும் f-இல் பிரதியிட்டு சுருக்கி, அதனை 5-க்கு சமப்படுத்தி k-இன் மதிப்பைக் காணவும்.',
          'f(k) = 2k − 1 and (f ∘ f)(k) = 5',
          'f(k) = 2k - 1, \\quad (f \\circ f)(k) = 5'
        ),
        step(
          'Evaluate (f ∘ f)(k) = f(f(k)) = f(2k − 1).',
          '(f ∘ f)(k) = f(f(k)) = f(2k − 1)-ஐக் கணக்கிடுக.',
          '(f ∘ f)(k) = 2(2k − 1) − 1 = 4k − 2 − 1 = 4k − 3',
          '\\begin{aligned} (f \\circ f)(k) &= f(f(k)) = f(2k - 1) \\\\ &= 2(2k - 1) - 1 \\\\ &= 4k - 2 - 1 = 4k - 3 \\end{aligned}'
        ),
        step(
          'Set 4k − 3 = 5 and solve for k.',
          '4k − 3 = 5 எனச் சமப்படுத்தி k-இன் மதிப்பைக் காண்க.',
          '4k − 3 = 5 ⇒ 4k = 8 ⇒ k = 2',
          '\\begin{aligned} 4k - 3 &= 5 \\\\ 4k &= 8 \\\\ k &= \\dfrac{8}{4} = 2 \\end{aligned}'
        ),
        step(
          'Understand Deeply — Self-composition f(f(k)) simply means applying the rule "double and subtract 1" twice in a row. Check with k = 2: first pass gives 2(2) − 1 = 3, and second pass gives 2(3) − 1 = 5.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — f(f(k)) என்பது "இருமடங்காக்கி 1 கழி" என்ற விதியைத் தொடர்ந்து இருமுறை செயல்படுத்துவதாகும். k = 2 எனச் சரிபார்க்க: முதலில் 2(2) − 1 = 3, இரண்டாம் முறை 2(3) − 1 = 5.',
          'Check: f(2) = 3, then f(f(2)) = f(3) = 5',
          '\\text{Check: } f(2) = 2(2) - 1 = 3 \\implies f(f(2)) = f(3) = 2(3) - 1 = 5'
        )
      ],
      answer: 'k = 2',
      answerTa: 'k = 2',
      answerLatex: 'k = 2'
    },

    // Example 1.23
    {
      n: 23,
      ref: makeRef(28, 34, 29, 35),
      title: {
        en: 'Proving Associativity of Composition for Three Functions',
        ta: 'மூன்று சார்புகளின் சேர்ப்புக்கான சேர்ப்புப் பண்பை நிறுவுதல்'
      },
      q: {
        en: 'If f(x) = 2x + 3, g(x) = 1 − 2x and h(x) = 3x, prove that f ∘ (g ∘ h) = (f ∘ g) ∘ h.',
        ta: 'f(x) = 2x + 3, g(x) = 1 − 2x மற்றும் h(x) = 3x எனில், f ∘ (g ∘ h) = (f ∘ g) ∘ h என நிறுவுக.'
      },
      difficulty: {
        level: 'medium',
        basis: 'Multi-step composition of three linear functions evaluated in two different groupings.'
      },
      steps: [
        step(
          'Quick Solution Plan: Compute the RHS ((f ∘ g) ∘ h)(x) by first finding f ∘ g and then substituting h(x). Next compute the LHS (f ∘ (g ∘ h))(x) by first finding g ∘ h and then substituting into f. Compare both expressions.',
          'விரைவுத் தீர்வு: வலப்பக்கம் ((f ∘ g) ∘ h)(x)-க்கு முதலில் f ∘ g கண்டு அதில் h(x)-ஐப் பிரதியிடவும். இடப்பக்கம் (f ∘ (g ∘ h))(x)-க்கு முதலில் g ∘ h கண்டு அதனை f-இல் பிரதியிட்டு இரு விடைகளையும் ஒப்பிடவும்.',
          'f(x) = 2x + 3, g(x) = 1 − 2x, h(x) = 3x',
          'f(x) = 2x + 3, \\quad g(x) = 1 - 2x, \\quad h(x) = 3x'
        ),
        step(
          'Find (f ∘ g)(x) first, then compose with h(x) = 3x to get ((f ∘ g) ∘ h)(x).',
          'முதலில் (f ∘ g)(x) கண்டு, பின்னர் h(x) = 3x-ஐப் பிரதியிட்டு ((f ∘ g) ∘ h)(x) காண்க.',
          '(f ∘ g)(x) = 5 − 4x; ((f ∘ g) ∘ h)(x) = 5 − 4(3x) = 5 − 12x',
          '\\begin{aligned} (f \\circ g)(x) &= f(g(x)) = f(1 - 2x) = 2(1 - 2x) + 3 = 5 - 4x \\\\ ((f \\circ g) \\circ h)(x) &= (f \\circ g)(h(x)) = (f \\circ g)(3x) = 5 - 4(3x) = 5 - 12x \\end{aligned}'
        ),
        step(
          'Now find (g ∘ h)(x) first, then substitute into f(x) = 2x + 3 to get (f ∘ (g ∘ h))(x).',
          'இப்போது முதலில் (g ∘ h)(x) கண்டு, பின்னர் அதனை f(x) = 2x + 3-இல் பிரதியிட்டு (f ∘ (g ∘ h))(x) காண்க.',
          '(g ∘ h)(x) = 1 − 6x; (f ∘ (g ∘ h))(x) = 2(1 − 6x) + 3 = 5 − 12x',
          '\\begin{aligned} (g \\circ h)(x) &= g(h(x)) = g(3x) = 1 - 2(3x) = 1 - 6x \\\\ (f \\circ (g \\circ h))(x) &= f(1 - 6x) = 2(1 - 6x) + 3 = 5 - 12x \\end{aligned}'
        ),
        step(
          'Both groupings simplify to 5 − 12x, proving that f ∘ (g ∘ h) = (f ∘ g) ∘ h.',
          'இரு சேர்ப்புகளும் 5 − 12x எனச் சமமாக உள்ளதால், f ∘ (g ∘ h) = (f ∘ g) ∘ h என நிறுவப்பட்டது.',
          '(f ∘ (g ∘ h))(x) = ((f ∘ g) ∘ h)(x) = 5 − 12x',
          '(f \\circ (g \\circ h))(x) = ((f \\circ g) \\circ h)(x) = 5 - 12x'
        ),
        step(
          'Understand Deeply — Unlike commutativity (which usually fails), composition of functions is ALWAYS associative whenever the compositions are defined: both sides simply apply h first, then g, then f, so parentheses do not change the pipeline.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — பரிமாற்றுப் பண்பு பொதுவாகப் பொருந்தாது என்றாலும், சார்புகளின் சேர்ப்பு எப்போதும் சேர்ப்புப் பண்பு கொண்டது: இரு பக்கங்களிலும் முதலில் h, அடுத்து g, இறுதியில் f செயல்படுவதால் அடைப்புக்குறிகள் விடையை மாற்றாது.',
          'Pipeline order in both: x → h(x) → g(h(x)) → f(g(h(x)))',
          'x \\xrightarrow{h} 3x \\xrightarrow{g} 1 - 6x \\xrightarrow{f} 5 - 12x'
        )
      ],
      answer: 'Proved: f ∘ (g ∘ h)(x) = (f ∘ g) ∘ h(x) = 5 − 12x.',
      answerTa: 'நிறுவப்பட்டது: f ∘ (g ∘ h)(x) = (f ∘ g) ∘ h(x) = 5 − 12x.',
      answerLatex: 'f \\circ (g \\circ h)(x) = (f \\circ g) \\circ h(x) = 5 - 12x'
    },

    // Example 1.24
    {
      n: 24,
      ref: makeRef(28, 34, 29, 35),
      title: {
        en: 'Solving a Triple-Composition Equation gff(x) = fgg(x)',
        ta: 'மும்மைச் சேர்ப்பு சமன்பாடு gff(x) = fgg(x)-ஐத் தீர்த்தல்'
      },
      q: {
        en: 'Find x if gff(x) = fgg(x), given f(x) = 3x + 1 and g(x) = x + 3.',
        ta: 'f(x) = 3x + 1, g(x) = x + 3 ஆகியவை இரு சார்புகள். மேலும் gff(x) = fgg(x) எனில், x-ஐக் காண்க.'
      },
      difficulty: {
        level: 'medium',
        basis: 'Nested three-step composition from right to left on both sides followed by solving a linear equation.'
      },
      steps: [
        step(
          'Quick Solution Plan: Evaluate gff(x) = g(f(f(x))) and fgg(x) = f(g(g(x))) step by step from the innermost function outward, then equate the two linear expressions and solve for x.',
          'விரைவுத் தீர்வு: gff(x) = g(f(f(x))) மற்றும் fgg(x) = f(g(g(x))) ஆகியவற்றை உட்புறச் சார்பிலிருந்து வெளிப்புறமாகப் படிப்படியாகக் கணக்கிட்டு, இரு கோவைகளையும் சமப்படுத்தி x-ஐக் காணவும்.',
          'f(x) = 3x + 1, g(x) = x + 3, gff(x) = fgg(x)',
          'f(x) = 3x + 1, \\quad g(x) = x + 3, \\quad g(f(f(x))) = f(g(g(x)))'
        ),
        step(
          'Compute gff(x) = g[f(f(x))] from inside out: first f(x) = 3x + 1, then f(3x + 1) = 9x + 4, and finally g(9x + 4) = 9x + 7.',
          'gff(x) = g[f(f(x))]-ஐ உட்புறமிருந்து கணக்கிடுக: f(x) = 3x + 1 → f(3x + 1) = 9x + 4 → g(9x + 4) = 9x + 7.',
          'gff(x) = g(f(3x + 1)) = g(3(3x + 1) + 1) = g(9x + 4) = (9x + 4) + 3 = 9x + 7',
          '\\begin{aligned} gff(x) &= g\\bigl[f(f(x))\\bigr] = g\\bigl[f(3x + 1)\\bigr] \\\\ &= g\\bigl[3(3x + 1) + 1\\bigr] = g(9x + 4) \\\\ &= (9x + 4) + 3 = 9x + 7 \\end{aligned}'
        ),
        step(
          'Compute fgg(x) = f[g(g(x))] from inside out: first g(x) = x + 3, then g(x + 3) = x + 6, and finally f(x + 6) = 3x + 19.',
          'fgg(x) = f[g(g(x))]-ஐ உட்புறமிருந்து கணக்கிடுக: g(x) = x + 3 → g(x + 3) = x + 6 → f(x + 6) = 3x + 19.',
          'fgg(x) = f(g(x + 3)) = f((x + 3) + 3) = f(x + 6) = 3(x + 6) + 1 = 3x + 19',
          '\\begin{aligned} fgg(x) &= f\\bigl[g(g(x))\\bigr] = f\\bigl[g(x + 3)\\bigr] \\\\ &= f\\bigl[(x + 3) + 3\\bigr] = f(x + 6) \\\\ &= 3(x + 6) + 1 = 3x + 19 \\end{aligned}'
        ),
        step(
          'Equate gff(x) = fgg(x) and solve for x.',
          'gff(x) = fgg(x) எனச் சமப்படுத்தி x-இன் மதிப்பைக் காண்க.',
          '9x + 7 = 3x + 19 ⇒ 6x = 12 ⇒ x = 2',
          '\\begin{aligned} 9x + 7 &= 3x + 19 \\\\ 9x - 3x &= 19 - 7 \\\\ 6x &= 12 \\implies x = 2 \\end{aligned}'
        ),
        step(
          'Understand Deeply — In compact notation like gff(x), always read from right to left (apply f, then f again, then g). Verify x = 2 numerically: gff(2) = g(f(7)) = g(22) = 25, and fgg(2) = f(g(5)) = f(8) = 25.',
          'ஆழமாகப் புரிந்துகொள்ளுங்கள் — gff(x) போன்ற சுருக்கக் குறியீட்டில் எப்போதும் வலமிருந்து இடமாகச் செயல்படுத்த வேண்டும் (முதலில் f, மீண்டும் f, இறுதியில் g). x = 2 எனச் சரிபார்க்க: gff(2) = g(f(7)) = g(22) = 25, fgg(2) = f(g(5)) = f(8) = 25.',
          'Check at x = 2: gff(2) = 25 and fgg(2) = 25',
          '\\text{Check at } x = 2: \\quad gff(2) = 9(2) + 7 = 25 = 3(2) + 19 = fgg(2)'
        )
      ],
      answer: 'x = 2',
      answerTa: 'x = 2',
      answerLatex: 'x = 2'
    }
  ];

  const existingIds = new Set(grade.items.map((item) => item && item.id));

  for (const ex of examples) {
    const id = `c10-1-example-1-${ex.n}`;
    if (!existingIds.has(id)) {
      grade.items.push({
        id,
        classNum: 10,
        chapter: '1',
        exercise: '1.examples',
        kind: 'textbook-example',
        topic: TOPIC,
        label: {
          en: `Example 1.${ex.n}`,
          ta: `எடுத்துக்காட்டு 1.${ex.n}`
        },
        title: ex.title,
        q: ex.q,
        steps: ex.steps,
        answer: ex.answer,
        answerTa: ex.answerTa,
        answerMath: {
          latex: ex.answerLatex,
          display: true,
          fallback: ex.answer
        },
        difficulty: ex.difficulty,
        source: SOURCE_URL,
        reference: ex.ref,
        edition: '2025',
        translationReview: 'pending'
      });
      existingIds.add(id);
    }
    if (!chapter.textbookQuestionIds.includes(id)) {
      chapter.textbookQuestionIds.push(id);
    }
  }
})();
