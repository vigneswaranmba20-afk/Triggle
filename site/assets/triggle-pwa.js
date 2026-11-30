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
  const appVersion = () => document.documentElement.dataset.appVersion || '1.0.2';
  const strings = {
    en: {
      install: 'Install Samacheer Maths', about: 'About Samacheer Maths', close: 'Close',
      title: 'Samacheer Maths — Classes 9 & 10',
      subtitle: 'Samacheer Kalvi Mathematics — Grades 9 & 10',
      benefits: 'Free in English and Tamil. No account required. Previously downloaded lessons are available offline while they remain on this device.',
      offlineAndroid: 'Works completely offline for all Class 9 and Class 10 chapters, step-by-step solutions, concepts, and diagrams. Optional video lessons require an internet connection.',
      versionLabel: v => `Version ${v} · Published by VER labs`,
      privacy: 'Privacy Policy',
      website: 'Official Website (samacheermaths.in)',
      disclaimer: 'Independent educational application by VER labs. Not affiliated with, endorsed by, or an official application of the Government of Tamil Nadu, the Tamil Nadu State Board, or SCERT Tamil Nadu.',
      publisher: '© 2026 VER labs · Independent learning app aligned with the Tamil Nadu State Board curriculum.',
      native: 'Install from this browser without a Play Store download.',
      android: 'Open the browser menu ⋮ and look for Install app or Add to Home screen. If the menu offers only a shortcut, it opens Samacheer Maths in your browser. If the option is missing, try opening this page directly in Chrome.',
      edge: 'In Microsoft Edge, open the menu and look for Apps or Add to phone. Menu options vary by device.',
      ios: 'In Safari, open Share and choose Add to Home Screen.',
      browser: 'In Chrome or Edge, look for Install in the address bar or browser menu. You can also use Samacheer Maths in this browser.',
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
      install: 'சமச்சீர் கணிதம் செயலியை நிறுவுக', about: 'சமச்சீர் கணிதம் பற்றி', close: 'மூடு',
      title: 'சமச்சீர் கணிதம் — 9 மற்றும் 10 ஆம் வகுப்புகள்',
      subtitle: 'சமச்சீர் கல்வி கணிதம் — 9 மற்றும் 10 ஆம் வகுப்புகள்',
      benefits: 'ஆங்கிலத்திலும் தமிழிலும் இலவசம். கணக்கு தேவையில்லை. ஏற்கெனவே பதிவிறக்கம் செய்த பாடங்கள் இந்தச் சாதனத்தில் இருக்கும் வரை இணையமின்றிப் படிக்கலாம்.',
      offlineAndroid: '9 மற்றும் 10 ஆம் வகுப்புகளின் அனைத்து அத்தியாயங்கள், படிப்படியான தீர்வுகள், கருத்துகள் மற்றும் படங்கள் முழுமையாக இணையமின்றி இயங்கும். விருப்பக் காணொளிப் பாடங்களுக்கு மட்டும் இணைய இணைப்பு தேவை.',
      versionLabel: v => `பதிப்பு ${v} · VER labs வெளியீடு`,
      privacy: 'தனியுரிமைக் கொள்கை',
      website: 'அதிகாரப்பூர்வ இணையதளம் (samacheermaths.in)',
      disclaimer: 'இது VER labs வெளியிடும் சுயாதீனக் கல்விச் செயலியாகும். தமிழ்நாடு அரசு, தமிழ்நாடு மாநிலப் பாடத்திட்ட வாரியம் அல்லது SCERT தமிழ்நாடு ஆகியவற்றின் அதிகாரப்பூர்வ செயலி அல்ல.',
      publisher: '© 2026 VER labs · தமிழ்நாடு மாநிலப் பாடத்திட்டத்தைப் பின்பற்றும் தனித்த கல்விச் செயலி.',
      native: 'Play Store இலிருந்து பதிவிறக்கம் செய்யாமல் இந்த உலாவியிலேயே நிறுவலாம்.',
      android: 'உலாவியின் ⋮ பட்டியலில் Install app அல்லது Add to Home screen என்பதைத் தேடுங்கள். குறுக்குவழி மட்டும் கிடைத்தால், அது சமச்சீர் கணிதம் தளத்தை உலாவியில் திறக்கும். அந்தத் தேர்வு இல்லாவிட்டால், இந்தப் பக்கத்தை Chrome உலாவியில் நேரடியாகத் திறக்கவும்.',
      edge: 'Microsoft Edge பட்டியலில் Apps அல்லது Add to phone என்பதைத் தேடுங்கள். சாதனத்தைப் பொறுத்துத் தேர்வுகள் மாறலாம்.',
      ios: 'Safari உலாவியில் Share பட்டியலில் உள்ள Add to Home Screen என்பதைத் தேர்ந்தெடுங்கள்.',
      browser: 'Chrome அல்லது Edge உலாவியின் முகவரிப் பட்டையிலோ பட்டியலிலோ Install என்பதைத் தேடுங்கள். இந்த உலாவியிலேயே சமச்சீர் கணிதம் தளத்தைப் பயன்படுத்தலாம்.',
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
      description: ta
        ? 'தமிழ்நாடு சமச்சீர் கல்வி கணிதம் — ஒன்பதாம் வகுப்பு கணிதம் மற்றும் பத்தாம் வகுப்பு கணிதம்: இலவச படிப்படியான பயிற்சி விடைகள், கருத்து விளக்கங்கள் மற்றும் படங்கள்.'
        : 'Free Samacheer Kalvi Maths for Classes 9 & 10 in English and Tamil medium. Step-by-step Class 9 and Class 10 Maths solutions, visual concepts and diagrams.',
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

  function browserHelp(t) {
    const agent = navigator.userAgent;
    if (/iPhone|iPad|iPod/i.test(agent)) return t.ios;
    if (/Android/i.test(agent)) return /EdgA/i.test(agent) ? t.edge : t.android;
    return t.browser;
  }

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
    const nativeApp = isNativeAndroid();
    const installed = isStandalone() || confirmed;
    // Update dedicated About triggers (always visible, separated from browser PWA install)
    for (const button of document.querySelectorAll('[data-triggle-about]')) {
      button.hidden = false;
      if (button.textContent !== t.about) button.textContent = t.about;
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-controls', dialog.id);
    }
    // Update browser PWA install triggers (hidden inside native Android app)
    for (const button of document.querySelectorAll('[data-triggle-install]:not([data-triggle-about])')) {
      if (nativeApp) {
        button.hidden = true;
        continue;
      }
      const title = installed ? t.about : t.install;
      if (button.textContent === title && button.hasAttribute('aria-controls')) continue;
      button.hidden = false;
      button.textContent = title;
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-controls', dialog.id);
    }
    updateGrade12Dialog();
    const title = installed || opener?.hasAttribute('data-triggle-about') ? t.about : t.install;
    const ver = appVersion();
    const state = [t, installed, nativeApp, title, outcome, prompt, navigator.onLine, ver];
    if (display?.every((value,index) => value === state[index])) return;
    display = state;
    get('triggleInstallClose').setAttribute('aria-label', t.close);
    get('triggleInstallTitle').textContent = title;
    get('triggleInstallSubtitle').textContent = t.subtitle;
    get('triggleInstallBenefits').textContent = t.benefits;
    get('triggleInstallPublisher').textContent = t.publisher;
    get('triggleInstallHelp').textContent = installed ? '' : prompt ? t.native : browserHelp(t);
    get('triggleInstallStatus').textContent = isStandalone() ? t.installed : confirmed ? t.confirmed : t[outcome] || '';
    install.hidden = installed || !prompt;
    install.textContent = t.install;
    const aboutVersion = get('triggleAboutVersion');
    const aboutOffline = get('triggleAboutOffline');
    const aboutPrivacy = get('triggleAboutPrivacy');
    const aboutWebsite = get('triggleAboutWebsite');
    const aboutDisclaimer = get('triggleAboutDisclaimer');
    if (aboutVersion) aboutVersion.textContent = t.versionLabel(ver);
    if (aboutOffline) aboutOffline.textContent = t.offlineAndroid;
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
    if (!prompt || isStandalone()) return;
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
    if (!button || dialog.open) return;
    opener = button;
    update();
    dialog.showModal();
  });
  dialog.addEventListener('close', () => {
    if (opener?.isConnected) opener.focus({preventScroll:true});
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
  let lastUpdateCheck = 0;
  let lastInteractionAt = 0;
  let idleTimer;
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
    if (isBusy()) {
      notifyPeerState();
      return;
    }
    let reg;
    try {
      reg = await worker.getRegistration('./service-worker.js');
    } catch {
      return;
    }
    if (!reg?.waiting) return;
    if (channel) {
      peerBusy.clear();
      try {
        channel.postMessage({type: 'ping', tabId});
      } catch {}
      await new Promise(resolve => setTimeout(resolve, 120));
      if (isBusy()) return;
      for (const busy of peerBusy.values()) {
        if (busy) return;
      }
    }
    reg.waiting?.postMessage({type: 'triggle-skip-waiting'});
  }

  function markInteraction() {
    lastInteractionAt = Date.now();
    clearTimeout(idleTimer);
    idleTimer = setTimeout(tryCoordinateActivation, INTERACTION_COOLDOWN_MS + 100);
  }
  for (const ev of ['pointerdown', 'keydown', 'input', 'change']) {
    document.addEventListener(ev, markInteraction, {capture: true, passive: true});
  }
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
      event.ports[0].postMessage({busy: isBusy(), version: currentVersion});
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
    if (!canReloadForUpdate()) return;
    reloading = true;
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
    if (!registration || !navigator.onLine) return;
    const now = Date.now();
    if (!force && now - lastUpdateCheck < 30000) return;
    lastUpdateCheck = now;
    registration.update().catch(() => {});
  }

  function register() {
    if (!navigator.onLine) {
      window.addEventListener('online', register, {once: true});
      return;
    }
    if (!registrationPromise) {
      lastUpdateCheck = Date.now();
      registrationPromise = worker.register('./service-worker.js', {updateViaCache: 'none'}).then(registration => {
        watchRegistration(registration);
        if (release) return worker.ready.then(() => release.saveOffline());
      }).catch(() => {
        registrationPromise = undefined;
      });
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      worker.getRegistration('./service-worker.js').then(reg => {
        checkForUpdates(reg);
        activateWaiting(reg);
      }).catch(() => {});
    }
  });
  window.addEventListener('online', () => {
    worker.getRegistration('./service-worker.js').then(reg => checkForUpdates(reg, true)).catch(() => {});
  });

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
