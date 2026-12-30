// Build only the verified game assets, never a live remote site.
import {createHash} from 'node:crypto';
import {readFileSync, writeFileSync, mkdirSync, rmSync, cpSync} from 'node:fs';
import {resolve, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const dest = resolve(root, 'www');
execFileSync(process.execPath, ['scripts/generate-precache.mjs', '--check'], {cwd: root});
const ctx = {self: {}};
vm.runInNewContext(readFileSync(resolve(root, 'sw-precache.js'), 'utf8'), ctx);
rmSync(dest, {recursive: true, force: true});
mkdirSync(dest, {recursive: true});
for (const {path, integrity} of ctx.self.WARP_PWA.assets) {
  if (path.startsWith('/') || path.includes('..') || path.includes('\\')) throw Error('Unsafe path: ' + path);
  const source = resolve(root, path), target = resolve(dest, path);
  const bytes = readFileSync(source);
  if ('sha256-' + createHash('sha256').update(bytes).digest('base64') !== integrity) {
    throw Error('Stale game asset: ' + path);
  }
  mkdirSync(dirname(target), {recursive: true});
  writeFileSync(target, bytes);
}
// The native app has its own update lifecycle. Include these for parity but
// js/pwa.js never registers the service worker inside Capacitor.
for (const path of ['sw.js', 'sw-precache.js']) cpSync(resolve(root, path), resolve(dest, path));
console.log('Bundled ' + ctx.self.WARP_PWA.assets.length + ' verified game assets for offline Android.');
