"""Bilingual conic classification after normalization."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch5-ex5-3-2025.json')


def records():
    q = partial(textbook_item, SOURCE)
    return [
        q('1',[b('Divide by 7 to normalize the equation.',
                   'சமன்பாட்டின் வலப்பக்கம் 1 ஆகுமாறு 7-ஆல் வகுக்கவும்.',r'\dfrac{x^2}{7/2}-\dfrac{y^2}7=1')],
          [b('The two squared terms have opposite signs. The positive term is horizontal, so the two branches open left and right.',
             'இரு வர்க்க உறுப்புகளின் குறிகள் எதிரெதிர். கிடைமட்ட வர்க்க உறுப்பு நேர்மம் என்பதால் இரு கிளைகளும் இடப்புறமும் வலப்புறமும் திறக்கின்றன.')],
          b('A hyperbola.','அதிபரவளையம்.')),
        q('2',[b('Divide by 3 and complete the two squares.',
                   '3-ஆல் வகுத்து இரு உறுப்புகளையும் முழு வர்க்கமாக்குக.',
                   r'\left(x-\dfrac23\right)^2+\left(y+\dfrac12\right)^2=-\dfrac{95}{36}')],
          [b('Both printed keys say circle. The equal quadratic coefficients give the form shown above. After completing the squares, the left side is nonnegative and the right side is negative, so there are no real points.',
             'இரு அச்சு விடைக்குறிப்புகளும் வட்டம் எனக் குறிப்பிடுகின்றன. சம வர்க்கக் கெழுக்களால் மேலுள்ள வடிவம் கிடைக்கிறது. முழு வர்க்கமாக்கிய பின் இடப்பக்கம் குறையெண்ணாகாது. வலப்பக்கம் குறையெண். எனவே மெய்ப்புள்ளிகள் எதுவும் இல்லை.')],
          b('An empty real locus.','மெய்யெண் நியமப்பாதை வெற்றுக் கணம்.')),
        q('3',[b('Divide by the positive right-hand constant.',
                   'வலப்பக்க மிகையெண் மாறிலியால் வகுக்கவும்.',r'\dfrac{x^2}{14/3}+\dfrac{y^2}7=1')],
          [b('Both denominators are positive and unequal. That gives a real ellipse, with the larger denominator on the vertical coordinate.',
             'இரு பகுதிகளும் மிகையெண்கள்; அவை சமமல்ல. இதனால் மெய் நீள்வட்டம் கிடைக்கிறது. செங்குத்து ஆயத்திற்குப் பெரிய பகுதி உள்ளது.')],
          b('An ellipse.','நீள்வட்டம்.')),
        q('4',[b('Complete both squares.',
                   'இரு உறுப்புகளையும் முழு வர்க்கமாக்குக.',r'\left(x+\dfrac12\right)^2+\left(y-\dfrac12\right)^2=\dfrac12')],
          [b('Both squared terms have the same positive coefficient and the squared radius is positive. The two shifts put the centre half a unit left and half a unit up.',
             'இரு வர்க்க உறுப்புகளுக்கும் ஒரே நேர்மக் கெழு; ஆரத்தின் வர்க்கமும் மிகையெண். இடமாற்றங்களின்படி மையம் அரை அலகு இடப்புறமும் அரை அலகு மேலேயும் அமைந்துள்ளது.')],
          b('A circle.','வட்டம்.')),
        q('5',[b('Group the horizontal and vertical terms and complete their squares. Divide by the resulting constant.',
                   'கிடைமட்ட, செங்குத்து உறுப்புகளைத் தனித்தனியாகத் தொகுத்து முழு வர்க்கமாக்குக. கிடைத்த மாறிலியால் வகுக்கவும்.',
                   r'11(x-2)^2-25(y-1)^2=275',r'\dfrac{(x-2)^2}{25}-\dfrac{(y-1)^2}{11}=1')],
          [b('After translating to the centre, one square is positive and the other is negative. The right side is nonzero, so the branches form a hyperbola.',
             'மையத்திற்கு இடமாற்றிய பின் ஒரு வர்க்க உறுப்பு நேர்மம்; மற்றது எதிர்மம். வலப்புறம் பூச்சியமல்ல என்பதால் கிளைகள் அதிபரவளையத்தை அமைக்கின்றன.')],
          b('A hyperbola.','அதிபரவளையம்.')),
        q('6',[b(r'Only «y» has a squared term. Complete that square and factor the linear expression in «x».',
                   r'«y»-க்கு மட்டுமே வர்க்க உறுப்பு உள்ளது. அதை முழு வர்க்கமாக்கி «x»-இன் நேரிய கோவையைக் காரணிப்படுத்துக.',
                   r'\left(y+\dfrac32\right)^2=-4\left(x+\dfrac7{16}\right)')],
          [b('A vertical square equals a nonzero horizontal linear term, which is the standard form of a horizontal parabola. The negative coefficient means it opens left.',
             'செங்குத்து வர்க்க உறுப்பு பூச்சியமற்ற கிடைமட்ட நேரிய உறுப்புக்குச் சமம். இது கிடைமட்டப் பரவளையத்தின் திட்ட வடிவம். எதிர்மக் கெழு இடப்புறம் திறப்பதைக் காட்டுகிறது.')],
          b('A parabola.','பரவளையம்.')),
    ]
