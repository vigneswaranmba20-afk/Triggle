# Independent review handoff

## Review boundary

Review `codex/project-infinity-v1-1` against main `30c9dcf7de8af6f41248450512a32a6f815de4e0`. The opt-in build presents the existing reader plus the new concepts and practice. The draft contains additional ordinary authoring work recorded in the final report. Start by validating the available lessons and stable IDs. Update readiness only after authoring gaps and source holds are resolved.

1. Check exact mathematical content and scope using the four SHA-pinned owner Drive PDFs. Compare the English and Tamil wording, conditions, branch choices, and signs. Open the [concept registry](coverage-registry.json) for exact IDs, source anchors, exercise links, visuals and assessments.
2. Solve every original item from its final rendered stem and justify all four options independently of the authored key. Test the machine-generated option IDs and formulas against the visible choices. Review the [MCQ registry](mcq-coverage.json) and the remaining textbook source-key cases before proposing scoring changes.
3. Review the Tamil for meaning and reading fluency. Pay particular attention to signed area versus geometric area, principal branch endpoints, derivative rates versus differential increments, and random-variable density versus point mass. See the glossary below.
4. Use keyboard, touch and a screen reader in both languages. Include 200% text, offline reload, focus and graph-output equivalence. Verify the standard reader still excludes Infinity assets and that exam paths, published math-only downloads and existing videos work independently.
5. Record any finding with concept or question ID, language, exact displayed text, source page, expected math, severity and reproduction steps. In editorial review, separate a genuine error from missing ordinary authoring and an unresolved external source. Keep shared files from #532 and #560 out of the review diff unless a specific conflict requires them.

## Changed code and checks

- [Opt-in build](../../development/g12/build.py) and [reader extension points](../../development/g12/web/reader.js).
- [Algebra](../../development/g12/infinity/algebra.py), [geometry](../../development/g12/infinity/geometry.py), [calculus](../../development/g12/infinity/calculus.py), [probability and logic](../../development/g12/infinity/probability.py), and [additional checkpoints](../../development/g12/infinity/checkpoints.py).
- [Practice flow](../../development/g12/infinity/infinity.js) and [mathematical scenes](../../development/g12/infinity/infinity-models.js).
- [Exact original option checks](../../development/g12/infinity/test_content.py), [model invariant checks](../../development/g12/infinity/test_models.cjs), and [browser checks](../../development/g12/infinity/test_browser.py).

```sh
python3 development/g12/infinity/test_content.py
node development/g12/infinity/test_models.cjs
python3 development/g12/infinity/inventory.py
python3 development/g12/infinity/test_browser.py --screenshots /tmp/infinity-screenshots
```

## Glossary for Tamil review

These are working terms to compare with the paired pages and full instructional sentences.

| English | Tamil review term | Anchor |
| --- | --- | --- |
| Determinant and signed area | அணிக்கோவை, குறியுடனான பரப்பளவு | §1.2 |
| Complex modulus and principal argument | மட்டு மதிப்பு, முதன்மை வீச்சு | §§2.5, 2.7 |
| Polynomial roots and multiplicity | பல்லுறுப்புக்கோவையின் மூலங்கள், மடங்கு | §§3.2–3.4 |
| Inverse function and principal value | நேர்மாறு சார்பு, முதன்மை மதிப்பு | §§4.2, 4.9 |
| Focus, directrix and eccentricity | குவியம், இயக்குவரை, மையத்தொலைத்தகவு | §5.3 |
| Scalar and vector triple products | திசையிலி முப்பெருக்கல், வெக்டர் முப்பெருக்கல் | §§6.4–6.5 |
| Mean value theorem and rate | சராசரி மதிப்புத் தேற்றம், வீதம் | §§7.2–7.3 |
| Differential and partial derivative | வகையீடு, பகுதி வகைக்கெழு | §§8.2, 8.5 |
| Definite integral and reduction formula | வரையறுத்தத் தொகை, குறைப்புச் சூத்திரம் | §§9.2, 9.6 |
| Integrating factor | தொகையீட்டுக் காரணி | §10.7 |
| Random variable, mathematical expectation and density | சமவாய்ப்பு மாறி, கணித எதிர்பார்ப்பு, அடர்த்தி | §§11.2, 11.4–11.5 |
| Binary operation, identity and truth table | ஈருறுப்புச் செயலி, சமனி, மெய்மை அட்டவணை | §§12.2–12.3 |
