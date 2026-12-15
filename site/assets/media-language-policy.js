/* Published narration policy. Authored media records remain intact for restoration. */
(() => {
  'use strict';
  // Teacher-review hold: change to true only after explicit owner approval.
  window.TriggleFeatureFlags = Object.freeze({ learnThroughVisuals: false });
  const language = 'en';
  const allows = media => media?.language === language;
  const lessonVideo = stage => [stage?.localizedVideos?.[language], stage?.video]
    .find(media => allows(media) && media.src);

  window.TriggleMediaLanguage = Object.freeze({ language, allows, lessonVideo });
})();
