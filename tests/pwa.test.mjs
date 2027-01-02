import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const read = path => fs.readFileSync(new URL('../' + path, import.meta.url));
const scope = 'https://example.test/Warp-Drive/';
const prefix = 'warp-drive-pwa:' + scope + ':';

function worker({fail = '', online = true} = {}) {
  const handlers = new Map(), storage = new Map(), requested = [];
  let claimed = 0, skipped = 0, changed = '', failWrites = false;
  const open = async name => {
    if (!storage.has(name)) storage.set(name, new Map());
    const data = storage.get(name);
    return {
      match: async key => data.get(key)?.clone(),
      put: async (key, response) => { if (failWrites) throw new Error('Quota'); data.set(key, response.clone()); },
      delete: async key => data.delete(key)
    };
  };
  const context = vm.createContext({
    URL, Request, Response,
    caches: {open, keys: async () => [...storage.keys()], delete: async key => storage.delete(key)},
    fetch: async req => {
      requested.push(req);
      if (!online) throw new Error('offline');
      if (req.url.endsWith(fail) && fail) return new Response('missing', {status: 404});
      const data = changed && req.url.endsWith(changed) ? Buffer.from('different release') : read(new URL(req.url).pathname.slice(new URL(scope).pathname.length));
      if (req.integrity && req.integrity !== 'sha256-' + createHash('sha256').update(data).digest('base64')) throw new Error('Integrity mismatch');
      return new Response(data);
    },
    self: {registration: {scope}, clients: {claim: async () => claimed++},
      skipWaiting: async () => skipped++, addEventListener: (type, fn) => handlers.set(type, fn)},
    importScripts: path => vm.runInContext(read(path).toString(), context)
  });
  vm.runInContext(read('sw.js').toString(), context);
  const manifest = context.self.WARP_PWA;
  const name = prefix + manifest.release;
  async function lifecycle(type, extra = {}) {
    let pending;
    handlers.get(type)({...extra, waitUntil: promise => pending = promise});
    await pending;
  }
  function request(path, options = {}) {
    let result;
    handlers.get('fetch')({request: {url: new URL(path, scope).href, method: 'GET', ...options},
      respondWith: promise => result = promise});
    return result;
  }
  async function status(type = 'OFFLINE_STATUS') {
    let result;
    await lifecycle('message', {data: {type}, ports: [{postMessage: data => result = data}]});
    return result;
  }
  return {storage, open, name, manifest, lifecycle, request, status, requested,
    offline() {online = false;}, online() {online = true;}, changed(path) {changed = path;}, failWrites() {failWrites = true;},
    get claimed() {return claimed;}, get skipped() {return skipped;}};
}

test('manifest has portable scope, standalone mode, matching PNG icons and fresh precache', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.scope, './');
  assert.equal(manifest.id, './');
  assert.equal(manifest.display, 'standalone');
  for (const icon of manifest.icons) {
    const data = read(icon.src);
    assert.equal(data.subarray(1, 4).toString(), 'PNG');
    assert.equal(data.readUInt32BE(16) + 'x' + data.readUInt32BE(20), icon.sizes);
    assert.ok(!icon.src.startsWith('/'));
  }
  assert.ok(manifest.icons.some(icon => icon.purpose === 'maskable'));
  execFileSync(process.execPath, ['scripts/generate-precache.mjs', '--check'], {cwd: root});
});

test('install downloads and validates every core resource and waits before updating', async () => {
  const w = worker();
  await w.lifecycle('install');
  assert.equal(w.storage.get(w.name).size, w.manifest.assets.length);
  assert.equal(w.requested.length, w.manifest.assets.length);
  assert.ok(w.requested.every(req => req.cache === 'reload' && req.integrity.startsWith('sha256-')));
  assert.equal(w.skipped, 0);
  assert.equal((await w.status()).ready, true);
  await w.lifecycle('install');
  assert.equal(w.requested.length, w.manifest.assets.length);
});

test('failed download removes only the incomplete new cache and preserves previous version', async () => {
  const w = worker({fail: 'js/ships.js'});
  await w.open(prefix + 'previous');
  await assert.rejects(w.lifecycle('install'), /Incomplete offline download/);
  assert.deepEqual([...w.storage.keys()], [prefix + 'previous']);
});

test('activation cleans only this deployment’s previous version; claims clients', async () => {
  const w = worker();
  await w.lifecycle('install');
  await w.open(prefix + 'previous');
  await w.open('unrelated');
  await w.open('warp-drive-pwa:https://example.test/Other/:old');
  await w.lifecycle('activate');
  assert.equal(w.claimed, 1);
  assert.deepEqual([...w.storage.keys()].sort(),
    [w.name, 'unrelated', 'warp-drive-pwa:https://example.test/Other/:old'].sort());
});

test('offline launch, scripts, graphics and query strings stay available without network', async () => {
  const w = worker();
  await w.lifecycle('install');
  w.offline();
  assert.equal(await (await w.request('./?from=launcher')).text(), read('index.html').toString());
  assert.equal(await (await w.request('index.html')).text(), read('index.html').toString());
  assert.equal(await (await w.request('js/data.js?v=123')).text(), read('js/data.js').toString());
  assert.equal((await w.request('icons/icon-512.png')).status, 200);
  assert.equal(w.requested.length, w.manifest.assets.length);
  assert.equal(w.request('https://external.test/'), undefined);
  assert.equal(w.request('https://example.test/Other/index.html'), undefined);
  assert.equal(w.request('index.html', {method: 'POST'}), undefined);
  assert.equal(w.request('not-in-game.html'), undefined);
});

test('offline status detects missing files and explicit repair fetches only missing assets', async () => {
  const w = worker();
  await w.lifecycle('install');
  await (await w.open(w.name)).delete(scope + 'index.html');
  w.offline();
  assert.equal((await w.status()).ready, false);
  assert.equal((await w.request('./')).status, 503);
  assert.equal((await w.status('REPAIR_OFFLINE')).ready, false);
  w.online();
  const count = w.requested.length;
  assert.equal((await w.status('REPAIR_OFFLINE')).ready, true);
  assert.equal(w.requested.length, count + 1);
});

test('cache-miss fetch never mixes assets from a different release', async () => {
  const w = worker();
  await w.lifecycle('install');
  const cache = await w.open(w.name);
  const asset = 'js/ships.js';
  await cache.delete(scope + asset);
  w.changed(asset);
  const response = await w.request(asset);
  assert.equal(response.status, 503);
  assert.equal(await cache.match(scope + asset), undefined);
  assert.equal((await w.status()).ready, false);
  assert.ok(w.requested.at(-1).integrity.startsWith('sha256-'));
});

test('an online cache miss restores a verified asset for subsequent offline use', async () => {
  const w = worker();
  await w.lifecycle('install');
  const asset = 'js/ships.js';
  await (await w.open(w.name)).delete(scope + asset);
  const response = await w.request(asset + '?v=older');
  assert.equal(response.status, 200);
  assert.equal(await response.text(), read(asset).toString());
  assert.ok(w.requested.at(-1).integrity.startsWith('sha256-'));
  assert.equal((await w.status()).ready, true);
  w.offline();
  assert.equal(await (await w.request(asset)).text(), read(asset).toString());
});

test('storage quota failure does not block verified online assets or falsely report readiness', async () => {
  const w = worker();
  await w.lifecycle('install');
  const asset = 'js/ships.js';
  await (await w.open(w.name)).delete(scope + asset);
  w.failWrites();
  const response = await w.request(asset);
  assert.equal(response.status, 200);
  assert.equal(await response.text(), read(asset).toString());
  assert.equal((await w.status()).ready, false);
});

test('only an explicit update request skips waiting', async () => {
  const w = worker();
  await w.lifecycle('install');
  await w.lifecycle('message', {data: {type: 'OTHER'}, ports: []});
  assert.equal(w.skipped, 0);
  await w.lifecycle('message', {data: {type: 'SKIP_WAITING'}, ports: []});
  assert.equal(w.skipped, 1);
});

function ui({secure = true, supported = true, userAgent = 'Android Mobile'} = {}) {
  const nodes = new Map(), events = new Map(), serviceEvents = new Map(), saves = [];
  const messages = [], stateEvents = new Map();
  let registrationArgs, reloads = 0, opened = 0;
  const statusWorker = {
    state: 'activated',
    addEventListener: (type, fn) => stateEvents.set(type, fn),
    postMessage: (data, ports) => {
      messages.push(data.type);
      if (ports) ports[0].postMessage({ready: true, release: 'test'});
    }
  };
  const registration = {
    active: statusWorker, waiting: null, installing: null,
    update: async () => {},
    addEventListener: (type, fn) => stateEvents.set(type, fn)
  };
  const sw = {
    controller: statusWorker,
    register: async (...args) => {registrationArgs = args; return registration;},
    ready: Promise.resolve(registration),
    addEventListener: (type, fn) => serviceEvents.set(type, fn)
  };
  const context = vm.createContext({
    document: {getElementById: id => {
      if (!nodes.has(id)) nodes.set(id, {textContent: '', dataset: {}, hidden: true, disabled: false,
        handlers: new Map(), scrollIntoView() {},
        addEventListener(type, fn) {this.handlers.set(type, fn);}});
      return nodes.get(id);
    }},
    navigator: {userAgent, onLine: true, serviceWorker: supported ? sw : undefined},
    isSecureContext: secure, matchMedia: () => ({matches: false}),
    addEventListener: (type, fn) => events.set(type, fn),
    MessageChannel: class {
      constructor() {
        this.port1 = {close(){}};
        this.port2 = {postMessage: data => this.port1.onmessage({data})};
      }
    },
    setTimeout, clearTimeout, location: {reload: () => reloads++},
    openSettings: () => opened++, setMobilePanel: () => {},
    saveProgress: () => saves.push('progress'), saveMeta: () => saves.push('meta'),
    saveShipCfg: () => saves.push('ship'), saveSettings: () => saves.push('settings')
  });
  context.window = context;
  vm.runInContext(read('js/pwa.js').toString(), context);
  const flush = () => new Promise(resolve => setImmediate(resolve));
  return {nodes, events, serviceEvents, registration, statusWorker, stateEvents, messages, saves, context, flush,
    click: id => nodes.get(id).handlers.get('click')(),
    get reloads(){return reloads;}, get opened(){return opened;}, get registrationArgs(){return registrationArgs;}};
}
test('settings supports unsupported browsers, file mode, and mobile menu navigation', async () => {
  const u = ui({secure: false, supported: false});
  await u.flush();
  assert.match(u.nodes.get('pwaStatus').textContent, /HTTPS/);
  await u.click('btnPwaInstall');
  assert.equal(u.nodes.get('pwaHelp').hidden, false);
  assert.match(u.nodes.get('pwaHelp').textContent, /hosted HTTPS/);
  u.click('menuPwa');
  assert.equal(u.opened, 1);
});
test('settings verifies cache, captures install prompt and tracks connectivity', async () => {
  const u = ui();
  await u.flush();
  assert.equal(u.registrationArgs[0], './sw.js');
  assert.equal(u.registrationArgs[1].updateViaCache, 'none');
  assert.match(u.nodes.get('pwaStatus').textContent, /Offline ready/);
  let prevented = false, prompted = false;
  u.events.get('beforeinstallprompt')({preventDefault(){prevented = true;},
    prompt: async () => {prompted = true;}, userChoice: Promise.resolve({outcome: 'accepted'})});
  assert.ok(prevented);
  assert.equal(u.nodes.get('btnPwaInstall').textContent, 'Install Warp Drive');
  await u.click('btnPwaInstall');
  assert.ok(prompted);
  assert.equal(u.nodes.get('btnPwaInstall').disabled, true);
  u.context.navigator.onLine = false;
  u.events.get('offline')();
  assert.match(u.nodes.get('pwaStatus').textContent, /Offline ready · Offline/);
  await u.click('btnPwaCheck');
  assert.equal(u.messages.at(-1), 'OFFLINE_STATUS');
});
test('update UI saves existing game data and reloads only upon requested activation', async () => {
  const u = ui();
  await u.flush();
  assert.equal(u.nodes.get('btnPwaUpdate').hidden, true);
  u.serviceEvents.get('controllerchange')();
  assert.equal(u.reloads, 0);
  u.registration.waiting = u.statusWorker;
  u.registration.installing = u.statusWorker;
  u.stateEvents.get('updatefound')();
  u.statusWorker.state = 'installed';
  u.stateEvents.get('statechange')();
  await u.flush();
  assert.equal(u.nodes.get('btnPwaUpdate').hidden, false);
  u.click('btnPwaUpdate');
  assert.deepEqual(u.saves, ['progress', 'meta', 'ship', 'settings']);
  assert.equal(u.messages.at(-1), 'SKIP_WAITING');
  assert.equal(u.reloads, 0);
  u.serviceEvents.get('controllerchange')();
  assert.equal(u.reloads, 1);
});
