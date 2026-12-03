"""Inverse images of finite random variables from coins, fruits, balls and dice."""
from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch11-ex11-1-2025.json')


def records():
    return [
        textbook_item(
            SOURCE, '1',
            [b('For k tails, choose k of the three distinct coin positions.',
               'k பூக்கள் விழ, மூன்று தனித்த நாணய இடங்களில் k இடங்களைத் தேர்ந்தெடுக்கவும்.',
               r'|X^{-1}(k)|=\binom3k,\quad k=0,1,2,3')],
            [b('An inverse image gathers all elementary outcomes giving one value of X. For one tail there are three outcomes, because any one coin can show a tail. For two tails there is also a choice of three ways to place the single head. All heads and all tails each occur one way.',
               'X-இன் ஒரு மதிப்பைத் தரும் அடிப்படை விளைவுகளின் கணமே அதன் நேர்மாறு பிம்பம். ஒரு பூ விழும்போது மூன்று விளைவுகள் உள்ளன; எந்த ஒரு நாணயத்திலும் பூ விழலாம். இரு பூக்களுக்கு ஒற்றைத் தலையை வைக்க மூன்று வழிகள் உள்ளன. எல்லாம் தலை, எல்லாம் பூ ஆகியவற்றுக்கு தலா ஒரு வழி.',
               r'1+3+3+1=2^3')],
            b('The first row lists X and the second gives its inverse-image counts.',
              'முதல் நிரையில் X மதிப்புகளும் இரண்டாம் நிரையில் நேர்மாறு பிம்பங்களின் எண்ணிக்கைகளும் உள்ளன.',
              r'\begin{array}{c|rrrr}x&0&1&2&3\\\hline |X^{-1}(x)|&1&3&3&1\end{array}')),
        textbook_item(
            SOURCE, '2',
            [b('The printed table takes X to be the number of apples among any three fruits. Choose k of the four apples and three minus k of the five mangoes.',
               'அச்சிட்ட அட்டவணையில் தேர்ந்தெடுக்கும் மூன்று பழங்களில் ஆப்பிள்களின் எண்ணிக்கை X. நான்கில் k ஆப்பிள்களையும் ஐந்தில் 3−k மாங்கனிகளையும் தேர்ந்தெடுக்கவும்.',
               r'|X^{-1}(k)|=\binom4k\binom5{3-k}'),
             b('If the Tamil condition is read as requiring three apples and X counts apples, X is always 3. There are four unordered selections.',
               'தமிழ் வினாவின்படி மூன்றும் ஆப்பிள்களாக இருக்க வேண்டும் என்றும் X ஆப்பிள்களை எண்ணுகிறது என்றும் கொண்டால், X எப்போதும் 3. வரிசையற்ற தேர்வுகள் நான்கு.',
               r'\binom43=4')],
            [b('The three individual fruits are selected without replacement and order does not matter. For example, one apple gives four choices of apple and ten choices of mango pair. These multiply to forty. The four counts together give all unordered selections.',
               'மூன்று தனிப்பட்ட பழங்கள் மீண்டும் சேர்க்கப்படாமல் தேர்ந்தெடுக்கப்படுகின்றன; தேர்ந்தெடுக்கும் வரிசை பொருட்டல்ல. எடுத்துக்காட்டாக, ஒரு ஆப்பிளுக்கு நான்கு தேர்வுகளும் ஒரு மாங்கனி இணைக்கு பத்துத் தேர்வுகளும் உள்ளன. அவற்றைப் பெருக்கினால் 40. நான்கு எண்ணிக்கைகளும் சேர்ந்து அனைத்து வரிசையற்ற தேர்வுகளையும் தருகின்றன.',
               r'4\binom52=40', r'10+40+30+4=\binom93')],
            b('For any three fruits, use this table. If all three must be apples, only X = 3 occurs, with four outcomes.',
              'எந்த மூன்று பழங்களையும் தேர்ந்தெடுக்கும்போது இந்த அட்டவணையைப் பயன்படுத்துக. மூன்றும் ஆப்பிள்களாக இருக்க வேண்டும் எனில், X = 3 மட்டுமே கிடைக்கும்; விளைவுகள் நான்கு.',
              r'\begin{array}{c|rrrr}x&0&1&2&3\\\hline |X^{-1}(x)|&10&40&30&4\end{array}')),
        textbook_item(
            SOURCE, '3',
            [b('If r of the two balls are red, the net amount is the gain on these r balls minus the loss on the remaining balls.',
               'இரு பந்துகளில் r சிவப்பு எனில், நிகரத் தொகை அந்த r பந்துகளால் கிடைக்கும் தொகையிலிருந்து மீதிப் பந்துகளின் இழப்பைக் கழித்துக் கிடைக்கும்.',
               r'X=15r-10(2-r)=25r-20',
               r'|X^{-1}(25r-20)|=\binom6r\binom8{2-r}')],
            [b('Two black balls produce a loss of twenty rupees. One of each colour produces a gain of five, and two red balls produce a gain of thirty. Choose unordered pairs of individual balls to count each case once.',
               'இரண்டு கருப்புப் பந்துகளால் 20 ரூபாய் இழப்பு. ஒவ்வொரு நிறத்திலும் ஒன்று கிடைத்தால் 5 ரூபாய் வெற்றி. இரு சிவப்புப் பந்துகளால் 30 ரூபாய் வெற்றி. ஒவ்வொரு தேர்வையும் ஒருமுறை எண்ணத் தனிப்பட்ட பந்துகளின் வரிசையற்ற இணைகளைத் தேர்ந்தெடுக்கவும்.',
               r'28+48+15=\binom{14}{2}=91')],
            b('The amounts in rupees and inverse-image counts are',
              'ரூபாயில் தொகைகளும் நேர்மாறு பிம்பங்களின் எண்ணிக்கைகளும்',
              r'\begin{array}{c|rrr}x&-20&5&30\\\hline |X^{-1}(x)|&28&48&15\end{array}')),
        textbook_item(
            SOURCE, '4',
            [b('For each ordered pair of labels, multiply the numbers of physical faces with those labels. Then add products for the same sum.',
               'ஒவ்வொரு வரிசைப்படுத்தப்பட்ட எண் இணைக்கும் அந்த எண்களைக் கொண்ட முகங்களின் எண்ணிக்கைகளைப் பெருக்குக. ஒரே கூட்டுத்தொகைக்குரிய பெருக்கற்பலன்களைக் கூட்டுக.',
               r'm(2)=1,\quad m(3)=2,\quad m(4)=3')],
            [b('For a total of six the possible label pairs are two and four in either order, or two threes. Even faces with the same label are distinct outcomes. Together all counts must cover the thirty-six ordered pairs of faces.',
               'கூட்டுத்தொகை 6 பெற 2, 4 எந்த வரிசையிலும் வரலாம், அல்லது இரண்டும் 3 ஆகலாம். ஒரே எண் குறித்த முகங்களும் தனித்த விளைவுகள். மொத்த எண்ணிக்கை வரிசையுள்ள 36 முக இணைகளையும் உள்ளடக்கும்.',
               r'|X^{-1}(6)|=1\cdot3+2^2+3\cdot1=10',
               r'1+4+10+12+9=36')],
            b('The totals and inverse-image counts are',
              'கூட்டுத்தொகைகளும் நேர்மாறு பிம்பங்களின் எண்ணிக்கைகளும்',
              r'\begin{array}{c|rrrrr}x&4&5&6&7&8\\\hline |X^{-1}(x)|&1&4&10&12&9\end{array}')),
    ]
