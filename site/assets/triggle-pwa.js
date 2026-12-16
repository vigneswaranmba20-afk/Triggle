(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const dialog = get('triggleInstallDialog');
  const install = get('triggleNativeInstall');
  const isNativeAndroid = () => Boolean(
    document.documentElement.classList.contains('android-native') ||
    (window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform())
  );
  const isAndroidBundled = () => isNativeAndroid() || document.documentElement.hasAttribute('data-android-bundled');
  const standalone = matchMedia('(display-mode: standalone)');
  const isStandalone = () => standalone.matches || navigator.standalone === true || isNativeAndroid();
  const appVersion = () => document.documentElement.dataset.appVersion || document.documentElement.dataset.webVersion;
  const supportsSafariInstall = () => /iPhone|iPad|iPod/i.test(navigator.userAgent) &&
    /Version\/[\d.]+.*Safari/i.test(navigator.userAgent);
  const strings = {
    en: {
      install: 'Install Samacheer Maths', about: 'About Samacheer Maths', details: 'App details', publishedBy: 'Published by VER labs', close: 'Close',
      title: 'Samacheer Maths',
      offlineWeb: 'Open lessons online first. Saved lessons work offline on this device. Videos and exam PDF downloads need internet.',
      offlineAndroid: 'Works completely offline for all Class 9 and Class 10 chapters, step-by-step solutions, concepts, and diagrams. Optional video lessons require an internet connection.',
      versionLabel: v => `Version ${v} · Published by VER labs`,
      privacy: 'Privacy Policy',
      website: 'Official Website (samacheermaths.in)',
      disclaimer: 'Independent educational application by VER labs. Not affiliated with, endorsed by, or an official application of the Government of Tamil Nadu, the Tamil Nadu State Board, or SCERT Tamil Nadu.',
      native: 'Install from this browser to open Samacheer Maths from your device’s app list.',
      ios: 'In Safari, open Share and choose Add to Home Screen.',
      installed: 'Samacheer Maths is running as an installed app.', confirmed: 'This browser reported that Samacheer Maths was installed.',
      accepted: 'Installation accepted. Check your home screen or app drawer.',
      dismissed: 'Installation dismissed. You can keep learning here.',
      failed: 'The browser could not open its installation prompt. Try its menu.',
      offline: 'You’re offline. Previously downloaded lessons are available.',
      g12Title: 'Class 12 Mathematics',
      g12Status: 'Development in progress.',
      g12Body: 'Class 12 lessons are currently being prepared and verified against the Samacheer Kalvi syllabus. All Class 9 and Class 10 chapters, step-by-step solutions, diagrams, and interactive concepts are ready for offline learning.',
    },
    ta: {
      install: 'சமச்சீர் கணிதம் செயலியை நிறுவுக', about: 'சமச்சீர் கணிதம் பற்றி', details: 'செயலி விவரங்கள்', publishedBy: 'VER labs வெளியீடு', close: 'மூடு',
      title: 'சமச்சீர் கணிதம்',
      offlineWeb: 'பாடங்களை முதலில் இணையத்துடன் திறக்கவும். சேமித்த பாடங்களை இச்சாதனத்தில் இணையமின்றிப் படிக்கலாம். காணொளிகளுக்கும் தேர்வு PDF பதிவிறக்கங்களுக்கும் இணையம் தேவை.',
      offlineAndroid: '9 மற்றும் 10 ஆம் வகுப்புகளின் அனைத்து அத்தியாயங்கள், படிப்படியான தீர்வுகள், கருத்துகள் மற்றும் படங்கள் முழுமையாக இணையமின்றி இயங்கும். விருப்பக் காணொளிப் பாடங்களுக்கு மட்டும் இணைய இணைப்பு தேவை.',
      versionLabel: v => `பதிப்பு ${v} · VER labs வெளியீடு`,
      privacy: 'தனியுரிமைக் கொள்கை',
      website: 'அதிகாரப்பூர்வ இணையதளம் (samacheermaths.in)',
      disclaimer: 'இது VER labs வெளியிடும் சுயாதீனக் கல்விச் செயலியாகும். தமிழ்நாடு அரசு, தமிழ்நாடு மாநிலப் பாடத்திட்ட வாரியம் அல்லது SCERT தமிழ்நாடு ஆகியவற்றின் அதிகாரப்பூர்வ செயலி அல்ல.',
      native: 'இந்த உலாவியிலிருந்து நிறுவி, சாதனத்தின் செயலிப் பட்டியலில் சமச்சீர் கணிதத்தைத் திறக்கலாம்.',
      ios: 'Safari உலாவியில் Share பட்டியலில் உள்ள Add to Home Screen என்பதைத் தேர்ந்தெடுங்கள்.',
      installed: 'சமச்சீர் கணிதம் நிறுவப்பட்ட செயலியாக இயங்குகிறது.', confirmed: 'சமச்சீர் கணிதம் செயலி நிறுவப்பட்டதாக இந்த உலாவி தெரிவித்துள்ளது.',
      accepted: 'நிறுவுதல் ஏற்கப்பட்டது. முகப்புத் திரையையோ செயலிப் பட்டியலையோ பார்க்கவும்.',
      dismissed: 'நிறுவுதல் தவிர்க்கப்பட்டது. இங்கேயே தொடர்ந்து படிக்கலாம்.',
      failed: 'உலாவியால் நிறுவும் அறிவிப்பைத் திறக்க முடியவில்லை. அதன் பட்டியலைப் பயன்படுத்திப் பாருங்கள்.',
      offline: 'இணைய இணைப்பு இல்லை. ஏற்கெனவே பதிவிறக்கம் செய்த பாடங்களைப் படிக்கலாம்.',
      g12Title: '12 ஆம் வகுப்பு கணிதம்',
      g12Status: 'உருவாக்கப் பணிகள் நடைபெற்று வருகின்றன.',
      g12Body: '12 ஆம் வகுப்புப் பாடங்கள் சமச்சீர் கல்வி பாடத்திட்டத்திற்கு ஏற்ப தயாரிக்கப்பட்டு சரிபார்க்கப்பட்டு வருகின்றன. அதுவரை 9 மற்றும் 10 ஆம் வகுப்புகளின் அனைத்து அத்தியாயங்கள், படிப்படியான தீர்வுகள், படங்கள் மற்றும் செயல்வழிக் கருத்துகளை இணையமின்றிப் படிக்கலாம்.',
    },
  };
  let prompt;
  let outcome;
  let opener;
  let g12Opener;
  let confirmed = false;
  let display;
  const g12Dialog = get('g12ComingSoonDialog');
  const canonical = document.querySelector('link[rel=canonical]');
  const metaDescription = document.querySelector('meta[name=description]');
  const publicEntry = canonical.href;

  function routeCopy(lang, grade, chapterObj) {
    const ta = lang === 'ta';
    const showGrade12 = !isAndroidBundled() && window.TriggleStudentRelease?.grade12Mode === 'PUBLIC';
    const homeTitle = strings[lang].title;
    if (chapterObj && (grade === 9 || grade === 10)) {
      const chTitle = chapterObj.title[lang] || chapterObj.title.en;
      const chAlt = chapterObj.title[ta ? 'en' : 'ta'] || '';
      const gradeLabelTa = grade === 9 ? 'ஒன்பதாம் வகுப்பு கணிதம்' : 'பத்தாம் வகுப்பு கணிதம்';
      const title = ta
        ? `${chTitle} — ${gradeLabelTa} | சமச்சீர் கல்வி`
        : `${chTitle} — Class ${grade} Maths Solutions | Samacheer Kalvi`;
      const description = ta
        ? `அத்தியாயம் ${chapterObj.number}: ${chTitle}${chAlt ? ' (' + chAlt + ')' : ''} — சமச்சீர் கல்வி ${gradeLabelTa} படிப்படியான பயிற்சி விடைகள், கருத்து விளக்கங்கள் மற்றும் படங்கள்.`
        : `Chapter ${chapterObj.number}: ${chTitle}${chAlt ? ' (' + chAlt + ')' : ''} — Free Samacheer Kalvi Class ${grade} Maths solutions with step-by-step exercises, diagrams and visual concepts.`;
      return {title, description};
    }
    if (grade === 9) {
      return ta ? {
        title: 'ஒன்பதாம் வகுப்பு கணிதம் (Class 9) — சமச்சீர் கல்வி கணிதம்',
        description: 'சமச்சீர் கல்வி ஒன்பதாம் வகுப்பு கணிதம் (9th Maths Tamil medium): 9 அத்தியாயங்களுக்கான இலவச படிப்படியான பயிற்சி விடைகள், காட்சி விளக்கங்கள் மற்றும் படங்கள்.',
      } : {
        title: 'Class 9 Maths Solutions — Samacheer Kalvi | Samacheer Maths',
        description: 'Free Samacheer Kalvi Class 9 Maths solutions for all 9 chapters (English & Tamil medium) with step-by-step exercises, diagrams and visual concepts.',
      };
    }
    if (grade === 10) {
      return ta ? {
        title: 'பத்தாம் வகுப்பு கணிதம் (10th Maths Tamil Medium) — சமச்சீர் கல்வி',
        description: 'சமச்சீர் கல்வி பத்தாம் வகுப்பு கணிதம் (10th Maths Tamil medium): 8 அத்தியாயங்களுக்கான இலவச படிப்படியான பயிற்சி விடைகள், காட்சி விளக்கங்கள் மற்றும் படங்கள்.',
      } : {
        title: 'Class 10 Maths Solutions — Samacheer Kalvi | Samacheer Maths',
        description: 'Free Samacheer Kalvi Class 10 Maths solutions for all 8 chapters (English & 10th Maths Tamil medium) with step-by-step exercises, diagrams and concepts.',
      };
    }
    return {
      title: homeTitle,
      description: showGrade12
        ? (ta ? '9, 10, 12 ஆம் வகுப்புகளுக்கான இலவச சமச்சீர் கல்வி கணிதம். ஆங்கிலத்திலும் தமிழிலும் பாடங்களும் தேர்வுப் பயிற்சியும் உள்ளன.'
          : 'Free Samacheer Kalvi Maths for Classes 9, 10 and 12 in English and Tamil. Explore chapters, step-by-step explanations and Class 10 and 12 public exam practice.')
        : (ta ? '9, 10 ஆம் வகுப்புகளுக்கான இலவச சமச்சீர் கல்வி கணிதம். ஆங்கிலத்திலும் தமிழிலும் பாடங்களைக் கற்கலாம்.'
          : 'Free Samacheer Kalvi Maths for Classes 9 and 10 in English and Tamil. Explore chapters and step-by-step explanations.'),
    };
  }

  function updateIdentity() {
    const route = new URLSearchParams(location.search);
    const lang = language();
    const target = new URL(publicEntry);
    for (const key of ['class','chapter','question','section','concept']) {
      if (route.has(key)) target.searchParams.set(key,route.get(key));
    }
    const grade = Number(route.get('class'));
    const row = window.TRIGGLE_CURRICULUM?.grades.find(entry => entry.grade === grade);
    const chapterId = route.get('chapter') || (route.has('question') ? window.TriggleStudentRelease?.chapter : null);
    const chapterObj = row?.chapters.find(entry => entry.id === chapterId) || null;
    const copy = routeCopy(lang, grade, chapterObj);
    document.title = copy.title;
    if (metaDescription) metaDescription.setAttribute('content', copy.description);
    for (const link of document.querySelectorAll('link[hreflang]')) {
      const alternate = new URL(target);
      if (link.hreflang === 'ta') alternate.searchParams.set('lang','ta');
      link.href = alternate.href;
    }
    if (lang === 'ta') target.searchParams.set('lang','ta');
    canonical.href = target.href;
  }
  const language = () => document.documentElement.lang === 'ta' ? 'ta' : 'en';

  function updateGrade12Dialog() {
    if (!g12Dialog) return;
    const t = strings[language()];
    const closeBtn = get('g12ComingSoonClose');
    const titleEl = get('g12ComingSoonTitle');
    const statusEl = get('g12ComingSoonStatus');
    const bodyEl = get('g12ComingSoonBody');
    const okBtn = get('g12ComingSoonOk');
    if (closeBtn) closeBtn.setAttribute('aria-label', t.close);
    if (titleEl) titleEl.textContent = t.g12Title;
    if (statusEl) statusEl.textContent = t.g12Status;
    if (bodyEl) bodyEl.textContent = t.g12Body;
    if (okBtn) okBtn.textContent = t.close;
  }

  function openGrade12Dialog(trigger) {
    if (!g12Dialog || g12Dialog.open) return;
    g12Opener = trigger || document.activeElement;
    updateGrade12Dialog();
    g12Dialog.showModal();
  }

  function update() {
    const t = strings[language()];
    const nativeApp = isAndroidBundled();
    const installed = isStandalone() || confirmed;
    const canInstall = !nativeApp && !installed && Boolean(prompt || supportsSafariInstall());
    for (const button of document.querySelectorAll('[data-triggle-about], [data-triggle-install]')) {
      const details = button.hasAttribute('data-triggle-about');
      button.hidden = !details && !canInstall;
      const label = details ? t.details : t.install;
      if (button.textContent !== label) button.textContent = label;
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-controls', dialog.id);
    }
    updateGrade12Dialog();
    const installing = canInstall && opener?.hasAttribute('data-triggle-install');
    const title = installing ? t.install : t.about;
    const ver = appVersion();
    const state = [t, installed, nativeApp, title, outcome, prompt, navigator.onLine, ver];
    if (display?.every((value,index) => value === state[index])) return;
    display = state;
    get('triggleInstallClose').setAttribute('aria-label', t.close);
    get('triggleInstallTitle').textContent = title;
    get('triggleInstallHelp').textContent = installing ? (prompt ? t.native : t.ios) : '';
    get('triggleInstallStatus').textContent = installed ? (confirmed ? t.confirmed : t.installed) : t[outcome] || '';
    install.hidden = !installing || !prompt;
    install.textContent = t.install;
    const aboutVersion = get('triggleAboutVersion');
    const aboutOffline = get('triggleAboutOffline');
    const aboutPrivacy = get('triggleAboutPrivacy');
    const aboutWebsite = get('triggleAboutWebsite');
    const aboutDisclaimer = get('triggleAboutDisclaimer');
    if (aboutVersion) aboutVersion.textContent = ver ? t.versionLabel(ver) : t.publishedBy;
    if (aboutOffline) aboutOffline.textContent = nativeApp ? t.offlineAndroid : t.offlineWeb;
    if (aboutPrivacy) aboutPrivacy.textContent = t.privacy;
    if (aboutWebsite) aboutWebsite.textContent = t.website;
    if (aboutDisclaimer) aboutDisclaimer.textContent = t.disclaimer;
    const offline = get('triggleOffline');
    offline.textContent = t.offline;
    offline.hidden = navigator.onLine;
  }

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    prompt = event;
    outcome = undefined;
    update();
  });
  window.addEventListener('appinstalled', () => {
    confirmed = true;
    prompt = undefined;
    update();
  });
  install.addEventListener('click', async () => {
    if (!prompt || isStandalone() || isAndroidBundled()) return;
    const nativePrompt = prompt;
    prompt = undefined;
    install.disabled = true;
    try {
      await nativePrompt.prompt();
      outcome = (await nativePrompt.userChoice).outcome === 'accepted' ? 'accepted' : 'dismissed';
    } catch {
      outcome = 'failed';
    } finally {
      install.disabled = false;
      update();
      if (dialog.open) get('triggleInstallClose').focus({preventScroll:true});
    }
  });
  document.addEventListener('click', event => {
    const g12Trigger = event.target.closest('[data-g12-coming-soon], a.g12-card-locked[href*="g12-preview"]');
    if (g12Trigger && (g12Trigger.hasAttribute('data-g12-coming-soon') || isAndroidBundled())) {
      event.preventDefault();
      openGrade12Dialog(g12Trigger);
      return;
    }
    const button = event.target.closest('[data-triggle-about], [data-triggle-install]');
    if (!button || button.hidden || dialog.open) return;
    opener = button;
    update();
    dialog.showModal();
  });
  dialog.addEventListener('close', () => {
    if (opener?.isConnected && !opener.hidden) opener.focus({preventScroll:true});
    else document.querySelector('.home-footer-links [data-triggle-about]')?.focus({preventScroll:true});
    opener = undefined;
    outcome = undefined;
  });
  if (g12Dialog) {
    g12Dialog.addEventListener('click', event => {
      if (event.target === g12Dialog) g12Dialog.close();
    });
    g12Dialog.addEventListener('close', () => {
      if (g12Opener?.isConnected) g12Opener.focus({preventScroll:true});
      g12Opener = undefined;
    });
  }
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  window.TriggleOpenGrade12Dialog = openGrade12Dialog;
  standalone.addEventListener('change', update);
  for (const event of ['online', 'offline']) window.addEventListener(event, update);
  window.addEventListener('triggle:lessonchange', () => { update(); updateIdentity(); });
  update();
  updateIdentity();

  const worker = navigator.serviceWorker;
  if (!worker) return;
  const release = window.TriggleStudentRelease;
  const currentVersion = document.documentElement.dataset.studentRelease || '';
  const reloadKey = 'triggle.sw.reloaded.v1';
  const INTERACTION_COOLDOWN_MS = 2500;
  let hasController = Boolean(worker.controller);
  let reloading = false;
  let reloadPending = false;
  let retries = 0;
  let checking = false;
  let lastUpdateCheck = 0;
  let lastInteractionAt = 0;
  let idleTimer;
  let activationRetry;
  let coordinatingActivation = false;
  let registrationPromise;
  const tabId = (typeof crypto === 'object' && typeof crypto.randomUUID === 'function')
    ? crypto.randomUUID()
    : 'tab-' + Date.now() + '-' + String(performance.now()).replace('.', '');
  const channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel('triggle-launchguard') : null;
  const peerBusy = new Map();

  function isBusy() {
    if (document.querySelector('dialog[open]')) return true;
    const active = document.activeElement;
    if (active && active.matches('input, textarea, select, [contenteditable="true"]')) return true;
    for (const input of document.querySelectorAll('#chapterOverview input, #lessonCard input, #chapterOverview textarea, #lessonCard textarea')) {
      if ((input.type === 'checkbox' || input.type === 'radio') ? input.checked : input.value.trim() !== '') return true;
    }
    if (document.querySelector('#chapterOverview:not([hidden])[data-hub-section="quizzes"]')) return true;
    const inLesson = !document.body.classList.contains('home-active') && !document.body.classList.contains('discovery-active');
    if (inLesson && document.querySelector('.triggle-mcq-btn[aria-pressed="true"], #stepsList[data-mode="detailed"], #lessonCard details[open], #chapterOverview:not([hidden]) .hub-quiz-question')) return true;
    if (inLesson && Date.now() - lastInteractionAt < INTERACTION_COOLDOWN_MS) return true;
    return false;
  }

  function notifyPeerState() {
    if (!channel) return;
    try {
      channel.postMessage({type: 'state', tabId, busy: isBusy()});
    } catch {}
  }

  async function tryCoordinateActivation() {
    if (reloadPending) return reloadForUpdate();
    if (coordinatingActivation) return;
    coordinatingActivation = true;
    try {
      const reg = await worker.getRegistration('./service-worker.js');
      const waiting = reg?.waiting;
      if (!waiting) return;
      // A peer may report busy while it is closing a dialog or finishing its
      // interaction cooldown. Recheck until the waiting worker can take over.
      if (!activationRetry && retries++ < 6) {
        activationRetry = setTimeout(() => {
          activationRetry = undefined;
          tryCoordinateActivation();
        }, 1000);
      }
      if (isBusy()) {
        notifyPeerState();
        return;
      }
      if (channel) {
        peerBusy.clear();
        channel.postMessage({type: 'ping', tabId});
        await new Promise(resolve => setTimeout(resolve, 120));
        if (isBusy()) return;
        for (const busy of peerBusy.values()) {
          if (busy) return;
        }
      }
      if (reg.waiting === waiting) waiting.postMessage({type: 'triggle-skip-waiting'});
    } catch {
      // The worker or channel can disappear during a navigation.
    } finally {
      coordinatingActivation = false;
    }
  }

  function markInteraction() {
    retries = 0;
    lastInteractionAt = Date.now();
    clearTimeout(idleTimer);
    idleTimer = setTimeout(tryCoordinateActivation, INTERACTION_COOLDOWN_MS + 100);
  }
  for (const ev of ['pointerdown', 'keydown', 'input', 'change']) {
    document.addEventListener(ev, markInteraction, {capture: true, passive: true});
  }
  document.addEventListener('focusout', markInteraction, true);
  document.addEventListener('close', () => {
    setTimeout(tryCoordinateActivation, 50);
  }, {capture: true});
  window.addEventListener('triggle:lessonchange', () => {
    setTimeout(tryCoordinateActivation, 50);
  });

  if (channel) {
    channel.addEventListener('message', event => {
      const msg = event.data;
      if (!msg || msg.tabId === tabId) return;
      if (msg.type === 'ping') {
        notifyPeerState();
      } else if (msg.type === 'state') {
        peerBusy.set(msg.tabId, Boolean(msg.busy));
      } else if (msg.type === 'bye') {
        peerBusy.delete(msg.tabId);
        tryCoordinateActivation();
      }
    });
    window.addEventListener('pagehide', () => {
      try { channel.postMessage({type: 'bye', tabId}); } catch {}
    });
  }

  worker.addEventListener('message', event => {
    if (event.data?.type === 'triggle-update-ready' && event.ports?.[0]) {
      event.ports[0].postMessage({busy: isBusy(), version: currentVersion, fresh:true});
    }
  });

  function canReloadForUpdate() {
    if (!hasController || reloading || !navigator.onLine) return false;
    try {
      const now = Date.now();
      const raw = sessionStorage.getItem(reloadKey);
      if (raw) {
        const prev = JSON.parse(raw);
        if (prev && ((prev.version === currentVersion && now - prev.at < 15000) ||
            (prev.count >= 5 && now - prev.at < 30000))) {
          return false;
        }
        const count = prev && now - prev.at < 30000 ? (prev.count || 1) + 1 : 1;
        sessionStorage.setItem(reloadKey, JSON.stringify({version: currentVersion, at: now, count}));
      } else {
        sessionStorage.setItem(reloadKey, JSON.stringify({version: currentVersion, at: now, count: 1}));
      }
    } catch {}
    return true;
  }

  function reloadForUpdate() {
    if (isBusy() || !navigator.onLine) {
      reloadPending = true;
      return;
    }
    reloadPending = false;
    if (!canReloadForUpdate()) return;
    reloading = true;
    window.Jade?.rememberGrid?.();
    location.reload();
  }

  function activateWaiting(registration) {
    const waiting = registration?.waiting;
    if (waiting && !isBusy()) {
      tryCoordinateActivation();
    }
  }

  function watchRegistration(registration) {
    if (!registration) return;
    activateWaiting(registration);
    registration.addEventListener('updatefound', () => {
      const installing = registration.installing;
      if (!installing) return;
      installing.addEventListener('statechange', () => {
        if (installing.state === 'installed' && worker.controller) {
          activateWaiting(registration);
        }
      });
    });
  }

  function checkForUpdates(registration, force = false) {
    if (!registration || !navigator.onLine || checking) return;
    const now = Date.now();
    if (!force && now - lastUpdateCheck < 30000) return;
    lastUpdateCheck = now;
    checking = true;
    registration.update().catch(() => {}).finally(() => { checking = false; });
  }

  function register() {
    if (!navigator.onLine) {
      window.addEventListener('online', register, {once: true});
      return;
    }
    if (!registrationPromise) {
      lastUpdateCheck = Date.now();
      // register() can resolve an unchanged registration without fetching its script.
      registrationPromise = (async () => {
        if (worker.controller) {
          const existing = await worker.getRegistration('./service-worker.js');
          if (existing?.updateViaCache === 'none' && existing.active?.scriptURL === new URL('./service-worker.js', location.href).href) {
            if (!existing.installing) checkForUpdates(existing, true);
            return existing;
          }
        }
        return worker.register('./service-worker.js', {updateViaCache: 'none'});
      })().then(registration => {
        watchRegistration(registration);
        if (release) return worker.ready.then(() => release.saveOffline());
      }).catch(() => {
        registrationPromise = undefined;
      });
    }
  }

  // The installed launcher and the reader have separate service workers.
  // Refresh an existing reader while the student is at the launcher, even
  // when the reader's previous client was too old to update on a grid.
  let lastReaderCheck = 0;
  async function checkReader(force = false) {
    if (!navigator.onLine || (!force && Date.now() - lastReaderCheck < 30000)) return;
    lastReaderCheck = Date.now();
    try {
      const script = new URL('./g12-preview/sw.js', location.href).href;
      const reg = await worker.getRegistration(script);
      if (reg?.active?.scriptURL === script && !reg.installing && !reg.waiting) await reg.update();
    } catch { /* Keep the installed offline reader. */ }
  }

  function resumeUpdates(force = false) {
    if (reloadPending) return reloadForUpdate();
    retries = 0;
    checkReader(force);
    worker.getRegistration('./service-worker.js').then(reg => {
      if (!reg) return register();
      checkForUpdates(reg, force);
      activateWaiting(reg);
    }).catch(() => {});
  }
  checkReader();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) resumeUpdates(); });
  window.addEventListener('online', () => resumeUpdates(true));
  window.addEventListener('pageshow', event => { if (event.persisted) resumeUpdates(true); });
  setInterval(() => { if (!document.hidden) resumeUpdates(); }, 5 * 60 * 1000);

  worker.addEventListener('controllerchange', () => {
    if (hasController) {
      reloadForUpdate();
      return;
    }
    hasController = true;
    if (release) release.saveOffline();
  });

  if (release) {
    // Retain the first uncontrolled page's resources after the worker claims it.
    if (document.body.classList.contains('ver-starting')) {
      window.addEventListener('triggle:ready', register, {once: true});
    } else register();
  } else if (document.readyState === 'complete') register();
  else window.addEventListener('load', register, {once: true});
})();
