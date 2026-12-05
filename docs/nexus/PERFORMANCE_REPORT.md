# Performance and offline evidence

The interaction code uses native SVG, browser pointer events and local KaTeX. Dragging makes no request for mathematical data. The Cartesian renderer retains its DOM across coordinate changes. INFINITY reuses its existing model renderer and skips redraws when a drag resolves to the previous parameter.

The staged NEXUS build passed the existing SpeedGuard limits in system Chromium. The home wire estimate was 277,221 bytes. JavaScript accounted for 145,085 bytes and CSS for 83,316 bytes. The browser recorded 13 requests, cumulative layout shift of 0, 1,613,864 home-cache bytes and 4,287,652 visited-cache bytes. Question work p95 was 170.3 ms. These are local suite measurements, with no physical-device or production field baseline.

The Class 12 production-format build with Infinity measured 6,206,513 bytes before the service worker, compared with 6,163,651 bytes at the protected-main baseline. This includes the reader and existing curriculum payload. The NEXUS browser test reopened the Class 12 activity offline. The existing SpeedGuard test verified worker upgrade, language preservation and saved progress. The Android web bundle built and its 12 checks passed. Native Gradle packaging and installation on physical devices are unverified.

The four touched Class 9–10 chapter bundles load their NEXUS JavaScript on demand. The Class 12 reader includes the shared assets in its versioned cache. PRISM videos retain their existing explicit-play path and R2 policy.
