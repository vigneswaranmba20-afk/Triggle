# Samacheer Maths homepage and Class 12 student access

## Release candidate

The former home renderer put a Mathematics cover, video call to action, showcase and collection promotion before the class directory. A feature grid repeated destinations below it. Hydration also retained the first child of the static home, assuming it was the cover.

The shared renderer now generates both startup templates and the interactive home in this order.

1. **Choose your class** with full-card links for Class 9, Class 10 and Class 12 (+2) on the production website.
2. **Watch video lessons** with the existing cylinder lesson, its English and Tamil narration, durations, concept destination and one collection link.
3. **Public Exam Papers** with one link to the existing archive.
4. **Footer** with About and © 2026 VER labs.

The class directory retains its release counts for Grades 9 and 10. Class 12 uses “Explore chapters”. The reader inventory contains 1,096 question records across 12 chapters. Existing editorial and item-level availability notes still apply.

## Access and distribution

The Pages artifact builder and Cloudflare mirror read the versioned production setting in `development/g12/production.env`. It explicitly selects PUBLIC and supersedes any repository or environment variable of the same name. The old live domain returned 401 for anonymous question data. GitHub denied this connection permission to read the repository variable itself.

The Pages artifact contains the public card and a redirect to the canonical reader. The mirror installs the verified reader, writes the same access mode to the Cloudflare runtime and checks the question bytes against the artifact. Private builds and the Worker retain their fail-closed defaults. Historical raw Grade 12 files are pruned in both modes. The reader removes its lock control when serving public question data.

Native Android uses its existing bundled grade allowlist. Installed native apps need a separately built and distributed bundle to receive homepage UI changes. This website release does not submit an Android package.

## Browser evidence

| 390 × 844 | Before on the custom domain | After on the staged production build |
| --- | --- | --- |
| English | [Before](homepage-cleanup/before-en.png) | [After](homepage-cleanup/after-en.png) |
| Tamil | [Before](homepage-cleanup/before-ta.png) | [After](homepage-cleanup/after-ta.png) |

- Chromium verified EN/TA section order, one showcase and collection link, focus order, touch target sizes, no horizontal page overflow and working concept and catalogue navigation at 320, 360, 390, 412 and 1280 pixels wide. The 320-pixel check also measures card text bounds at 200% text size.
- The video browser test verified zero MP4 requests before Play, real media playback, pause, seek, replay, fullscreen, speed changes, Tamil audio, the error/retry UI and catalogue filters.
- The staged homepage-to-reader test opened Exercise 1.1 and its first rendered solution in both languages. Worker checks exercised anonymous PUBLIC headers and JSON, workshop navigation, lesson reload, home navigation and previously locked contexts. The isolated LOCKED tests still exercise the private gate and session lifecycle.
- A browser running the old locked homepage upgraded through the normal worker activation and reload path. Its release stamp changed from `aa5ef1a92658b3b6` to `d313dfbc6d955cc8`, retaining Tamil and saved progress. Reader cache migration and offline bookmark tests passed. The release worker excludes video and range requests and only stores complete HTTP 200 assets.
- The adapted-site browser suite passed 34 bilingual Grade 9/10 study paths and 34 offline exercise links, including KaTeX and installed Chromium app relaunch.

## Production tracking

Base revision `fb0949a4f30250a62f7583fc59273d6ec53ae884`. [Implementation PR #537](https://github.com/vigneswaranmba20-afk/Triggle/pull/537) includes the initial change at `6fe759e6` and the enlarged-text correction. Custom-domain deployment and post-deployment verification are pending at the time of this candidate report. The pre-deployment custom-domain homepage stamp was `8ccce8d7ec0cc37e`.

[Homepage](https://samacheermaths.in/) · [Class 12 English](https://samacheermaths.in/site/g12-preview/?lang=en#home) · [Class 12 Tamil](https://samacheermaths.in/site/g12-preview/?lang=ta#home)
