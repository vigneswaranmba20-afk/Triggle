"""Bilingual tangent and inverse tangent solutions for Exercise 4.3."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch4-ex4-3-2025.json')


def undo_tangent(question, value):
    sub_eq = (
        rf'\tan\left(\tan^{{-1}}\left({value}\right)\right)={value}'
        if r'\dfrac' in value or r'\frac' in value
        else rf'\tan(\tan^{{-1}}({value}))={value}'
    )
    return question([
        b(r'For every real number «u», the following identity holds:',
          r'ஒவ்வொரு மெய்யெண் «u»-க்கும் கீழ்க்காணும் முற்றொருமை பொருந்தும்:',
          r'\tan(\tan^{-1}u)=u'),
        b(rf'Substituting «u={value}»,',
          rf'«u={value}» எனப் பிரதியிட,',
          sub_eq),
    ], [
        b(r'The inner function takes a real number and returns an angle strictly between «-\dfrac\pi2» and «\dfrac\pi2». Tangent is defined at every angle in that open interval, so it recovers the original number.',
          r'உள் சார்பு ஒரு மெய்யெண்ணை உள்ளீடாகப் பெற்று «-\dfrac\pi2», «\dfrac\pi2» ஆகியவற்றுக்கு இடையில் ஒரு கோணத்தைத் தருகிறது. அந்தத் திறந்த இடைவெளியின் எல்லாக் கோணங்களிலும் தொடுகோட்டுச் சார்பு வரையறுக்கப்பட்டுள்ளது. ஆகவே கொடுத்த எண் மீண்டும் கிடைக்கும்.'),
    ], b('The value is', 'மதிப்பு', value))


def records():
    q = partial(textbook_item, SOURCE)
    return [
        q('1-i', [b('Inverse tangent accepts every real input, so restrict only the square root.',
                    'நேர்மாறு தொடுகோட்டுச் சார்பு எல்லா மெய்யெண் உள்ளீடுகளையும் ஏற்கிறது. வர்க்கமூலத்திற்கு மட்டும் கட்டுப்பாடு விதிக்கவும்.',
                    r'9-x^2\ge0',r'x^2\le9\implies -3\le x\le3')],
          [b(r'At «x=\pm3» the radical is zero. Inverse tangent is defined at zero, so both endpoints are included.',
             r'«x=\pm3»-இல் வர்க்கமூலம் பூச்சியம். பூச்சியத்தில் நேர்மாறு தொடுகோட்டுச் சார்பு வரையறுக்கப்பட்டுள்ளதால் இரு முனைகளும் சேரும்.')],
          b('The domain is', 'சார்பகம்',r'[-3,3]')),
        q('1-ii', [b(r'The polynomial «1-x^2» is real for every real «x», and inverse tangent accepts all real numbers.',
                     r'ஒவ்வொரு மெய் «x»-க்கும் «1-x^2» ஒரு மெய்யெண். நேர்மாறு தொடுகோட்டுச் சார்பு எல்லா மெய்யெண்களையும் ஏற்கிறது.',r'1-x^2\in\mathbb R\quad(x\in\mathbb R)')],
          [b('The constant multiplier and subtraction affect the output only. There is no denominator depending on the input, and the inverse tangent has no input exclusions.',
             'மாறிலிப் பெருக்கியும் கழித்தலும் வெளியீட்டை மட்டுமே மாற்றும். உள்ளீட்டைச் சார்ந்த பகுதி எதுவும் இல்லை. நேர்மாறு தொடுகோட்டுச் சார்பிலும் நீக்க வேண்டிய உள்ளீடு இல்லை.')],
          b('The domain is all real numbers.', 'சார்பகம் அனைத்து மெய்யெண்களும்.',r'\mathbb R')),
        q('2-i', [b(r'Tangent has period «\pi». Subtract one period safely from the inner angle.',
                     r'தொடுகோட்டுச் சார்பின் காலம் «\pi». உள்ளிருக்கும் கோணத்திலிருந்து ஒரு காலத்தைக் கழிக்கவும்.',r'\dfrac{5\pi}4-\pi=\dfrac\pi4')],
          [b(r'Both angles have tangent 1. Only «\dfrac\pi4» lies in the principal interval «(-\dfrac\pi2,\dfrac\pi2)». The outer inverse picks that angle.',
             r'இரு கோணங்களின் தொடுகோட்டு மதிப்பும் 1. «\dfrac\pi4» மட்டுமே முதன்மை இடைவெளியான «(-\dfrac\pi2,\dfrac\pi2)»-இல் உள்ளது. வெளிப்புற நேர்மாறு சார்பு அக்கோணத்தைத் தருகிறது.')],
          b('The value is', 'மதிப்பு',r'\dfrac\pi4')),
        q('2-ii', [b(r'The inner angle is already in the principal interval, so applying inverse tangent returns the same angle.',
                      r'உள்ளிருக்கும் கோணம் ஏற்கெனவே முதன்மை இடைவெளியில் உள்ளது. எனவே நேர்மாறு தொடுகோட்டுச் சார்பு அதே கோணத்தைத் தருகிறது.',r'-\dfrac\pi2<-\dfrac\pi6<\dfrac\pi2')],
          [b(r'Tangent is strictly increasing on «(-\dfrac\pi2,\dfrac\pi2)». There is one angle in the interval for each tangent value, including the negative value here.',
             r'«(-\dfrac\pi2,\dfrac\pi2)»-இல் தொடுகோட்டுச் சார்பு கண்டிப்பாக அதிகரிக்கிறது. இங்குள்ள குறையெண் மதிப்பு உட்பட ஒவ்வொரு தொடுகோட்டு மதிப்புக்கும் அவ்விடைவெளியில் ஒரு கோணமே உள்ளது.')],
          b('The value is', 'மதிப்பு',r'-\dfrac\pi6')),
        undo_tangent(partial(q,'3-i'),r'\dfrac{7\pi}4'),
        undo_tangent(partial(q,'3-ii'),r'1947'),
        undo_tangent(partial(q,'3-iii'),r'-0.2021'),
        q('4-i', [b(r'Find the two principal values. Subtracting the negative angle gives «\dfrac\pi2».',
                     r'இரு முதன்மை மதிப்புகளையும் காண்க. குறைக் கோணத்தைக் கழிக்க «\dfrac\pi2» கிடைக்கும்.',r'\dfrac\pi3-\left(-\dfrac\pi6\right)=\dfrac\pi2')],
          [b(r'Tangent is sine divided by cosine. At «\dfrac\pi2» sine is 1 and cosine is 0, so the ratio is undefined.',
             r'சைனை கொசைனால் வகுத்தால் தொடுகோட்டு மதிப்பு கிடைக்கும். «\dfrac\pi2»-இல் சைன் 1, கொசைன் 0. எனவே விகிதம் வரையறுக்கப்படவில்லை.'),
           b(r'Both printed answer keys show «\infty». Near «\dfrac\pi2» the tangent grows without bound on the left and decreases without bound on the right. These are one-sided limits. The function is undefined at the angle itself.',
             r'இரு அச்சு விடைப் பட்டியல்களிலும் «\infty» உள்ளது. «\dfrac\pi2»-ஐ இடப்புறத்திலிருந்து அணுகும்போது தொடுகோட்டு மதிப்பு வரம்பின்றி அதிகரிக்கிறது. வலப்புறத்திலிருந்து அணுகும்போது அது வரம்பின்றிக் குறைகிறது. இவை ஒருபக்க எல்லைகள். அக்கோணத்தில் சார்பு வரையறுக்கப்படவில்லை.',
             r"\lim_{u\to(\pi/2)^-}\tan u=+\infty",
             r"\lim_{u\to(\pi/2)^+}\tan u=-\infty")],
          b('There is no defined value.', 'மதிப்பு வரையறுக்கப்படவில்லை.')),
        q('4-ii', [b(r'Let «A=\tan^{-1}(\dfrac12)» and «B=\cos^{-1}(\dfrac45)». Both angles are acute. Use right triangles to find all four ratios.',
                      r'«A=\tan^{-1}(\dfrac12)», «B=\cos^{-1}(\dfrac45)» என்க. இரு கோணங்களும் குறுங்கோணங்கள். நான்கு விகிதங்களையும் காண செங்கோண முக்கோணங்களைப் பயன்படுத்துக.',
                      r'\sin A=\dfrac1{\sqrt5},\quad\cos A=\dfrac2{\sqrt5}',r'\sin B=\dfrac35,\quad\cos B=\dfrac45'),
                   b(r'Substitute into the sine difference identity and rationalize the denominator:',
                     r'சைன் வித்தியாச முற்றொருமையில் பிரதியிட்டு பகுதியை விகிதமுறு எண்ணாக்குக:',
                     r'\begin{aligned}\sin(A-B)&=\sin A\cos B\\ &\quad{}-\cos A\sin B\\ &=\dfrac{1}{\sqrt5}\cdot\dfrac{4}{5}-\dfrac{2}{\sqrt5}\cdot\dfrac{3}{5}\\ &=\dfrac{4-6}{5\sqrt5}=-\dfrac{2}{5\sqrt5}\\ &=-\dfrac{2\sqrt5}{25}\end{aligned}')],
          [b(r'For «A», choose opposite and adjacent sides 1 and 2, giving hypotenuse «\sqrt5». For «B», choose adjacent side 4 and hypotenuse 5, giving opposite side 3. Positivity of the triangle ratios follows because both principal angles are acute.',
             r'«A»-க்கு எதிர்ப்பக்கம் 1, அடுத்த பக்கம் 2 எனக் கொண்டால் கர்ணம் «\sqrt5». «B»-க்கு அடுத்த பக்கம் 4, கர்ணம் 5 எனக் கொண்டால் எதிர்ப்பக்கம் 3. இரு முதன்மைக் கோணங்களும் குறுங்கோணங்கள் என்பதால் விகிதங்கள் மிகையெண்கள்.')],
          b('The value is', 'மதிப்பு',r'-\dfrac{2\sqrt5}{25}')),
        q('4-iii', [b(r'Let «A=\sin^{-1}(\dfrac45)» and «B=\tan^{-1}(\dfrac34)». These are acute, so use the corresponding positive triangle ratios.',
                       r'«A=\sin^{-1}(\dfrac45)», «B=\tan^{-1}(\dfrac34)» என்க. இவை குறுங்கோணங்கள். எனவே உரிய மிகையெண் முக்கோண விகிதங்களைப் பயன்படுத்துக.',
                       r'\sin A=\dfrac45,\quad\cos A=\dfrac35',r'\sin B=\dfrac35,\quad\cos B=\dfrac45'),
                    b(r'Substitute into the cosine difference identity:',
                      r'கொசைன் வித்தியாச முற்றொருமையில் பிரதியிடுக:',
                      r'\begin{aligned}\cos(A-B)&=\cos A\cos B\\ &\quad{}+\sin A\sin B\\ &=\dfrac{3}{5}\cdot\dfrac{4}{5}+\dfrac{4}{5}\cdot\dfrac{3}{5}\\ &=\dfrac{12}{25}+\dfrac{12}{25}=\dfrac{24}{25}\end{aligned}')],
          [b(r'Both angles use sides 3, 4, 5, but the side opposite «A» has length 4 while the side opposite «B» has length 3. The cosine difference identity adds the sine product.',
             r'இரு கோணங்களுக்கும் பக்க நீளங்கள் 3, 4, 5. «A»-க்கு எதிர்ப்பக்கம் 4, «B»-க்கு எதிர்ப்பக்கம் 3. கொசைன் வித்தியாச முற்றொருமையில் சைன் பெருக்கல் கூட்டப்படுகிறது.')],
          b('The value is', 'மதிப்பு',r'\dfrac{24}{25}')),
    ]
