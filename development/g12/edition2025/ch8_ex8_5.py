"""Linear approximations and total differentials in two and three variables."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch8-ex8-5-2025.json')


def records():
    q = partial(textbook_item, SOURCE)
    return [
        q('1', [b('Find the two slopes and the function value at the given point.',
                  'கொடுத்த புள்ளியில் இரு சாய்வுகளையும் சார்பு மதிப்பையும் காண்க.',
                  r'w_x=3x^2-3y,\quad w_y=-3x+4y',
                  r'w(1,-1)=6',r'(w_x,w_y)(1,-1)=(6,-7)')],
          [b(r'The linear approximation starts at the value six. An increment «x-1» contributes six times that increment, and «y+1» contributes minus seven times its increment. The plane matches both partial slopes at the given point.',
             r'நேரியல் தோராயம் 6 என்ற சார்பு மதிப்பிலிருந்து தொடங்குகிறது. «x-1» என்ற மாற்றம் அதன் ஆறு மடங்கையும் «y+1» என்ற மாற்றம் அதன் −7 மடங்கையும் தருகிறது. கொடுத்த புள்ளியில் தளம் இரு பகுதி சாய்வுகளையும் பொருத்துகிறது.')],
          b('The linear approximation is', 'நேரியல் தோராயம்',
            r'L=6+6(x-1)-7(y+1)',r'L=6x-7y-7')),
        q('2', [b('Hold one variable fixed at a time, then evaluate at the given point.',
                  'ஒரு நேரத்தில் ஒரு மாறியை மாறிலியாகக் கொண்டு வகையிட்டு, பிறகு கொடுத்த புள்ளியில் மதிப்பிடுக.',
                  r'z_x=2xy+3y^4',r'z_y=x^2+12xy^3',
                  r'z(2,-1)=2',r'(z_x,z_y)(2,-1)=(-1,-20)')],
          [b(r'The input increments from «(2,-1)» are «x-2» and «y+1». Multiply each by its partial slope and add the two corrections to the starting height. The odd third power of minus one gives the negative term in the second slope.',
             r'«(2,-1)»-இலிருந்து உள்ளீட்டு மாற்றங்கள் «x-2», «y+1». ஒவ்வொன்றையும் அதற்குரிய பகுதிச் சாய்வால் பெருக்கி, இரு மாற்றங்களையும் தொடக்க உயரத்துடன் கூட்டுக. −1-இன் கனத்தால் இரண்டாம் சாய்வில் எதிர்ம உறுப்பு கிடைக்கிறது.')],
          b('The linear approximation is', 'நேரியல் தோராயம்',
            r'L=2-(x-2)-20(y+1)',r'L=-x-20y-16')),
        q('3', [b('Find each partial derivative, then multiply it by its corresponding differential.',
                  'ஒவ்வொரு பகுதி வகைக்கெழுவையும் கண்டு அதற்குரிய வகையீட்டால் பெருக்குக.',
                  r'v_x=2x-y',r'v_y=-x+\dfrac y2')],
          [b(r'«dx» and «dy» are the input increments. The terms «v_x\,dx» and «v_y\,dy» are the corresponding first-order changes. Their sum is the total differential.',
             r'«dx», «dy» என்பன உள்ளீட்டு மாற்றங்கள். «v_x\,dx», «v_y\,dy» ஆகியவை அவற்றுக்குரிய முதற்படி மாற்றங்கள். அவற்றின் கூடுதலே மொத்த வகையீடு.')],
          b('The total differential is', 'மொத்த வகையீடு',
            r'\begin{aligned}dv={}&(2x-y)\,dx\\&+\left(-x+\dfrac y2\right)dy\end{aligned}')),
        q('4', [b('Each derivative receives one term from each of the two products involving its variable.',
                  'ஒவ்வொரு மாறியும் இடம்பெறும் இரண்டு பெருக்கல்களிலிருந்து அதன் வகைக்கெழுவிற்கு தலா ஓர் உறுப்பு கிடைக்கும்.',
                  r'V_x=y+z,\quad V_y=x+z',r'V_z=x+y')],
          [b(r'For example, in the x derivative, «yz» is constant. The other products give y and z because those variables are held fixed. Repeat with y and z, and multiply by their input increments.',
             r'எடுத்துக்காட்டாக x-ஐப் பொறுத்த வகைக்கெழுவில் «yz» மாறிலி. y, z மாறிலிகளாக இருப்பதால் மற்ற பெருக்கல்களின் வகைக்கெழுக்கள் y, z. இதே முறையை y, z-க்கும் செய்து உரிய உள்ளீட்டு மாற்றங்களால் பெருக்குக.')],
          b('The total differential is', 'மொத்த வகையீடு',
            r'\begin{aligned}dV={}&(y+z)\,dx+(x+z)\,dy\\&+(x+y)\,dz\end{aligned}')),
    ]
