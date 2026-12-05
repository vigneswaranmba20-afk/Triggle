# ORIGAMI V3 checkpoint

- Base `218fffb96259627cc8f428c4ef68db8b47fc6781` on `codex/origami-v3`, cut from clean remote main. No ORIGAMI branch or PR was found. GitHub release runs 47505846931 and 47508020386 passed for this baseline.
- ZENITH V1.1 (#575) and INFINITY V1.3 (#576) preserve the active Grade 12 assessment and concept contracts.
- Baseline production-profile build and Chromium captures are under `/tmp/origami-baseline` and `/tmp/origami-evidence/before`. Grade 9 and 10 use the chapter hub with standard and specialized journeys. Their concept checks retain their original instant-feedback behavior. Grade 12 uses the released reader and INFINITY assessment.
- Implemented shared palette, index styling and a reusable state-preserving workspace dialog. Next phase is renderer integration. No candidate release checks or deployment yet.

## Implementation checkpoint

- All seven Grade 12 surfaces have candidate implementations. Grades 9–10 use their existing native chapter destinations and the ordered concept reader, styled quick checks, concept navigation, and the shared workspace for applicable multi-input scenes. Their separate quick-check flow retains immediate feedback and has no ZENITH session setup, finish or results.
- Both canonical Grade 12 payloads match the baseline by SHA-256. The targeted Chromium journey passed bilingual representative routes, cooling values, expanded spatial state, narrow setup fallback, Learn and partial submission. The Grade 12 release browser suite passed both languages on the first integrated candidate.
- Local accessibility checks found a Tamil label mismatch in the shared Grade 12 header and Finish overflow at 320px with 200% text. Both corrections are in the working branch. Next verify corrections, collect scope evidence, run Smart CI and its release checks, and record exact candidate and deployment outcomes.

## Release gate checkpoint

- PR #577 targets main. The first candidate was held by the required CI checks. Browser contracts and the generated project status hash are updated for the revised candidate. Grade 12's structured examples now include the other multi-part applications in the shared catalogue.
- A local student-release build verified a saved Tamil answer, answer check and review flag through the Grade 12 service worker upgrade and offline reload. The Grade 9 Tamil concept index and its live model also worked after offline reload.
- Continue through required Smart CI and Cloudflare preflight for the exact revised head. Merge only after those and the affected repository workflows pass. Verify the main publish, production mirror and live smoke afterward.
