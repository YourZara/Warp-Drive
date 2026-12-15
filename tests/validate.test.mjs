import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');

function loadContext() {
  const ctx = { Math, console };
  vm.createContext(ctx);
  vm.runInContext(
    read('js/data.js') +
      '\nthis.SYSTEMS=SYSTEMS; this._hashSeed=_hashSeed; this._rand=_rand; this.DEG=DEG;',
    ctx
  );
  vm.runInContext(
    read('js/state.js') +
      '\nthis.G=G; this.updatePositions=updatePositions; this.loadSystem=loadSystem; this.TAU=TAU;' +
      ' this.manualWarpRemainingLy=manualWarpRemainingLy; this.fmtLy=fmtLy;' +
      ' this.isSystemCharted=isSystemCharted; this.discoveredInSystem=discoveredInSystem;',
    ctx
  );
  vm.runInContext(read('js/sites.js') + '\nthis.SITES=SITES;', ctx);
  vm.runInContext(
    read('js/ships.js') + '\nthis.SHIP_MODELS=SHIP_MODELS; this.SHIP_ORDER=SHIP_ORDER;',
    ctx
  );
  return ctx;
}

test('catalogue and ship data are internally consistent', () => {
  const ctx = loadContext();
  const { SYSTEMS, SITES, SHIP_MODELS, SHIP_ORDER } = ctx;

  assert.equal(SYSTEMS.length, 38, 'expected 38 star systems');
  assert.equal(SITES.length, 14, 'expected 14 major galactic sites');

  const all = [...SYSTEMS, ...SITES];
  const ids = all.map(s => s.id);
  assert.equal(new Set(ids).size, ids.length, 'destination ids must be unique');

  const worlds = all.flatMap(s => s.planets.map(p => `${s.id}:${p.name}`));
  assert.equal(new Set(worlds).size, worlds.length, 'world keys must be unique');
  const worldNames = all.flatMap(s => s.planets.map(p => p.name));
  assert.equal(new Set(worldNames).size, worldNames.length, 'world names must be unique across destinations');

  assert.equal(
    SYSTEMS.reduce((n, s) => n + s.planets.length, 0),
    111,
    'expected 111 worlds across star systems'
  );
  assert.equal(
    SITES.reduce((n, s) => n + s.planets.length, 0),
    39,
    'expected 39 features across major sites'
  );

  const requiredPlanetFields = [
    'name', 'type', 'color', 'dark', 'orbit', 'r', 'au', 'yrs',
    'spin', 'tilt', 'dia', 'period', 'day', 'moons', 'temp', 'desc',
  ];
  // new scenery generators must produce render data for the galaxy / planetary kinds
  for (const site of SITES) {
    if (site.siteKind === 'galaxy') {
      assert.ok(site.galaxyParticles && site.galaxyParticles.length > 500,
        `${site.id}: galaxy particles missing`);
    }
    if (site.siteKind === 'planetary') {
      assert.ok(site.gasClouds && site.gasClouds.length >= 20,
        `${site.id}: planetary nebula gas clouds missing`);
    }
  }

  for (const sys of all) {
    assert.ok(sys.stars.length > 0, `${sys.id}: must have at least one star`);
    assert.ok(
      sys.planets.some(p => p.name === sys.habitable),
      `${sys.id}: habitable world ${sys.habitable} must exist`
    );
    for (const p of sys.planets) {
      for (const field of requiredPlanetFields) {
        assert.notEqual(p[field], undefined, `${sys.id}/${p.name}: missing ${field}`);
      }
      assert.ok(
        p.parent === undefined || (p.parent >= -1 && p.parent < sys.stars.length),
        `${sys.id}/${p.name}: invalid parent star index ${p.parent}`
      );
    }
  }

  for (const [id, model] of Object.entries(SHIP_MODELS)) {
    for (const face of model.faces) {
      for (const idx of face.slice(0, 3)) {
        assert.ok(
          Number.isInteger(idx) && idx >= 0 && idx < model.verts.length,
          `${id}: face index ${idx} out of range`
        );
      }
    }
    for (const key of ['nose', 'tail', 'flame']) {
      assert.ok(
        model[key] >= 0 && model[key] < model.verts.length,
        `${id}: marker ${key} out of range`
      );
    }
    for (const idx of model.engines || []) {
      assert.ok(idx >= 0 && idx < model.verts.length, `${id}: engine index ${idx} out of range`);
    }
  }
  assert.equal(SHIP_ORDER.length, Object.keys(SHIP_MODELS).length);
  for (const id of SHIP_ORDER) assert.ok(SHIP_MODELS[id], `SHIP_ORDER references missing model ${id}`);
});

test('HTML ids are unique and all JS-referenced ids exist', () => {
  const html = read('index.html');
  const jsDir = path.join(root, 'js');
  const js = fs
    .readdirSync(jsDir)
    .filter(f => f.endsWith('.js'))
    .map(f => read(path.join('js', f)))
    .join('\n');

  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  const idSet = new Set(ids);
  assert.equal(idSet.size, ids.length, 'duplicate HTML ids found');

  const refs = new Set(
    [...js.matchAll(/\$\('([^']+)'\)|getElementById\('([^']+)'\)/g)].map(m => m[1] || m[2])
  );
  for (const ref of refs) assert.ok(idSet.has(ref), `JS references missing HTML id: ${ref}`);
});

test('orbiting stars keep their positions while simulation time is paused', () => {
  const ctx = loadContext();
  const alpha = ctx.SYSTEMS.find(s => s.id === 'alpha');
  ctx.G.system = alpha;

  ctx.updatePositions(0, 0);
  const orbiting = alpha.stars.filter(s => s.orbitR > 0);
  assert.ok(orbiting.length > 0, 'Alpha Centauri should have orbiting companion stars');
  for (const s of orbiting) {
    assert.ok(Math.hypot(s.x, s.y, s.z) > 1, `${s.name} collapsed to origin at dtSim=0`);
  }

  const before = orbiting.map(s => ({ x: s.x, y: s.y, z: s.z, angle: s.angle }));
  ctx.updatePositions(0, 0);
  orbiting.forEach((s, i) => {
    assert.equal(s.x, before[i].x);
    assert.equal(s.y, before[i].y);
    assert.equal(s.z, before[i].z);
    assert.equal(s.angle, before[i].angle);
  });

  ctx.updatePositions(2, 2);
  for (const s of orbiting) assert.notEqual(s.angle, before[orbiting.indexOf(s)].angle);
});

test('manual-warp remaining distance shrinks with progress and never grows while held', () => {
  const ctx = loadContext();
  const { manualWarpRemainingLy, fmtLy } = ctx;
  const start = manualWarpRemainingLy(1344, 0);
  const half = manualWarpRemainingLy(1344, 0.5);
  const almost = manualWarpRemainingLy(1344, 0.99);
  assert.ok(start > half && half > almost, 'remaining distance should decrease as pct rises');
  assert.ok(Math.abs(half - manualWarpRemainingLy(1344, 0.5)) < 1e-9,
    'same pct must yield same remaining distance (paused progress does not regress)');
  assert.equal(manualWarpRemainingLy(1344, 1.5), 0);
  assert.equal(manualWarpRemainingLy(1344, -0.5), 1344);
  assert.equal(fmtLy(444), '444 ly');
  assert.equal(fmtLy(1344), '1.3k ly');
  assert.equal(fmtLy(26000), '26k ly');
});

test('system charting helpers track discovered worlds', () => {
  const ctx = loadContext();
  const { G, SYSTEMS, isSystemCharted, discoveredInSystem } = ctx;
  const sol = SYSTEMS.find(s => s.id === 'sol');
  G.discovered = new Set();
  assert.equal(discoveredInSystem(sol), 0);
  assert.equal(isSystemCharted(sol), false);
  sol.planets.forEach(p => G.discovered.add(`${sol.id}:${p.name}`));
  assert.equal(discoveredInSystem(sol), sol.planets.length);
  assert.equal(isSystemCharted(sol), true);
  assert.equal(isSystemCharted({ id: 'empty', planets: [] }), false);
});

test('loadSystem clears stale manual warp state', () => {
  const ctx = loadContext();
  ctx.G.manualWarp = { id: 'orion', name: 'Orion Nebula', ly: 1344, pct: 0.5, t0: 0, maxWarp: 9.9 };
  ctx.loadSystem('sol');
  assert.equal(ctx.G.manualWarp, null);
  assert.equal(ctx.G.mode, 'system');
  assert.equal(ctx.G.travel, null);
});
