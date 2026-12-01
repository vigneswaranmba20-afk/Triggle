"""Gamma moments and convergence at infinity."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch9-ex9-7-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    return [
        q('1-i',[b('Rescale the exponential argument to the Gamma form.',
                    'அடுக்குக்குறிச் சார்பின் உள்ளீட்டைக் காமா வடிவத்திற்கு அளவுமாற்றுக.',
                    r't=3x,\quad dx=\dfrac{dt}{3}',
                    r'I=\dfrac1{3^6}\int_0^\infty t^5e^{-t}\,dt')],
          [b('The fifth power contributes five factors of one third and the differential contributes one more. The positive exponential decay overcomes every polynomial term at infinity, so the repeated integration by parts gives the factorial value.',
             'ஐந்தாம் அடுக்கிலிருந்து மூன்றில் ஒன்றின் ஐந்து காரணிகளும் வகையீட்டிலிருந்து மேலும் ஒரு காரணியும் வருகின்றன. முடிவிலியில் அடுக்குக்குறிச் சரிவு பல்லுறுப்பின் வளர்ச்சியைவிட வேகமானது. எனவே மீண்டும் மீண்டும் பகுதித் தொகையிடுவதால் காரணியப் பெருக்க மதிப்பு கிடைக்கும்.')],
          b('The integral is', 'தொகையீட்டு மதிப்பு',r'I=\dfrac{\Gamma(6)}{3^6}=\dfrac{40}{243}')),
        q('1-ii',[b('Use tangent as the new variable and reserve one secant-squared factor for the differential.',
                     'டேன்ஜென்ட்டைப் புதிய மாறியாகக் கொண்டு ஒரு சீகன்ட் வர்க்கக் காரணியை வகையீட்டிற்கு வைக்கவும்.',
                     r't=\tan x,\quad dt=\sec^2x\,dx',
                     r'I=\int_0^\infty e^{-t}(1+t^2)^2\,dt')],
          [b('The two remaining secant-squared factors give the square of one plus t squared. The upper angular limit becomes positive infinity, where the exponential makes each expanded power integrable.',
             'எஞ்சிய இரு சீகன்ட் வர்க்கக் காரணிகள் 1 கூட்டல் t வர்க்கத்தின் வர்க்கத்தைத் தருகின்றன. கோணத்தின் மேல் எல்லை நேர்ம முடிவிலியாகிறது. அங்கு அடுக்குக்குறிச் சரிவு காரணமாக விரிவாக்கத்தின் ஒவ்வோர் அடுக்கும் தொகையிடத்தக்கது.')],
          b('Add the three Gamma moments.', 'மூன்று காமா மதிப்புகளையும் கூட்டுக.',r'I=0!+2(2!)+4!=29')),
        q('2',[b('Use the full positive quadratic in the exponential as the new variable.',
                  'அடுக்குக்குறியில் உள்ள முழு நேர்ம இருபடிக் கோவையைப் புதிய மாறியாகப் பயன்படுத்துக.',
                  r't=\alpha x^2,\quad dt=2\alpha x\,dx',
                  r'x^3\,dx=\dfrac{t}{2\alpha^2}\,dt',
                  r'\dfrac{\Gamma(2)}{2\alpha^2}=32')],
          [b('The positive parameter makes the change of variable increasing and preserves the bounds zero and infinity. The Gamma value is one. Solving for the squared parameter gives one over sixty-four, and the given sign selects the positive root.',
             'நேர்ம அளபுருவால் மாறி மாற்றம் ஏறுகின்றது; பூச்சியம், முடிவிலி ஆகிய எல்லைகள் மாறவில்லை. காமா மதிப்பு 1. அளபுருவின் வர்க்கம் அறுபத்து நான்கில் ஒன்று. கொடுக்கப்பட்ட குறியின்படி நேர்ம வர்க்கமூலத்தைத் தேர்ந்தெடுக்க வேண்டும்.')],
          b('The positive solution is', 'நேர்மத் தீர்வு',r'\alpha=\dfrac18')),
    ]
