"""Compare a fresh bilingual DOM capture with Chapter 1's independently worked source questions."""
import hashlib
import itertools
import json
from pathlib import Path
import re
import sys
import unicodedata
import xml.etree.ElementTree as ET

HERE = Path(__file__).resolve().parent
SITE = HERE.parents[4] / 'site'
records = json.loads(Path(sys.argv[1]).read_text())
tasks = [r for r in map(json.loads,(HERE.parent/'source-tasks.jsonl').read_text().splitlines()) if r['chapter']==1]

def normal(s):
    return unicodedata.normalize('NFKC',s).replace('−','-').replace(' ','')
def pairs(s):
    return set(re.findall(r'\((-?\w+),(-?\w+)\)',normal(s)))
def product(a,b):
    return {(str(x),str(y)) for x,y in itertools.product(a,b)}
def groups(s):
    return [pairs(m) for m in re.findall(r'\{[^{}]+\}',s) if pairs(m)]

A,B,C={0,1},{2,3,4},{3,5}
N,P={1,2,3,4,5,6,7},{2,3,5,7}
expected = {
 'q1-i':[product([2,-2,3],[1,-4]),product([2,-2,3],[2,-2,3]),product([1,-4],[2,-2,3])],
 'q1-ii':[product('pq','pq')],'q1-iii':[product('mn','mn')],
 'q2':[product([1,2,3],P),product(P,[1,2,3])],
 'q4':[product({4,5,6},{4,5,6}) & product({5,6,7},{5,6,7})],
 'q5':[product([3],[3,5])],
 'q6-i':[product(A,B)|product(A,C)],'q6-ii':[product(A,B)&product(A,C)],
 'q6-iii':[product(A,C)|product(B,C)],'q7-i':[product(N,{2})&product(P,{2})],
 'q7-ii':[product(N,P)-product(N,{2})]
}
for key,want in expected.items():
    for lang in ('en','ta'):
        got=records['c10-1-ex1-1-'+key][lang]['answer']
        assert groups(got)==want,(lang,key)
        if key=='q1-iii': assert got.count('∅')==2

# Source-driven reasoning, separately checked against the student-facing intermediate equations.
notes={
'1.1':[
'Enumerated each ordered product in the question, retaining order, negative signs, the diagonal pairs, and the empty-factor cases.',
'Enumerated both products with the primes 2, 3, 5, 7. Each has 12 distinct pairs.',
'Projected the six supplied ordered pairs onto B first, A second. Multiplying the two reconstructed sets recovers the given six pairs.',
'Intersection of the two factors is {5,6}. Recalculated the intersection of the two square products independently.',
'The intersections of first and second coordinates give {3} and {3,5}. Multiplying produces exactly two pairs.',
'Enumerated whole numbers <2, the second factor and the two odd primes; independently computed both sides of each distributive identity.',
'Enumerated 1 to 7, primes below 8, and the even prime. Checked intersection and subtraction on the product pairs.'],
'1.2':[
'Tested membership of both coordinates of every candidate pair. Only R3 is a subset of A×B.',
'Listed n=1,…,6 with n²≤45. The printed answer confirms first coordinates 1,…,6 and second coordinates 1,4,9,16,25,36.',
'Added 3 to each input 0,…,5 to obtain 3,…,8.',
'Enumerated integer solutions of x=2y and y=x+3 under their separate finite restrictions. The corresponding arrow diagrams, discrete plots and rosters encode 2 and 6 pairs.',
'Inspected the continuation on English PDF 16. Counted 5 assistant, 4 clerk, 3 manager and 2 officer arrows, from salary to employee. Checked all 14 salary–employee pairs.'],
'1.3':[
'Every positive integer has exactly one image 2x. The stated codomain is N and the images are precisely the positive even integers.',
'Squared each of 3,4,6,8 and added 1 to obtain distinct pairs with exactly one image per input.',
'Substituted −1, 2a, 2 and x−1 separately into t²−5t+6. The last expansion is x²−7x+12.',
'Read Fig. 1.16 and the increasing and decreasing segments. The right segment joining (7,6) and (10,0) reaches 1 at x=9.5. Domain and range include their endpoints.',
'Cancelling 2x/x is legitimate because the question excludes zero.',
'Substituted the linear rule into the average and three defining equations and obtained −2, 3/2, 3, 1/2.',
'Removing two x-wide strips from each dimension gives square base (24−2x)² and height x. Both must be positive, so 0<x<12 cm.',
'After squaring and rearranging, 6(x−1)²=0. Substitution in the original relation gives equality at 1.',
'Constant speed 500 km/h times elapsed hours is 500t km, t≥0.',
'Checked every source table row with slope 9/10 and intercept 24.5. Interpolation at 40 cm gives 60.5 inches; reversing the map at 53.3 inches gives 32 cm.'],
'1.4':[
'Compared all four curves in both PDF drawings with the displayed SVG. A vertical line can intersect the first and third twice. The second and fourth are single-valued.',
'Computed x/2−1 on the five domain elements and checked ordered pairs, value table, five arrows, unhit 9 and discrete plot.',
'Traced every arrow and plotted point for (1,2),(2,2),(3,2),(4,3),(5,4), including three inputs with image 2.',
'Cancellation proves injectivity. Positive odd outputs miss the even natural number 2.',
'The difference factors (m−n)(m+n+1). The second factor is positive for natural m,n.',
'Four distinct cubes 1,8,27,64 give an injection. The codomain contains 2 outside the image.',
'The affine rule has inverse (y−1)/2 on R. The quadratic sends ±1 to −1 and never reaches a value greater than 3.',
'Adding the two possible output equations yields b=1. The two assignments of 0 and 2 give the two and only two slopes ±1.',
'Selected a source branch for each of 3,0,−1.5,2,−2. Obtained 5,2,−2.5,1 for the four requested expressions.',
'Selected branches using closed left endpoints at 2 and 6. Values yield 2,10,178 and −36/68=−9/17.',
'For t₂>t₁≥0 the difference factors as (t₂−t₁)[g(t₂+t₁)/2+a]>0 under the stated physical interpretation.',
'Substituted three Celsius inputs into 9C/5+32, solved the inverse at 212°F, then the fixed point C=F.'],
'1.5':[
'Substituted both compositions in the printed order. The rational pair excludes ±1/√2 and 0 respectively. In (iii) the English printed answer reverses the correct pair (9−x)/3 and (3−x)/3. Only (iv) commutes.',
'Equal affine slopes are automatic. The constant equations give k=−5 and k=−5/3.',
'Substitution in both orders gives 2((x+1)/2)−1=x and ((2x−1)+1)/2=x.',
'g(f(a))=a²−3. Both a=2 and −2 attain 1.',
'The source names arbitrary A,B,C⊆N. The (g∘f) range on A follows, but composition f∘g on all B requires g(B)⊆A. The student caveat is correct. Leave source ambiguity open.',
'Applying t↦t²−1 twice gives x⁴−2x². One more application gives (x⁴−2x²)²−1.',
'Odd fifth power is strictly increasing on R; both fourth and twentieth powers identify 1 with −1.',
'Evaluated h then g then f in both associations to obtain 3x²,(2x+8)²,(3x−5)²−4.',
'The point (0,−1) fixes the intercept; the other two pairs give and confirm slope −4.',
'Distributivity of multiplication by 3 proves superposition for arbitrary coefficients and inputs.'],
'1.6':[
'6 divided by the two elements of A gives 3.',
'A∪C has six elements, so pairing with two elements of B gives 12.',
'Compared all products. A×C is a proper subset of B×D.',
'1024=2^10; the five-element A gives 5|B|=10.',
'Squared exactly the five primes <13.',
'Equality of the first coordinates gives a=3, then 2a+b=4 gives b=−2.',
'Any subset of the mn pairs is a relation. Remove the unique empty subset.',
'Each pair in an identity relation has equal coordinates, so a=8 and b=6.',
'The four inputs have four different outputs exhausting B.',
'Insert 1/(3x) in 2x² to obtain 2/(9x²) for x≠0.',
'Bijectivity pairs each of the seven elements with a unique preimage.',
'g outputs 0,2,4. Their images under f are 1,0,2.',
'The difference of squares of the two nonnegative sides is x²+y²≥0 for all real x,y.',
'Slope from first and second pairs is 2. Intercept −1 fits the remaining pairs.',
'Subtracting the two expanded cubes cancels x³ and linear terms, leaving 6x²+2.'],
'1.unit':[
'Equality coordinate by coordinate yields (x−1)(x−2)=0 and (y+5)(y−1)=0. All four independent choices work.',
'Nine elements imply |A|=3. The two supplied pairs determine all three coordinates. Removed precisely those two pairs from the nine.',
'The lower branch gives f(0)=4. On the upper branch f(3)=√2 and a≥0 gives f(a+1)=√a.',
'Factored each integer from 9 through 17 independently; each pair uses its largest prime factor.',
'The inner root forces |x|≤1. On this closed interval it lies in [0,1] so both outer roots exist.',
'Substitution in both associations yields [3(x−2)]².',
'Enumerated the four pairs in A×C and compared them with the 16 pairs of B×D.',
'The inner rule excludes −1. The outer denominator is 2x/(x+1), additionally excluding 0. The simplified quotient is −1/x.',
'g(1/2)=−1/2 and g(−1/2)=−5/6. Direct composition (6x+8−2)/3 is 2x+2.',
'Linear denominator excludes 9. The quadratic denominator is strictly positive. Square root requires x≥2, and the last linear polynomial has full real domain.']
}

def assert_terms(section,n,terms):
    id = 'c10-1-1-'+section+'-q'+str(n)
    for lang in ('en','ta'):
        answer=normal(records[id][lang]['answer'])
        for term in terms:
            assert normal(term) in answer, (id,lang,term,answer)

for section,answers in {
'3':{1:['{2,4,6,8,…}'],2:['(3,10)','(4,17)','(6,37)','(8,65)'],3:['12','4a²−10a+6','0','x²−7x+12'],4:['9.5','[0,10]','[0,9]','f(6)=5'],5:['2'],6:['−2','3/2','x=3','1/2'],7:['x(24−2x)²','0<x<12'],8:['x=1'],9:['500t','t≥0'],10:['a=0.9','b=24.5','60.5','32']},
'4':{2:['(2,0)','(4,1)','(6,2)','(10,4)','(12,5)'],3:['1→2','2→2','3→2','4→3','5→4'],6:['{1,8,27,64}'],8:['−1','b=1'],9:['5','2','−2.5','1'],10:['2','10','178','−9/17'],11:['t≥0','g>0'],12:['32°F','82.4°F','14°F','100°C','−40°']},
'5':{1:['x²−6','(x−6)²','2/(2x²−1)','8/x²−1','(9−x)/3','(3−x)/3','x−1','4x²+8x+3'],2:['k=−5','k=−5/3'],3:['=x'],4:['±2'],5:['x²∈A','(2x+1)²'],6:['x⁴−2x²','(x⁴−2x²)²−1'],7:['x²⁰'],8:['3x²','(2x+8)²','(3x−5)²−4'],9:['−4x−1'],10:['C(t)=3t']},
'unit':{1:['1','2','−5'],2:['{−1,0,1}'],3:['4','√2','√a'],4:['{2,3,5,7,11,13,17}'],5:['[−1,1]'],6:['9(x−2)²'],7:['(1,5)','(1,6)','(2,5)','(2,6)'],8:['−1/x','−1,0'],9:['−5/6','2x+2'],10:['ℝ','{9}','[2,∞)']},
}.items():
    for n,terms in answers.items():
        assert_terms(section,n,terms)
for n,letter in enumerate('CCABCDCACCADCBD',1):
    rec=records['c10-1-1-6-q'+str(n)]
    assert rec['en']['answer'].startswith('('+letter+')')
    assert rec['ta']['answer'].startswith('('+'அஆஇஈ'['ABCD'.index(letter)]+')')
for lang in ('en','ta'):
    a=records['c10-1-1-2-q2'][lang]['answer']
    assert pairs(a)=={(str(i),str(i*i)) for i in range(1,7)}
    relation=records['c10-1-1-2-q5'][lang]
    salaries=[('10000','A',5),('25000','C',4),('50000','M',3),('100000','E',2)]
    assert pairs(relation['answer'])=={(amount,group+str(n)) for amount,group,count in salaries for n in range(1,count+1)}
    svg=ET.parse(SITE/relation['media'][0]['src'])
    ns='{http://www.w3.org/2000/svg}'
    texts=[el for el in svg.iter(ns+'text')]
    labels={el.text:float(el.get('y')) for el in texts}
    arrows=[el for el in svg.iter(ns+'line') if el.get('marker-end')]
    assert len(arrows)==14
    for salary,group,count in salaries:
        y1=next(y-4 for label,y in labels.items() if label.replace(',','')=='₹'+salary)
        for i in range(1,count+1):
            y2=next(y-4 for label,y in labels.items() if normal(label)==group+str(i))
            assert any(float(line.get('y1'))==y1 and float(line.get('y2'))==y2 for line in arrows)
    if lang=='ta': assert 'பணியாளர் (y)' in labels and 'ஊதியம் (x)' in labels
    table=records['c10-1-1-3-q10'][lang]['tables'][0]
    assert [(int(x),float(y)) for x,y in table[1:]]==[(x,.9*x+24.5) for x in (35,45,50,55)]
    for n,coords,ori,scale in [(2,[(i,i/2-1) for i in (2,4,6,10,12)],(224,204),(9,22)),
                              (3,[(1,2),(2,2),(3,2),(4,3),(5,4)],(224,204),(20,26))]:
        media=records['c10-1-1-4-q'+str(n)][lang]['media'][0]
        svg=ET.parse(SITE/media['src'])
        points={(float(el.get('cx')),float(el.get('cy'))) for el in svg.iter(ns+'circle')}
        assert points=={(ori[0]+x*scale[0],ori[1]-y*scale[1]) for x,y in coords}
    unit=records['c10-1-1-unit-q4'][lang]
    primes=[2,3,5,7,11,13,17]
    assert pairs(unit['answer'])=={(str(n),str(max(p for p in primes if n%p==0))) for n in range(9,18)}
out=[]
for task in tasks:
    exercise,q,part=task['exercise'],task['q'],task['part']
    id,=task['ids']
    langs={}
    for lang in ('en','ta'):
        obs=records[id][lang]
        assert obs['routed'] and not obs['errors'] and len(obs['reasons'])==len(obs['equations'])>=2
        digest=hashlib.sha256(json.dumps({k:obs[k] for k in ['question','reasons','equations','answer','media','tables']},sort_keys=True,ensure_ascii=False).encode()).hexdigest()
        langs[lang]={'steps':len(obs['reasons']),'sha256':digest}
    pdf={l:task['pdf'][l] for l in ('en','ta')}
    if exercise=='1.2' and q=='5':pdf['en']=[15,16]
    if exercise=='1.3' and q=='10':pdf['ta']=[21]
    verified=(exercise,q)!=('1.5','5')
    out.append({'exercise':exercise,'q':q,'part':part,'ids':[id],'pdf':pdf,'enVerified':verified,'taVerified':verified,
                'review':notes[exercise][int(q)-1],'browser':langs})
assert len(out)==132 and sum(r['enVerified'] for r in out)==131
(HERE/'tasks.jsonl').write_text(''.join(json.dumps(r,ensure_ascii=False,separators=(',',':'))+'\n' for r in out))
print('132 source tasks, 131 positive in each locale, 1 source ambiguity in each locale.')
