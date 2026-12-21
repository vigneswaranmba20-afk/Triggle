"""Grade 12 Chapters 3–6. Exam working is independent of Detailed stage indexes.

The numbered selections below refer to the one-based, authored «TeX» spans
in a particular heading. They never parse prose or translate a sentence.
All other equations come from the corresponding scored milestone.
"""
import json
from pathlib import Path


def scripts():
    # Replacements for whole milestones. Each entry is label pair + displays.
    return {
        'example-3.5': [
            ('Common scale', 'பொதுக் காரணி',
             r'k\ne0,\quad (p,q,r)\ne(0,0,0)',
             r'(x-kp)(x-kq)(x-kr)',
             r'=[x^2-k(p+q)x+k^2pq](x-kr)',
             r'=x^3-k(p+q+r)x^2',
             r'\quad+k^2(pq+qr+rp)x-k^3pqr'),
            ('All three conditions for the same k', 'ஒரே k க்கான மூன்று நிபந்தனைகள்',
             r'a=-k(p+q+r)', r'b=k^2(pq+qr+rp)', r'c=-k^3pqr',
             r'\therefore\ pqr\,a^3=c(p+q+r)^3')],
        'example-3.14': [
            ('Centre at the origin', 'மையம் ஆதியில்', r'x^2+y^2=r^2,\quad r>0'),
            ('Nonvertical line', 'செங்குத்தல்லாத கோடு', r'y=mx+c',
             r'x^2+(mx+c)^2=r^2', r'(1+m^2)x^2+2mcx+c^2-r^2=0',
             r'1+m^2>0\Rightarrow N_x\le2'),
            ('Vertical line', 'செங்குத்துக் கோடு', r'x=k,\quad y^2=r^2-k^2', r'N_y\le2')],
        'example-4.14': [
            ('', '', r'\cot\theta=\dfrac17>0,\quad 0<\theta<\dfrac\pi2', r'\tan\theta=7'),
            ('', '', r'h=\sqrt{1^2+7^2}=5\sqrt2', r'\cos\theta=\dfrac1{5\sqrt2}')],
        'example-4.15': [
            ('', '', r'|x|>1,\quad \alpha=\cot^{-1}\dfrac1{\sqrt{x^2-1}}',
             r'\cot\alpha>0,\quad 0<\alpha<\dfrac\pi2'),
            ('Principal values', 'முதன்மை மதிப்புகள்',
             r'\sec\alpha=\sqrt{1+(x^2-1)}=|x|', r'\alpha=\sec^{-1}|x|',
             r'x>1:\quad\sec^{-1}x=\alpha',
             r'x<-1:\quad\sec(\pi-\alpha)=-|x|=x',
             r'\therefore\ \sec^{-1}x=\pi-\alpha\ne\alpha')],
        'example-4.18': [
            ('(i)', '(i)', r'\sin^{-1}(-\tfrac12)=-\dfrac\pi6',
             r'\sin(\tfrac\pi3+\tfrac\pi6)=1'),
            ('(ii)', '(ii)', r'\theta=\cos^{-1}\dfrac18,\quad 0<\theta<\dfrac\pi2',
             r'\cos\dfrac\theta2=\sqrt{\dfrac{1+\frac18}{2}}=\dfrac34'),
            ('(iii)', '(iii)', r't=2\tan^{-1}a,\quad -\pi<t<\pi',
             r'\sin t=\dfrac{2a}{1+a^2},\quad\cos t=\dfrac{1-a^2}{1+a^2}',
             r'\cos^{-1}(\cos t)=|t|', r'S=\dfrac{\sin^{-1}(\sin t)+|t|}{2}'),
            ('', '', r'|a|\le1:\quad |t|\le\dfrac\pi2,\quad S=\dfrac{t+|t|}{2}',
             r'-1\le a\le0:\quad S=0,\quad\tan S=0',
             r'0<a<1:\quad S=t,\quad\tan S=\dfrac{2a}{1-a^2}'),
            ('', '', r'a<-1:\quad 2S=(-\pi-t)-t',
             r'\tan S=\cot t=\dfrac{1-a^2}{2a}',
             r'a\ge1:\quad 2S=(\pi-t)+t=\pi', r'\cos S=0')],
        'example-4.23': [
            ('', '', r'\theta_k=\tan^{-1}a_k,\quad a_k-a_{k-1}=d',
             r'1+a_{k-1}a_k\ne0\quad(2\le k\le n)', r'1+a_1a_n\ne0',
             r'\tan(\theta_k-\theta_{k-1})=\dfrac{d}{1+a_{k-1}a_k}'),
            ('', '', r'b_k=\tan^{-1}\dfrac d{1+a_{k-1}a_k}',
             r'b_k=\theta_k-\theta_{k-1}+j_k\pi,\quad j_k\in\mathbb Z',
             r'\sum_{k=2}^n b_k=\theta_n-\theta_1+j\pi', r'j=\sum_{k=2}^n j_k\in\mathbb Z'),
            ('', '', r'\tan\Big(\sum_{k=2}^n b_k\Big)=\tan(\theta_n-\theta_1)',
             r'=\dfrac{a_n-a_1}{1+a_1a_n}')],
        'example-4.28': [
            ('', '', r'x\ne\pm2,\quad u=\dfrac{x-1}{x-2},\quad v=\dfrac{x+1}{x+2}',
             r'u+v=\dfrac{2x^2-4}{x^2-4},\quad uv=\dfrac{x^2-1}{x^2-4}',
             r'1-uv=\dfrac{-3}{x^2-4}\ne0'),
            ('', '', r'\dfrac{u+v}{1-uv}=\tan\dfrac\pi4=1',
             r'2x^2-4=-3\Rightarrow x=\pm\dfrac1{\sqrt2}',
             r'u+v=\dfrac67,\quad uv=\dfrac17<1',
             r'\tan^{-1}u+\tan^{-1}v=\tan^{-1}1=\dfrac\pi4')],
        'example-5.15': [
            ('Horizontal major axis', 'கிடைமட்டப் பேரச்சு',
             r'a\ge b>0,\quad x^2=c^2=a^2-b^2',
             r'\dfrac{y^2}{b^2}=1-\dfrac{c^2}{a^2}=\dfrac{b^2}{a^2}',
             r'y=\pm\dfrac{b^2}{a},\quad L=\dfrac{2b^2}{a}'),
            ('Vertical major axis', 'செங்குத்துப் பேரச்சு',
             r'b>a>0,\quad y^2=c^2=b^2-a^2',
             r'\dfrac{x^2}{a^2}=1-\dfrac{c^2}{b^2}=\dfrac{a^2}{b^2}',
             r'x=\pm\dfrac{a^2}{b},\quad L=\dfrac{2a^2}{b}')],
        'example-5.39': [
            ('Opposite foci', 'எதிரெதிர் குவியங்கள்', r'C=(11,0),\quad c^2=484-64=420',
             r'F_{1,2}=(11\pm\sqrt{420},0)', r'c=\sqrt{420}\,\mathrm{cm}=20.4939\ldots\,\mathrm{cm}',
             r'20<\sqrt{420}<20.5')],
        'ex6.3-q7': [
            ('', '', r'\mathbf a\times(\mathbf b\times\mathbf c)',
             r'=(\mathbf a\cdot\mathbf c)\mathbf b-(\mathbf a\cdot\mathbf b)\mathbf c'),
            ('', '', r'\mathbf a\cdot\mathbf c=3+4+3=10', r'\mathbf a\cdot\mathbf b=2-2+3=3'),
            ('Independent vectors', 'சார்பற்ற வெக்டர்கள்',
             r'[\mathbf a,\mathbf b,\mathbf c]=\begin{vmatrix}1&2&3\\2&-1&1\\3&2&1\end{vmatrix}',
             r'=-3+2+21=20\ne0', r'l\mathbf a+m\mathbf b+n\mathbf c=10\mathbf b-3\mathbf c',
             r'\therefore\ (l,m,n)=(0,10,-3)')],
        'ex6.4-q8': [
            ('', '', r'm\notin\{0,-\tfrac25\}',
             r'L_1:(5,2,1)+t(5m+2,-5,1)',
             r'L_2:(0,-\tfrac12,1)+s(1,2m,3)'),
            ('Orthogonal directions', 'செங்குத்தான திசைகள்',
             r'5m+2-10m+3=0\Rightarrow m=1'),
            ('No intersection', 'வெட்டுப்புள்ளி இல்லை',
             r'5+7t=s,\quad t=3s', r't=-\dfrac34,\quad s=-\dfrac14',
             r'y_1=\dfrac{23}4\ne -1=y_2')],
        'ex6.6-q1': [
            ('Positive orientation', 'நேர்மத் திசை', r'\mathbf n=(3,-4,5),\quad |\mathbf n|=\sqrt{50}',
             r'\hat{\mathbf n}=\dfrac{(3,-4,5)}{5\sqrt2}',
             r'\mathbf r\cdot\hat{\mathbf n}=7'),
            ('Unsigned distance', 'குறியற்ற தொலைவு', r'|\mathbf r\cdot\hat{\mathbf n}|=7',
             r'\mathbf r\cdot\hat{\mathbf n}=\pm7')],
    }


# Only the numbered spans carry additional working. A space separates
# milestones. A dash means the corresponding display is self-contained.
SPANS = {
    '3.1':'12 - 1', '3.2':'12 3', '3.3':'123 -', '3.4':'23 1', '3.6':'2 - 1',
    '3.7':'1 -', '3.8':'1 - 1', '3.9':'1 12 1', '3.10':'- -', '3.11':'1 -',
    '3.12':'1 123', '3.13':'1 1', '3.15':'12 - 1', '3.16':'1 -', '3.17':'12 2',
    '3.18':'123 2', '3.19':'1 1 2', '3.20':'1 - 2', '3.21':'- 1', '3.22':'12 1 12',
    '3.23':'- 1 12', '3.24':'- 1 12', '3.25':'12 2', '3.26':'234 1', '3.27':'12 2',
    '3.28':'- 12 12', '3.29':'12 1', '3.30':'12 12 1', '3.31':'3 34 1',
    '4.1':'123', '4.2':'23', '4.3':'1', '4.4':'23 1', '4.5':'123', '4.6':'1',
    '4.7':'23 -', '4.8':'123', '4.9':'1', '4.11':'4123 23', '4.12':'234 23',
    '4.13':'12', '4.16':'21 1', '4.19':'123', '4.20':'- 21', '4.21':'12 21',
    '4.22':'123 1 1', '4.24':'12 -', '4.25':'13 -', '4.26':'123 12', '4.27':'12 123 23',
    '4.29':'1 12', '5.1':'312', '5.2':'3 12 1', '5.3':'2 123', '5.4':'1', '5.5':'12',
    '5.6':'24 1', '5.7':'23 -', '5.8':'2', '5.9':'- 1', '5.10':'1 - -', '5.11':'134',
    '5.12':'123', '5.13':'2 1', '5.14':'1 12', '5.16':'1234', '5.17':'1245',
    '5.18':'234 1', '5.19':'2 12', '5.20':'134', '5.21':'21 -', '5.22':'- 1235',
    '5.23':'- 1234', '5.24':'245', '5.25':'2 -', '5.26':'- 123', '5.27':'1234',
    '5.28':'12', '5.29':'12345 23', '5.30':'12345', '5.31':'12345 -', '5.32':'-',
    '5.33':'123', '5.34':'123 1', '5.35':'12', '5.36':'25 -', '5.37':'1 23',
    '5.38':'123', '5.40':'1234 124', '5.41':'- 345'
}

# Brief reasons where equations alone would lose the proof, domain or model.
LABELS = {
    'ex4.6-q16': (r'Let «A=\tan^{-1}x».', r'«A=\tan^{-1}x» என்க.'),
    'ex4.6-q20': (r'Let «A=\tan^{-1}x».', r'«A=\tan^{-1}x» என்க.'),
    'ex5.6-q4': ('Centre «(1,k)», radius «|k|».', 'மையம் «(1,k)», ஆரம் «|k|».'),
    'ex5.6-q5': ('Equal quadratic coefficients give «b=3». Divide by 3.',
                  'இருபடிக் கெழுக்கள் சமம் என்பதால் «b=3». 3 ஆல் வகுக்கவும்.'),
    'ex5.6-q13': ('Let «h» be the horizontal semi-axis of «E_2». Its vertical semi-axis is 4.',
                   '«E_2»-ன் கிடைமட்ட அரை அச்சின் நீளம் «h» என்க. செங்குத்து அரை அச்சின் நீளம் 4.'),
    'ex5.6-q22': ('Centre «(3,k)», radius «|k|».', 'மையம் «(3,k)», ஆரம் «|k|».'),
    'ex6.10-q11': (r'Let «\mathbf u=\mathbf a\times\mathbf b», «\mathbf v=\mathbf b\times\mathbf c» and «\mathbf w=\mathbf c\times\mathbf a».',
                    r'«\mathbf u=\mathbf a\times\mathbf b», «\mathbf v=\mathbf b\times\mathbf c», «\mathbf w=\mathbf c\times\mathbf a» என்க.'),
    '3.8': ('Real coefficients, conjugate root', 'மெய்க் கெழுக்கள், இணை மூலம்'),
    '3.9': ('Rational coefficients, conjugate root', 'விகிதமுறைக் கெழுக்கள், இணை மூலம்'),
    '3.15': ('Conjugate roots', 'இணை மூலங்கள்'),
    '3.19': ('Roots in A.P.', 'கூட்டுத்தொடர் மூலங்கள்'),
    '3.20': ('Roots in G.P.', 'பெருக்குத்தொடர் மூலங்கள்'),
    '3.21': ('Reciprocals in A.P.', 'தலைகீழிகள் கூட்டுத்தொடரில் உள்ளன'),
    '3.22': ('Roots in A.P.', 'கூட்டுத்தொடர் மூலங்கள்'),
    '3.26': ('Rational candidates', 'சாத்தியமான விகிதமுறு மூலங்கள்'),
    '3.30': ('Positive roots', 'மிகை மூலங்கள்'),
    '3.30:2': ('Negative roots', 'குறை மூலங்கள்'),
    '3.30:3': ('Non-real roots', 'மெய்யற்ற மூலங்கள்'),
    '3.31': ('(i) All even powers, positive coefficients', '(i) இரட்டைப் படிகள், மிகைக் கெழுக்கள்'),
    '3.31:2': ('(ii) Sign changes', '(ii) குறி மாற்றங்கள்'),
    '3.31:3': ('Positive count is even', 'மிகை மூலங்களின் எண்ணிக்கை இரட்டை'),
    '4.3': ('Principal range', 'முதன்மை வீச்சு'), '4.6': ('Principal range', 'முதன்மை வீச்சு'),
    '4.12': ('(i)', '(i)'), '4.12:2': ('(ii)', '(ii)'),
    '4.21': ('(i)', '(i)'), '4.21:2': ('(ii)', '(ii)'),
    '4.25:2': ('Sine increases on the principal interval', 'முதன்மை இடைவெளியில் சைன் ஏறும் சார்பு'),
    '5.2': ('Circle family', 'வட்டங்களின் தொகுப்பு'), '5.3': ('Centre', 'மையம்'),
    '5.7:2': ('Half-chord and radius', 'அரைநாணும் ஆரமும்'),
    '5.13': ('Origin at the left edge at water level', 'நீர்மட்டத்தில் இடது ஓரம் ஆதி'),
    '5.14': ('Focus', 'குவியம்'), '5.16': ('Focus, foot and midpoint', 'குவியம், அடி, நடுப்புள்ளி'),
    '5.31': ('Truck centred on the road', 'சாலையின் நடுவில் வண்டி'),
    '5.32': ('Maximum and minimum distances', 'பெரும, சிறுமத் தொலைவுகள்'),
    '5.33': ('Vertex at the origin', 'முனை ஆதியில்'),
    '5.40': ('Stations and midpoint', 'நிலையங்களும் நடுப்புள்ளியும்'),
    '5.17': ('Axis, focus, vertex', 'அச்சு, குவியம், முனை'),
    '5.24': ('Centre and vertical axis', 'மையமும் செங்குத்து அச்சும்'),
    '5.29:2': ('Normal slope and point of contact', 'செங்கோட்டின் சாய்வும் தொடுபுள்ளியும்'),
    '5.40:2': ('Upper branch', 'மேல் கிளை'),
    '6.1:5': ('By cyclic order', 'சுழல் வரிசையில்'),
    '6.2': ('Cyclic side vectors', 'சுழல் வரிசையில் பக்க வெக்டர்கள்'),
    '6.2:3': ('By cyclic order', 'சுழல் வரிசையில்'),
    '6.4': ('Cyclic side vectors', 'சுழல் வரிசையில் பக்க வெக்டர்கள்'),
    '6.5:3': ('Directed angle', 'திசைக்கோணம்'),
    '6.7': ('O at the intersection of two altitudes', 'இரு குத்துக்கோடுகளின் வெட்டுப்புள்ளி O'),
    '6.7:4': ('Adding', 'கூட்டினால்'),
    '6.30:3': ('Skew lines', 'ஒன்றுவிட்ட கோடுகள்'),
    '6.31:3': ('Skew lines', 'ஒன்றுவிட்ட கோடுகள்'),
    '6.38:3': ('Both orientations', 'இரு திசைகளிலும்'),
    '6.42:3': ('For zero sum, opposite normals give disjoint planes',
                'கூடுதல் பூச்சியம் எனில் எதிரெதிர் செங்குத்து வெக்டர்கள் வெட்டாத தளங்களைத் தரும்'),
    'ex3.1-q1': ('Original side length', 'தொடக்கப் பக்க நீளம்'),
    'ex3.1-q9:5': ('Identical equations share both roots', 'ஒன்றே ஆன சமன்பாடுகளுக்கு இரு மூலங்களும் பொது'),
    'ex3.1-q10': ('Standing height in metres', 'நிற்கும் பகுதியின் உயரம் மீட்டரில்'),
    'ex3.2-q2:2': ('Two distinct roots require degree at least two', 'வெவ்வேறு இரு மூலங்களுக்குக் குறைந்தபட்சப் படி இரண்டு'),
    'ex3.2-q3:3': ('Two distinct roots', 'வெவ்வேறு இரு மூலங்கள்'),
    'ex3.2-q4:3': ('Independent sign changes fix rational coefficients', 'தனித்தனிக் குறி மாற்றங்களில் விகிதமுறைக் கெழுக்கள் மாறா'),
    'ex3.2-q5': ('Origin at the vertex', 'முனை ஆதியில்'),
    'ex3.3-q5:2': ('Irrationality of «\\sqrt3»', '«\\sqrt3» ஒரு விகிதமுறா எண்'),
    'ex3.5-q3:3': ('Positive base', 'மிகை அடி'), 'ex3.5-q3:4': ('Negative base', 'குறை அடி'),
    'ex3.5-q4:4': ('Only positive values are admissible', 'மிகை மதிப்புகள் மட்டுமே பொருந்தும்'),
    'ex3.5-q7': ('Reciprocal pair', 'தலைகீழி இணை'),
    'ex3.6-q1:3': ('Descartes’ rule of signs', 'தெகார்த்தேயின் குறி விதி'),
    'ex3.2-q5:3': ('At most two y-values, one x for each', 'அதிகபட்சம் இரு y மதிப்புகள், ஒவ்வொன்றுக்கும் ஓர் x'),
    'ex3.6-q5:3': ('Non-real roots', 'மெய்யற்ற மூலங்கள்'),
    'ex4.1-q5:2': ('Both functions are odd', 'இரண்டும் ஒற்றைச் சார்புகள்'),
    'ex4.2-q7': ('Cosine decreases on «[0,\\pi]»', '«[0,\\pi]» இல் கொசைன் இறங்கும் சார்பு'),
    'ex4.5-q6:3': ('Principal angles have positive cosines', 'இம்முதன்மைக் கோணங்களின் கொசைன் மதிப்புகள் மிகை'),
    'ex5.5-q10:2': ('Left branch', 'இடது கிளை'),
    'ex6.1-q1:4': ('Equal radii, nonzero vectors', 'சம ஆரங்கள், பூச்சியமற்ற வெக்டர்கள்'),
    'ex6.1-q3': ('Diameter AB, P distinct from A and B', 'விட்டம் AB, A மற்றும் B இலிருந்து வேறுபட்ட புள்ளி P'),
    'ex6.1-q4': ('A at the origin', 'ஆதி A'),
    'ex6.1-q5': ('Adjacent sides u and v', 'அடுத்தடுத்த பக்கங்கள் u, v'),
    'ex6.1-q6:2': ('Oriented areas', 'திசையுடன் கூடிய பரப்புகள்'),
    'ex6.1-q7': ('Common base u, opposite side parallel to u', 'பொது அடி u, எதிர்ப்பக்கம் u க்கு இணை'),
    'ex6.1-q8:4': ('By cyclic order', 'சுழல் வரிசையில்'),
    'ex6.2-q10': ('Unit normal c', 'அலகுச் செங்குத்து வெக்டர் c'),
    'ex6.3-q8:2': ('Independent unit vectors b and c', 'சார்பற்ற அலகு வெக்டர்கள் b, c'),
    'ex6.6-q4:2': ('Positive normal', 'மிகைத் திசைச் செங்குத்து வெக்டர்'),
    'ex6.9-q2:5': ('Second plane separately', 'இரண்டாவது தளம் தனியே'),
    'ex6.1-q10:3': ('Directed angle', 'திசைக்கோணம்'),
    'ex6.2-q6:2': ('Coplanar', 'ஒருதளத்தில் உள்ளன'),
    'ex6.3-q3': ('Multilinearity', 'பல்வழி நேரியல்பு'),
    'ex5.6-q14': ('Hyperbola by the minus sign. Tamil says ellipse.', 'கழித்தல் குறியால் அதிபரவளையம். அச்சில் நீள்வட்டம்.'),
    'ex6.10-q3': ('Orientation unspecified', 'திசையமைப்பு தரப்படவில்லை'),
    'ex6.10-q4': ('Either direction is possible', 'இரு திசைகளும் சாத்தியம்'),
}


def additions():
    return {
        '3.15:2': [r'\begin{aligned}P(x)&=(x^4-10x^3+36x^2\\&\quad-58x+35)Q(x)\end{aligned}', r'Q(x)=x^2-3x-4'],
        'ex3.1-q9:3': [r'q\ne q^\prime\Rightarrow r\ne0'],
        'ex3.2-q5:2': [r'A=0\Rightarrow B\ne0,\quad y=-C/B',r'A\ne0\Rightarrow N_y\le2'],
        'ex4.1-q5:2': [r'-1\le x<0:\quad\sin x>x>\sin^{-1}x'],
        '5.40:2': [r'PA>PB\Rightarrow y>300',r'(y-300)^2\ge10000\Rightarrow y\ge400'],
        '6.42:3': [r'k=0:\quad x+y-2z=\pm1'],
        '6.7:4': [r'OC\perp AB\quad (O\ne C)',r'O=C\implies O\in h_C',r'O\in h_A\cap h_B\cap h_C'],
        '3.11:2': [r'\Delta<0\Rightarrow S_{\mathbb R}=\varnothing'],
        '3.13:2': [r'x=\dfrac{2p\pm2|q-r|}{2}=p\pm(q-r)\in\mathbb Q'],
        '3.20:3': [r't=-c/b,\quad ac^3=db^3\Rightarrow at^3=-d',
                   r'at^3+bt^2+ct+d=0', r'uv=\dfrac{-d}{at}=t^2\Rightarrow u:t=t:v'],
        '3.19:3': [r'9pq=2p^3+27r\iff P(-\tfrac p3)=0',
                   r'u+v=-p+\dfrac p3=2\alpha', r'u-\alpha=\alpha-v,\quad d^2=\dfrac{p^2}3-q',
                   r'd\in\mathbb R\iff p^2\ge3q'],
        '3.30': [r'V(P)=2\Rightarrow N_+\le2'],
        '3.30:2': [r'V(P(-x))=1\Rightarrow N_-=1'], '3.30:3': [r'N_{\rm nr}\ge9-3=6'],
        '3.31': [r'P(x)\ge2019>0\Rightarrow N_{\rm nr}=2018'],
        '3.31:2': [r'V(P)=2,\quad V(P(-x))=1'],
        '3.31:3': [r'N_+=2,\quad N_-=1,\quad N_{\rm nr}=2'],
        '4.2': [r'\nexists y\in\mathbb R:\sin y=2'],
        '4.7:2': [r'-1\le\sin x\le1\quad(\forall x\in\mathbb R)',
                  r'\dfrac13\le\dfrac{2+\sin x}{3}\le1', r'D=\mathbb R'],
        '4.25:2': [r'\sin\dfrac\pi4<x\le1',r'x\in(\tfrac1{\sqrt2},1]'],
        '4.27:3': [r'6(\tfrac16)^2=\tfrac16<1\Rightarrow x=\dfrac16'],
        'ex6.1-q4:4': [r'M_{AC}=M_{BD},\quad AC\perp BD'],
        'ex6.1-q10': [r'|\mathbf u|=|\mathbf v|=1', r'\arg\mathbf v=-\beta,\quad\arg\mathbf u=\alpha'],
        'ex6.2-q6:2': [r'[\mathbf a,\mathbf b,\mathbf a+\mathbf b]=0'],
    }


def disclosures():
    # These six routes do not have a scored overlay, even in the languages
    # where the original choices remain available. Keep their disclosure.
    return {
        'ex3.7-q7': ('If the omitted condition is «=0»', 'விடுபட்ட நிபந்தனை «=0» எனில்'),
        'ex3.7-q8': ('Necessary, insufficient', 'தேவையானது, போதுமானதல்ல',
                     r'x>0\Rightarrow10ax=-(x^3+12x^2+1999)<0', r'a<0',
                     r'a=-1:\quad\Delta=100-48(1999)<0', r'12x^2-10x+1999>0',
                     r'F(x)=x^2+12x+\dfrac{1999}x,\quad x>0',
                     r'F(x)=-10a,\quad 2c^3+12c^2=1999,\quad c>0',
                     r'F(x)-F(c)=\dfrac{(x-c)^2(x+2c+12)}{x}',
                     r'F((0,\infty))=[F(c),\infty)'),
        'ex3.7-q9': ('', ''),
        'ex4.5-q5': ('Principal angles «A,B,C»', 'முதன்மைக் கோணங்கள் «A,B,C»',
                     r'(x,y,z)=(\tan A,\tan B,\tan C)', r'S=A+B+C,\quad |S|<\dfrac{3\pi}2',
                     r'P=\cos A\cos B\cos C>0', r'\sin S=P(x+y+z-xyz)=PN',
                     r'\cos S=P(1-xy-yz-zx)=PD',
                     r'D>0\iff|S|<\dfrac\pi2',
                     r'\iff S=\tan^{-1}\dfrac ND'),
        'ex5.6-q6': ('Unequal sides. The printed lines form a rectangle.', 'பக்கங்கள் சமமல்ல. அச்சிட்ட கோடுகள் செவ்வகத்தை அமைக்கின்றன.'),
        'ex5.6-q15': ('Circle interpretation only. The Tamil ellipse is not unique.',
                      'வட்டத்திற்கு மட்டும். தமிழில் குறிப்பிட்ட நீள்வட்டத்தைத் தனித்து நிர்ணயிக்க இயலாது.'),
    }


def attach(rows):
    data = (Path(__file__).parents[1] / 'web/socrates-ch6-data.js').read_text()
    overlay = json.loads(data.split('=', 1)[1].strip().removesuffix(';'))
    replacements, extra, held = scripts(), additions(), disclosures()
    selected = set()
    used = set()
    for row in rows:
        if row['chapter'] not in (3, 4, 5, 6):
            continue
        rid = row['id']
        route = rid[8:]
        key = route.removeprefix('example-')
        # Evidence refers to one printed part, never the whole worked example.
        profiles = {
            'example-4.9': ['2025-mar', '23(i)', 3, '2*'],
            'example-4.17': ['2026-mar', '24(iv)', 3, '1+1'],
            'example-4.21': ['2026-mar', '33(ii)', 4, '2*+1'],
        }
        if route in profiles:
            row['examProfiles'] = [profiles[route]]
        if route == 'ex6.1-q9':
            continue  # interactive proof
        if route in held:
            en, ta, *forms = held.pop(route)
            row['examDisclosure'] = [dict(en=en, ta=ta, math=forms or row['quick'][0]['math'])]
            continue
        steps = overlay[rid]['steps']
        if route in replacements:
            row['examSteps'] = [
                dict(en=en, ta=ta, math=forms, m=step['m'])
                for step, (en, ta, *forms) in zip(steps, replacements.pop(route), strict=True)]
            continue
        picks = SPANS.get(key, '').split()
        if picks:
            selected.add(key)
            if len(picks) != len(steps):
                raise ValueError(f'{rid}: source step count changed')
        script = []
        for i, step in enumerate(steps):
            name = key if not i else f'{key}:{i+1}'
            en, ta = LABELS.get(name, ('', ''))
            used.add(name)
            inline = [part.partition('»')[0] for part in step['en'].split('«')[1:]]
            forms = []
            if inline and not picks:
                raise ValueError(f'{rid}: classify inline working')
            if picks and picks[i] != '-':
                forms = [inline[int(n)-1] for n in picks[i]]
            if name == 'ex6.1-q4':
                forms.append(r'\overrightarrow{AB}=\mathbf u,\quad\overrightarrow{AD}=\mathbf v')
            if name == '6.24:2':
                forms.append(r'\vec{a}=\mathbf p,\quad \vec{b}=\mathbf d')
            if name == '3.28':
                forms.append(r'x\ne0')
            if name == '3.21':
                forms.append(r'r\ne0,\quad x\mapsto\dfrac1x')
            if name == '3.19:3':
                en, ta = 'Middle root and converse', 'நடு மூலமும் மறுதலையும்'
            if name == '3.20:3':
                en, ta = 'Condition and converse', 'நிபந்தனையும் மறுதலையும்'
            if name == '4.21:2':
                forms.append(r'\dfrac43\cdot\dfrac17<1')
            if name == '4.2':
                forms = [r'2\notin[-1,1]']
            for eq in step['math'] + extra.get(name, []):
                if eq not in forms:
                    forms.append(eq)
            if not forms:
                raise ValueError(f'{rid}: empty exam step {i+1}')
            # The canonical answer has its own panel. Keep the operand
            # grouping but remove the second visual frame from the working.
            forms = [tex.replace(r'\boxed{', '{') for tex in forms]
            script.append(dict(m=step['m'], en=en, ta=ta, math=forms))
        row['examSteps'] = script
    if replacements or held or selected != SPANS.keys() or LABELS.keys() - used or extra.keys() - used:
        raise ValueError((replacements.keys(), held.keys(), SPANS.keys()-selected, LABELS.keys()-used, extra.keys()-used))
