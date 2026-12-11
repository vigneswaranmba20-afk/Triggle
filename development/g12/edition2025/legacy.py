"""Localize existing, source-linked records without changing their canonical IDs."""
import json
from pathlib import Path
import re
from content import block,item,textbook_item,textbook_source

HERE=Path(__file__).parent
TRANSLATIONS=json.loads((HERE/'ta-working.json').read_text())
TEXTBOOK_EXERCISES = {ex: textbook_source(f'g12-ch1-ex1-{ex}-2025.json') for ex in (1, 2, 3)}
TA_PROMPTS={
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


def readable_12(key, tex):
    # Separate the row operation label from each resulting array on narrow displays.
    operation, sep, state = tex.partition(': ')
    if not sep or not state.startswith(r'\begin{bmatrix}'):
        return tex
    if key.startswith('3-'):
        order = 2 if key == '3-i' else 3
        columns = 'r' * order
        array = rf'\left[\begin{{array}}{{{columns}|{columns}}}'
        state = state.replace(r'\begin{bmatrix}', array).replace(r'\end{bmatrix}', r'\end{array}\right]')
    return r'\begin{gathered}' + operation + r'\\' + state + r'\end{gathered}'


def readable_13(tex):
    # Retain the entire cofactor exponent and wrap long numeric dot products.
    tex = re.sub(r'\^\((\d+\+\d+)\)', r'^{\1}', tex)
    products = tex.count(r'\times')
    salary_products = products == 2 and '19800' in tex and '23400' in tex
    if tex.startswith('(') and (products == 3 or salary_products):
        left, _, right = tex.rpartition(' + ')
        return r'\begin{gathered}' + left + r'\\ {}+' + right + r'\end{gathered}'
    return tex


def records(repo):
    for ex in range(1,5):
        f=repo/(f'docs/curriculum/grade-12/batches/g12-ch1-ex1-{ex}.json' if ex<4 else 'docs/trace/candidates/g12-ex1-4/batch.json')
        data=json.loads(f.read_text())
        for r,link in zip(data['records'],data['mapping'],strict=True):
            assert link['recordId']==r['id']
            key=r['id'].split('-q')[1]; q=int(key.split('-')[0])
            if ex == 4:
                ep=link['printedPages'][0]; tp=39
                chunks=r.get('questionMath',{}).get('en',[r['q']['en']])
                tex=formulas(chunks)
                en=''.join('«'+x['latex']+'»' if isinstance(x,dict) else x for x in chunks)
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
                elif ex == 2:
                    expressions = [readable_12(key, tex) for tex in expressions]
                elif ex == 3:
                    expressions = [readable_13(tex) for tex in expressions]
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
            if ex in TEXTBOOK_EXERCISES:
                yield textbook_item(TEXTBOOK_EXERCISES[ex], key, quick, deep, ans)
            else:
                yield item(ex, key, ep, tp, [block(en, ta)], quick, deep, ans)
