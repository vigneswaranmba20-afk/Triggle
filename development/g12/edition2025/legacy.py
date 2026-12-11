"""Localize existing, source-linked records without changing their canonical IDs."""
import json
from pathlib import Path
import re
from content import block,item,textbook_item,textbook_source

HERE=Path(__file__).parent
TRANSLATIONS=json.loads((HERE/'ta-working.json').read_text())
EX11 = textbook_source('g12-ch1-ex1-1-2025.json')
TA_PROMPTS={
 (2,1):"சிற்றணிக்கோவை முறையில் இவ்வணியின் தரத்தைக் காண்க. @", (2,2):"நிரைச் சுருக்க முறையில் இவ்வணியின் தரத்தைக் காண்க. @", (2,3):"காஸ்–ஜோர்டான் முறையில் இவ்வணியின் நேர்மாற்றைக் காண்க. @",
 (3,1):"நேர்மாறு அணி முறையில் பின்வரும் சமன்பாடுகளைத் தீர்க்க. @",
 (3,2):"A = @, B = @ எனில் AB, BA காண்க. அதிலிருந்து x+y+2z=1, 3x+2y+z=7, 2x+y+3z=2 ஆகியவற்றைத் தீர்க்க.",
 (3,3):"ஒருவரின் மாதச் சம்பளம் ஒவ்வோர் ஆண்டும் ஒரே அளவு உயர்கிறது. 3 ஆண்டுகள் முடிந்து முதல் மாதத்தில் ₹19,800, 9 ஆண்டுகள் முடிந்து முதல் மாதத்தில் ₹23,400 பெறுகிறார். நேர்மாறு அணி முறையில் தொடக்க மாதச் சம்பளத்தையும் ஆண்டு உயர்வையும் காண்க.",
 (3,4):"4 ஆண்களும் 4 பெண்களும் ஒரு வேலையை 3 நாட்களில் முடிக்கின்றனர். 2 ஆண்களும் 5 பெண்களும் அதே வேலையை 4 நாட்களில் முடிக்கின்றனர். ஓர் ஆண் தனியாகவும் ஒரு பெண் தனியாகவும் எத்தனை நாட்களில் அவ்வேலையை முடிப்பர்? நேர்மாறு அணி முறையைப் பயன்படுத்துக.",
 (3,5):"A, B, C பொருள்களின் ஓரலகு விலைகள் x, y, z ரூபாய். P என்பவர் B இல் 4 அலகுகள் வாங்கி A இல் 2, C இல் 5 அலகுகள் விற்கிறார். Q என்பவர் C இல் 2 வாங்கி A இல் 3, B இல் 1 விற்கிறார். R என்பவர் A இல் 1 வாங்கி B இல் 3, C இல் 1 விற்கிறார். அவர்களின் நிகர வருவாய்கள் முறையே ₹15,000, ₹1,000, ₹4,000. நேர்மாறு அணி முறையில் ஓரலகு விலைகளைக் காண்க.",
 (4,1):"கிராமரின் விதிப்படி பின்வரும் சமன்பாடுகளைத் தீர்க்க. @",
 (4,2):"ஒரு போட்டித் தேர்வில் சரியான விடைக்கு ஒரு மதிப்பெண். தவறான விடைக்குக் கால் மதிப்பெண் கழிக்கப்படுகிறது. 100 வினாக்களுக்கு விடையளித்த மாணவர் 80 மதிப்பெண் பெற்றார். அவர் சரியாக விடையளித்த வினாக்களின் எண்ணிக்கையைக் கிராமரின் விதியால் காண்க.",
 (4,3):"50% அமிலக் கரைசலையும் 25% அமிலக் கரைசலையும் கலந்து 10 லிட்டர் 40% அமிலக் கரைசல் தயாரிக்க வேண்டும். ஒவ்வொன்றும் எத்தனை லிட்டர் வேண்டும்? கிராமரின் விதியைப் பயன்படுத்துக.",
 (4,4):"A, B ஆகிய இரு குழாய்களும் சேர்ந்து ஒரு தொட்டியை 10 நிமிடங்களில் நிரப்பும். B குழாய் அதே வீதத்தில் நீரை வெளியேற்றவும் முடியும். B எதிர்த்திசையில் இயங்கினால் தொட்டி நிரம்ப 30 நிமிடங்கள் ஆகும். ஒவ்வொரு குழாயும் தனியாக நிரப்பும் நேரத்தைக் கிராமரின் விதியால் காண்க.",
 (4,5):"மூவர் உணவு விடுதிக்குச் செல்கின்றனர். 2 தோசை, 3 இட்லி, 2 வடையின் விலை ₹150. 2 தோசை, 2 இட்லி, 4 வடையின் விலை ₹200. 5 தோசை, 4 இட்லி, 2 வடையின் விலை ₹250. குடும்பத்திடம் ₹350 உள்ளது. 3 தோசை, 6 இட்லி, 6 வடையின் விலையை அவர்களால் செலுத்த முடியுமா? கிராமரின் விதியைப் பயன்படுத்துக."}
TA_ANSWERS={(1,15):'HELP',(3,3):'தொடக்க மாதச் சம்பளம் ₹18,000. ஆண்டு உயர்வு ₹600.',(3,4):'ஓர் ஆண் தனியே 18 நாட்கள். ஒரு பெண் தனியே 36 நாட்கள்.',(3,5):'ஓரலகு விலைகள் முறையே ₹2,000, ₹1,000, ₹3,000.',(4,2):'சரியான விடைகள் 84. தவறான விடைகள் 16.',(4,3):'50% கரைசல் 6 லிட்டர். 25% கரைசல் 4 லிட்டர்.',(4,4):'A குழாய் 15 நிமிடங்கள். B குழாய் 30 நிமிடங்கள்.',(4,5):'ஆம். மொத்த விலை ₹330. மீதி ₹20. தோசை ₹30, இட்லி ₹10, வடை ₹30.'}
def formulas(obj):
    if isinstance(obj,dict):
        return [obj['latex']] if 'latex' in obj else []
    return [v['latex'] for v in (obj or []) if isinstance(v,dict) and 'latex' in v]

def readable_11(key, tex):
    # Wrap full worked calculations for narrow displays without removing arithmetic.
    if key == '1-iii' and re.match(r'C_\{\d{2}\} = ', tex):
        wrapped = tex.replace(r'\times  (', r'\\ {}\times (', 1)
    elif key in ('2-ii', '2-iii') and tex.startswith('|A| = ('):
        left, _, right = tex.rpartition(' + ')
        wrapped = left + r'\\ {}+' + right
    elif key == '4' and ' = O_{2}' in tex and r'\begin{bmatrix}' in tex:
        wrapped = tex.replace(' = ', r'\\ = ', 1)
    elif key == '8' and tex.count(r'\begin{bmatrix}') == 3:
        wrapped = tex.replace(' = ', r'\\ = ')
    elif (
        key == '6' and tex.count(r'\begin{bmatrix}') == 2
        or key == '14' and tex.startswith(r'A^{-1} = ') and tex.count(' = ') == 2
        or key == '15' and tex.startswith(r'\begin{bmatrix}20 & 4')
    ):
        left, _, right = tex.rpartition(' = ')
        wrapped = left + r'\\ = ' + right
    else:
        return tex
    return r'\begin{gathered}' + wrapped + r'\end{gathered}'


def records(repo):
    for ex in range(1,5):
        f=repo/(f'docs/curriculum/grade-12/batches/g12-ch1-ex1-{ex}.json' if ex<4 else 'docs/trace/candidates/g12-ex1-4/batch.json')
        data=json.loads(f.read_text())
        for r,link in zip(data['records'],data['mapping'],strict=True):
            assert link['recordId']==r['id']
            key=r['id'].split('-q')[1]; q=int(key.split('-')[0])
            if ex != 1:
                ep=link['printedPages'][0]; tp={2:29,3:36,4:39}[ex]
                chunks=r.get('questionMath',{}).get('en',[r['q']['en']])
                tex=formulas(chunks)
                if ex==3 and q==1 and not tex:
                    tex=[r['q']['en'].split(') ',1)[1].replace('−','-').replace(', ',r',\quad ')]
                en=''.join('«'+x['latex']+'»' if isinstance(x,dict) else x for x in chunks)
                if ex==3 and q==1:
                    en='Solve the following system using the matrix inversion method. «'+tex[0]+'»'
                ta=TA_PROMPTS[(ex,q)]
                # Some baseline questions split a product or system into several TeX runs.
                if ta.count('@')==1 and len(tex)>1:
                    tex=[r'\quad '.join(tex)]
                assert ta.count('@')==len(tex),(r['id'],ta,tex)
                for formula in tex: ta=ta.replace('@','«'+formula+'»',1)
            deep=[]
            for step in r['steps']:
                english=step['en']
                translation=TRANSLATIONS[re.sub(r'\d+','#',english)].format(*re.findall(r'\d+',english))
                if ex==4 and key not in ('1-ii','1-iv','4') and 'Reciprocal variables stand' in english:
                    equation=re.search(r'equation (\d+)',english)[1]
                    english=f'Substitute the values into equation {equation}. The two sides agree.'
                    translation=f'மதிப்புகளை {equation} ஆம் சமன்பாட்டில் பிரதியிடுக. இரு பக்கங்களும் சமமாக உள்ளன.'
                expressions = formulas(step.get('math'))
                if ex == 1:
                    expressions = [readable_11(key, tex) for tex in expressions]
                deep.append(block(english,translation,*expressions))
            ansmath=formulas(r.get('answerMath'))
            if ex == 1:
                ansmath = [readable_11(key, tex) for tex in ansmath]
            ans=block('' if ansmath else r['answer'],'' if ansmath else TA_ANSWERS[(ex,q)],*ansmath)
            if (ex,q) in ((1,8),(1,9)):
                ans.update(en="Both signs satisfy the data.",ta="இரு குறிகளும் கொடுக்கப்பட்ட நிபந்தனையை நிறைவு செய்கின்றன.")
            if (ex,q)==(1,11):
                ans=block("The identity holds wherever tangent is defined.",
                          "டேன்ஜென்ட் வரையறுக்கப்படும் இடங்களில் இந்த முற்றொருமை பொருந்தும்.",
                          ansmath[0].removesuffix(','),r'\cos x\ne0')
            # The short route retains a method, a computation and a check.
            indices=sorted({0,len(deep)//2,len(deep)-1})
            quick = [deep[i] for i in indices]
            if ex == 1:
                yield textbook_item(EX11, key, quick, deep, ans)
            else:
                yield item(ex, key, ep, tp, [block(en, ta)], quick, deep, ans)
