"""Bilingual dot and cross product proofs and applications."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch6-ex6-1-2025.json')


def records():
    q = partial(textbook_item, SOURCE)
    return [
        q('1', [
            b(r'Put the origin at the centre «O». Let «\mathbf a,\mathbf b» be the position vectors of chord endpoints and «M» their midpoint.',
              r'வட்ட மையம் «O»-வை ஆதியாகக் கொள்க. நாணின் முனைகளின் நிலைவெக்டர்கள் «\mathbf a,\mathbf b» என்க. அவற்றின் நடுப்புள்ளி «M».',
              r'\overrightarrow{OM}=\dfrac{\mathbf a+\mathbf b}{2}',r'\overrightarrow{AB}=\mathbf b-\mathbf a'),
            b('Take their scalar product and use the equality of the two radii.',
              'அவற்றின் திசையிலிப் பெருக்கலைக் கண்டு இரு ஆரங்களின் சமத்துவத்தைப் பயன்படுத்துக.',
              r'\overrightarrow{OM}\cdot\overrightarrow{AB}=\dfrac{|\mathbf b|^2-|\mathbf a|^2}{2}=0'),
        ], [
            b(r'The mixed products cancel because the scalar product is commutative. The other two terms cancel because both endpoints are the same distance from «O». For a diameter, «M=O» and the two points do not determine a line.',
              r'திசையிலிப் பெருக்கல் பரிமாற்றுப் பண்புடையதால் கலப்பு உறுப்புகள் நீங்குகின்றன. இரு முனைகளும் «O»-விலிருந்து சம தொலைவில் இருப்பதால் மீதமுள்ள உறுப்புகளும் நீங்குகின்றன. நாண் ஒரு விட்டமாக இருந்தால் «M=O»; அவ்விரு புள்ளிகளைக் கொண்டு ஒரு கோட்டைத் தனித்துக் குறிப்பிட இயலாது.'),
        ], b('For a non-diameter chord, the line is perpendicular to the chord.',
             'விட்டமல்லாத நாணிற்கு, மையத்தையும் நடுப்புள்ளியையும் இணைக்கும் கோடு நாணுக்குச் செங்குத்து.')),
        q('2', [
            b(r'Let «A» be the vertex opposite the base «BC». Write «\mathbf u=\overrightarrow{AB}» and «\mathbf v=\overrightarrow{AC}». The midpoint «M» gives the median vector.',
              r'அடிப்பக்கம் «BC»-க்கு எதிரிலுள்ள முனை «A» என்க. «\mathbf u=\overrightarrow{AB}», «\mathbf v=\overrightarrow{AC}» என எழுதுக. நடுப்புள்ளி «M» மூலம் நடுக்கோட்டு வெக்டர் கிடைக்கிறது.',
              r'\overrightarrow{AM}=\dfrac{\mathbf u+\mathbf v}{2}',r'\overrightarrow{BC}=\mathbf v-\mathbf u'),
            b('The equal sides give equal squared lengths.',
              'சம பக்கங்களின் நீள வர்க்கங்கள் சமம்.',
              r'\overrightarrow{AM}\cdot\overrightarrow{BC}=\dfrac{|\mathbf v|^2-|\mathbf u|^2}{2}=0'),
        ], [
            b(r'A median joins a vertex to the midpoint of the opposite side. Here the two equal side vectors average to the median. Its scalar product with the difference of those vectors is zero, establishing perpendicularity at «M».',
              r'நடுக்கோடு முனையையும் எதிர்ப்பக்கத்தின் நடுப்புள்ளியையும் இணைக்கிறது. இங்கு சம பக்கங்களுக்கான வெக்டர்களின் சராசரி நடுக்கோட்டு வெக்டர். அவ்வெக்டர்களின் வித்தியாசத்துடன் அதன் திசையிலிப் பெருக்கல் பூச்சியம் என்பதால் «M»-இல் அவை செங்குத்தாகும்.'),
        ], b(r'The median is perpendicular to the base.',r'நடுக்கோடு அடிப்பக்கத்திற்குச் செங்குத்து.')),
        q('3', [
            b(r'Take the circle centre as origin. The diameter endpoints have vectors «\mathbf a» and «-\mathbf a». A distinct point on the semicircle has vector «\mathbf p», with «|\mathbf p|=|\mathbf a|».',
              r'வட்ட மையத்தை ஆதியாகக் கொள்க. விட்ட முனைகளின் நிலைவெக்டர்கள் «\mathbf a», «-\mathbf a». அரைவட்டத்திலுள்ள மற்றொரு புள்ளியின் நிலைவெக்டர் «\mathbf p» எனில் «|\mathbf p|=|\mathbf a|».'),
            b('Take the scalar product of the two vectors from that point to the diameter endpoints.',
              'அப்புள்ளியிலிருந்து விட்ட முனைகளுக்குச் செல்லும் இரு வெக்டர்களின் திசையிலிப் பெருக்கலைக் காண்க.',
              r'(\mathbf a-\mathbf p)\cdot(-\mathbf a-\mathbf p)',r'=|\mathbf p|^2-|\mathbf a|^2=0'),
        ], [
            b('Both vectors start at the point of the angle. Their scalar product is zero and both are nonzero, hence the angle between them is a right angle.',
              'இரு வெக்டர்களும் கோணத்தின் முனையிலிருந்து தொடங்குகின்றன. அவை பூச்சியமற்றவை; அவற்றின் திசையிலிப் பெருக்கல் பூச்சியம். எனவே அவற்றுக்கு இடையே உள்ள கோணம் செங்கோணம்.'),
        ], b('An angle subtended by a diameter is a right angle.',
             'விட்டம் வட்டத்தின் மீது ஏற்படுத்தும் கோணம் செங்கோணம்.')),
        q('4', [
            b(r'Set one vertex at the origin and call its adjacent side vectors «\mathbf u,\mathbf v». The diagonals have vectors «\mathbf u+\mathbf v» and «\mathbf v-\mathbf u».',
              r'ஒரு முனையை ஆதியாகக் கொண்டு அடுத்தடுத்த பக்க வெக்டர்களை «\mathbf u,\mathbf v» என்க. மூலைவிட்ட வெக்டர்கள் «\mathbf u+\mathbf v», «\mathbf v-\mathbf u».',
              r'(\mathbf u+\mathbf v)\cdot(\mathbf v-\mathbf u)',r'=|\mathbf v|^2-|\mathbf u|^2=0'),
            b('One diagonal joins the origin to the opposite vertex. The other joins the two adjacent vertices. Their midpoints have the same position vector.',
              'ஒரு மூலைவிட்டம் ஆதியையும் எதிர் முனையையும் இணைக்கிறது. மற்றது இரு அடுத்தடுத்த முனைகளை இணைக்கிறது. அவற்றின் நடுப்புள்ளிகளுக்கு ஒரே நிலைவெக்டர் கிடைக்கிறது.',
              r'\dfrac{\mathbf 0+(\mathbf u+\mathbf v)}2=\dfrac{\mathbf u+\mathbf v}{2}'),
        ], [
            b('Equal sides give the zero scalar product, which gives the right angle. The midpoint identity comes from the parallelogram property and proves the diagonals bisect one another.',
              'பக்கங்கள் சமம் என்பதால் திசையிலிப் பெருக்கல் பூச்சியம்; இதனால் செங்கோணம் கிடைக்கிறது. இணைகரப் பண்பால் இரு நடுப்புள்ளிகளும் ஒன்றே. எனவே மூலைவிட்டங்கள் ஒன்றையொன்று இருசமக்கூறிடுகின்றன.'),
        ], b('The diagonals bisect each other at right angles.',
             'மூலைவிட்டங்கள் ஒன்றையொன்று செங்குத்தாக இருசமக்கூறிடுகின்றன.')),
        q('5', [
            b(r'Let the adjacent side vectors be «\mathbf u,\mathbf v». Equate the squares of the two diagonal lengths and expand both sides.',
              r'அடுத்தடுத்த பக்க வெக்டர்கள் «\mathbf u,\mathbf v» என்க. இரு மூலைவிட்ட நீளங்களின் வர்க்கங்களைச் சமன்படுத்தி விரித்தெழுதுக.',
              r'|\mathbf u+\mathbf v|^2=|\mathbf u-\mathbf v|^2',
              r'4\mathbf u\cdot\mathbf v=0'),
        ], [
            b('Both expansions contain the same sum of squared lengths. One expansion adds twice the scalar product and the other subtracts it. Their equality forces the scalar product to vanish. One right angle in a parallelogram gives four right angles.',
              'இரு விரிவுகளிலும் நீள வர்க்கங்களின் கூடுதல் ஒன்றே. முதல் விரிவில் திசையிலிப் பெருக்கலின் இரு மடங்கு கூடுகிறது; மற்றொன்றில் கழிகிறது. விரிவுகள் சமம் என்பதால் அந்தப் பெருக்கல் பூச்சியம். இணைகரத்தில் ஒரு கோணம் செங்கோணமானால் நான்கும் செங்கோணங்கள்.'),
        ], b('The parallelogram is a rectangle.', 'இணைகரம் செவ்வகம்.')),
        q('6', [
            b(r'Take «A» as origin and let «\mathbf b,\mathbf c,\mathbf d» be the other position vectors, in boundary order.',
              r'«A»-வை ஆதியாகக் கொள்க. எல்லை வரிசையில் மற்ற நிலைவெக்டர்களை «\mathbf b,\mathbf c,\mathbf d» என்க.',
              r'2\mathbf S=\mathbf b\times\mathbf c+\mathbf c\times\mathbf d',
              r'2\mathbf S=\mathbf c\times(\mathbf d-\mathbf b)'),
            b('Take the magnitude of the oriented area vector.',
              'திசையுடன் கூடிய பரப்பு வெக்டரின் எண்ணளவை எடுக்கவும்.',
              r'|\mathbf S|=\dfrac12|\overrightarrow{AC}\times\overrightarrow{BD}|'),
        ], [
            b(r'The oriented triangles «ABC» and «ACD» contribute half of their respective cross products. For a concave simple quadrilateral the signs automatically subtract any excess area outside it. Taking the magnitude at the end makes the result independent of the boundary orientation.',
              r'திசையுடன் கணக்கிடும் «ABC», «ACD» முக்கோணங்களின் பரப்புகள், அவற்றின் வெக்டர் பெருக்கல்களில் பாதி. உட்குழிந்த, தன்னைத்தானே வெட்டாத நாற்கரத்தில் வெளியே கூடுதலாகக் கணக்கான பரப்பை குறிகள் கழிக்கின்றன. இறுதியில் எண்ணளவை எடுப்பதால் எல்லையைச் சுற்றும் திசையால் விடை மாறாது.'),
        ], b('This gives the ordinary area of the simple planar quadrilateral.',
             'இதுவே தன்னைத்தானே வெட்டாத தள நாற்கரத்தின் பரப்பு.')),
        q('7', [
            b(r'Let the common base vector be «\mathbf u». From its starting vertex take the adjacent side vectors «\mathbf v» and «\mathbf w», one in each parallelogram. Their endpoints lie on the same line parallel to «\mathbf u».',
              r'பொது அடிப்பக்க வெக்டர் «\mathbf u» என்க. அதன் தொடக்க முனையிலிருந்து ஒவ்வொரு இணைகரத்திலும் அடுத்துள்ள பக்க வெக்டர்களை முறையே «\mathbf v», «\mathbf w» என்க. அவற்றின் இறுதிப்புள்ளிகள் «\mathbf u»-க்கு இணையான ஒரே கோட்டில் உள்ளன.',
              r'\mathbf w=\mathbf v+\lambda\mathbf u',
              r'\mathbf u\times\mathbf w=\mathbf u\times\mathbf v'),
        ], [
            b('The added vector runs parallel to the base and contributes zero cross product. The magnitude of each cross product is its parallelogram area. This is the vector form of equal base and equal height.',
              'கூட்டப்பட்ட வெக்டர் அடிப்பக்கத்திற்கு இணையானதால் அதன் வெக்டர் பெருக்கல் பூச்சியம். ஒவ்வொரு வெக்டர் பெருக்கலின் எண்ணளவும் அந்தந்த இணைகரத்தின் பரப்பு. சம அடிப்பக்கம், சம உயரம் என்பதன் வெக்டர் வடிவமே இது.'),
        ], b('The two parallelograms have equal area.', 'இரு இணைகரங்களின் பரப்புகளும் சமம்.')),
        q('8', [
            b(r'With «A» as origin, write «\mathbf b,\mathbf c» for the vectors to the other vertices. The centroid is the average of the three position vectors.',
              r'«A»-வை ஆதியாகக் கொண்டு மற்ற முனைகளுக்கான வெக்டர்களை «\mathbf b,\mathbf c» என்க. நடுக்கோட்டு மையத்தின் நிலைவெக்டர் மூன்று நிலைவெக்டர்களின் சராசரி.',
              r'\overrightarrow{AG}=\dfrac{\mathbf b+\mathbf c}{3}',
              r'\mathbf b\times\overrightarrow{AG}=\dfrac13(\mathbf b\times\mathbf c)'),
        ], [
            b(r'The corresponding triangles use the same base «AB». Their areas are half the magnitudes of the displayed cross products, so their ratio is one third. Repeating with the vertex names cyclically interchanged proves the other two equalities.',
              r'இரு முக்கோணங்களுக்கும் «AB» பொது அடிப்பக்கம். கொடுத்த வெக்டர் பெருக்கல்களின் எண்ணளவுகளில் பாதியே அவற்றின் பரப்புகள். எனவே பரப்பு விகிதம் மூன்றில் ஒன்று. முனைகளின் பெயர்களைச் சுழற்சி முறையில் மாற்றி இதே படிகளைச் செய்தால் மற்ற இரு சமனிகளும் கிடைக்கும்.'),
        ], b('Each smaller triangle has one third of the whole area.',
             'ஒவ்வொரு சிறிய முக்கோணத்தின் பரப்பும் மொத்தப் பரப்பின் மூன்றில் ஒன்று.',
             r'\begin{aligned}[GAB]&=[GBC]=[GCA]\\&=\dfrac13[ABC]\end{aligned}')),
        q('9', [
            b('Take the unit vectors pointing at the two angles from the positive horizontal axis.',
              'நேர்ம கிடைமட்ட அச்சிலிருந்து இரு கோணங்களுக்கும் உரிய அலகு வெக்டர்களை எடுக்கவும்.',
              r'\mathbf u=(\cos\alpha,\sin\alpha)',r'\mathbf v=(\cos\beta,\sin\beta)'),
            b('Compute their scalar product once by the angle and once by components.',
              'திசையிலிப் பெருக்கலை ஒருமுறை கோணத்தின் மூலமும் மறுமுறை கூறுகளின் மூலமும் கணக்கிடுக.',
              r'\mathbf u\cdot\mathbf v=\cos(\alpha-\beta)',
              r'\begin{aligned}\mathbf u\cdot\mathbf v&=\cos\alpha\cos\beta\\&\quad+\sin\alpha\sin\beta\end{aligned}'),
        ], [
            b('The lengths are both one. Cosine is even and periodic, so the oriented difference can be used in the dot product for any real angles.',
              'இரு வெக்டர்களின் நீளமும் 1. கொசைன் இரட்டைப்படை மற்றும் காலமுறைச் சார்பு. எனவே எந்த மெய்க் கோணங்களுக்கும் திசையுள்ள வித்தியாசத்தைத் திசையிலிப் பெருக்கலில் பயன்படுத்தலாம்.'),
        ], b('The two expressions are equal.', 'இரு கோவைகளும் சமம்.',
             r'\begin{aligned}\cos(\alpha-\beta)&=\cos\alpha\cos\beta\\&\quad+\sin\alpha\sin\beta\end{aligned}')),
        q('10', [
            b(r'Choose unit vectors at angles «-\beta» and «\alpha», in that order. Take the component normal to their plane.',
              r'முறையே «-\beta», «\alpha» கோணங்களில் உள்ள அலகு வெக்டர்களை எடுத்து அவற்றின் வெக்டர் பெருக்கலின் தளத்திற்குச் செங்குத்தான கூறைக் காண்க.',
              r'\mathbf v=(\cos\beta,-\sin\beta)',r'\mathbf u=(\cos\alpha,\sin\alpha)',
              r'(\mathbf v\times\mathbf u)_z=\sin(\alpha+\beta)'),
        ], [
            b(r'The signed turn from «\mathbf v» to «\mathbf u» is «\alpha-(-\beta)». The ordered cross product preserves the sign of its sine. By components its vertical component is the determinant of the two planar coordinate pairs.',
              r'«\mathbf v»-இலிருந்து «\mathbf u»-க்கு திசையுள்ள திருப்பக் கோணம் «\alpha-(-\beta)». அதே வரிசையில் வெக்டர் பெருக்கல் செய்வதால் சைனின் குறி கிடைக்கும். கூறுகளைக் கொண்டு கணக்கிட்டால் இரு தள ஆயச் சோடிகளின் அணிக்கோவையே செங்குத்துக் கூறு.'),
        ], b('Equate the two values of the same cross-product component.',
             'ஒரே வெக்டர் பெருக்கல் கூறின் இரு மதிப்புகளையும் சமன்படுத்துக.',
             r'\begin{aligned}\sin(\alpha+\beta)&=\sin\alpha\cos\beta\\&\quad+\cos\alpha\sin\beta\end{aligned}')),
        q('11', [
            b('Subtract the initial point from the final point and add the forces.',
              'இறுதிப் புள்ளியிலிருந்து தொடக்கப் புள்ளியைக் கழித்து இடப்பெயர்ச்சியைக் காண்க. விசைகளைக் கூட்டுக.',
              r'\mathbf s=(4,2,-2)',r'\mathbf F=(14,4,-8)'),
            b('Work is the scalar product.',
              'வேலை என்பது திசையிலிப் பெருக்கல்.',
              r'W=14(4)+4(2)+(-8)(-2)',r'W=56+8+16=80'),
        ], [
            b('Only the force component along the displacement contributes to work. Adding the forces first gives the same result as computing their individual work and adding it. The negative third components have a positive product.',
              'இடப்பெயர்ச்சியின் திசையிலுள்ள விசைக் கூறு மட்டுமே வேலைக்கு பங்களிக்கிறது. விசைகளை முதலில் கூட்டிக் கணக்கிடுவது, ஒவ்வொரு விசையின் வேலையையும் தனித்தனியாகக் கூட்டுவதற்குச் சமம். மூன்றாம் கூறுகள் இரண்டும் எதிர்மம் என்பதால் அவற்றின் பெருக்கல் நேர்மம்.'),
        ], b('Total work is 80 units.', 'மொத்த வேலை 80 அலகுகள்.')),
        q('12', [
            b('The direction vectors have lengths equal to the respective stated force magnitudes, so they already give the force components.',
              'திசை வெக்டர்களின் நீளங்கள் கொடுத்த விசை எண்ணளவுகளுக்குச் சமம். ஆகவே அவையே விசைகளின் கூறுகளைத் தருகின்றன.',
              r'|(3,4,5)|=5\sqrt2',r'|(10,6,-8)|=10\sqrt2'),
            b('Add the forces and take the scalar product with the displacement.',
              'விசைகளைக் கூட்டி இடப்பெயர்ச்சியுடன் திசையிலிப் பெருக்கல் செய்க.',
              r'\mathbf F=(13,10,-3)',r'\mathbf s=(2,4,-1)',
              r'W=26+40+3=69'),
        ], [
            b('In general, divide a direction vector by its length and multiply by the stated magnitude. Here the two factors cancel for each force. The displacement is the final position minus the initial position.',
              'பொதுவாகத் திசை வெக்டரை அதன் நீளத்தால் வகுத்து, கொடுத்த எண்ணளவால் பெருக்க வேண்டும். இங்கு ஒவ்வொரு விசைக்கும் வகுக்கும் மதிப்பும் பெருக்கும் மதிப்பும் சமம். இறுதி நிலையிலிருந்து தொடக்க நிலையைக் கழித்தால் இடப்பெயர்ச்சி கிடைக்கும்.'),
        ], b('Total work is 69 units.', 'மொத்த வேலை 69 அலகுகள்.')),
        q('13', [
            b('Subtract the reference position from the position of the point of action. Take the cross product in that order, displacement first.',
              'விசை செயல்படும் புள்ளியின் நிலையிலிருந்து குறிப்புப் புள்ளியின் நிலையைக் கழிக்கவும். இடப்பெயர்வு வெக்டரை முதலில் வைத்து வெக்டர் பெருக்கல் செய்க.',
              r'\mathbf r=(2,5,-7)',
              r'\boldsymbol\tau=\mathbf r\times(3,4,-5)',
              r'\boldsymbol\tau=(3,-11,-7)'),
            b('Take its length and divide each component by the length.',
              'வெக்டரின் நீளத்தைக் கண்டறிந்து ஒவ்வொரு கூறையும் அந்த நீளத்தால் வகுக்கவும்.',
              r'|\boldsymbol\tau|=\sqrt{9+121+49}=\sqrt{179}'),
        ], [
            b('A direction cosine is the scalar product of the unit torque vector with a coordinate unit vector. Thus each direction cosine keeps the sign of the corresponding torque component. Reversing the order of the cross product reverses the direction.',
              'திருப்புவிசைக்கான அலகு வெக்டருக்கும் ஆய அலகு வெக்டருக்கும் இடையிலான திசையிலிப் பெருக்கலே திசைக்கொசைன். எனவே ஒவ்வொரு திசைக்கொசைனும் அதற்குரிய கூறின் குறியைக் கொண்டுள்ளது. வெக்டர் பெருக்கலின் வரிசையை மாற்றினால் திசை எதிராகும்.'),
        ], b('Magnitude, then direction cosines.', 'முறையே எண்ணளவு, திசைக்கொசைன்கள்.',
             r'\sqrt{179}',r'\dfrac{(3,-11,-7)}{\sqrt{179}}')),
        q('14', [
            b('All three forces act through one point, so add their components first. Subtract the reference position from the point of action.',
              'மூன்று விசைகளும் ஒரே புள்ளியில் செயல்படுவதால் அவற்றின் கூறுகளை முதலில் கூட்டுக. செயல்படும் புள்ளியின் நிலையிலிருந்து குறிப்புப் புள்ளியின் நிலையைக் கழிக்கவும்.',
              r'\mathbf F=(5,3,9)',r'\mathbf r=(-10,-9,5)'),
            b('Evaluate the cross product component by component.',
              'வெக்டர் பெருக்கலைக் கூறுவாரியாகக் கணக்கிடுக.',
              r'\tau_x=(-9)9-5(3)=-96',
              r'\tau_y=5(5)-(-10)9=115',
              r'\tau_z=(-10)3-(-9)5=15'),
        ], [
            b('The cross product distributes over the sum of forces. Calculating one cross product with the resultant therefore equals the sum of all three torques about the same point. The second component uses the cyclic order of the third and first coordinates.',
              'வெக்டர் பெருக்கலுக்கு விசைகளின் கூடுதல் மீது பங்கீட்டுப் பண்பு உண்டு. எனவே தொகுபயன் விசையுடன் ஒருமுறை பெருக்குவது ஒரே குறிப்புப் புள்ளியைப் பொறுத்த மூன்று திருப்புத்திறன்களையும் கூட்டுவதற்குச் சமம். இரண்டாம் கூறில் மூன்றாம், முதலாம் ஆயங்கள் என்ற சுழற்சி வரிசை பயன்படுகிறது.'),
        ], b('The net torque is', 'தொகுபயன் திருப்புத்திறன்',
             r'-96\hat i+115\hat j+15\hat k')),
    ]
