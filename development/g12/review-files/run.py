"""Run each requested preview check and retain its original output and exit code."""
from pathlib import Path
import json
import subprocess
import urllib.request

out=Path('/tmp/review')
tests=out/'tests'
reader=str(out/'reader')
shots=str(out/'screenshots')
checks=[
    ('edition-and-language',['python','development/g12/audit_sources.py']),
    ('symbolic-math',['python','development/g12/test_math.py']),
    ('legacy-matrix',['node','site/tools/test_g12_matrix_math.cjs']),
    ('cramer',['node','site/tools/bulk/test_trace_cramer.cjs']),
    ('preview-browser',['python','development/g12/test_browser.py',reader,shots]),
    ('workshop',['python','development/g12/test_workshop.py',reader,shots]),
    ('cache',['python','development/g12/test_cache.py',reader]),
    ('workshop-mobile',['node','site/tools/test_g12_matrix_concepts_browser.cjs']),
    ('public-seo',['node','site/tools/test_lighthouse_seo.cjs'])
]
try:
    urllib.request.urlretrieve('https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.3/axe.min.js','/tmp/axe.min.js')
except OSError as e:
    (tests/'axe-download.txt').write_text(str(e))
checks.append(('axe',['python','development/g12/test_accessibility.py',reader,'/tmp/axe.min.js']))
results=[]
for name,cmd in checks:
    with (tests/(name+'.txt')).open('w') as log:
        try: p=subprocess.run(cmd,stdout=log,stderr=subprocess.STDOUT,timeout=600);code=p.returncode
        except subprocess.TimeoutExpired: code=124;print('Suite exceeded 600 seconds',file=log)
    print(name,code,flush=True)
    results.append(dict(name=name,command=cmd,exit=code))
(tests/'preview-results.json').write_text(json.dumps(results,indent=2))
