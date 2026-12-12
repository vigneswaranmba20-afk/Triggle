# Optional PRISM media

Keep existing approved associations and the English narration policy. For chapter-hub stage video slots, set stage.video only after review. Supply conceptId equal to the stage ID, verified true, title.en and optionally title.ta, language en, a positive numeric durationSeconds and src on the approved R2 host ending in .mp4. Optional poster (.webp, .png or .jpg) and captions (.vtt) must share that origin. Configure CORS for cross-origin captions. Update the inventory and browser checks when registering media. Renderers without a video slot must call the same helper on mount.

No media is fetched on opening the lesson. A deliberate click creates a native inline player with controls, preload none and no autoplay. Native seeking, replay, fullscreen and speed depend on browser support. Closing clears the source. Check portrait layout, captions, failure handling and return focus. No new media was produced.
