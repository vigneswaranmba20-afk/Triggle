(() => {
  'use strict';

  const cap = window.Capacitor;
  const isNative = Boolean(cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform());
  const plugins = (cap && cap.Plugins) || {};

  if (isNative) {
    document.documentElement.classList.add('android-native');
    document.documentElement.dataset.platform = cap.getPlatform ? cap.getPlatform() : 'android';
  }

  function hideSplashSafely() {
    if (plugins.SplashScreen && typeof plugins.SplashScreen.hide === 'function') {
      plugins.SplashScreen.hide({ fadeOutDuration: 180 }).catch(() => {});
    }
  }

  function configureStatusBar() {
    if (!isNative || !plugins.StatusBar) return;
    try {
      const dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (typeof plugins.StatusBar.setOverlaysWebView === 'function') {
        plugins.StatusBar.setOverlaysWebView({ overlay: false }).catch(() => {});
      }
      if (typeof plugins.StatusBar.setStyle === 'function') {
        plugins.StatusBar.setStyle({ style: dark ? 'DARK' : 'LIGHT' }).catch(() => {});
      }
      if (typeof plugins.StatusBar.setBackgroundColor === 'function') {
        plugins.StatusBar.setBackgroundColor({ color: dark ? '#111622' : '#FFFFFF' }).catch(() => {});
      }
    } catch {}
  }

  function handleBackButton(canGoBack) {
    // 1. Close any open modal dialog first
    const openDialog = document.querySelector('dialog[open]');
    if (openDialog && typeof openDialog.close === 'function') {
      openDialog.close();
      return;
    }
    // 2. Close sidebar if open
    const sidebar = document.getElementById('sidebar');
    if (sidebar && sidebar.classList.contains('open')) {
      const closeBtn = document.getElementById('closeSidebar');
      if (closeBtn) closeBtn.click();
      return;
    }
    // 3. Use in-app "Back to chapter" button if visible
    const returnWrap = document.getElementById('questionReturn');
    const returnBtn = document.getElementById('questionReturnBtn');
    if (returnWrap && !returnWrap.hidden && returnBtn) {
      returnBtn.click();
      return;
    }
    // 4. Navigate browser history if not on root home view
    const params = new URLSearchParams(location.search);
    const onHome = !params.has('class') && !params.has('chapter') && !params.has('question');
    if (!onHome && (canGoBack || history.length > 1)) {
      history.back();
      return;
    }
    if (!onHome) {
      location.assign('./index.html');
      return;
    }
    // 5. On home screen, exit app cleanly
    if (plugins.App && typeof plugins.App.exitApp === 'function') {
      plugins.App.exitApp();
    }
  }

  function handleDeepLink(rawUrl) {
    try {
      const parsed = new URL(rawUrl);
      const params = parsed.searchParams;
      // Enforce Grade 9/10 public restriction on deep links
      const g = params.get('class');
      const ch = params.get('chapter') || '';
      const q = params.get('question') || '';
      if ((g !== null && g !== '9' && g !== '10') || /^g1[12]-/.test(ch) || /^(?:c1[12]|g1[12])-/.test(q)) {
        location.assign('./index.html');
        return;
      }
      const next = new URL('./index.html', location.href);
      for (const key of ['class', 'chapter', 'question', 'section', 'lang']) {
        if (params.has(key)) next.searchParams.set(key, params.get(key));
      }
      location.assign(next.href);
    } catch {}
  }

  function interceptExternalLinks() {
    document.addEventListener('click', event => {
      const anchor = event.target && event.target.closest ? event.target.closest('a[href]') : null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('./') || href.startsWith('/')) return;
      let parsed;
      try {
        parsed = new URL(href, location.href);
      } catch {
        return;
      }
      if (parsed.origin === location.origin) return;
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return;
      if (isNative && plugins.Browser && typeof plugins.Browser.open === 'function') {
        event.preventDefault();
        plugins.Browser.open({ url: parsed.href }).catch(() => {
          window.open(parsed.href, '_blank', 'noopener,noreferrer');
        });
      }
    });
  }

  function updateOfflineVideoHints(isOnline) {
    const lang = document.documentElement.lang === 'ta' ? 'ta' : 'en';
    const message = lang === 'ta'
      ? 'காணொளிப் பாடங்களைப் பார்க்க இணைய இணைப்பு தேவை. பாடங்கள், தீர்வுகள் மற்றும் படங்களை இணையமின்றித் தொடர்ந்து படிக்கலாம்.'
      : 'Internet connection is required to stream optional video lessons. All core questions, step-by-step solutions, and diagrams remain available offline.';
    document.querySelectorAll('video').forEach(video => {
      const parent = video.parentElement;
      if (!parent) return;
      let note = parent.querySelector('.android-video-offline-note');
      if (!isOnline) {
        if (!note) {
          note = document.createElement('p');
          note.className = 'android-video-offline-note';
          note.setAttribute('role', 'status');
          parent.appendChild(note);
        }
        note.textContent = message;
      } else if (note) {
        note.remove();
      }
    });
  }

  function setupNetworkAwareness() {
    const onStatus = connected => {
      document.documentElement.dataset.networkState = connected ? 'online' : 'offline';
      updateOfflineVideoHints(connected);
    };
    onStatus(navigator.onLine);
    window.addEventListener('online', () => onStatus(true));
    window.addEventListener('offline', () => onStatus(false));

    if (isNative && plugins.Network) {
      if (typeof plugins.Network.getStatus === 'function') {
        plugins.Network.getStatus().then(s => onStatus(Boolean(s && s.connected))).catch(() => {});
      }
      if (typeof plugins.Network.addListener === 'function') {
        plugins.Network.addListener('networkStatusChange', status => {
          const connected = Boolean(status && status.connected);
          onStatus(connected);
          if (connected && window.SamacheerSync) {
            window.SamacheerSync.checkForUpdates({ force: false }).catch(() => {});
          }
        }).catch(() => {});
      }
    }
  }

  if (isNative) {
    configureStatusBar();
    if (window.matchMedia) {
      try {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', configureStatusBar);
      } catch {}
    }

    if (plugins.App && typeof plugins.App.addListener === 'function') {
      plugins.App.addListener('backButton', ({ canGoBack }) => {
        handleBackButton(canGoBack);
      }).catch(() => {});

      plugins.App.addListener('appStateChange', ({ isActive }) => {
        if (isActive && window.SamacheerSync) {
          window.SamacheerSync.checkForUpdates({ force: false }).catch(() => {});
        }
      }).catch(() => {});

      plugins.App.addListener('appUrlOpen', ({ url }) => {
        if (url) handleDeepLink(url);
      }).catch(() => {});
    }

    window.addEventListener('triggle:ready', hideSplashSafely, { once: true });
    setTimeout(hideSplashSafely, 3500);
  }

  interceptExternalLinks();
  setupNetworkAwareness();

  window.SamacheerAndroid = {
    isNative,
    handleBackButton,
    handleDeepLink,
  };
})();
