"""Unit tests for deterministic normalization, matching, deduplication and idempotence."""
from __future__ import annotations

import json
from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parent))
import audit_ch1


class ExamPrepAuditTests(unittest.TestCase):
    def test_normalization_preserves_math_distinctions(self):
        self.assertEqual(
            audit_ch1.normalize_text(r"If «\lambda A^{-1}=A» and \dfrac{1}{2}"),
            audit_ch1.normalize_text(r"If λ A^{-1}=A and \frac{1}{2}"),
        )
        # Altered numbers or exponents must NOT produce equal signatures.
        self.assertNotEqual(
            audit_ch1.math_signature(r"|adj(adj A)| = |A|^9"),
            audit_ch1.math_signature(r"|adj(adj A)| = |A|^{16}"),
        )
        self.assertNotEqual(
            audit_ch1.math_signature(r"5x+2y=3, 3x+2y=5"),
            audit_ch1.math_signature(r"5x+2y=4, 3x+2y=5"),
        )

    def test_audit_completeness_idempotence_and_zero_duplicates(self):
        first = audit_ch1.build_audit()
        second = audit_ch1.build_audit()
        self.assertEqual(first, second, "Audit output must be deterministic and idempotent")

        s = first["summary"]
        self.assertEqual(s["canonicalCh1Total"], 131)
        self.assertEqual(s["officialTndgePapersAudited"], 8)
        self.assertEqual(s["officialTndgeCh1QuestionsExtracted"], 40)
        self.assertEqual(s["duplicateOccurrencesDetected"], 0)
        self.assertEqual(s["publishedExactOccurrences"], 31)
        self.assertEqual(s["uniqueCanonicalQuestionsTagged"], 28)
        self.assertEqual(s["newSolutionsGenerated"], 0)
        self.assertEqual(s["canonicalReusePercent"], 100.0)
        self.assertEqual(
            s["marksCategoryUniqueCounts"],
            {"1": 10, "2": 5, "3": 6, "5": 7},
        )
        # All 40 official Chapter 1 items must be accounted for with zero ambiguous rows.
        counts = s["classificationCounts"]
        self.assertEqual(sum(counts.values()), 40)
        self.assertEqual(counts["VERIFIED_EXACT"], 31)
        self.assertEqual(counts["RELATED_VARIANT"], 6)
        self.assertEqual(counts["UNMATCHED"], 3)
        self.assertEqual(counts["AMBIGUOUS"], 0)

    def test_check_flag_matches_committed_report(self):
        self.assertEqual(audit_ch1.main(["--check"]), 0)

    def test_pdf_cache_reuses_sha256_extraction(self):
        import fitz
        with tempfile.TemporaryDirectory() as tmp:
            cache = Path(tmp)
            sample_pdf = cache / "fixture.pdf"
            with fitz.open() as pdf:
                for _ in range(15):
                    pdf.new_page().insert_text((72, 72), "Synthetic cache test")
                pdf.save(sample_pdf)
            first = audit_ch1.extract_pdf_with_cache(sample_pdf, cache)
            second = audit_ch1.extract_pdf_with_cache(sample_pdf, cache)
            self.assertEqual(first["sha256"], second["sha256"])
            self.assertEqual(first["pageCount"], 15)
            cached_files = list(cache.glob("pdf-*.json"))
            self.assertEqual(len(cached_files), 1)
            self.assertEqual(json.loads(cached_files[0].read_text())["pageCount"], 15)


if __name__ == "__main__":
    unittest.main()
