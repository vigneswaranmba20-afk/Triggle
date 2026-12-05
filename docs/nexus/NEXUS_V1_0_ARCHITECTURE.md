# NEXUS interaction architecture

NEXUS attaches original construct-and-predict tasks to eight maintained lessons. The Class 9 and 10 chapter hub mounts a task alongside the existing lesson. The Class 12 reader keeps its PRISM buttons, textbook presets, concept notes and exercise links. A student can enter Explore immediately. The Class 12 graph exposes the linked textbook examples in a disclosure. A PRISM handoff opens that disclosure and selects the video’s associated preset.

The shared Cartesian renderer in `site/assets/nexus-plane.js` maps mathematical coordinates through the SVG's current screen matrix. Each equal-scale graph has a fixed domain within its activity. HTML handles and pointer capture keep an active drag associated with one input. Touching the background preserves page panning. The renderer updates existing grid, line and point elements. Explore derives the result from the independent inputs. The result has no drag handle.

`site/assets/nexus-activities.js` defines bilingual prompts, progressive hints, mathematical models and authored TeX. Construction validates positions step by step, then requests a separate prediction. Discovery displays the construction and reasoning after a correct prediction or explicit reveal. Reveal, Explore and restart all work independently of the original lesson. A scoped local-storage key remembers the construction step, including an explicit reveal. Explore coordinates and temporary feedback belong to the mounted instance. Existing completion and preference keys are untouched.

INFINITY retains its own scene models and native inputs. The shared pointer adapter maps a marked coordinate back to one permitted model parameter. The same model calculates every dependent object. Angle and fractional step domains remain tied to those scenes. The model redraws only when the discrete parameter value changes.

The Grade 9–10 production build stores the NEXUS scripts in the four addressed chapter packs. The Class 12 builder versions the shared files with the existing reader and precaches them. The Android web build uses the same grade restriction and bundle process. No packages, remote computation or media generation were introduced.

## Route and source scope

The source inventory covers the existing curriculum, public Class 12 reader, workshop, fixed figure assets and selected dynamic figure registries. It lists route-specific exclusions and review gaps. PRISM, SENTINEL, ORIGAMI, INFINITY, TRACE and DIAGRAMGUARD entry points were reviewed before integrating. The branch started at protected main commit `498af7b8e94e15045cb5855ced2fb37f8f76f5ff`, which already included PRISM NEXUS PR #581. Open Class 12 work includes PRs #567, #545, #532 and #503. NEXUS is based on public main and does not import their unmerged work.

All eight 2025 English and Tamil books for the three grades were opened through Drive. Extracted text was used for topic and terminology context. The tasks are original practice tied to existing lessons. They do not add textbook questions, copy figures or certify edition parity. The reference registry and the source sections on each lesson identify the adopted edition. Full page-image and independent Tamil editorial review remain open.

[Source inventory](VISUALIZATION_INVENTORY.json) · [Coverage](INTERACTION_COVERAGE.json)
