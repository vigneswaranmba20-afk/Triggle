"""Bilingual solutions for sine and inverse sine in Exercise 4.1."""
from functools import partial

from content import block as b, pair, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch4-ex4-1-2025.json')


def period(question, a, frequency, math, answer):
    return question([
        b(r'For «y=A\sin(Bx)» with «A,B\ne0», the amplitude is «|A|» and the least positive period is «\dfrac{2\pi}{|B|}».',
          r'«A,B\ne0» கொண்ட «y=A\sin(Bx)»-ன் வீச்சு «|A|». மீச்சிறு மிகைக் காலம் «\dfrac{2\pi}{|B|}».', a, frequency, math),
    ], [
        b(r'«A» multiplies the sine values, so the graph lies between «-|A|» and «|A|». A shift of «\dfrac{2\pi}{|B|}» in «x» changes «Bx» by a full turn in one direction. Neither a reflection nor a nonzero change of amplitude changes that period.',
          r'«A» சைன் மதிப்புகளைப் பெருக்குவதால் வரைபடம் «-|A|», «|A|» ஆகியவற்றுக்கு இடையில் அமையும். «x»-ஐ «\dfrac{2\pi}{|B|}» அளவு நகர்த்தினால் «Bx» ஒரு முழுச் சுற்று மாறும். பிரதிபலிப்போ பூச்சியமற்ற வேறு வீச்சோ அக்காலத்தை மாற்றாது.'),
        b('Both printed answer keys list amplitude first. The question asks for period first, which is the order shown in the answer here.',
          'இரு அச்சு விடைப் பட்டியல்களிலும் வீச்சு முதலில் உள்ளது. வினாவில் காலம் முதலில் கேட்கப்பட்டுள்ளது. இங்கு விடை வினாவின் வரிசையில் தரப்பட்டுள்ளது.'),
    ], b('Period and amplitude, respectively.', 'முறையே காலம் மற்றும் வீச்சு.', answer))


def records():
    q = partial(textbook_item, SOURCE)
    return [
        q('1-i', [b(r'All zeros of sine occur at «x=k\pi», with integer «k». Divide the given bounds by «\pi>0».',
                    r'சைனின் பூச்சிய மதிப்புகள் அனைத்தும் «x=k\pi»-இல் அமையும். «k» ஒரு முழு எண். கொடுத்த எல்லைகளை «\pi>0»-ஆல் வகுக்கவும்.',
                    r'-10\pi\le k\pi\le10\pi', r'-10\le k\le10')],
          [b('On the unit circle, sine is the vertical coordinate. It vanishes at either end of the horizontal diameter. Each half turn reaches one of these points again. Both bounds are included.',
             'அலகு வட்டத்தில் சைன் செங்குத்து ஆயம். கிடைமட்ட விட்டத்தின் இரு முனைகளிலும் அது பூச்சியம். ஒவ்வொரு அரைச் சுற்றிலும் இப்புள்ளிகளில் ஒன்று மீண்டும் கிடைக்கும். இரு எல்லை மதிப்புகளும் சேரும்.')],
          b('There are 21 values.', '21 மதிப்புகள் உள்ளன.', r'x=k\pi,\quad k\in\mathbb{Z},\quad -10\le k\le10')),
        q('1-ii', [b(r'Sine is minus one at «-\dfrac\pi2» and every full turn from it. Substitute «x=-\dfrac\pi2+2k\pi» into the limits.',
                     r'«-\dfrac\pi2»-இலும் அதிலிருந்து ஒவ்வொரு முழுச் சுற்றிலும் சைன் மதிப்பு −1. எல்லைகளில் «x=-\dfrac\pi2+2k\pi» எனப் பிரதியிடுக.',
                     r'-3\pi\le-\dfrac\pi2+2k\pi\le3\pi', r'-\dfrac54\le k\le\dfrac74')],
          [b(r'The bottom of the unit circle is the only point with vertical coordinate −1. A full turn returns there. The integer values of «k» within the new bounds are −1, 0, and 1.',
             r'அலகு வட்டத்தின் கீழ்முனை மட்டுமே −1 என்ற செங்குத்து ஆயத்தைக் கொண்டது. ஒரு முழுச் சுற்றுக்குப் பின் அதே புள்ளி கிடைக்கும். புதிய எல்லைகளுக்குள் உள்ள «k»-ன் முழு எண் மதிப்புகள் −1, 0, 1.')],
          b('The three angles are', 'மூன்று கோணங்கள்', r'x=-\dfrac{5\pi}{2},\quad-\dfrac\pi2,\quad\dfrac{3\pi}{2}')),
        period(partial(q,'2-i'),r'A=1',r'B=7',r'\dfrac{2\pi}{|7|}=\dfrac{2\pi}{7}',r'\dfrac{2\pi}{7},\quad1'),
        period(partial(q,'2-ii'),r'A=-1',r'B=\dfrac13',r'\dfrac{2\pi}{\left|\dfrac13\right|}=6\pi',r'6\pi,\quad1'),
        period(partial(q,'2-iii'),r'A=4',r'B=-2',r'\dfrac{2\pi}{|-2|}=\pi',r'\pi,\quad4'),
        q('3', [b(r'Set «t=\dfrac x3». The given interval becomes «0\le t<2\pi». Multiply the usual quarter-period inputs of sine by 3.',
                   r'«t=\dfrac x3» என்க. கொடுத்த இடைவெளி «0\le t<2\pi» என மாறும். வழக்கமான கால் காலப்பகுதி சைன் உள்ளீடுகளை 3-ஆல் பெருக்குக.',
                   r'(0,0),\quad(\dfrac{3\pi}{2},1),\quad(3\pi,0)', r'(\dfrac{9\pi}{2},-1),\quad(6\pi,0)')],
          [b(r'Dividing the angle by 3 stretches the graph threefold horizontally while the height is unchanged. Join the five positions with a smooth sine curve. Draw an open circle at «x=6\pi» because the right endpoint is outside the given interval.',
             r'கோணத்தை 3-ஆல் வகுப்பதால் உயரம் மாறாமல் வரைபடம் கிடைமட்டத்தில் மூன்று மடங்கு விரிகிறது. ஐந்து இடங்களையும் மென்மையான சைன் வளைவால் இணைக்கவும். வலது முனை இடைவெளியில் சேராததால் «x=6\pi»-இல் திறந்த வட்டம் இடுக.')],
          b('One sine cycle on the half-open interval.', 'வலது முனை சேராத இடைவெளியில் ஒரு சைன் சுற்று.', r'0\le x<6\pi'),
          figure={'src':'sine-one-period.svg',
                  'alt':pair('Sine curve from an included zero at 0, through a peak at 3π/2, a zero at 3π, and a trough at 9π/2, to an excluded zero at 6π.',
                             '0-இல் உள்ள தொடக்கப் பூச்சியத்திலிருந்து 3π/2-இல் உச்சம், 3π-இல் பூச்சியம், 9π/2-இல் தாழ்வு வழியாக 6π-இல் சேராத பூச்சியம் வரை சைன் வளைவு.'),
                  'caption':b('The open circle excludes the right endpoint.', 'திறந்த வட்டம் வலது முனை சேராது என்பதைக் காட்டுகிறது.')}),
        q('4-i', [b(r'Rewrite the inside angle as «\pi-\dfrac\pi3». The sine of a supplementary angle is unchanged.',
                     r'உள்ளிருக்கும் கோணத்தை «\pi-\dfrac\pi3» என எழுதுக. மிகைநிரப்புக் கோணங்களின் சைன் மதிப்பு ஒன்றே.',
                     r'\sin\dfrac{2\pi}{3}=\sin\dfrac\pi3')],
          [b(r'The inverse sine returns the unique angle in «[-\dfrac\pi2,\dfrac\pi2]» with the given sine. «\dfrac\pi3» is inside that interval, while the original angle is outside.',
             r'கொடுத்த சைன் மதிப்பைக் கொண்ட «[-\dfrac\pi2,\dfrac\pi2]» இடைவெளியின் ஒரே கோணத்தை நேர்மாறு சைன் தருகிறது. «\dfrac\pi3» அவ்விடைவெளியில் உள்ளது. முதலில் கொடுத்த கோணம் அவ்விடைவெளிக்கு வெளியே உள்ளது.')],
          b('The principal value is', 'முதன்மை மதிப்பு', r'\dfrac\pi3')),
        q('4-ii', [b(r'Write «\dfrac{5\pi}{4}=\pi+\dfrac\pi4». Its sine is the negative of the sine of «\dfrac\pi4».',
                      r'«\dfrac{5\pi}{4}=\pi+\dfrac\pi4» என எழுதுக. அதன் சைன் மதிப்பு «\dfrac\pi4»-ன் சைன் மதிப்பின் எதிரெண்.',
                      r'\sin\dfrac{5\pi}{4}=\sin\left(-\dfrac\pi4\right)')],
          [b(r'«-\dfrac\pi4» is within the inverse sine range «[-\dfrac\pi2,\dfrac\pi2]». This is the angle returned by the inverse, even though other angles have the same sine.',
             r'«-\dfrac\pi4» நேர்மாறு சைனின் வீச்சகமான «[-\dfrac\pi2,\dfrac\pi2]»-க்குள் உள்ளது. அதே சைன் மதிப்புடைய பிற கோணங்கள் இருந்தாலும் நேர்மாறு சார்பு தருவது இக்கோணமே.')],
          b('The principal value is', 'முதன்மை மதிப்பு', r'-\dfrac\pi4')),
        q('5', [b(r'The domain is «[-1,1]». For «0<x\le1», set «t=\sin^{-1}x». Since «\sin u<u» for «0<u\le\dfrac\pi2», we have',
                   r'சார்பகம் «[-1,1]». «0<x\le1» எனில் «t=\sin^{-1}x» என்க. «0<u\le\dfrac\pi2»-க்கு «\sin u<u» என்பதால்',
                   r'\sin x<x=\sin t<t=\sin^{-1}x')],
          [b(r'On the positive interval up to «\dfrac\pi2», the derivative of «u-\sin u» is «1-\cos u>0». Its value at zero is zero, proving the strict inequality. Both sine and inverse sine are odd, so negative inputs cannot give equality either.',
             r'பூச்சியத்திலிருந்து «\dfrac\pi2» வரையிலான மிகையெண் இடைவெளியில் «u-\sin u»-ன் வகைக்கெழு «1-\cos u>0». பூச்சியத்தில் அதன் மதிப்பு பூச்சியம். இதனால் கண்டிப்பான சமனின்மை கிடைக்கிறது. சைனும் நேர்மாறு சைனும் ஒற்றைச் சார்புகள் என்பதால் குறையெண் உள்ளீடுகளிலும் சமம் கிடைக்காது.')],
          b('At zero both sides are zero, so the only solution is', 'பூச்சியத்தில் இரு பக்கங்களும் பூச்சியம். எனவே ஒரே தீர்வு',r'x=0')),
        q('6-i', [b(r'Require «x\ne0» and impose the inverse sine input bounds.',
                     r'«x\ne0» வேண்டும். நேர்மாறு சைன் உள்ளீட்டின் எல்லைகளை விதிக்கவும்.',
                     r'\left|\dfrac{x^2+1}{2x}\right|\le1', r'x^2+1\le2|x|',r'(|x|-1)^2\le0')],
          [b(r'A real square is nonnegative, so the last inequality forces it to be zero. Both «x=1» and «x=-1» give defined inputs, respectively 1 and −1. The brackets of the inverse sine domain include both endpoints.',
             r'மெய்யெண்ணின் வர்க்கம் குறையெண்ணல்ல. எனவே கடைசி சமனின்மையில் வர்க்கம் பூச்சியமாக வேண்டும். «x=1», «x=-1» ஆகியவற்றில் உள்ளீடுகள் முறையே 1, −1. நேர்மாறு சைனின் சார்பகத்தில் இரு எல்லைகளும் சேரும்.')],
          b('The domain is', 'சார்பகம்',r'\{-1,1\}')),
        q('6-ii', [b('Apply the inverse sine input bounds, then add one and divide by two.',
                      'நேர்மாறு சைன் உள்ளீட்டின் எல்லைகளை எழுதுக. பின்னர் ஒன்றைக் கூட்டி இரண்டால் வகுக்கவும்.',
                      r'-1\le2x-1\le1',r'0\le2x\le2',r'0\le x\le1')],
          [b('The factor and the constant outside the inverse sine change the output. Only the inner argument decides which inputs the function accepts. At 0 and 1 the argument is −1 and 1, so both are allowed.',
             'நேர்மாறு சைனுக்கு வெளியே உள்ள பெருக்கியும் மாறிலியும் வெளியீட்டை மாற்றுகின்றன. உள்ளே உள்ள கோவை மட்டுமே சார்பகத்தை நிர்ணயிக்கிறது. 0, 1 ஆகியவற்றில் உள்ளீடுகள் −1, 1 என்பதால் இரு முனைகளும் சேரும்.')],
          b('The domain is', 'சார்பகம்',r'[0,1]')),
        q('7', [b(r'The sine addition formula combines the two terms. Then reflect the angle into the inverse sine range.',
                   r'சைன் கூட்டல் சூத்திரத்தால் இரு உறுப்புகளையும் இணைக்கவும். பின்னர் நேர்மாறு சைனின் வீச்சகத்தில் உள்ள கோணத்தைக் காண்க.',
                   r'\sin\left(\dfrac{5\pi}9+\dfrac\pi9\right)',r'=\sin\dfrac{2\pi}3=\sin\dfrac\pi3')],
          [b(r'The inside expression has the form «\sin A\cos B+\cos A\sin B». The angles add to «\dfrac{2\pi}3». Its supplement «\dfrac\pi3» has the same sine and belongs to the required principal interval.',
             r'உள்ளே உள்ள கோவை «\sin A\cos B+\cos A\sin B» என்ற வடிவில் உள்ளது. கோணங்களைக் கூட்ட «\dfrac{2\pi}3» கிடைக்கும். அதன் மிகைநிரப்புக் கோணமான «\dfrac\pi3» அதே சைன் மதிப்பைக் கொண்டது; அது முதன்மை மதிப்பின் இடைவெளியிலும் உள்ளது.')],
          b('The principal value is', 'முதன்மை மதிப்பு',r'\dfrac\pi3')),
    ]
