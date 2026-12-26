"""Chapter 2 lab metadata and preserved, source-only video validation."""
import hashlib
import json
import zipfile
from pathlib import Path

ARCHIVE = Path(__file__).parent / 'eureka/GOLD-Discovery-Lab-Codex-09-13.zip'
MANIFEST_SHA256 = 'c94dbe8e4c136d7e290c1bb11c1779667ecc06a20e9049abed4ed5be5805714f'

# The existing activity bindings from that exact source manifest. Publication
# depends on these small, media-free records, not on an archived video bundle.
LAB_ROUTES = (
    (9, (
        'library-2/formulas/square-root',
        'library-2/theorems/square-root-derivation',
    )),
    (10, (
        'library-2/definitions/argument',
        'library-2/formulas/principal-argument',
    )),
    (11, (
        'library-2/definitions/polar-form',
        'library-2/formulas/polar-euler',
        'library-2/formulas/polar-operations',
        'library-2/theorems/polar-property-1',
        'library-2/theorems/polar-property-2',
        'library-2/theorems/polar-property-3',
    )),
    (12, (
        'library-2/formulas/de-moivre-powers',
        'library-2/theorems/de-moivre',
    )),
    (13, (
        'library-2/definitions/roots-of-unity',
        'library-2/formulas/roots-and-unity',
        'library-2/theorems/nth-roots-and-unity',
    )),
)

# Owner-directed student retirement, 20 December 2026. These exact former
# output names are removed from reused builds, never from source archives.
RETIRED_CHAPTER_TWO_MEDIA = (
    'eureka-platinum-02.mp4',
    'imaginary-unit-v5.mp4',
    'eureka-02-rectangular-form.mp4',
    'eureka-03-equality-gold.mp4',
    'eureka-04-addition-subtraction-revised.mp4',
    'eureka-05-multiplication-division-inverse.mp4',
    'eureka-06-conjugate.mp4',
    'eureka-07-modulus.mp4',
    'eureka-08-triangle-inequalities.mp4',
    'gold-09-two-square-roots-attention.mp4',
    'gold-10-principal-argument-attention.mp4',
    'gold-11-polar-form-attention.mp4',
    'gold-12-de-moivre-attention.mp4',
    'gold-13-roots-of-unity-attention.mp4',
)


def discovery_labs():
    """Return independent copies of the five existing bilingual lab bindings."""
    return [dict(id=lesson_id, routes=list(routes))
            for lesson_id, routes in LAB_ROUTES]


def remove_retired_chapter_two_media(out):
    """Remove only retired clips from the two generated reader trees."""
    for target in (out, out / 'teacher'):
        for filename in RETIRED_CHAPTER_TWO_MEDIA:
            (target / filename).unlink(missing_ok=True)


def discovery_assets(archive=ARCHIVE):
    """Validate archived original clips for source audits, never publication."""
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
