"""Show the source locators and compared inputs for one proposed textbook/exam pair."""
import argparse
import hashlib
import json
from pathlib import Path

from catalogue import books, exams, read
from generate import BOOKS, bilingual_sources, fingerprint, require


def extract(file, expected, pages, destination, prefix):
    import fitz
    require(hashlib.sha256(file.read_bytes()).hexdigest()==expected, f'Source hash changed: {file}')
    with fitz.open(file) as doc:
        for n in pages:
            doc[n-1].get_pixmap(matrix=fitz.Matrix(1.5,1.5)).save(destination/f'{prefix}-p{n}.png')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('question')
    parser.add_argument('item')
    parser.add_argument('--originals',type=Path)
    parser.add_argument('--books',type=Path)
    parser.add_argument('--pages-out',type=Path,help='Extract the cited original pages for local visual review')
    args=parser.parse_args()
    papers,questions=exams()
    q=questions[args.question]
    p=papers[q['paperId']]
    b=books()[args.item]
    require(q['grade']==b['grade'],'Different grades')
    register=bilingual_sources(b, read(BOOKS)['books'])
    exam_pages=q.get('pdfPages',[q['pdfPage']])
    print(json.dumps(dict(question=q['id'],item=args.item,examSource=p['officialSource']['pdfUrl'],
                          examPages=exam_pages,examPrompt=q['prompt'],book=b,bookSources={
                              l:r['sha256'] for l,r in register.items()},
                          fingerprint=fingerprint(q,p,b,register)),ensure_ascii=False,indent=2))
    if args.pages_out:
        if not (args.originals and args.books):
            parser.error('--pages-out requires --originals and --books')
        args.pages_out.mkdir(parents=True,exist_ok=True)
        extract(args.originals/(p['id']+'.pdf'),p['officialSource']['sha256'],exam_pages,args.pages_out,q['id'])
        for lang,record in register.items():
            sha=record['sha256']
            extract(args.books/(sha+'.pdf'),sha,b['pages'][lang],args.pages_out,args.item+'-'+lang)
