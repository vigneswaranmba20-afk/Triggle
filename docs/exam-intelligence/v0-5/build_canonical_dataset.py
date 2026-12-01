#!/usr/bin/env python3
"""
Canonical Bilingual Dataset Builder — Project Exam Intelligence V0.5
Organization: VER labs | Product: Samacheer Maths (https://samacheermaths.in)

Builds the single canonical Grade 10 (2024–2026) 138-item review dataset by:
  1. Reading live Grade 10 textbook data from site/index.html (read-only).
  2. Applying V0.4 Tamil remediation patches and the 3 partial-scope fixes
     (2025 Q15, 2026 Q30, 2026 Q36) into an isolated canonical dataset.
  3. Verifying source fingerprints and step-array lengths before pairing
     so upstream textbook changes that invalidate a patch are detected immediately.
  4. Preserving distinct English & Tamil mathematical display fields
     (eq_en, eq_ta, math_en, math_ta, final_answer_math_en, final_answer_math_ta).
  5. Refusing to treat Tamil concept titles as translated questions — marking
     missing verified question wording explicitly as incomplete.
  6. Using the corrected V0.4 frequency index (2026 Q35 purged from c10-5-ex5-1-q5-ii).
  7. Computing a deterministic SHA-256 hash of the canonical records payload.
"""

import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

REPO_ROOT = Path(__file__).resolve().parents[3]
V02_DIR = REPO_ROOT / "docs" / "exam-intelligence" / "v0-2"
V03_DIR = REPO_ROOT / "docs" / "exam-intelligence" / "v0-3"
V04_DIR = REPO_ROOT / "docs" / "exam-intelligence" / "v0-4"
V05_DIR = Path(__file__).resolve().parent

CHAPTER_NAMES = {
    1: ("Relations and Functions", "உறவுகளும் சார்புகளும்"),
    2: ("Numbers and Sequences", "எண்களும் தொடர்வரிசைகளும்"),
    3: ("Algebra", "இயற்கணிதம்"),
    4: ("Geometry", "வடிவியல்"),
    5: ("Coordinate Geometry", "ஆயத்தொலை வடிவியல்"),
    6: ("Trigonometry", "முக்கோணவியல்"),
    7: ("Mensuration", "அளவியல்"),
    8: ("Statistics and Probability", "புள்ளியியலும் நிகழ்தகவும்"),
}

PARTIAL_SCOPE_EXPECTED = {
    "tn-g10-2025-q15": {
        "referenced_triggle_id": "c10-1-ex1-1-q2",
        "scope_label": "A × B only",
    },
    "tn-g10-2026-q30": {
        "referenced_triggle_id": "c10-1-1-5-q8",
        "scope_label": "subpart (i) only",
    },
    "tn-g10-2026-q36": {
        "referenced_triggle_id": "c10-5-ex5-4-q7",
        "scope_label": "altitude through A only",
    },
}


class PatchInvalidationError(RuntimeError):
    """Raised when live textbook source data has drifted and invalidated a patch."""


class StepLengthMismatchError(ValueError):
    """Raised when English and Tamil step arrays have unequal lengths."""


def load_live_g10_rich():
    """Read-only Node.js loader extracting all live Grade 10 items with rich math/diagram fields."""
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const html = fs.readFileSync('site/index.html', 'utf8');
const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)]
  .map(m => m[1].split('?')[0].replace(/^\.\//, ''))
  .filter(s => s.startsWith('data/'));
const sandbox = { window: {}, console, Math, Date, JSON, Array, Object, String, Number, Boolean, RegExp, Set, Map, Error };
sandbox.window = sandbox; sandbox.globalThis = sandbox; sandbox.self = sandbox;
sandbox.document = { addEventListener: () => {}, querySelector: () => null, querySelectorAll: () => [] };
vm.createContext(sandbox);
for (const rel of scripts) {
  if (/class-(9|11|12)|g9-|g12-|why-step-g9|real-numbers|set-language/.test(rel)) continue;
  const full = path.join('site', rel);
  if (!fs.existsSync(full)) continue;
  vm.runInContext(fs.readFileSync(full, 'utf8'), sandbox, { filename: rel });
}
const items = (sandbox.TRIGGLE_CLASSES && sandbox.TRIGGLE_CLASSES[10] && sandbox.TRIGGLE_CLASSES[10].items) || [];
const byId = {};
for (const it of items) {
  byId[it.id] = {
    id: it.id,
    chapter: String(it.chapter || ''),
    exercise: String(it.exercise || ''),
    label: it.label || '',
    title: it.title || '',
    topic: it.topic || '',
    q_en: typeof it.q === 'string' ? it.q : ((it.q && it.q.en) || ''),
    q_ta: (it.q && typeof it.q === 'object' && it.q.ta) || '',
    questionMath: it.questionMath || null,
    steps: (it.steps || []).map(s => ({
      en: s.en || '',
      ta: s.ta || '',
      eq: s.eq || '',
      math: s.math || null,
      mathTa: s.mathTa || null,
      why: s.why || null,
    })),
    answer_en: typeof it.answer === 'string' ? it.answer : ((it.answer && it.answer.en) || ''),
    answer_ta: (it.answer && typeof it.answer === 'object' && it.answer.ta) || it.answerTa || '',
    answerMath: it.answerMath || null,
    figureSrc: it.figureSrc || null,
    figureSrcTa: it.figureSrcTa || null,
    figureAlt: it.figureAlt || null,
    figureCaption: it.figureCaption || null,
    diagram: it.diagram || null,
    dataTable: it.dataTable || null,
    source: it.source || null,
    reference: it.reference || null,
  };
}
process.stdout.write(JSON.stringify(byId));
"""
    raw = subprocess.check_output(["node", "-e", node_code], cwd=str(REPO_ROOT), text=True)
    return json.loads(raw)


def _extract_latex_lang(val, lang="en"):
    """Extract clean LaTeX string for a given language from string, dict, or list math fields."""
    if not val:
        return ""
    if isinstance(val, str):
        return val
    if isinstance(val, dict):
        if lang in val and val[lang]:
            return _extract_latex_lang(val[lang], lang=lang)
        if "latex" in val:
            return str(val.get("latex") or val.get("fallback") or "")
        if "en" in val and val["en"]:
            return _extract_latex_lang(val["en"], lang="en")
        if "fallback" in val:
            return str(val.get("fallback") or "")
        return ""
    if isinstance(val, list):
        parts = [_extract_latex_lang(x, lang=lang) for x in val]
        parts = [p for p in parts if p]
        return r" \\ ".join(parts)
    return str(val)


def compute_source_fingerprint(live_item):
    """Deterministic SHA-256 fingerprint of a live textbook item's content used for patch validation."""
    canonical = {
        "id": live_item["id"],
        "q_en": live_item["q_en"],
        "q_ta": live_item["q_ta"],
        "step_count": len(live_item["steps"]),
        "steps_en_eq": [(s.get("en", ""), s.get("eq", "")) for s in live_item["steps"]],
        "answer_en": live_item["answer_en"],
        "answer_ta": live_item["answer_ta"],
    }
    encoded = json.dumps(canonical, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")
    return hashlib.sha256(encoded).hexdigest()


def parse_question_number_and_subpart(qnum):
    """Split question number like '43(a)' into ('43', 'a') or '15' into ('15', None)."""
    s = str(qnum).strip()
    m = re.match(r"^(\d+)\s*(?:\(([a-z0-9]+)\)|([a-z]))?$", s, re.I)
    if not m:
        return s, None
    return m.group(1), (m.group(2) or m.group(3) or None)


def extract_worked_example_provenance(rec_audit, rec_qidx):
    """Extract worked-example provenance string if present, without exposing a Worked Examples section."""
    we_ref = rec_audit.get("worked_example_origin_ref")
    desc = rec_audit.get("analytical_descriptor") or rec_qidx.get("analytical_descriptor") or ""
    cls = rec_audit.get("v03_verified_classification", "")
    if not we_ref:
        m = re.search(r"Example\s+\d+\.\d+(?:\s*\([ivx]+\))?", desc, re.I)
        we_ref = m.group(0) if m else None
    if cls == "Textbook worked-example origin" or we_ref:
        return {
            "is_worked_example_origin": cls == "Textbook worked-example origin",
            "worked_example_ref": we_ref,
            "provenance_note": "Preserved as provenance metadata only; no student-facing Worked Examples section.",
        }
    return None


def compute_records_sha256(records):
    """Compute a deterministic SHA-256 hash over the canonical records payload."""
    encoded = json.dumps(records, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")
    return hashlib.sha256(encoded).hexdigest()


def build_canonical_records(live=None, verify_fingerprints=True, fingerprint_lock_path=None):
    """
    Build all 138 canonical Grade 10 exam records with patches applied and drift detection.
    Returns (records_list, patch_audit_dict, current_fingerprints_dict).
    """
    if live is None:
        live = load_live_g10_rich()

    qidx_raw = json.loads((V02_DIR / "exam-question-index-g10.json").read_text())["questions"]
    qidx_by_id = {q["exam_question_id"]: q for q in qidx_raw}

    audit_raw = json.loads((V03_DIR / "exam-mapping-independent-audit-g10.json").read_text())["records"]
    sols_en = {s["exam_question_id"]: s for s in json.loads((V03_DIR / "exam-solutions-g10-en.json").read_text())["solutions"]}
    sols_ta = {s["exam_question_id"]: s for s in json.loads((V03_DIR / "exam-solutions-g10-ta.json").read_text())["solutions"]}

    patches = json.loads((V04_DIR / "exam-tamil-remediation-patches.json").read_text())
    p29 = patches["reused_textbook_tamil_patches_29"]
    p_extra_ta = patches["extra_answer_ta_patches"]
    p3_partial = patches["partial_scope_exam_scoped_patches_3"]

    freq_corrected = json.loads((V04_DIR / "exam-frequency-index-corrected.json").read_text())
    freq_by_tid = {}
    for entry in freq_corrected.get("exact_textbook_exercise_frequency", []):
        tid = entry.get("triggle_question_id")
        if tid:
            freq_by_tid[tid] = entry

    # Guard: ensure 2026 Q35 is NOT attributed to c10-5-ex5-1-q5-ii
    bad_entry = freq_by_tid.get("c10-5-ex5-1-q5-ii")
    if bad_entry and "tn-g10-2026-q35" in (bad_entry.get("exam_question_ids") or []):
        raise RuntimeError("Corrected frequency index erroneously contains tn-g10-2026-q35 under c10-5-ex5-1-q5-ii")

    geom_raw = json.loads((V04_DIR / "exam-geometry-review.json").read_text())
    geom_by_id = {}
    for g in geom_raw.get("v0_3_six_geometry_records", []):
        geom_by_id[g["exam_question_id"]] = {
            "required": True,
            "source_group": "v0_3_authored_geometry",
            "category": g["category"],
            "theorem_or_construction": g["theorem_or_construction"],
            "measurements_verified": g["measurements_verified"],
            "mathematical_labels": g["mathematical_labels"],
            "teacher_review_questions": g["teacher_review_questions"],
            "human_teacher_review_status": "pending",
        }
    for g in geom_raw.get("additional_reused_live_geometry_records", []):
        geom_by_id[g["exam_question_id"]] = {
            "required": True,
            "source_group": "reused_live_geometry",
            "category": "reused_live_geometry_review",
            "theorem_or_construction": g["topic"],
            "measurements_verified": g["note"],
            "mathematical_labels": [],
            "teacher_review_questions": [g["note"]],
            "human_teacher_review_status": "pending",
        }

    # Load existing fingerprint lock if present
    lock_path = fingerprint_lock_path or (V05_DIR / "patch-fingerprints.json")
    expected_fingerprints = {}
    if verify_fingerprints and lock_path.exists():
        expected_fingerprints = json.loads(lock_path.read_text()).get("source_fingerprints", {})

    current_fingerprints = {}
    patch_audit = {
        "partial_scope_patches_applied": [],
        "tamil_remediation_patches_applied": [],
        "extra_answer_ta_patches_applied": [],
        "source_drift_errors": [],
    }

    records = []
    for rec in audit_raw:
        eid = rec["exam_question_id"]
        qidx = qidx_by_id[eid]
        cls = rec["v03_verified_classification"]
        tids = list(rec["triggle_question_ids"])

        # Apply V0.4 corrected mapping rule: purge erroneous V0.2 c10-5-ex5-1-q5-ii attribution from 2026 Q35
        if eid == "tn-g10-2026-q35":
            tids = [t for t in tids if t != "c10-5-ex5-1-q5-ii"]
        if eid == "tn-g10-2026-q35" and "c10-5-ex5-1-q5-ii" in tids:
            raise RuntimeError("tn-g10-2026-q35 must not be attributed to c10-5-ex5-1-q5-ii")

        base_qnum, subpart = parse_question_number_and_subpart(rec["question_number"])
        chapter = int(rec["chapter"])
        ch_en, ch_ta = CHAPTER_NAMES.get(chapter, (qidx.get("chapter_name", ""), ""))
        worked_ex_prov = extract_worked_example_provenance(rec, qidx)
        geom_info = geom_by_id.get(eid, {"required": False, "human_teacher_review_status": "not_applicable"})

        patches_applied = []

        if eid in p3_partial:
            # Partial-scope exam-specific fix (2025 Q15, 2026 Q30, 2026 Q36)
            p = p3_partial[eid]
            tid = p["referenced_triggle_id"]
            if tid not in live:
                raise PatchInvalidationError(f"Referenced live textbook item {tid} missing for partial-scope patch {eid}")
            fp = compute_source_fingerprint(live[tid])
            current_fingerprints[tid] = fp
            if tid in expected_fingerprints and expected_fingerprints[tid] != fp:
                msg = f"Source textbook drift detected for {tid} (used by partial-scope patch {eid})"
                patch_audit["source_drift_errors"].append(msg)
                raise PatchInvalidationError(msg)

            steps = []
            for idx, st in enumerate(p["steps"], 1):
                eq_en = st.get("eq", "")
                eq_ta = st.get("eq_ta") or eq_en
                math_en = _extract_latex_lang(st.get("math", ""), "en")
                math_ta = _extract_latex_lang(st.get("math_ta") or st.get("math", ""), "ta")
                steps.append({
                    "step_number": idx,
                    "en": st.get("en", ""),
                    "ta": st.get("ta", ""),
                    "eq_en": eq_en,
                    "eq_ta": eq_ta,
                    "math_en": math_en,
                    "math_ta": math_ta,
                })

            patches_applied.append({
                "patch_type": "partial_scope_exam_scoped_patch",
                "patch_id": f"v0.4-partial-scope-{eid}",
                "referenced_triggle_id": tid,
                "source_fingerprint_sha256": fp,
                "scope_issue_resolved": p["scope_issue_resolved"],
            })
            patch_audit["partial_scope_patches_applied"].append(eid)

            ans_math_en = _extract_latex_lang(p.get("final_answer_math", ""), "en")
            ans_math_ta = _extract_latex_lang(p.get("final_answer_math_ta") or p.get("final_answer_math", ""), "ta")

            record = {
                "exam_question_id": eid,
                "examination_year": rec["examination_year"],
                "paper_code": qidx["paper_code"],
                "question_number": str(rec["question_number"]),
                "base_question_number": base_qnum,
                "subpart": subpart,
                "part": qidx["part"],
                "marks": rec["marks"],
                "compulsory": bool(rec["compulsory"]),
                "selection_status": qidx.get("selection_status", ""),
                "internal_choice_group": qidx.get("internal_choice_group"),
                "chapter": chapter,
                "chapter_name_en": ch_en,
                "chapter_name_ta": ch_ta,
                "source_pdf_page": qidx.get("source_pdf_page"),
                "source_type": "reused_live_textbook_partial_scope_patched",
                "classification": cls,
                "referenced_triggle_ids": [tid],
                "reuse_scope": f"exam_scoped_partial_fix:{PARTIAL_SCOPE_EXPECTED[eid]['scope_label']}",
                "partial_scope_fix": {
                    "applied": True,
                    "scope_label": PARTIAL_SCOPE_EXPECTED[eid]["scope_label"],
                    "scope_issue_resolved": p["scope_issue_resolved"],
                },
                "worked_example_provenance": worked_ex_prov,
                "question_en": p["question_en"],
                "question_en_status": "exam_scoped_patch_pending_human_review",
                "question_ta": p["question_ta"],
                "question_ta_status": "exam_scoped_patch_pending_human_review",
                "question_math": None,
                "analytical_descriptor_en": qidx.get("analytical_descriptor", ""),
                "concept_en": qidx.get("concept", ""),
                "concept_ta": "",
                "quick_solution_en": p["quick_solution_en"],
                "quick_solution_ta": p["quick_solution_ta"],
                "understand_deeply_en": p["understand_deeply_en"],
                "understand_deeply_ta": p["understand_deeply_ta"],
                "steps": steps,
                "final_answer_en": p["final_answer_en"],
                "final_answer_ta": p["final_answer_ta"],
                "final_answer_math_en": ans_math_en,
                "final_answer_math_ta": ans_math_ta,
                "diagram": {
                    "required": False,
                    "live_figure_src": live[tid].get("figureSrc"),
                    "live_figure_src_ta": live[tid].get("figureSrcTa"),
                    "live_figure_alt": live[tid].get("figureAlt"),
                    "specification": None,
                    "preview_svg_id": None,
                },
                "geometry_review": geom_info,
                "patches_applied": patches_applied,
                "frequency_index_meta": freq_by_tid.get(tid),
            }

        elif cls == "Exact textbook exercise match":
            items = []
            for tid in tids:
                if tid not in live:
                    raise PatchInvalidationError(f"Live textbook item {tid} missing for {eid}")
                it = live[tid]
                fp = compute_source_fingerprint(it)
                current_fingerprints[tid] = fp
                if tid in expected_fingerprints and expected_fingerprints[tid] != fp:
                    msg = f"Source textbook drift detected for {tid} (referenced by {eid})"
                    patch_audit["source_drift_errors"].append(msg)
                    raise PatchInvalidationError(msg)
                items.append(it)

            steps = []
            q_ta_parts = []
            q_ta_patched = False
            quick_ta_parts = []
            deeply_ta_parts = []
            ans_ta_parts = []
            ans_math_en_parts = []
            ans_math_ta_parts = []

            for it in items:
                tid = it["id"]
                patch = p29.get(tid)
                live_steps = it["steps"]

                if patch:
                    patch_steps_ta = patch.get("steps_ta") or []
                    if len(live_steps) != len(patch_steps_ta):
                        raise StepLengthMismatchError(
                            f"Step length mismatch for {eid}/{tid}: live has {len(live_steps)}, V0.4 patch has {len(patch_steps_ta)}"
                        )
                    patches_applied.append({
                        "patch_type": "reused_textbook_tamil_patch",
                        "patch_id": f"v0.4-ta-{tid}",
                        "referenced_triggle_id": tid,
                        "source_fingerprint_sha256": current_fingerprints[tid],
                    })
                    patch_audit["tamil_remediation_patches_applied"].append(f"{eid}:{tid}")

                q_ta_val = it["q_ta"]
                if not q_ta_val and patch and patch.get("q_ta"):
                    q_ta_val = patch["q_ta"]
                    q_ta_patched = True
                if q_ta_val:
                    q_ta_parts.append(q_ta_val)

                for s_idx, st in enumerate(live_steps):
                    ta_text = st.get("ta", "")
                    if patch and patch.get("steps_ta"):
                        ta_text = patch["steps_ta"][s_idx] or ta_text
                    eq_en = st.get("eq", "")
                    math_en = _extract_latex_lang(st.get("math"), "en")
                    math_ta = _extract_latex_lang(st.get("mathTa") or st.get("math"), "ta")
                    steps.append({
                        "step_number": len(steps) + 1,
                        "en": st.get("en", ""),
                        "ta": ta_text,
                        "eq_en": eq_en,
                        "eq_ta": eq_en,
                        "math_en": math_en,
                        "math_ta": math_ta,
                    })

                if patch and patch.get("quick_solution_ta"):
                    quick_ta_parts.append(patch["quick_solution_ta"])
                if patch and patch.get("understand_deeply_ta"):
                    deeply_ta_parts.append(patch["understand_deeply_ta"])

                ans_ta_val = it["answer_ta"]
                if not ans_ta_val and patch and patch.get("answer_ta"):
                    ans_ta_val = patch["answer_ta"]
                if not ans_ta_val and tid in p_extra_ta:
                    ans_ta_val = p_extra_ta[tid]
                    patches_applied.append({
                        "patch_type": "extra_answer_ta_patch",
                        "patch_id": f"v0.4-ans-ta-{tid}",
                        "referenced_triggle_id": tid,
                        "source_fingerprint_sha256": current_fingerprints[tid],
                    })
                    patch_audit["extra_answer_ta_patches_applied"].append(f"{eid}:{tid}")
                if ans_ta_val:
                    ans_ta_parts.append(ans_ta_val)

                am_en = _extract_latex_lang(it.get("answerMath"), "en")
                am_ta = _extract_latex_lang(it.get("answerMath"), "ta") if isinstance(it.get("answerMath"), dict) and "ta" in it.get("answerMath") else ""
                if am_en:
                    ans_math_en_parts.append(am_en)
                if am_ta:
                    ans_math_ta_parts.append(am_ta)

            ans_en = " ; ".join(it["answer_en"] for it in items if it["answer_en"])
            ans_ta = " ; ".join(ans_ta_parts)
            ans_math_en = " ; ".join(ans_math_en_parts)
            ans_math_ta = " ; ".join(ans_math_ta_parts)

            quick_en = steps[0]["en"] if steps else ""
            deeply_en = steps[-1]["en"] if len(steps) > 1 else quick_en
            quick_ta = " ; ".join(quick_ta_parts) if quick_ta_parts else (steps[0]["ta"] if steps else "")
            deeply_ta = " ; ".join(deeply_ta_parts) if deeply_ta_parts else (steps[-1]["ta"] if len(steps) > 1 else quick_ta)

            fig_src = next((it["figureSrc"] for it in items if it.get("figureSrc")), None)
            fig_src_ta = next((it["figureSrcTa"] for it in items if it.get("figureSrcTa")), None)
            fig_alt = next((it["figureAlt"] for it in items if it.get("figureAlt")), None)
            q_math = items[0].get("questionMath") if len(items) == 1 else None

            record = {
                "exam_question_id": eid,
                "examination_year": rec["examination_year"],
                "paper_code": qidx["paper_code"],
                "question_number": str(rec["question_number"]),
                "base_question_number": base_qnum,
                "subpart": subpart,
                "part": qidx["part"],
                "marks": rec["marks"],
                "compulsory": bool(rec["compulsory"]),
                "selection_status": qidx.get("selection_status", ""),
                "internal_choice_group": qidx.get("internal_choice_group"),
                "chapter": chapter,
                "chapter_name_en": ch_en,
                "chapter_name_ta": ch_ta,
                "source_pdf_page": qidx.get("source_pdf_page"),
                "source_type": "reused_live_textbook",
                "classification": cls,
                "referenced_triggle_ids": tids,
                "reuse_scope": rec["reuse_scope"],
                "partial_scope_fix": {"applied": False, "scope_label": None, "scope_issue_resolved": None},
                "worked_example_provenance": worked_ex_prov,
                "question_en": " ; ".join(it["q_en"] for it in items if it["q_en"]),
                "question_en_status": "verified_textbook_source",
                "question_ta": " ; ".join(q_ta_parts),
                "question_ta_status": "patched_v0_4_pending_human_review" if q_ta_patched else "verified_textbook_source",
                "question_math": _extract_latex_lang(q_math, "en") if q_math else None,
                "analytical_descriptor_en": qidx.get("analytical_descriptor", ""),
                "concept_en": qidx.get("concept", ""),
                "concept_ta": "",
                "quick_solution_en": quick_en,
                "quick_solution_ta": quick_ta,
                "understand_deeply_en": deeply_en,
                "understand_deeply_ta": deeply_ta,
                "steps": steps,
                "final_answer_en": ans_en,
                "final_answer_ta": ans_ta,
                "final_answer_math_en": ans_math_en,
                "final_answer_math_ta": ans_math_ta,
                "diagram": {
                    "required": bool(geom_info["required"] or fig_src),
                    "live_figure_src": fig_src,
                    "live_figure_src_ta": fig_src_ta,
                    "live_figure_alt": fig_alt,
                    "specification": None,
                    "preview_svg_id": eid if geom_info["required"] else None,
                },
                "geometry_review": geom_info,
                "patches_applied": patches_applied,
                "frequency_index_meta": freq_by_tid.get(tids[0]) if len(tids) == 1 else None,
            }

        else:
            # V0.3 Answer Factory record (57 items)
            se = sols_en[eid]
            st_ta = sols_ta[eid]

            en_steps = se.get("steps") or []
            ta_steps = st_ta.get("steps") or []
            if len(en_steps) != len(ta_steps):
                raise StepLengthMismatchError(
                    f"V0.3 step length mismatch for {eid}: EN has {len(en_steps)}, TA has {len(ta_steps)}"
                )

            steps = []
            for idx, (s_en, s_ta) in enumerate(zip(en_steps, ta_steps), 1):
                steps.append({
                    "step_number": idx,
                    "en": s_en.get("explanation", ""),
                    "ta": s_ta.get("explanation", ""),
                    "eq_en": s_en.get("eq", ""),
                    "eq_ta": s_ta.get("eq", ""),
                    "math_en": _extract_latex_lang(s_en.get("math", ""), "en"),
                    "math_ta": _extract_latex_lang(s_ta.get("math", ""), "ta"),
                })

            diag_spec = se.get("diagram_specification")
            diag_req = bool(geom_info["required"] or (isinstance(diag_spec, dict) and diag_spec.get("required")))

            record = {
                "exam_question_id": eid,
                "examination_year": rec["examination_year"],
                "paper_code": qidx["paper_code"],
                "question_number": str(rec["question_number"]),
                "base_question_number": base_qnum,
                "subpart": subpart,
                "part": qidx["part"],
                "marks": rec["marks"],
                "compulsory": bool(rec["compulsory"]),
                "selection_status": qidx.get("selection_status", ""),
                "internal_choice_group": qidx.get("internal_choice_group"),
                "chapter": chapter,
                "chapter_name_en": ch_en,
                "chapter_name_ta": ch_ta,
                "source_pdf_page": qidx.get("source_pdf_page"),
                "source_type": "v0_3_answer_factory",
                "classification": cls,
                "referenced_triggle_ids": tids,
                "reuse_scope": rec["reuse_scope"],
                "partial_scope_fix": {"applied": False, "scope_label": None, "scope_issue_resolved": None},
                "worked_example_provenance": worked_ex_prov,
                # Do NOT treat Tamil concept title or English analytical descriptor as verified verbatim question wording
                "question_en": "",
                "question_en_status": "incomplete_descriptor_only",
                "question_ta": "",
                "question_ta_status": "incomplete_pending_verified_source",
                "question_math": None,
                "analytical_descriptor_en": rec.get("analytical_descriptor") or qidx.get("analytical_descriptor", ""),
                "concept_en": se.get("concept", ""),
                "concept_ta": st_ta.get("concept", ""),
                "quick_solution_en": se.get("quick_solution", ""),
                "quick_solution_ta": st_ta.get("quick_solution", ""),
                "understand_deeply_en": se.get("understand_deeply", ""),
                "understand_deeply_ta": st_ta.get("understand_deeply", ""),
                "steps": steps,
                "final_answer_en": se.get("final_answer", ""),
                "final_answer_ta": st_ta.get("final_answer", ""),
                "final_answer_math_en": _extract_latex_lang(se.get("final_answer_math", ""), "en"),
                "final_answer_math_ta": _extract_latex_lang(st_ta.get("final_answer_math", ""), "ta"),
                "diagram": {
                    "required": diag_req,
                    "live_figure_src": None,
                    "live_figure_src_ta": None,
                    "live_figure_alt": None,
                    "specification": diag_spec,
                    "preview_svg_id": eid if diag_req else None,
                },
                "geometry_review": geom_info,
                "patches_applied": patches_applied,
                "frequency_index_meta": None,
            }

        records.append(record)

    assert len(records) == 138, f"Expected 138 canonical records, got {len(records)}"
    return records, patch_audit, current_fingerprints


if __name__ == "__main__":
    records, patch_audit, fps = build_canonical_records(verify_fingerprints=False)
    # Write fingerprint lockfile if it doesn't exist yet
    lock_path = V05_DIR / "patch-fingerprints.json"
    if not lock_path.exists():
        lock_payload = {
            "schema_version": "0.5.0",
            "description": "SHA-256 fingerprints of live Grade 10 textbook records referenced by V0.4/V0.5 patches. Changes in live textbook items trigger patch-invalidation detection.",
            "source_fingerprints": dict(sorted(fps.items())),
        }
        lock_path.write_text(json.dumps(lock_payload, indent=2, ensure_ascii=False) + "\n")
    else:
        # Re-run with verification enabled
        records, patch_audit, fps = build_canonical_records(verify_fingerprints=True)

    payload_sha256 = compute_records_sha256(records)
    print(f"Built {len(records)} canonical Grade 10 exam records.")
    print(f"  Payload SHA-256: {payload_sha256}")
    print(f"  Partial-scope patches applied: {len(patch_audit['partial_scope_patches_applied'])} -> {patch_audit['partial_scope_patches_applied']}")
    print(f"  Tamil remediation patches applied: {len(patch_audit['tamil_remediation_patches_applied'])}")
    print(f"  Extra answer_ta patches applied: {len(patch_audit['extra_answer_ta_patches_applied'])}")
    print(f"  Source fingerprints locked: {len(fps)}")
