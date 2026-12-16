// Appended to the revision and Class 12 bundles. Keep the original registration scopes.
;(() => {
  const worker = navigator.serviceWorker;
  if (!worker || !document.documentElement.dataset.release) return;
  const revision = !!document.querySelector('#sheet');
  const script = new URL(/* FRESH_SCRIPT */ '', location.href).href;
  let controlled = worker.controller?.scriptURL === script;
  let registration, checking, pending, reloading, timer, lastCheck = 0, interaction = 0;
  const busy = () => {
    if (document.querySelector('dialog[open],input:focus,textarea:focus,select:focus,[contenteditable=true]:focus')) return true;
    if (Date.now() - interaction < 3000) return true;
    if (revision) return !!document.querySelector('.modes button:nth-child(2)[aria-pressed=true],article [aria-expanded=true]');
    const route = document.querySelector('main')?.dataset.route || location.hash.slice(1);
    // Only mounted selection grids are safe. Never infer a lesson's state
    // from WindowClient.url, which can lag behind hash navigation.
    if (/^(examples-\d+|ex-.+)$/.test(route) && document.querySelector('main .jade-grid')) return false;
    return !!route && !/^(home|chapter-\d+)$/.test(route);
  };
  function resume() {
    if (busy() || !navigator.onLine || reloading) return;
    if (pending) {
      try {
        const key = 'fresh.reload.' + script;
        const now = Date.now();
        const delay = 15000 - (now - Number(sessionStorage.getItem(key)));
        if (delay > 0) { schedule(Math.min(delay, 15000)); return; }
        sessionStorage.setItem(key, String(now));
      } catch {}
      reloading = true;
      window.Jade?.rememberGrid?.();
      location.reload();
    } else {
      const waiting = registration?.waiting;
      if (!waiting) return;
      waiting.postMessage({type: 'triggle-skip-waiting'});
      // A peer may close while blocking this update. Retry the local
      // handshake without downloading the worker again.
      if (!document.hidden) schedule(15000);
    }
  }
  function schedule(delay = 3100) {
    clearTimeout(timer);
    timer = setTimeout(resume, delay);
  }
  for (const name of ['pointerdown', 'keydown', 'input', 'change']) {
    addEventListener(name, () => { interaction = Date.now(); schedule(); }, {capture:true, passive:true});
  }
  for (const name of ['hashchange', 'focusout', 'close', 'toggle']) {
    addEventListener(name, () => schedule(), true);
  }
  worker.addEventListener('message', event => {
    if (event.data?.type === 'triggle-update-ready' && event.source?.scriptURL === script) {
      event.ports[0]?.postMessage({busy: busy(), fresh:true});
    }
  });
  worker.addEventListener('controllerchange', () => {
    if (worker.controller?.scriptURL !== script) return;
    if (controlled) { pending = true; resume(); }
    controlled = true;
  });
  async function check(force = false) {
    if (checking || !navigator.onLine) return;
    resume();
    if (!force && Date.now() - lastCheck < 30000) return;
    checking = true;
    lastCheck = Date.now();
    try {
      if (!registration) {
        const existing = controlled && await worker.getRegistration(script);
        registration = existing?.active?.scriptURL === script && existing.updateViaCache === 'none'
          ? existing : await worker.register(script, {updateViaCache:'none'});
        registration.addEventListener('updatefound', () => {
          const candidate = registration.installing;
          candidate?.addEventListener('statechange', () => {
            if (candidate.state === 'installed') resume();
          });
        });
        if (existing === registration && !registration.installing) await registration.update();
      } else if (!registration.installing) await registration.update();
      resume();
    } catch { /* An installed reader remains usable offline. */ }
    finally { checking = false; }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  addEventListener('online', () => check(true));
  addEventListener('pageshow', event => { if (event.persisted) check(true); });
  // Installed windows can stay open for days without another navigation.
  setInterval(() => { if (!document.hidden) check(); }, 5 * 60 * 1000);
  check();
})();
