"""Bilingual solutions for Theory of Equations, Exercise 3.4."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch3-ex3-4-2025.json')


def records():
    q = partial(textbook_item, SOURCE)
    return [
        q('1-i', [
            b(r'Pair «(x-5)(x+4)» and «(x-7)(x+6)». Set «y=x^2-x» in the resulting equation.',
              r'«(x-5)(x+4)», «(x-7)(x+6)» எனச் சோடிகளாகப் பெருக்குக. கிடைக்கும் சமன்பாட்டில் «y=x^2-x» எனப் பிரதியிடுக.',
              r'(y-20)(y-42)=504', r'y^2-62y+336=0', r'(y-6)(y-56)=0'),
            b(r'Substitute the two values of «y» back and factor.',
              r'«y»-ன் இரு மதிப்புகளையும் மீண்டும் பிரதியிட்டுக் காரணிப்படுத்துக.',
              r'x^2-x-6=(x-3)(x+2)=0', r'x^2-x-56=(x-8)(x+7)=0'),
        ], [
            b(r'Each chosen pair multiplies to a quadratic with the same «x^2-x» part. Naming that part «y» reduces the fourth-degree equation to a quadratic. Substitution checks the original product: at «y=6» it is «(-14)(-36)=504», and at «y=56» it is «36\cdot14=504».',
              r'தேர்ந்தெடுத்த ஒவ்வொரு சோடியையும் பெருக்கினால் ஒரே «x^2-x» பகுதியுடைய இருபடிக் கோவை கிடைக்கிறது. அந்தப் பகுதியை «y» எனக் குறிப்பதால் நாற்படிச் சமன்பாடு இருபடிச் சமன்பாடாகிறது. «y=6» எனில் «(-14)(-36)=504»; «y=56» எனில் «36\cdot14=504». ஆகவே இரு மதிப்புகளும் கொடுத்த பெருக்கலை நிறைவு செய்கின்றன.'),
        ], b('The roots are', 'மூலங்கள்', r'x=-7,\ -2,\ 3,\ 8')),

        q('1-ii', [
            b(r'Write the factors in pairs centered at 3 and set «y=(x-3)^2».',
              r'3-ஐ மையமாகக் கொண்ட சோடிகளாகக் காரணிகளை அமைத்து «y=(x-3)^2» எனப் பிரதியிடுக.',
              r'(x-4)(x-2)=(x-3)^2-1', r'(x-7)(x+1)=(x-3)^2-16',
              r'(y-1)(y-16)=16', r'y(y-17)=0'),
            b(r'Return to «x» using both values of «y».',
              r'«y»-ன் இரு மதிப்புகளையும் பயன்படுத்தி «x»-ஐக் காண்க.',
              r'(x-3)^2=0\implies x=3', r'(x-3)^2=17\implies x=3\pm\sqrt{17}'),
        ], [
            b(r'Each factor pair is a difference of squares about «x=3». The factor «y» becomes «(x-3)^2» on substitution, so 3 is a repeated root. The other factor gives two distinct roots, one on each side of 3.',
              r'ஒவ்வொரு காரணிச் சோடியும் «x=3»-ஐ மையமாகக் கொண்ட வர்க்கங்களின் வித்தியாசமாகும். பிரதியிட்ட பின் «y» என்ற காரணி «(x-3)^2» என மாறுவதால் 3 ஒரு இரட்டை மூலம். மற்ற காரணி 3-ன் இருபுறங்களிலும் வெவ்வேறு இரு மூலங்களைத் தருகிறது.'),
        ], b('The roots are listed with multiplicity.', 'மூலங்கள் அவற்றின் மடங்குடன் கொடுக்கப்பட்டுள்ளன.',
             r'x=3,\ 3,\ 3-\sqrt{17},\ 3+\sqrt{17}')),

        q('2', [
            b(r'Pair «(2x-1)(2x+3)» and «(x+3)(x-2)». Set «y=x^2+x».',
              r'«(2x-1)(2x+3)», «(x+3)(x-2)» எனச் சோடிகளாகப் பெருக்குக. «y=x^2+x» எனப் பிரதியிடுக.',
              r'(4y-3)(y-6)+20=0', r'(y-2)(4y-19)=0'),
            b(r'Substitute «y=2» and «y=\dfrac{19}{4}» and solve both resulting equations.',
              r'«y=2», «y=\dfrac{19}{4}» எனப் பிரதியிட்டு, கிடைக்கும் இரு சமன்பாடுகளையும் தீர்க்கவும்.',
              r'x^2+x-2=(x+2)(x-1)=0', r'4x^2+4x-19=0', r'(2x+1)^2=20'),
        ], [
            b(r'The factor pairs expand to «4(x^2+x)-3» and «x^2+x-6», so one substitution handles both. To verify the two possibilities for «y», evaluate the product «(4y-3)(y-6)». It is «5(-4)=-20» at «y=2» and «16(-\dfrac54)=-20» at «y=\dfrac{19}{4}».',
              r'காரணிச் சோடிகளைப் பெருக்கினால் «4(x^2+x)-3», «x^2+x-6» ஆகியவை கிடைக்கும். எனவே இரண்டிலும் «y» என்ற ஒரே பிரதியிடலைப் பயன்படுத்தலாம். சரிபார்க்க, «(4y-3)(y-6)»-ன் மதிப்பைக் காண்க. «y=2» எனில் «5(-4)=-20». «y=\dfrac{19}{4}» எனில் «16(-\dfrac54)=-20».'),
        ], b('The roots are', 'மூலங்கள்', r'x=-2,\ 1,\ -\dfrac12\pm\sqrt5')),
    ]
