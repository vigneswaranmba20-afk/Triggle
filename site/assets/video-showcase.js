/* Shared playback helpers for the video lesson library. */
(() => {
  'use strict';
  const mediaPolicy = window.TriggleMediaLanguage;
  const mediaHost = 'pub-ed71b86e97a64b428086e292b26fb7a2.r2.dev';

  function isAllowedStreamUrl(src) {
    try {
      const url = new URL(src, document.baseURI);
      const loopback = url.origin === location.origin && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
      return Boolean(src) && (url.protocol === 'https:' || (loopback && url.protocol === 'http:')) &&
        /\.mp4$/i.test(url.pathname) && (loopback || url.hostname === mediaHost);
    } catch { return false; }
  }

  function resolveStream(lesson) {
    const stream = lesson?.streams?.[mediaPolicy.language];
    return mediaPolicy.allows(stream) && isAllowedStreamUrl(stream.src) ? stream : null;
  }

  const conceptHref = (video, lang, base) =>
    `${base}?class=${video.grade}&chapter=${encodeURIComponent(video.chapterId)}&section=concepts&concept=${video.conceptIndex}${lang === 'ta' ? '&lang=ta' : ''}`;

  function requestVideoFullscreen(video) {
    if (video.requestFullscreen) video.requestFullscreen().catch(() => {});
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
    else if (video.webkitRequestFullscreen) video.webkitRequestFullscreen();
  }

  window.TriggleVideoShowcase = Object.freeze({ resolveStream, conceptHref, requestVideoFullscreen });
})();
