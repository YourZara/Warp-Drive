// Verify the actual APK contains every game asset byte-for-byte.
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const apk = resolve(root, process.argv[2] || 'android/app/build/outputs/apk/debug/app-debug.apk');
const ctx = {self: {}};
vm.runInNewContext(readFileSync(resolve(root, 'sw-precache.js'), 'utf8'), ctx);
const entries = execFileSync('unzip', ['-Z1', apk], {encoding:'utf8'}).trim().split('\n');
assert.ok(entries.includes('AndroidManifest.xml') && entries.includes('classes.dex'));
for (const {path, integrity} of ctx.self.WARP_PWA.assets) {
  const bytes = execFileSync('unzip', ['-p', apk, 'assets/public/' + path], {maxBuffer: 16 * 1024 * 1024});
  assert.equal('sha256-' + createHash('sha256').update(bytes).digest('base64'), integrity, path);
}
const config = JSON.parse(execFileSync('unzip', ['-p', apk, 'assets/capacitor.config.json'], {encoding:'utf8'}));
assert.equal(config.appId, 'com.myzara.warpdrive');
assert.ok(!config.server?.url, 'APK must not load a hosted game');
console.log('Verified APK: ' + ctx.self.WARP_PWA.assets.length + ' offline assets match source.');
console.log('SHA256: ' + createHash('sha256').update(readFileSync(apk)).digest('hex'));
