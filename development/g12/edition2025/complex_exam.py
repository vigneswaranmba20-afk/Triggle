"""Reuse the reader's authored Chapter 2 steps in the quick-solution fallback."""
from functools import lru_cache
from pathlib import Path

from content import block
from socrates_hydra import overlay


@lru_cache(maxsize=1)
def _steps():
    source = Path(__file__).parents[1] / 'web/socrates-ch6-data.js'
    return {rid: item['steps'] for rid, item in overlay(source.read_text(encoding='utf-8')).items()
            if rid.startswith('g12-ch2-')}


def exam_steps(key):
    route = key if key.startswith('example-') else 'ex2.' + key
    return [block(s['en'], s['ta'], *s['math']) for s in _steps()['g12-ch2-' + route]]
