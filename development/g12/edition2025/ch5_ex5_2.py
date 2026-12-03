"""Bilingual conic equations and defining geometric properties for Exercise 5.2."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch5-ex5-2-2025.json')


def records():
    q = partial(textbook_item, SOURCE)
    return equation_records(q) + list(parabola_properties(q)) + list(central_conic_properties(q)) + proofs(q) + list(central_conic_properties(q, shifted=True))


def equation_records(q):
    return [
        q('1-i',[b('Equate squared distances to the focus and the directrix.',
                   'குவியத்திற்கும் இயக்குவரைக்கும் உள்ள தொலைவுகளின் வர்க்கங்களைச் சமமாக்குக.',
                   r'(x-4)^2+y^2=(x+4)^2')],
          [b('For a parabola, each point is equidistant from the focus and the directrix. The distance to a vertical line is the absolute horizontal difference. Squaring removes that absolute value.',
             'பரவளையத்தின் ஒவ்வொரு புள்ளியும் குவியத்திற்கும் இயக்குவரைக்கும் சமத் தொலைவில் உள்ளது. செங்குத்துக் கோட்டுக்கான தொலைவு கிடைமட்ட வேறுபாட்டின் மட்டு. வர்க்கப்படுத்தினால் மட்டு நீங்கும்.')],
          b('The equation is','சமன்பாடு',r'y^2=16x')),
        q('1-ii',[b(r'Write the vertical-axis parabola with vertex «(0,k)». Substitute «(2,-3)».',
                    r'«(0,k)» முனையுடைய செங்குத்து அச்சுப் பரவளையத்தை எழுதுக. «(2,-3)»-ஐப் பிரதியிடுக.',
                    r'x^2=4a(y-k)',r'4=4a(-3-k)')],
          [b(r'Symmetry about the vertical axis fixes the horizontal coordinate of the vertex only. The parameter «k» can vary except at «-3», where the required point would lie on the vertex line with nonzero horizontal coordinate. The printed key uses «k=0».',
             r'செங்குத்து அச்சைப் பற்றிய சமச்சீர் முனையின் கிடைமட்ட ஆயத்தை மட்டும் நிர்ணயிக்கிறது. «k» மாறலாம். «-3» மட்டும் இயலாது; அப்போது புள்ளி முனையின் கிடைமட்டக் கோட்டில், பூச்சியமற்ற கிடைமட்ட ஆயத்துடன் அமையும். அச்சிட்ட விடைக்குறிப்பு «k=0»-ஐப் பயன்படுத்துகிறது.')],
          b('The family and the origin-vertex case are','சமன்பாட்டுக் குடும்பமும் ஆதிப்புள்ளி முனை நிலையும்',
            r'x^2=\dfrac{-4(y-k)}{k+3},\quad k\ne-3',r'k=0:\quad 3x^2=-4y')),
        q('1-iii',[b(r'The focus is 3 units to the right of the vertex «(1,-2)». Use the translated right-opening form.',
                     r'முனை «(1,-2)»-க்கு வலப்புறத்தில் 3 அலகுத் தொலைவில் குவியம் உள்ளது. வலப்புறம் திறக்கும் இடமாற்ற வடிவத்தைப் பயன்படுத்துக.',
                     r'(y-k)^2=4a(x-h)',r'a=3,\quad(h,k)=(1,-2)')],
          [b('The focus shares the vertical coordinate of the vertex, so the axis is horizontal. The focal displacement is positive and the square is on the vertical coordinate.',
             'குவியமும் முனையும் ஒரே செங்குத்து ஆயத்தைக் கொண்டதால் அச்சு கிடைமட்டமானது. குவிய இடப்பெயர்ச்சி நேர்மம்; செங்குத்து ஆயம் வர்க்கப்படுத்தப்படுகிறது.')],
          b('The equation is','சமன்பாடு',r'(y+2)^2=12(x-1)')),
        q('1-iv',[b(r'The focus is the midpoint «(4,0)» of the vertical latus rectum. Its length is 16, so the focal distance is 4.',
                    r'செங்குத்துச் செவ்வகலத்தின் நடுப்புள்ளி «(4,0)» குவியம். அதன் நீளம் 16 என்பதால் குவியத் தொலைவு 4.',r'4|a|=16')],
          [b(r'The axis is horizontal, perpendicular to the given chord. The vertex may lie 4 units either side of the focus. A vertex at «(0,0)» gives the right-opening printed answer. A vertex at «(8,0)» gives the left-opening alternative.',
             r'அச்சு கொடுத்த நாணுக்குச் செங்குத்தாகக் கிடைமட்டமாக உள்ளது. குவியத்திலிருந்து 4 அலகுத் தொலைவில் எந்தப் பக்கத்திலும் முனை அமையலாம். «(0,0)» என்ற முனை வலப்புறம் திறக்கும் அச்சிட்ட விடையைத் தரும். «(8,0)» என்ற முனை இடப்புறம் திறக்கும் மாற்றுத் தீர்வைத் தரும்.')],
          b('Both equations meet the stated endpoints.','இரு சமன்பாடுகளும் கொடுத்த முனைப்புள்ளிகளை நிறைவு செய்கின்றன.',r'y^2=16x',r'y^2=-16(x-8)')),
        q('2-i',[b(r'The focal distance from the centre is «c=3». Use «e=c/a» and the ellipse relation.',
                    r'மையத்திலிருந்து குவியத் தொலைவு «c=3». «e=c/a» மற்றும் நீள்வட்டத் தொடர்பைப் பயன்படுத்துக.',
                    r'a=6,\quad b^2=36-9=27')],
          [b('The foci lie on the horizontal axis, so the larger squared semiaxis is the denominator of the horizontal coordinate term.',
             'குவியங்கள் கிடைமட்ட அச்சில் இருப்பதால் அரை நெட்டச்சின் வர்க்கம் கிடைமட்ட ஆய உறுப்பின் பகுதியில் அமையும்.')],
          b('The ellipse is','நீள்வட்டம்',r'\dfrac{x^2}{36}+\dfrac{y^2}{27}=1')),
        q('2-ii',[b(r'The vertices give «a=5» and the foci give «c=4». The major axis is vertical.',
                     r'முனைகளிலிருந்து «a=5», குவியங்களிலிருந்து «c=4». நெட்டச்சு செங்குத்தானது.',r'b^2=a^2-c^2=25-16=9')],
          [b(r'The centre is the common midpoint of the two vertices and two foci. The vertical denominator is «a^2», while the horizontal denominator is «b^2».',
             r'இரு முனைகளுக்கும் இரு குவியங்களுக்கும் பொதுவான நடுப்புள்ளி மையம். செங்குத்து ஆயத்தின் பகுதி «a^2», கிடைமட்ட ஆயத்தின் பகுதி «b^2».')],
          b('The ellipse is','நீள்வட்டம்',r'\dfrac{x^2}{9}+\dfrac{y^2}{25}=1')),
        q('2-iii',[b(r'From the latus rectum, «b^2=4a». From eccentricity, «c=\dfrac35 a». Substitute into the ellipse relation.',
                      r'செவ்வகலத்திலிருந்து «b^2=4a». மையத் தொலைத்தகவிலிருந்து «c=\dfrac35 a». நீள்வட்டத் தொடர்பில் பிரதியிடுக.',
                      r'4a=a^2\left(1-\dfrac9{25}\right)',r'a=\dfrac{25}4,\quad b^2=25')],
          [b(r'The major semiaxis «a» is positive, so cancelling one factor of «a» is valid. The given major axis is horizontal, and its squared semiaxis is «\dfrac{625}{16}».',
             r'அரை நெட்டச்சு «a» மிகையெண் என்பதால் ஒரு «a» காரணியை நீக்கலாம். கொடுத்த நெட்டச்சு கிடைமட்டமானது; அதன் அரை நீளத்தின் வர்க்கம் «\dfrac{625}{16}».')],
          b('The ellipse is','நீள்வட்டம்',r'\dfrac{16x^2}{625}+\dfrac{y^2}{25}=1')),
        q('2-iv',[b(r'The focal separation is «2c=4\sqrt2». The latus rectum gives «b^2=2a».',
                     r'குவியங்களுக்கிடையே «2c=4\sqrt2». செவ்வகலத்திலிருந்து «b^2=2a».',r'a^2-2a=8',r'(a-4)(a+2)=0')],
          [b(r'Only «a=4» is a length. Therefore «b^2=8» and the larger denominator 16 belongs to the vertical coordinate.',
             r'«a=4» மட்டுமே நீளம். எனவே «b^2=8»; பெரிய பகுதி 16 செங்குத்து ஆயத்துக்கு உரியது.')],
          b('The ellipse is','நீள்வட்டம்',r'\dfrac{x^2}{8}+\dfrac{y^2}{16}=1')),
        q('3-i',[b(r'The horizontal foci give «c=2». Solve «e=c/a» and use the hyperbola relation.',
                    r'கிடைமட்டக் குவியங்களிலிருந்து «c=2». «e=c/a»-ஐத் தீர்த்து அதிபரவளையத் தொடர்பைப் பயன்படுத்துக.',
                    r'a=\dfrac43',r'b^2=c^2-a^2=\dfrac{20}9')],
          [b('For a hyperbola the focal distance squared is the sum of the two squared semiaxes. The horizontal coordinate has the positive term because the foci lie on that axis.',
             'அதிபரவளையத்தில் குவியத் தொலைவின் வர்க்கம் இரு அரை அச்சுகளின் வர்க்கங்களின் கூடுதல். குவியங்கள் கிடைமட்ட அச்சில் இருப்பதால் கிடைமட்ட ஆய உறுப்பு நேர்மம்.')],
          b('The hyperbola is','அதிபரவளையம்',r'\dfrac{9x^2}{16}-\dfrac{9y^2}{20}=1')),
        q('3-ii',[b(r'Measure from the centre: «c=8-2=6», and the distance to the directrix is «d=4-2=2». Use «d=a^2/c».',
                     r'மையத்திலிருந்து «c=8-2=6», இயக்குவரைத் தொலைவு «d=4-2=2». «d=a^2/c»-ஐப் பயன்படுத்துக.',
                     r'a^2=cd=12',r'b^2=c^2-a^2=24')],
          [b(r'The focus and its directrix are both to the right of «(2,1)», so the positive squared term is horizontal. The directrix distance is «a/e», which equals «a^2/c» since «e=c/a».',
             r'குவியமும் அதற்குரிய இயக்குவரையும் «(2,1)»-க்கு வலப்புறம் உள்ளன. எனவே நேர்ம வர்க்க உறுப்பு கிடைமட்டமானது. இயக்குவரைத் தொலைவு «a/e». «e=c/a» என்பதால் அது «a^2/c».')],
          b('The hyperbola is','அதிபரவளையம்',r'\dfrac{(x-2)^2}{12}-\dfrac{(y-1)^2}{24}=1')),
        q('3-iii',[b(r'The transverse semiaxis is «a=4». The centre can be «(h,0)». Substitute «(5,-2)» into the horizontal standard form.',
                      r'அரைக் குறுக்கச்சு «a=4». மையம் «(h,0)» ஆகலாம். கிடைமட்டத் திட்ட வடிவத்தில் «(5,-2)»-ஐப் பிரதியிடுக.',
                      r'\dfrac{(5-h)^2}{16}-\dfrac4{b^2}=1',r'b^2=\dfrac{64}{(5-h)^2-16}')],
          [b(r'The squared conjugate semiaxis must be positive, so «|5-h|>4». The axis condition fixes only the vertical coordinate of the centre. In particular «h=0» gives the textbook answer.',
             r'அரை இணை அச்சின் வர்க்கம் மிகையெண்ணாக வேண்டும். எனவே «|5-h|>4». அச்சு நிபந்தனை மையத்தின் செங்குத்து ஆயத்தை மட்டும் நிர்ணயிக்கிறது. குறிப்பாக «h=0» பாடநூல் விடையைத் தருகிறது.')],
          b('The family and the origin-centred case are','சமன்பாட்டுக் குடும்பமும் ஆதிப்புள்ளி மைய நிலையும்',
            r'\dfrac{(x-h)^2}{16}-\dfrac{y^2}{b^2}=1',r'b^2=\dfrac{64}{(5-h)^2-16},\quad |5-h|>4',
            r'h=0:\quad\dfrac{x^2}{16}-\dfrac{9y^2}{64}=1')),
    ]


def parabola_properties(q):
    cases = [
        ('i',True, r'y^2=4(4)x',r'p=4', '(0,0)','(4,0)','x=-4',16),
        ('ii',False,r'x^2=4(6)y',r'p=6','(0,0)','(0,6)','y=-6',24),
        ('iii',True,r'y^2=4(-2)x',r'p=-2','(0,0)','(-2,0)','x=2',8),
        ('iv',False,r'(x-1)^2=-8(y+2)',r'p=-2','(1,-2)','(1,-4)','y=0',8),
        ('v',True,r'(y-2)^2=8(x-1)',r'p=2','(1,2)','(3,2)','x=-1',8),
    ]
    for part,horizontal,form,parameter,vertex,focus,directrix,length in cases:
        if horizontal:
            standard=r'(y-k)^2=4p(x-h)'
            coordinates=r'F(h+p,k),\quad x=h-p'
            explanation=b(r'The signed parameter «p» moves the focus horizontally from the vertex. The directrix is equally far on the other side. The length is positive, so use «4|p|».',
                          r'குறியுடன் கூடிய அளவுரு «p» குவியத்தை முனையிலிருந்து கிடைமட்டமாக நகர்த்துகிறது. இயக்குவரை எதிர்ப்பக்கத்தில் அதே தொலைவில் உள்ளது. நீளம் மிகையெண் என்பதால் «4|p|»-ஐப் பயன்படுத்துக.',coordinates)
        else:
            standard=r'(x-h)^2=4p(y-k)'
            coordinates=r'F(h,k+p),\quad y=k-p'
            explanation=b(r'The signed parameter «p» moves the focus vertically from the vertex. The directrix is equally far on the other side. The latus rectum has length «4|p|».',
                          r'குறியுடன் கூடிய அளவுரு «p» குவியத்தை முனையிலிருந்து செங்குத்தாக நகர்த்துகிறது. இயக்குவரை எதிர்ப்பக்கத்தில் அதே தொலைவில் உள்ளது. செவ்வகல நீளம் «4|p|».',coordinates)
        yield q(f'4-{part}', [b(r'Write the equation in standard form. Compare the coefficient with «4p».',
                                 r'சமன்பாட்டைத் திட்ட வடிவில் எழுதுக. கெழுவை «4p»-உடன் ஒப்பிடுக.',standard,form,parameter)],
                [explanation], b('Vertex, focus, directrix and latus rectum length.',
                                 'முறையே முனை, குவியம், இயக்குவரை, செவ்வகல நீளம்.',
                                 f'V{vertex},\\quad F{focus}',f'{directrix},\\quad {length}'))


def central_conic_properties(q, shifted=False):
    cases = [
        ('i',True,True,'(0,0)','25','9','4',r'(\pm4,0)',r'(\pm5,0)',r'x=\pm\dfrac{25}4'),
        ('ii',True,False,'(0,0)','10','3',r'\sqrt7',r'(0,\pm\sqrt7)',r'(0,\pm\sqrt{10})',r'y=\pm\dfrac{10}{\sqrt7}'),
        ('iii',False,True,'(0,0)','25','144','13',r'(\pm13,0)',r'(\pm5,0)',r'x=\pm\dfrac{25}{13}'),
        ('iv',False,False,'(0,0)','16','9','5',r'(0,\pm5)',r'(0,\pm4)',r'y=\pm\dfrac{16}5'),
    ] if not shifted else [
        ('i',True,False,'(3,4)','289','225','8',r'(3,4\pm8)',r'(3,4\pm17)',r'y=4\pm\dfrac{289}8'),
        ('ii',True,True,'(-1,2)','100','64','6',r'(-1\pm6,2)',r'(-1\pm10,2)',r'x=-1\pm\dfrac{50}3'),
        ('iii',False,True,'(-3,4)','225','64','17',r'(-3\pm17,4)',r'(-3\pm15,4)',r'x=-3\pm\dfrac{225}{17}'),
        ('iv',False,False,'(-1,2)','25','16',r'\sqrt{41}',r'(-1,2\pm\sqrt{41})',r'(-1,2\pm5)',r'y=2\pm\dfrac{25}{\sqrt{41}}'),
        ('v',True,False,'(4,-2)','18','12',r'\sqrt6',r'(4,-2\pm\sqrt6)',r'(4,-2\pm3\sqrt2)',r'y=-2\pm3\sqrt6'),
        ('vi',False,True,'(2,-3)','1','9',r'\sqrt{10}',r'(2\pm\sqrt{10},-3)',r'(2\pm1,-3)',r'x=2\pm\dfrac1{\sqrt{10}}'),
    ]
    normalized = {'v':r'\dfrac{(x-4)^2}{12}+\dfrac{(y+2)^2}{18}=1',
                  'vi':r'(x-2)^2-\dfrac{(y+3)^2}{9}=1'}
    for part,ellipse,horizontal,centre,a2,b2,c,foci,vertices,directrices in cases:
        symbol = 'x' if horizontal else 'y'
        branch = 'major' if ellipse else 'transverse'
        axis= 'நெட்டச்சு' if ellipse else 'குறுக்கச்சு'
        kind = 'Ellipse' if ellipse else 'Hyperbola'
        tamil = 'நீள்வட்டம்' if ellipse else 'அதிபரவளையம்'
        relation = r'c^2=a^2-b^2' if ellipse else r'c^2=a^2+b^2'
        math=[]
        if part in normalized:
            quick_en = 'Complete both squares and divide to make the right side 1.'
            quick_ta = 'இரண்டையும் முழு வர்க்கமாக்கி, வலப்பக்கம் 1 ஆகுமாறு வகுக்கவும்.'
            math.append(normalized[part])
        elif ellipse:
            quick_en = 'Both squared terms are positive, so the conic is an ellipse. The larger denominator identifies the major axis.'
            quick_ta = 'இரு வர்க்க உறுப்புகளும் நேர்மம் என்பதால் இது நீள்வட்டம். பெரிய பகுதி நெட்டச்சை அடையாளப்படுத்துகிறது.'
        else:
            quick_en = 'The squared terms have opposite signs, so the conic is a hyperbola. The positive term identifies the transverse axis.'
            quick_ta = 'வர்க்க உறுப்புகளின் குறிகள் எதிரெதிர் என்பதால் இது அதிபரவளையம். நேர்ம உறுப்பு குறுக்கச்சை அடையாளப்படுத்துகிறது.'
        math.extend((f'a^2={a2},\\quad b^2={b2}',f'{relation},\\quad c={c}'))
        yield q(f'{8 if shifted else 5}-{part}', [b(quick_en,quick_ta,*math)],
                [b(f'The {branch} axis runs parallel to «{symbol}». The vertices are one semiaxis «a» from the centre, the foci are «c» away, and each directrix is «\\dfrac{{a^2}}c» away along that same axis.',
                   f'{axis} «{symbol}»-அச்சுக்கு இணையானது. முனைகள் மையத்திலிருந்து அரை அச்சு «a» தொலைவிலும், குவியங்கள் «c» தொலைவிலும், இயக்குவரைகள் அதே அச்சு வழியாக «\\dfrac{{a^2}}c» தொலைவிலும் உள்ளன.')],
                b(f'{kind}. Centre, foci, vertices and directrices in order.',
                  f'{tamil}. முறையே மையம், குவியங்கள், முனைகள், இயக்குவரைகள்.',
                  f'C{centre}',foci,vertices,directrices))


def proofs(q):
    return [
        q('6',[b(r'A latus rectum passes through a focus and is perpendicular to the transverse axis. Use «x=c» in the given equation.',
                   r'செவ்வகலம் குவியம் வழிச் சென்று குறுக்கச்சுக்குச் செங்குத்தாக உள்ளது. கொடுத்த சமன்பாட்டில் «x=c» எனப் பிரதியிடுக.',
                   r'\dfrac{y^2}{b^2}=\dfrac{c^2-a^2}{a^2}=\dfrac{b^2}{a^2}',r'y=\pm\dfrac{b^2}a')],
          [b(r'Use «c^2=a^2+b^2». Both endpoints have the same horizontal coordinate, so the chord length is the difference of their vertical coordinates. The focus on the other side gives the same value since the calculation uses «c^2».',
             r'«c^2=a^2+b^2»-ஐப் பயன்படுத்துக. இரு முனைகளும் ஒரே கிடைமட்ட ஆயத்தைக் கொண்டதால் நாணின் நீளம் செங்குத்து ஆயங்களின் வேறுபாடு. கணக்கில் «c^2» வருவதால் எதிர்ப்புறக் குவியத்திலும் அதே நீளம் கிடைக்கும்.')],
          b('The latus rectum length is','செவ்வகல நீளம்',r'\dfrac{2b^2}a')),
        q('7',[b(r'Translate and rotate the axes so the hyperbola is centred at the origin and opens horizontally. Write the foci as «(\pm c,0)» and set «e=c/a>1».',
                   r'மையம் ஆதிப்புள்ளியாகவும் அதிபரவளையம் கிடைமட்டமாகத் திறக்குமாறும் அச்சுகளை நகர்த்திச் சுழற்றுக. குவியங்கள் «(\pm c,0)»; «e=c/a>1» என்க.',
                   r'y^2=b^2\left(\dfrac{x^2}{a^2}-1\right)',r'(x\mp c)^2+y^2=(ex\mp a)^2')],
          [b(r'The squared-distance equality uses «c^2=a^2+b^2». On the right branch «x\ge a», both «ex-a» and «ex+a» are positive, so their distances differ by «2a». On the left branch, reflection interchanges the foci and preserves the absolute difference.',
             r'தொலைவு வர்க்கச் சமன்பாட்டில் «c^2=a^2+b^2» பயன்படுகிறது. வலக்கிளையில் «x\ge a»; «ex-a», «ex+a» இரண்டும் மிகையெண். எனவே தொலைவுகளின் வேறுபாடு «2a». இடக்கிளையில் பிரதிபலிப்பு குவியங்களை இடமாற்றும்; மட்டு வேறுபாடு மாறாது.')],
          b('The absolute difference equals the transverse-axis length.','மட்டு வேறுபாடு குறுக்கச்சின் நீளத்திற்குச் சமம்.',r'|PF_1-PF_2|=2a')),
    ]
