import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = name => fs.readFileSync(new URL('../' + name, import.meta.url));
test('Android bundle contains exact locally shipped game and no remote app server', () => {
  execFileSync(process.execPath, ['scripts/prepare-android.mjs'], {cwd: root});
  const ctx = {self: {}};
  vm.runInNewContext(read('sw-precache.js').toString(), ctx);
  const manifest = ctx.self.WARP_PWA;
  for (const {path, integrity} of manifest.assets) {
    assert.equal('sha256-' + createHash('sha256').update(read('www/' + path)).digest('base64'), integrity);
  }
  const config = JSON.parse(read('capacitor.config.json'));
  assert.equal(config.appId, 'com.myzara.warpdrive');
  assert.equal(config.webDir, 'www');
  assert.ok(!config.server.url);
  assert.equal(config.server.cleartext, false);
  assert.equal(config.android.allowMixedContent, false);
  assert.equal(config.android.webContentsDebuggingEnabled, false);
});
function nativeUI({native = true, saved = true} = {}) {
  const nodes = new Map(), exports = [], messages = [];
  let registrations = 0, haptics = 0, swRegistrations = 0;
  const context = {
    document: {getElementById(id) {
      if (!nodes.has(id)) nodes.set(id, {hidden:false, textContent:'', dataset:{}, listeners:new Map(),
        addEventListener(event, cb) {this.listeners.set(event, cb);}});
      return nodes.get(id);
    }},
    Capacitor: {isNativePlatform: () => native, registerPlugin(name) {
      registrations++;
      assert.equal(name, 'WarpDevice');
      return {haptic: async () => {haptics++;},
        exportFile: async data => {exports.push(data); return {saved};}};
    }},
    navigator: {serviceWorker: {register() {swRegistrations++;}}},
    isSecureContext: true,
    canvas: {toDataURL: () => 'data:image/png;base64,abcd'},
    G:{systemId:'sol'}, buildSaveObject: () => ({system:'sol'}),
    toast: message => messages.push(message),
  };
  context.window = context;
  return {context, nodes, exports, messages,
    run(name) {vm.runInNewContext(read(name).toString(), context);},
    get registrations(){return registrations;}, get haptics(){return haptics;},
    get swRegistrations(){return swRegistrations;},
    flush: () => new Promise(resolve => setImmediate(resolve))};
}
test('native offline status does not register a service worker or offer browser install', () => {
  const u = nativeUI();
  u.run('js/pwa.js');
  assert.equal(u.swRegistrations, 0);
  assert.match(u.nodes.get('pwaStatus').textContent, /Offline ready.*Android app/);
  for (const id of ['btnPwaInstall','btnPwaCheck','btnPwaUpdate']) assert.equal(u.nodes.get(id).hidden, true);
});
test('native bridge haptics and backup/screenshot export use explicit local file requests', async () => {
  const u = nativeUI();
  u.run('js/native.js');
  assert.equal(u.registrations, 1);
  u.nodes.get('mcWarp').listeners.get('pointerdown')();
  u.nodes.get('mcBrake').listeners.get('pointerdown')();
  assert.equal(u.haptics, 2);
  u.nodes.get('btnExportSave').onclick();
  u.nodes.get('btnExportSave').onclick(); // ignores overlapping picker
  await u.flush();
  assert.equal(u.exports.length, 1);
  assert.equal(u.exports[0].mime, 'application/json');
  assert.deepEqual(JSON.parse(u.exports[0].data), {system:'sol'});
  assert.match(u.exports[0].name, /^warp-drive-save-.*\.json$/);
  assert.equal(u.messages[0], 'Save exported');
  u.nodes.get('btnShot').onclick();
  await u.flush();
  assert.equal(u.exports[1].mime, 'image/png');
  assert.equal(u.exports[1].data, 'abcd');
});
test('cancelled export is not marked saved, and web users never initialize the native bridge', async () => {
  const u = nativeUI({saved:false});
  u.run('js/native.js');
  u.nodes.get('btnExportSave').onclick();
  await u.flush();
  assert.equal(u.messages.length, 0);
  const browser = nativeUI({native:false});
  browser.run('js/native.js');
  assert.equal(browser.registrations, 0);
});
