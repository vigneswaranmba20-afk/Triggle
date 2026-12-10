"""Source locator and page cache tests; synthetic documents only."""
import copy
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
import subprocess

from socrates_mnemosyne import packets, render_cache, digest, PNG


class MnemosyneTests(unittest.TestCase):
    def setUp(self):
        self.manifest = {'books': [dict(grade=12, volume=2, medium=lang, chapterNumbers=list(range(7, 13)),
                                     editionClaim={'latestRevised': 2025}, sha256=digest(lang.encode()),
                                     fileName=lang+'.pdf', pdfPages=272) for lang in ('en', 'ta')]}
        self.rows = [dict(id=f'g12-ch9-ex9.1-q{i}', chapter=9, exercise='9.1', volume=2, pdfOffset=4,
                          pages={'en': 101, 'ta': 106}, prompt=[{'en': str(i), 'ta': str(i)}], answer={'math': [str(i)]})
                     for i in (1, 2)]

    def test_deduplicates_bilingual_pages_and_preserves_identity(self):
        packet, _ = packets(self.rows, self.manifest, 9, '9.1')
        self.assertEqual(len(packet['records']), 2)
        self.assertEqual(len(packet['pages']), 2)
        self.assertEqual(sorted(p['pdf_page'] for p in packet['pages']), [105, 110])
        self.assertTrue(all(len(p['ids']) == 2 for p in packet['pages']))
        self.assertNotEqual(packet['records'][0]['content_sha256'], packet['records'][1]['content_sha256'])
        self.assertTrue(all(r['locator_status'] == 'canonical_locator_only' for r in packet['records']))

    def test_source_cross_check_and_mismatch(self):
        ev = {'id': self.rows[0]['id'], 'volume': 2, 'printedPage': {'en': 101, 'ta': 106},
              'pdfPage': {'en': 105, 'ta': 110}}
        packet, _ = packets(self.rows, self.manifest, 9, evidence=[ev])
        self.assertEqual(packet['records'][0]['locator_status'], 'cross_checked_record')
        ev['pdfPage']['en'] = 104
        with self.assertRaises(ValueError):
            packets(self.rows, self.manifest, 9, evidence=[ev])

    def test_content_change_and_bad_scope(self):
        first, _ = packets(self.rows, self.manifest, 9)
        changed = copy.deepcopy(self.rows)
        changed[0]['answer']['math'] = ['different']
        second, _ = packets(changed, self.manifest, 9)
        self.assertNotEqual(first['records'][0]['content_sha256'], second['records'][0]['content_sha256'])
        self.assertEqual(first['records'][1], second['records'][1])
        with self.assertRaises(ValueError):
            packets(self.rows, self.manifest, 9, ids=['unknown'])
        changed[0]['pages']['en'] = 999
        with self.assertRaises(ValueError):
            packets(changed, self.manifest, 9)

    def test_cache_hit_corruption_profile_and_source_hash(self):
        with tempfile.TemporaryDirectory() as work:
            root = Path(work).resolve()
            pdf = root / 'pdf'
            pdf.mkdir()
            for lang in ('en', 'ta'):
                (pdf / (lang+'.pdf')).write_bytes(lang.encode())
            cache = root / 'cache'
            packet, books = packets(self.rows, self.manifest, 9)

            def renderer(args, **kwargs):
                if args == ['pdftoppm', '-v']:
                    return subprocess.CompletedProcess(args, 0, stderr=b'fixture renderer v1')
                Path(args[-1]+'.png').write_bytes(PNG+b'fixture')
                return subprocess.CompletedProcess(args, 0)

            with patch('socrates_mnemosyne.subprocess.run', side_effect=renderer):
                self.assertEqual(render_cache(packet, books, pdf, cache), {'hits': 0, 'misses': 2})
                self.assertEqual(render_cache(packet, books, pdf, cache), {'hits': 2, 'misses': 0})
                Path(packet['pages'][0]['image']).write_bytes(PNG+b'corrupt')
                self.assertEqual(render_cache(packet, books, pdf, cache), {'hits': 1, 'misses': 1})
                self.assertEqual(render_cache(packet, books, pdf, cache, 200), {'hits': 0, 'misses': 2})
                (pdf/'ta.pdf').write_bytes(b'wrong source')
                with self.assertRaises(ValueError):
                    render_cache(packet, books, pdf, cache)


if __name__ == '__main__':
    unittest.main()
