/* Versioned, scope-isolated offline game shell. */
importScripts('./sw-precache.js');
const {release, assets} = self.WARP_PWA;
const scope = new URL(self.registration.scope);
const prefix = 'warp-drive-pwa:' + scope.href + ':';
const cacheName = prefix + release;
const urlFor = path => new URL(path, scope).href;
const shell = urlFor('index.html');
const urls = new Map(assets.map(asset => [urlFor(asset.path), asset.integrity]));

async function cacheReady(cache) {
  return (await Promise.all([...urls.keys()].map(url => cache.match(url)))).every(Boolean);
}

async function downloadMissing(cache) {
  // Integrity validation prevents mixing incompatible files during a deploy.
  const downloads = await Promise.allSettled(assets.map(async ({path, integrity}) => {
    const url = urlFor(path);
    if (await cache.match(url)) return;
    const response = await fetch(new Request(url, {
      cache: 'reload', credentials: 'same-origin', mode: 'same-origin', integrity
    }));
    if (!response.ok) throw new Error('Offline download failed: ' + path);
    await cache.put(url, response);
  }));
  if (downloads.some(result => result.status === 'rejected')) {
    throw new Error('Incomplete offline download. Existing release retained.');
  }
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    try { await downloadMissing(cache); }
    catch (error) { await caches.delete(cacheName); throw error; }
    // First install activates automatically; updates wait for user approval.
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await Promise.all((await caches.keys()).filter(name =>
      name.startsWith(prefix) && name !== cacheName).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  url.search = '';
  url.hash = '';
  const key = url.href === scope.href ? shell : url.href;
  if (!urls.has(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(key);
    if (cached) return cached;
    try {
      // A missing file may be requested after a newer release was deployed.
      // Never mix unverified network bytes with this release's cached shell.
      const response = await fetch(new Request(key, {
        cache: 'reload', credentials: 'same-origin', mode: 'same-origin', integrity: urls.get(key)
      }));
      if (!response.ok) throw new Error('Offline asset unavailable');
      // A cache write can fail (for example quota); still serve verified bytes online.
      try { await cache.put(key, response.clone()); } catch {}
      return response;
    } catch {
      return new Response('Offline files unavailable or version changed. Reconnect and reload to check for an update.', {
        status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}
      });
    }
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') {
    event.waitUntil(self.skipWaiting());
  } else if (['OFFLINE_STATUS', 'REPAIR_OFFLINE'].includes(event.data?.type) && event.ports[0]) {
    const port = event.ports[0];
    event.waitUntil((async () => {
      const cache = await caches.open(cacheName);
      if (event.data.type === 'REPAIR_OFFLINE') await downloadMissing(cache);
      const ready = await cacheReady(cache);
      port.postMessage({ready, release});
    })().catch(() => port.postMessage({ready: false, release})));
  }
});
