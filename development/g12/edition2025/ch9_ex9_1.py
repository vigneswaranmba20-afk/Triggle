"""Left, right and midpoint sums using the printed exercise bounds."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch9-ex9-1-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    partition=b('Both editions list partition points starting at 1.1. Include the integral’s lower bound 1 as the first endpoint to obtain five equal subintervals.',
                'இரு பதிப்புகளிலும் பிரிவினைப் புள்ளிகள் 1.1-இல் தொடங்குகின்றன. ஐந்து சமப் பகுதி இடைவெளிகள் கிடைக்க, தொகையீட்டின் கீழ் எல்லை 1-ஐ முதல் முனையாகச் சேர்க்கவும்.',
                r'x_i=1+0.1i,\quad i=0,\ldots,5',r'\Delta x=0.1')
    return [
        q('1',[partition,b('Use the five left endpoints as rectangle heights.',
                           'ஐந்து இடது முனை மதிப்புகளைச் செவ்வகங்களின் உயரங்களாகப் பயன்படுத்துக.',
                           r'L_5=0.1(1+1.1+1.2+1.3+1.4)')],
          [b('The left endpoint of the first interval is 1, and 1.5 is the right endpoint of the last interval. For this increasing function each rectangle stays below the line, so the estimate is smaller than the integral.',
             'முதல் இடைவெளியின் இடது முனை 1; கடைசி இடைவெளியின் வலது முனை 1.5. சார்பு ஏறுவதால் ஒவ்வொரு செவ்வகமும் கோட்டிற்குக் கீழே அமைகிறது. எனவே மதிப்பீடு தொகையீட்டைவிடக் குறைவு.')],
          b('The left-end estimate is 0.6.', 'இடது-முனைத் தோராய மதிப்பு 0.6.',r'L_5=0.1(6)=0.6')),
        q('2',[partition,b('Use the right endpoint of each subinterval and square it.',
                           'ஒவ்வொரு பகுதி இடைவெளியின் வலது முனையையும் வர்க்கப்படுத்துக.',
                           r'\begin{aligned}R_5={}&0.1(1.1^2+1.2^2+1.3^2\\&\qquad+1.4^2+1.5^2)\end{aligned}')],
          [b('The area of each rectangle is width times squared endpoint. Each right endpoint gives the largest function value in its interval because the square increases on this positive interval.',
             'ஒவ்வொரு செவ்வகத்தின் பரப்பு அகலத்திற்கும் முனையின் வர்க்கத்திற்கும் உள்ள பெருக்கல். இந்த நேர்ம இடைவெளியில் வர்க்கச் சார்பு ஏறுவதால் ஒவ்வொரு வலது முனையும் அதன் இடைவெளியின் மிகப்பெரிய சார்பு மதிப்பைத் தருகிறது.')],
          b('The right-end estimate is 0.855.', 'வலது-முனைத் தோராய மதிப்பு 0.855.',r'R_5=0.1(8.55)=0.855')),
        q('3',[partition,b('Evaluate the function at the midpoint of each subinterval.',
                           'ஒவ்வொரு பகுதி இடைவெளியின் நடுப்புள்ளியிலும் சார்பு மதிப்பைக் காண்க.',
                           r'\begin{aligned}M_5={}&0.1(0.95+0.85+0.75\\&\qquad+0.65+0.55)\end{aligned}')],
          [b(r'The first midpoint is «1.05», so its height is «2-1.05=0.95». The remaining heights decrease by 0.1. Since the function is linear, on each subinterval the midpoint height equals the average height. Thus the midpoint estimate also equals the exact integral.',
             r'முதல் நடுப்புள்ளி «1.05». அதன் உயரம் «2-1.05=0.95». எஞ்சிய உயரங்கள் ஒவ்வொன்றாக 0.1 குறைகின்றன. சார்பு நேரியல் என்பதால் ஒவ்வொரு பகுதி இடைவெளியிலும் நடுப்புள்ளி உயரம் சராசரி உயரத்திற்குச் சமம். எனவே நடு-முனை மதிப்பீடு துல்லியத் தொகையீட்டிற்கும் சமம்.')],
          b('The midpoint estimate is 0.375.', 'நடு-முனைத் தோராய மதிப்பு 0.375.',r'M_5=0.1(3.75)=0.375')),
    ]
