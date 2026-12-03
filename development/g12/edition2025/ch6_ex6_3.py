"""Vector triple products and the role of parenthesization."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch6-ex6-3-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    return [
        q('1-i',[
            b('Cross the first two vectors, then cross the result with the third.',
              'முதல் இரு வெக்டர்களை வெக்டர் பெருக்கல் செய்க. கிடைத்த வெக்டரை மூன்றாம் வெக்டருடன் பெருக்குக.',
              r'\mathbf a\times\mathbf b=(1,8,5)',r'(1,8,5)\times(3,2,1)=(-2,14,-22)'),
        ],[
            b('The brackets fix the first pair. Calculate the second cross product using the new vector as its first operand. Swapping the order within a pair would negate the answer.',
              'அடைப்புக்குறிகள் முதலில் பெருக்க வேண்டிய சோடியைக் குறிக்கின்றன. இரண்டாம் பெருக்கலில் கிடைத்த புதிய வெக்டரை முதலில் வைக்கவும். ஒரு சோடியின் வரிசையை மாற்றினால் விடையின் குறி மாறும்.'),
        ],b('The resulting vector is','கிடைக்கும் வெக்டர்',r'-2\hat i+14\hat j-22\hat k')),
        q('1-ii',[
            b('Cross the last two vectors first, then put their result on the right of the outer cross product.',
              'இறுதி இரு வெக்டர்களை முதலில் பெருக்குக. கிடைத்த வெக்டரை வெளிப் பெருக்கலின் வலப்புறம் வைக்கவும்.',
              r'\mathbf b\times\mathbf c=(5,-8,1)',r'(1,-2,3)\times(5,-8,1)=(22,14,2)'),
        ],[
            b('A cross product is generally not associative. Changing the brackets changes the intermediate vector and hence can change the result. Compare the first and third components with part (i).',
              'வெக்டர் பெருக்கல் பொதுவாகச் சேர்ப்புப் பண்புடையதல்ல. அடைப்புக்குறிகளை மாற்றினால் இடைநிலை வெக்டரும் இறுதி விடையும் மாறலாம். முதல், மூன்றாம் கூறுகளைப் பகுதி (i)-உடன் ஒப்பிடுக.'),
        ],b('The resulting vector is','கிடைக்கும் வெக்டர்',r'22\hat i+14\hat j+2\hat k')),
        q('2',[
            b(r'For a coordinate unit vector «\mathbf e», use the vector triple product identity.',
              r'ஆய அலகு வெக்டர் «\mathbf e»-க்கு வெக்டர் முப்பெருக்கல் முற்றொருமையைப் பயன்படுத்துக.',
              r'\mathbf e\times(\mathbf a\times\mathbf e)',
              r'=(\mathbf e\cdot\mathbf e)\mathbf a-(\mathbf e\cdot\mathbf a)\mathbf e',
              r'=\mathbf a-(\mathbf a\cdot\mathbf e)\mathbf e'),
        ],[
            b('The subtracted term is the projection onto that coordinate axis. The three axis projections sum to the original vector. Adding the three copies of the vector and subtracting the projections therefore leaves twice the vector.',
              'கழிக்கப்படும் உறுப்பு அந்த ஆய அச்சின் மீதான வீழல். மூன்று ஆய அச்சுகளின் வீழல்களைக் கூட்டினால் தொடக்க வெக்டர் கிடைக்கும். எனவே வெக்டரின் மூன்று மடங்கிலிருந்து வீழல்களின் கூடுதலைக் கழித்தால் வெக்டரின் இரு மடங்கு மீதமாகும்.'),
        ],b('The sum is','கூடுதல்',r'3\mathbf a-\mathbf a=2\mathbf a')),
        q('3',[
            b('Add the three difference vectors.',
              'வித்தியாசமாக அமைந்த மூன்று வெக்டர்களையும் கூட்டுக.',
              r'(\mathbf a-\mathbf b)+(\mathbf b-\mathbf c)+(\mathbf c-\mathbf a)=\mathbf 0'),
        ],[
            b('The relation makes the third vector the negative of the sum of the first two. Thus the three vectors are linearly dependent. Their determinant, which is the scalar triple product, is zero.',
              'மூன்றாம் வெக்டர் முதல் இரண்டின் கூடுதலின் எதிர்வெக்டர். எனவே மூன்று வெக்டர்களும் நேரியல் சார்புடையவை. அவற்றின் அணிக்கோவையான திசையிலி முப்பெருக்கல் பூச்சியம்.'),
        ],b('The scalar triple product is zero.','திசையிலி முப்பெருக்கல் பூச்சியம்.',r'[\mathbf a-\mathbf b,\mathbf b-\mathbf c,\mathbf c-\mathbf a]=0')),
        q('4-i',[
            b('Calculate both sides independently.',
              'இரு பக்கங்களையும் தனித்தனியாகக் கணக்கிடுக.',
              r'\mathbf a\times\mathbf b=(11,-7,1)',
              r'(11,-7,1)\times(-1,-2,3)',r'=(-19,-34,-29)',
              r'\mathbf a\cdot\mathbf c=-11',r'\mathbf b\cdot\mathbf c=-7',
              r'-11\mathbf b+7\mathbf a=(-19,-34,-29)'),
        ],[
            b('The inner product of the first two vectors on the left is a cross product. On the right the scalar products are ordinary numbers that multiply the indicated vectors. Compare all three resulting components.',
              'இடப்புறத்தில் முதல் இரு வெக்டர்களுக்கிடையில் இருப்பது வெக்டர் பெருக்கல். வலப்புறத்தில் திசையிலிப் பெருக்கல்களால் பெறப்படும் எண்களால் குறிப்பிட்ட வெக்டர்கள் பெருக்கப்படுகின்றன. கிடைத்த மூன்று கூறுகளையும் ஒப்பிடுக.'),
        ],b('Both sides are','இரு பக்கங்களிலும் கிடைப்பது',r'(-19,-34,-29)')),
        q('4-ii',[
            b('Evaluate the inner cross product and the two scalar products.',
              'உள் வெக்டர் பெருக்கலையும் இரு திசையிலிப் பெருக்கல்களையும் கணக்கிடுக.',
              r'\mathbf b\times\mathbf c=(19,-11,-1)',
              r'(2,3,-1)\times(19,-11,-1)',r'=(-14,-17,-79)',
              r'\mathbf a\cdot\mathbf c=-11',r'\mathbf a\cdot\mathbf b=19',
              r'-11\mathbf b-19\mathbf c=(-14,-17,-79)'),
        ],[
            b('The outer cross product starts with the first given vector. Keep the negative sign before the second term on the right. Equality of the three coordinates verifies the identity for these vectors.',
              'வெளி வெக்டர் பெருக்கலில் கொடுத்த முதல் வெக்டர் முதலில் வருகிறது. வலப்புற இரண்டாம் உறுப்பிற்கு முன் எதிர்க்குறியைப் பாதுகாக்கவும். மூன்று ஆயங்களும் சமம் என்பதால் கொடுத்த வெக்டர்களுக்கு முற்றொருமை சரிபார்க்கப்படுகிறது.'),
        ],b('Both sides are','இரு பக்கங்களிலும் கிடைப்பது',r'(-14,-17,-79)')),
        q('5',[
            b('Find both cross products, then take their scalar product.',
              'இரு வெக்டர் பெருக்கல்களையும் காண்க. அவற்றின் திசையிலிப் பெருக்கலைக் கணக்கிடுக.',
              r'\mathbf a\times\mathbf b=(-10,9,7)',
              r'\mathbf a\times\mathbf c=(4,-3,-1)',
              r'(-10)(4)+9(-3)+7(-1)=-74'),
        ],[
            b('Multiply corresponding coordinates and add the three signed results. A negative answer is possible because this is a scalar product of two different vectors.',
              'ஒரே இடத்திலுள்ள ஆயங்களைப் பெருக்கி, குறியுடன் கூடிய மூன்று பெறுமானங்களையும் கூட்டுக. இது வெவ்வேறு இரு வெக்டர்களின் திசையிலிப் பெருக்கல் என்பதால் விடை எதிர்மமாக இருக்கலாம்.'),
        ],b('The value is −74.','மதிப்பு −74.')),
        q('6',[
            b(r'Let «\mathbf n» be a unit normal to the common plane. Each of the two cross products is a scalar multiple of this normal, including when a product is zero.',
              r'பொதுத் தளத்திற்குச் செங்குத்தான அலகு வெக்டர் «\mathbf n» என்க. இரு வெக்டர் பெருக்கல்களும் இந்த அலகு வெக்டரின் திசையிலி மடங்குகள். பூச்சிய வெக்டரும் இதில் அடங்கும்.',
              r'\mathbf a\times\mathbf b=\lambda\mathbf n',r'\mathbf c\times\mathbf d=\mu\mathbf n'),
        ],[
            b('If both normal vectors are nonzero, their angle is zero or a straight angle. Their cross product then vanishes. If either is zero, the cross product is also zero by bilinearity.',
              'இரு செங்குத்து வெக்டர்களும் பூச்சியமற்றவை எனில் அவற்றுக்கு இடையிலான கோணம் பூச்சியம் அல்லது 180 பாகை. எனவே அவற்றின் வெக்டர் பெருக்கல் பூச்சியம். ஏதேனும் ஒன்று பூச்சிய வெக்டராக இருந்தாலும் பெருக்கல் பூச்சியமே.'),
        ],b('The result is the zero vector.','விடை பூச்சிய வெக்டர்.',r'(\mathbf a\times\mathbf b)\times(\mathbf c\times\mathbf d)=\mathbf 0')),
        q('7',[
            b('Apply the vector triple product identity and evaluate the scalar products.',
              'வெக்டர் முப்பெருக்கல் முற்றொருமையைப் பயன்படுத்தித் திசையிலிப் பெருக்கல்களைக் கணக்கிடுக.',
              r'\mathbf a\cdot\mathbf c=10',r'\mathbf a\cdot\mathbf b=3',
              r'\mathbf a\times(\mathbf b\times\mathbf c)=10\mathbf b-3\mathbf c'),
        ],[
            b('The three given vectors are linearly independent because their component determinant is 20. Therefore the coefficients in their linear combination are unique, and the missing first vector has coefficient zero.',
              'கூறுகளின் அணிக்கோவை 20 என்பதால் கொடுத்த மூன்று வெக்டர்களும் நேரியல் சார்பற்றவை. எனவே அவற்றின் நேரியல் சேர்ப்பின் கெழுக்கள் தனித்தவை. சேர்ப்பில் இல்லாத முதல் வெக்டரின் கெழு பூச்சியம்.'),
        ],b('The coefficients are','கெழுக்கள்',r'l=0,\quad m=10,\quad n=-3')),
        q('8',[
            b('Expand the triple product and move the given right side to the left.',
              'வெக்டர் முப்பெருக்கலை விரித்து, கொடுத்த வலப்பக்கத்தை இடப்புறத்திற்கு மாற்றுக.',
              r'\begin{aligned}&\left(\hat a\cdot\hat c-\dfrac12\right)\hat b\\&\quad-(\hat a\cdot\hat b)\hat c=\mathbf 0\end{aligned}'),
            b('The two directions are independent, so each coefficient vanishes.',
              'இரு திசை வெக்டர்களும் சார்பற்றவை. எனவே ஒவ்வொரு கெழுவும் பூச்சியம்.',
              r'\hat a\cdot\hat c=\dfrac12',r'\hat a\cdot\hat b=0'),
        ],[
            b(r'The scalar product of unit vectors is the cosine of their included angle. The angle between vectors lies in «[0,\pi]», where exactly one angle has cosine one half.',
              r'அலகு வெக்டர்களின் திசையிலிப் பெருக்கல் அவற்றுக்கு இடையிலான கோணத்தின் கொசைன். வெக்டர்களுக்கு இடையிலான கோணம் «[0,\pi]»-இல் அமையும். அந்த இடைவெளியில் அரை எனும் கொசைன் மதிப்பு ஒரே கோணத்திற்கு மட்டுமே கிடைக்கும்.'),
        ],b('The angle is','கோணம்',r'\theta=\dfrac\pi3=60^\circ')),
    ]
