# Grade 9 and 10 concept audit

Baseline 3c516c0 (ZEN #665). The deployed lesson, stylesheet and grade bundles matched the source build. No overlapping open ZEN PR surfaced.

The chapter registry and browser menus agree. Grade 9 has 7 + 8 + 10 + 7 + 7 + 4 + 4 + 6 + 5 = 58. Grade 10 has 10 + 15 + 14 + 12 + 12 + 10 + 9 + 15 = 97. No live count correction was needed. The seven coordinate lessons include the separately registered distance lesson, displayed third but linked with key 0. The chapter overview and discovery directory use the stage counts or generated release counts. Never add archived records to either total.

ATHENA_ZEN_CONCEPT_INVENTORY.json records section, source, renderer entry point, activity, practice, associated question IDs, media and language status. Paths start in site/. Sections stand in for pages where page metadata is absent. For records lacking an authored ID the inventory uses chapter plus section, without changing app storage. Chapter hub dispatches to the existing chapter labs. The six additions are in assets/athena.js.

| Severity | Evidence at baseline | Action |
|---|---|---|
| High | data/g10-ch2-concepts.js §2.7, g10-ch2-ap example. Adjacent symmetric terms differed by 2d although d was the common difference. | Use centre m and half-step h for four terms. For 9,13,17,21 the centre is 15 and h is 2. |
| High | data/g10-ch4-concepts.js §4.1–4.2.1 rule and §4.2.2 perimeter formula defined k with AB/PQ, opposite to the proof and scale lab. | Use PQR over ABC throughout the definitions, criteria and scaling results. Reciprocal ratios in independently specified exercises remain legitimate. |
| Medium | Baseline 390 px header cut off the language switch. See athena/before-10-2.png. | Wrap appbar actions and compact spacing on concept screens. |
| Medium | Grade 9 §2.5 Tamil, .rnlab-surd-equation heading exceeded the 320 px panel. | Allow the heading to wrap independently of the radical. |
| Observation | data/g9-probability-chapter.js contains legacy English-only strings. chapter-hub.js takes headings and lessons from TRIGGLE_PROB_LESSONS, which has five bilingual pairs. | Both index and lessons use the bilingual renderer. Leave inactive data unchanged. Guard against exposed fallback content. |

The CSV is a provisional editorial screen using rubric profiles for comparable lessons. Columns have maxima 25, 20, 15, 15, 15 and 10. The shared ZEN scope is assessed separately. Scores ≥90 suggest preservation, 80–89 minor refinement, 65–79 pedagogical work and lower scores substantial review. An error overrides the score. These are estimates based on lesson structure, available support, sampled content and rendered checks. They are neither learner outcomes nor independent certification of each proof, diagram or translation.

## Sources and limitations

Read text from both 2025 Drive editions for each grade, including the density, identities, distance, sequence, similarity and dispersion material. File identities are registered in docs/curriculum/sources.json. Use the inventory's section and print locators alongside docs/reference-library/2025-user-textbook-manifest.json. Text extraction can distort Tamil glyphs and equations. Raw PDF transfers closed, so no new page-image verification or textbook-exact claims were made. All added transfer questions and diagrams are original. Tamil teacher review and full semantic review remain pending.
