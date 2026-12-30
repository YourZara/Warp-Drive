/* Progressive enhancement: ordinary pages and file:// keep working. */
(() => {
  const $ = id => document.getElementById(id);
  const status = $('pwaStatus'), install = $('btnPwaInstall'), check = $('btnPwaCheck');
  const update = $('btnPwaUpdate'), help = $('pwaHelp');
  if (!status || !install || !check || !update || !help) return;

  $('menuPwa')?.addEventListener('click', () => {
    setMobilePanel(null);
    openSettings();
    $('pwaSection')?.scrollIntoView({block: 'start'});
  });
  if (window.Capacitor?.isNativePlatform?.()) {
    status.textContent = 'Offline ready · Android app';
    status.dataset.state = 'ready';
    install.hidden = check.hidden = update.hidden = true;
    help.hidden = false;
    help.textContent = 'All game files are bundled inside this app. No download or internet is needed. Install a newer APK to update; export your saves before uninstalling.';
    return;
  }
  const sw = navigator.serviceWorker;
  const supported = !!sw && window.isSecureContext === true;
  let registration, deferredPrompt, offlineReady = false, applying = false;
  let installed = navigator.standalone === true ||
    !!window.matchMedia?.('(display-mode: standalone)').matches;
  let statusRequest = 0;

  function setStatus(text, state = '') {
    status.textContent = text;
    status.dataset.state = state;
  }
  function controls() {
    install.textContent = installed ? 'App installed' : deferredPrompt ? 'Install Warp Drive' : 'How to install';
    install.disabled = installed;
    check.disabled = !supported;
    update.hidden = !registration?.waiting || applying;
  }
  function showStatus() {
    if (!supported) {
      setStatus('Offline installation needs HTTPS or localhost. The regular game still works.', 'error');
    } else if (applying) {
      setStatus('Applying update…');
    } else if (offlineReady) {
      setStatus('Offline ready · ' + (navigator.onLine === false ? 'Offline' : 'Online') +
        (registration?.waiting ? ' · Update available' : ''), 'ready');
    } else {
      setStatus(navigator.onLine === false ? 'Offline files not confirmed. Connect to finish setup.' :
        'Preparing offline files… Keep this page open.');
    }
    controls();
  }
  function installHelp() {
    help.hidden = false;
    help.textContent = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
      ? 'On iPhone or iPad, open in Safari, tap Share, then Add to Home Screen.'
      : 'Open this HTTPS page in your browser. On Android use the browser menu → Install app or Add to Home screen. On desktop use the install icon or the browser menu. If it is unavailable, wait for offline setup to finish.';
    if (!supported) help.textContent = 'Open a hosted HTTPS version of Warp Drive in your browser to install it. Local files can be played directly but cannot register an offline app.';
  }
  install.addEventListener('click', async () => {
    if (!deferredPrompt) { installHelp(); return; }
    const prompt = deferredPrompt;
    deferredPrompt = null;
    controls();
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === 'accepted') { installed = true; help.hidden = true; }
    } catch { installHelp(); }
    controls();
  });
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredPrompt = event;
    controls();
  });
  window.addEventListener('appinstalled', () => {
    installed = true;
    deferredPrompt = null;
    help.hidden = true;
    controls();
  });

  async function refreshStatus(repair = false) {
    const request = ++statusRequest;
    const worker = sw?.controller || registration?.active;
    if (!worker || typeof MessageChannel === 'undefined') { showStatus(); return; }
    try {
      const result = await new Promise((resolve, reject) => {
        const channel = new MessageChannel();
        const timeout = setTimeout(() => { channel.port1.close(); reject(new Error('timeout')); }, repair ? 30000 : 4000);
        channel.port1.onmessage = event => {
          clearTimeout(timeout);
          channel.port1.close();
          resolve(event.data);
        };
        worker.postMessage({type: repair ? 'REPAIR_OFFLINE' : 'OFFLINE_STATUS'}, [channel.port2]);
      });
      if (request !== statusRequest) return;
      offlineReady = result?.ready === true;
      showStatus();
      if (!offlineReady) setStatus('Offline files incomplete. Reconnect and check offline status to retry.', 'error');
    } catch {
      if (request !== statusRequest) return;
      offlineReady = false;
      showStatus();
      setStatus('Could not verify offline files. Check again when connected.', 'error');
    }
  }

  function watch(reg) {
    registration = reg;
    const observe = worker => {
      if (!worker) return;
      worker.addEventListener('statechange', () => {
        if (worker.state === 'installed' || worker.state === 'activated') {
          showStatus();
          refreshStatus();
        } else if (worker.state === 'redundant' && !offlineReady) {
          setStatus('Offline download failed. Check again when connected.', 'error');
        }
      });
    };
    observe(reg.installing);
    reg.addEventListener('updatefound', () => observe(reg.installing));
    showStatus();
    refreshStatus();
  }

  async function connect() {
    if (!supported) return;
    try {
      if (!registration) {
        watch(await sw.register('./sw.js', {scope: './', updateViaCache: 'none'}));
        sw.ready.then(reg => { registration = reg; refreshStatus(); });
      } else {
        await refreshStatus(navigator.onLine !== false);
        if (navigator.onLine !== false) await registration.update();
        await refreshStatus();
      }
    } catch {
      setStatus(offlineReady ? 'Offline ready · update check failed' :
        'Offline setup failed. Connect and check again.', offlineReady ? 'ready' : 'error');
      controls();
    }
  }

  check.addEventListener('click', connect);
  update.addEventListener('click', () => {
    if (!registration?.waiting || applying) return;
    // Use existing save keys; no automatic reload during an active flight.
    saveProgress(); saveMeta(); saveShipCfg(); saveSettings();
    applying = true;
    showStatus();
    registration.waiting.postMessage({type: 'SKIP_WAITING'});
  });
  window.addEventListener('online', () => { showStatus(); refreshStatus(); });
  window.addEventListener('offline', showStatus);
  if (supported) {
    sw.addEventListener('controllerchange', () => {
      if (applying) window.location.reload();
      else refreshStatus();
    });
    connect();
  }
  showStatus();
})();
