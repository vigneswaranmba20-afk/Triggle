"""Check locally held source PDFs against the edition register, manifests and downloads."""
import argparse
import hashlib
from pathlib import Path
import fitz

from catalogue import EXAM, exams, read
from generate import BOOKS, require


def checksum(file):
    return hashlib.sha256(file.read_bytes()).hexdigest()


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('originals',type=Path,help='Directory containing <paperId>.pdf')
    parser.add_argument('books',type=Path,help='Directory containing <edition-register-sha256>.pdf')
    parser.add_argument('--supplementary', action='store_true', help='Verify the supplementary papers only')
    args=parser.parse_args()
    for book in read(BOOKS)['books']:
        if book['grade'] not in (10,12):
            continue
        file=args.books/(book['sha256']+'.pdf')
        require(checksum(file)==book['sha256'],file)
        with fitz.open(file) as doc:
            require(len(doc)==book['pdfPages'],file)
        print(book['grade'],book['medium'],book['volume'],book['sha256'])
    for paper in exams()[0].values():
        if args.supplementary and not paper['session']['code'].endswith('-SUPP'):
            continue
        file=args.originals/(paper['id']+'.pdf')
        require(checksum(file)==paper['officialSource']['sha256'],file)
        if paper['grade'] == 12:
            print(paper['id'], 'external original checksum verified; no local extract')
            continue
        start=paper['pageRange']['start']
        with fitz.open(file) as original, fitz.open(EXAM/paper['mathsOnlyPdf']['path']) as crop:
            require(len(crop)==paper['pageRange']['end']-start+1,file)
            for i, page in enumerate(crop):
                source=original[start+i-1]
                if paper['verification']['method']=='native-scan-image-extraction-and-dge-timetable-audit':
                    images, cleaned=source.get_images(),page.get_images()
                    require(len(cleaned)==1,(file,i))
                    b=fitz.Pixmap(crop,cleaned[0][0])
                    # The archive can embed logos separately from the question page.
                    native = {image[0] for image in images if image[2:4]==(b.width,b.height)}
                    require(len(native)==1,(file,i))
                    a=fitz.Pixmap(original,native.pop())
                else:
                    a,b=source.get_pixmap(),page.get_pixmap()
                require((a.width,a.height,a.samples)==(b.width,b.height,b.samples),(file,i))
        print(paper['id'],len(range(start,paper['pageRange']['end']+1)),'pages verified')
