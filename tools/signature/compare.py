"""Compare the unchanged reader outside the original question tile."""
from pathlib import Path
import json,sys,math
from PIL import Image,ImageChops

before,after=map(Path,sys.argv[1:])
rows=lambda path: json.loads((path/'readers.json').read_text())
baseline=rows(before)
assert len(baseline)==144
diffs={}
for row in baseline:
    if not row['id'].startswith('g12'):continue
    name='-'.join(str(row[k]) for k in ('id','lang','width','mode'))+'.png'
    a,b=(Image.open(d/name).convert('RGB') for d in (before,after))
    assert a.size==b.size
    x,y,w,h=row['data']['tile']['box']
    d=ImageChops.difference(a,b)
    d.paste((0,0,0),(int(x),int(y),math.ceil(x+w),math.ceil(y+h)))
    if d.getbbox():diffs[name]=d.getbbox()
print('Protected screenshot differences outside tile',diffs)
assert not diffs
final=rows(after)
assert len(final)==len(baseline)
for a,b in zip(baseline,final):
    if a['id'].startswith('g12'):assert a==b,(a['id'],a['lang'],a['width'])
    else:
        ref=next(x for x in baseline if x['id'].startswith('g12') and all(x[k]==b[k] for k in ('mode','width','lang')))
        for k in ('heading','question','count','difficulty','next','mode','solution','step','marks'):
            if k in ref['data'] and k in b['data']:
                assert ref['data'][k]['font']==b['data'][k]['font'],(k,b['id'],ref['data'][k],b['data'][k])
print('Passed 48 protected captures and 96 matched-role comparisons')
