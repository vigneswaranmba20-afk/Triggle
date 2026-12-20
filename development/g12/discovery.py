"""Read only approved Chapter 2 media. Never extract archive paths to disk."""
import hashlib
import json
import zipfile
from pathlib import Path

ARCHIVE = Path(__file__).parent / 'eureka/GOLD-Discovery-Lab-Codex-09-13.zip'
MANIFEST_SHA256 = 'c94dbe8e4c136d7e290c1bb11c1779667ecc06a20e9049abed4ed5be5805714f'


def discovery_assets(archive=ARCHIVE):
    with zipfile.ZipFile(archive) as pack:
        if pack.getinfo('manifest.json').file_size != 3402:
            raise ValueError('Unexpected GOLD manifest size')
        raw = pack.read('manifest.json')
        if hashlib.sha256(raw).hexdigest() != MANIFEST_SHA256:
            raise ValueError('Unexpected GOLD manifest')
        assets = json.loads(raw)['assets']
        expected = ['manifest.json', 'README.txt', 'START-CODEX.txt', 'MASTER-PROMPT.md',
                    'evidence/video-validation.json']
        for asset in assets:
            prefix = f"evidence/video-{asset['id']:02}"
            expected.extend([prefix + '-timeline.json', prefix + '-storyboard.png', asset['archive_member']])
        if sorted(info.orig_filename for info in pack.infolist()) != sorted(expected):
            raise ValueError('Unexpected or duplicate GOLD member')
        for asset in assets:
            member = asset['archive_member']
            if pack.getinfo(member).file_size != asset['bytes']:
                raise ValueError(f'Incorrect size for {member}')
            data = pack.read(member)
            if hashlib.sha256(data).hexdigest() != asset['sha256']:
                raise ValueError(f'Incorrect SHA-256 for {member}')
            yield asset, data
