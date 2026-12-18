import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');

function loadContext() {
  const store = new Map();
  const ctx = {
    Math,
    console,
    localStorage: {
      getItem: k => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: k => store.delete(k),
    },
  };
  ctx._store = store;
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
      ' this.isSystemCharted=isSystemCharted; this.discoveredInSystem=discoveredInSystem;' +
      ' this.buildSaveObject=buildSaveObject; this.validateSaveObject=validateSaveObject;' +
      ' this.applySaveToLocalStorage=applySaveToLocalStorage;' +
      ' this.loadProgress=loadProgress; this.loadMeta=loadMeta; this.loadShipCfg=loadShipCfg; this.loadSettings=loadSettings;' +
      ' this.isTouchUI=isTouchUI; this.setTouchUI=setTouchUI;',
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

  assert.equal(SYSTEMS.length, 162, 'expected 162 star systems');
  assert.equal(SITES.length, 72, 'expected 72 major galactic sites');

  const all = [...SYSTEMS, ...SITES];
  assert.equal(all.length, 234, 'expected 234 destinations');
  const ids = all.map(s => s.id);
  assert.equal(new Set(ids).size, ids.length, 'destination ids must be unique');

  const worlds = all.flatMap(s => s.planets.map(p => `${s.id}:${p.name}`));
  assert.equal(new Set(worlds).size, worlds.length, 'world keys must be unique');
  const worldNames = all.flatMap(s => s.planets.map(p => p.name));
  assert.equal(new Set(worldNames).size, worldNames.length, 'world names must be unique across destinations');

  assert.equal(
    SYSTEMS.reduce((n, s) => n + s.planets.length, 0),
    391,
    'expected 391 worlds across star systems'
  );
  assert.equal(
    SITES.reduce((n, s) => n + s.planets.length, 0),
    213,
    'expected 213 features across major sites'
  );

  const requiredPlanetFields = [
    'name', 'type', 'color', 'dark', 'orbit', 'r', 'au', 'yrs',
    'spin', 'tilt', 'dia', 'period', 'day', 'moons', 'temp', 'desc',
  ];
  const pulsarSystem = SYSTEMS.find(s => s.id === 'psr1257');
  assert.ok(pulsarSystem && pulsarSystem.stars.some(s => s.pulsar),
    'PSR B1257+12 should host a pulsar star for lighthouse-beam rendering');
  assert.equal(pulsarSystem.planets.length, 3, 'pulsar system should have three planets');
  const diamondPulsar = SYSTEMS.find(s => s.id === 'psr1719');
  assert.ok(diamondPulsar && diamondPulsar.stars.some(s => s.pulsar),
    'PSR J1719-1438 should host a pulsar star');
  assert.equal(diamondPulsar.planets[0].period, '2.17 hours', 'diamond planet should keep its 2.17-hour year');

  // debris belts should generate drifting asteroid particles
  const sol = SYSTEMS.find(s => s.id === 'sol');
  assert.ok(sol.asteroids && sol.asteroids.length > 100, 'Sol should render an asteroid belt');
  for (const id of ['eridani', 'vega', 'fomalhaut', 'betapic', '51eri']) {
    assert.ok(SYSTEMS.find(s => s.id === id).asteroids.length > 50, `${id} should render a debris belt`);
  }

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
  const m87 = SITES.find(s => s.id === 'm87');
  assert.ok(m87 && m87.elliptical && m87.galaxyParticles.length === 1500,
    'M87 should render a 1,500-particle elliptical galaxy');
  assert.ok(m87.stars.some(s => s.blackHole) && m87.diskParticles.length > 500,
    'M87* should render a black hole with an accretion disk');

  // wave 7: active galaxy, ring galaxies, dust lanes and a nearby pulsar
  const cenA = SITES.find(s => s.id === 'cenA');
  assert.ok(cenA && cenA.stars.some(s => s.blackHole) && cenA.diskParticles.length > 500,
    'Centaurus A should render a black hole with an accretion disk');
  assert.ok(cenA.galaxyParticles.length === 1500 && cenA.dustParticles.length > 100,
    'Centaurus A should render an elliptical galaxy with a dust lane');
  for (const id of ['hoags', 'cartwheel']) {
    const ring = SITES.find(s => s.id === id);
    assert.ok(ring && ring.ringGalaxy, `${id}: should be flagged as a ring galaxy`);
    assert.ok(ring.galaxyParticles.length >= 1500, `${id}: ring galaxy particles missing`);
  }
  assert.ok(SITES.find(s => s.id === 'cartwheel').galaxyParticles.length > 1500,
    'Cartwheel should add radial spokes to its ring');
  for (const id of ['bodes', 'blackeye', 'sculptor']) {
    assert.ok(SITES.find(s => s.id === id).dustParticles.length > 100, `${id}: dust lane particles missing`);
  }
  const geminga = SITES.find(s => s.id === 'geminga');
  assert.ok(geminga && geminga.stars.some(s => s.pulsar),
    'Geminga should host a pulsar star for lighthouse-beam rendering');
  assert.ok(SITES.find(s => s.id === 'm13').clusterStars.length > 500,
    'M13 should render a dense globular cluster star field');

  // wave 7 star systems: belts and planet counts
  assert.ok(SYSTEMS.find(s => s.id === 'hd69830').asteroids.length > 100,
    'HD 69830 should render its asteroid belt');
  assert.equal(SYSTEMS.find(s => s.id === 'hd10180').planets.length, 6,
    'HD 10180 should keep its six planets');
  assert.equal(SYSTEMS.find(s => s.id === 'hd191939').planets.length, 6,
    'HD 191939 should keep its six planets');
  assert.equal(SYSTEMS.find(s => s.id === 'kepler296').planets.length, 5,
    'Kepler-296 should keep its five planets');

  // wave 8: resonant chains, super-puffs, tiny planets and new sites
  assert.equal(SYSTEMS.find(s => s.id === 'toi178').planets.length, 6,
    'TOI-178 should keep its six-planet resonant chain');
  assert.equal(SYSTEMS.find(s => s.id === 'kepler51').planets.length, 4,
    'Kepler-51 should keep its four super-puffs');
  assert.equal(SYSTEMS.find(s => s.id === 'kepler79').planets.length, 4,
    'Kepler-79 should keep its resonant quartet');
  assert.equal(SYSTEMS.find(s => s.id === 'gj887').planets.length, 4,
    'GJ 887 should keep its four planets');
  assert.ok(SYSTEMS.find(s => s.id === 'kepler51').planets.some(p => p.feature === 'jupiter'),
    'Kepler-51 super-puffs should render as gas giants');
  assert.ok(SITES.find(s => s.id === 'psr1919').stars.some(s => s.pulsar),
    'PSR B1919+21 should host a pulsar star');
  for (const id of ['m22', 'psr1919', 'cocoon', 'pacman', 'monkeyhead', 'seagull',
    'm83', 'm94', 'ngc4565']) {
    assert.ok(SITES.find(s => s.id === id), `missing wave-8 site ${id}`);
  }
  assert.ok(SITES.find(s => s.id === 'm22').clusterStars.length > 500,
    'M22 should render a dense globular cluster field');
  assert.ok(SITES.find(s => s.id === 'm83').galaxyParticles.length === 1500,
    'M83 should render a 1,500-particle spiral galaxy');
  assert.ok(SITES.find(s => s.id === 'ngc4565').dustParticles.length > 100,
    'NGC 4565 should render its dark dust lane');

  // wave 9: young systems, resonant chains and new deep-sky scenery
  assert.equal(SYSTEMS.find(s => s.id === 'k2138').planets.length, 6,
    'K2-138 should keep its six-planet chain');
  assert.equal(SYSTEMS.find(s => s.id === 'kep80').planets.length, 6,
    'Kepler-80 should keep its six planets');
  assert.ok(SYSTEMS.find(s => s.id === 'aumic').asteroids.length > 100,
    'AU Microscopii should render its debris disk');
  assert.ok(SYSTEMS.find(s => s.id === 'k233').planets.some(p => p.type.includes('Young')),
    'K2-33 b should be labelled as a young planet');
  for (const id of ['thor', 'runchicken', 'm78', 'm4', 'm74']) {
    assert.ok(SITES.find(s => s.id === id), `missing wave-9 site ${id}`);
  }
  assert.ok(SITES.find(s => s.id === 'm4').clusterStars.length > 500,
    'M4 should render a dense globular cluster field');
  assert.ok(SITES.find(s => s.id === 'm74').galaxyParticles.length === 1500,
    'M74 should render a 1,500-particle grand-design spiral');

  // wave 10: extreme hot Jupiters, more globulars and nebulae
  assert.equal(SYSTEMS.find(s => s.id === 'hd37124').planets.length, 3,
    'HD 37124 should keep its three giant planets');
  for (const id of ['wasp33', 'kelt1', 'tres4', 'corot2', 'hatp1', 'wasp19']) {
    assert.ok(SYSTEMS.find(s => s.id === id), `missing wave-10 system ${id}`);
  }
  assert.ok(SYSTEMS.find(s => s.id === 'wasp33').planets[0].temp.includes('2,78'),
    'WASP-33 b should keep its ~2,782 K dayside');
  for (const id of ['ngc1300', 'm15', 'catspaw']) {
    assert.ok(SITES.find(s => s.id === id), `missing wave-10 site ${id}`);
  }
  assert.ok(SITES.find(s => s.id === 'ngc1300').galaxyParticles.length === 1500,
    'NGC 1300 should render a barred spiral galaxy');
  assert.ok(SITES.find(s => s.id === 'm15').clusterStars.length > 500,
    'M15 should render a dense globular cluster field');
  assert.ok(SITES.find(s => s.id === 'catspaw').gasClouds.length >= 20,
    "Cat's Paw should render nebula gas clouds");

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
  assert.equal(fmtLy(2537000), '2.54M ly');
  assert.equal(fmtLy(15000000), '15M ly');
  assert.equal(fmtLy(600000000), '600M ly');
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

test('save export/import validates and round-trips progress, meta, ship and settings', () => {
  const ctx = loadContext();
  const { G, SYSTEMS, buildSaveObject, validateSaveObject, applySaveToLocalStorage } = ctx;
  const sol = SYSTEMS.find(s => s.id === 'sol');
  G.system = sol;
  G.systemId = 'sol';
  ctx.loadSystem('sol');
  G.discovered.add('sol:Earth');
  G.achievements.add('first_scan');
  G.stats = { jumps: 3, manualTrips: 1, maxWarp: 420 };
  G.visited.add('alpha');
  G.shipModel = 'explorer';
  G.shipName = 'Test Ship';
  G.warpMax = 1000;
  G.destNames = true;
  G.perfQuality = 'med';

  const save = buildSaveObject();
  assert.equal(save.version, 1);
  assert.ok(validateSaveObject(save));
  assert.deepEqual(Array.from(save.discovered), ['sol:Earth']);
  assert.equal(save.settings.warpMax, 1000);
  assert.equal(save.ship.name, 'Test Ship');
  assert.equal(save.meta.stats.maxWarp, 420);
  assert.ok(save.meta.visited.includes('sol'));
  assert.ok(save.meta.visited.includes('alpha'));

  // current destination is exported and restoreable
  assert.equal(save.meta.current, 'sol');

  // malformed payloads are rejected cleanly
  for (const bad of [null, undefined, 'x', [], { discovered: 'nope' }, { discovered: [], ship: 5 }]) {
    assert.equal(validateSaveObject(bad), false);
  }
  assert.equal(applySaveToLocalStorage({ discovered: 'nope' }), false);

  // valid import persists all sections
  assert.equal(applySaveToLocalStorage(save), true);
  const saved = JSON.parse(ctx._store.get('sol3d-progress-v2'));
  assert.equal(Array.isArray(saved), true);
  assert.deepEqual(saved, ['sol:Earth']);
  const ship = JSON.parse(ctx._store.get('sol3d-ship-v1'));
  assert.equal(ship.model, 'explorer');
  assert.equal(ship.name, 'Test Ship');
  const settings = JSON.parse(ctx._store.get('sol3d-settings-v1'));
  assert.equal(settings.warpMax, 1000);
  assert.equal(settings.destNames, true);
  assert.equal(settings.quality, 'med');
  const meta = JSON.parse(ctx._store.get('sol3d-meta-v1'));
  assert.equal(meta.stats.jumps, 3);
  assert.ok(meta.visited.includes('alpha'));
  assert.ok(meta.achievements.includes('first_scan'));

  // out-of-range imported values are clamped/sanitised to safe defaults
  assert.equal(applySaveToLocalStorage({
    discovered: [],
    ship: { model: 'not-a-ship', tint: ['bad', 1, 'x'], engine: 'not-a-colour', name: '   ', lights: 0 },
    settings: { warpMax: -5, quality: 'ultra' },
    meta: { stats: { jumps: -2, maxWarp: -8 } },
  }), true);
  const clamped = JSON.parse(ctx._store.get('sol3d-settings-v1'));
  assert.equal(clamped.warpMax, 2);
  assert.equal(clamped.quality, 'auto');
  const clampedMeta = JSON.parse(ctx._store.get('sol3d-meta-v1'));
  assert.equal(clampedMeta.stats.jumps, 0);
  assert.equal(clampedMeta.stats.maxWarp, 1);
  assert.equal(applySaveToLocalStorage({
    discovered: ['sol:Earth', 'bogus:World', 7],
    meta: { visited: ['sol', 'not-a-place'], current: 'not-a-place' },
  }), true);
  assert.deepEqual(JSON.parse(ctx._store.get('sol3d-progress-v2')), ['sol:Earth']);
  assert.deepEqual(JSON.parse(ctx._store.get('sol3d-meta-v1')).visited, ['sol']);
  assert.equal(JSON.parse(ctx._store.get('sol3d-meta-v1')).current, undefined);

  const safeShip = JSON.parse(ctx._store.get('sol3d-ship-v1'));
  assert.equal(safeShip.model, 'odyssey');
  assert.equal(safeShip.tint, null);
  assert.equal(safeShip.engine, '#7dd3fc');
  assert.equal(safeShip.name, 'SSV Aurora');
  assert.equal(safeShip.lights, false);
  assert.equal(safeShip.trail, true);
});

test('loadSystem records visited destinations', () => {
  const ctx = loadContext();
  const { G, SYSTEMS } = ctx;
  ctx.loadSystem('sol');
  assert.ok(G.visited.has('sol'));
  const mars = SYSTEMS.find(s => s.id === 'vega');
  ctx.loadSystem(mars.id);
  assert.ok(G.visited.has('vega'));
  assert.equal(JSON.parse(ctx._store.get('sol3d-meta-v1')).visited.includes('vega'), true);
});

test('local loaders sanitise malformed saved values', () => {
  const ctx = loadContext();
  const { G } = ctx;
  ctx._store.set('sol3d-progress-v2', JSON.stringify(['sol:Earth', 42, null, 'vega:Vega']));
  ctx.loadProgress();
  assert.deepEqual(Array.from(G.discovered).sort(), ['sol:Earth', 'vega:Vega']);

  ctx._store.set('sol3d-ship-v1', JSON.stringify({
    model: 'bogus', tint: ['x', 1, 2], engine: 'javascript:alert(1)', name: '  ', lights: 'yes', trail: 0,
  }));
  ctx.loadShipCfg();
  assert.equal(G.shipModel, 'odyssey');
  assert.equal(G.shipTint, null);
  assert.equal(G.engineColor, '#7dd3fc');
  assert.equal(G.shipName, 'SSV Aurora');
  assert.equal(G.shipLights, true);
  assert.equal(G.shipTrail, false);

  ctx._store.set('sol3d-settings-v1', JSON.stringify({ warpMax: 'not-a-number', destNames: 1, quality: 'ultra' }));
  ctx.loadSettings();
  assert.equal(G.warpMax, 9.9);
  assert.equal(G.destNames, true);
  assert.equal(G.perfQuality, 'auto');
});

test('loadMeta restores the last visited destination', () => {
  const ctx = loadContext();
  ctx._store.set('sol3d-meta-v1', JSON.stringify({ visited: ['sol', 'vega'], current: 'vega' }));
  ctx.loadMeta();
  assert.equal(ctx.G.savedSystem, 'vega');
});

test('loadSystem falls back to a valid destination for unknown ids', () => {
  const ctx = loadContext();
  ctx.loadSystem('does-not-exist');
  assert.equal(ctx.G.systemId, 'sol');
  assert.ok(ctx.G.visited.has('sol'));
});

test('loadSystem clears stale manual warp state', () => {
  const ctx = loadContext();
  ctx.G.manualWarp = { id: 'orion', name: 'Orion Nebula', ly: 1344, pct: 0.5, t0: 0, maxWarp: 9.9 };
  ctx.loadSystem('sol');
  assert.equal(ctx.G.manualWarp, null);
  assert.equal(ctx.G.mode, 'system');
  assert.equal(ctx.G.travel, null);
});

test('touch-cockpit flag toggles without a DOM and defaults off', () => {
  const ctx = loadContext();
  assert.equal(ctx.isTouchUI(), false, 'desktop boot must not enable the touch UI');
  ctx.setTouchUI(true);
  assert.equal(ctx.isTouchUI(), true);
  ctx.setTouchUI(false);
  assert.equal(ctx.isTouchUI(), false);
  ctx.setTouchUI(0);
  assert.equal(ctx.isTouchUI(), false, 'falsy values must not enable the touch UI');
});

test('keep-screen-awake setting survives export, import and malformed input', () => {
  const ctx = loadContext();
  const { G, buildSaveObject, applySaveToLocalStorage } = ctx;
  ctx.loadSystem('sol');

  // enabled by default for touch players
  assert.equal(G.keepAwake, true);

  G.keepAwake = false;
  const save = buildSaveObject();
  assert.equal(save.settings.keepAwake, false);
  assert.equal(applySaveToLocalStorage(save), true);
  assert.equal(JSON.parse(ctx._store.get('sol3d-settings-v1')).keepAwake, false);
  ctx.loadSettings();
  assert.equal(G.keepAwake, false);

  // saves created before this setting existed keep the default (on)
  G.keepAwake = true;
  ctx._store.set('sol3d-settings-v1', JSON.stringify({ warpMax: 12, quality: 'high' }));
  ctx.loadSettings();
  assert.equal(G.keepAwake, true);

  // garbage values are ignored rather than silently disabling the lock
  ctx._store.set('sol3d-settings-v1', JSON.stringify({ keepAwake: 'sometimes' }));
  ctx.loadSettings();
  assert.equal(G.keepAwake, true);
});

test('PWA manifest and touch assets are present and consistent', () => {
  const html = read('index.html');
  const manifest = JSON.parse(read('manifest.webmanifest'));

  assert.match(html, /rel="manifest" href="manifest\.webmanifest"/);
  assert.match(html, /name="viewport"[^>]*viewport-fit=cover/);
  assert.match(html, /name="theme-color"/);
  assert.match(html, /rel="apple-touch-icon"/);

  assert.equal(manifest.start_url, './index.html');
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.theme_color, '#02020a');
  assert.ok(manifest.name && manifest.short_name, 'manifest needs name and short_name');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2, 'manifest needs icons');

  for (const icon of manifest.icons) {
    assert.ok(fs.existsSync(path.join(root, icon.src)), `manifest icon missing: ${icon.src}`);
  }
  const has192 = manifest.icons.some(i => i.sizes === '192x192' && i.type === 'image/png');
  const has512 = manifest.icons.some(i => i.sizes === '512x512' && i.type === 'image/png');
  const hasMaskable = manifest.icons.some(i => i.purpose === 'maskable');
  assert.ok(has192 && has512, 'manifest needs 192px and 512px PNG icons');
  assert.ok(hasMaskable, 'manifest needs a maskable icon for Android home screens');

  // the touch cockpit must expose real DOM controls, not just hidden hooks
  for (const id of ['stickBase', 'stickKnob', 'btnThrustUp', 'btnThrustDown', 'btnTouchBrake',
    'btnTouchCourse', 'btnTouchCam', 'btnTouchInfo', 'btnTouchMission', 'btnTouchMap',
    'galPick', 'btnMissionClose', 'btnInfoClose', 'sheetScrim']) {
    assert.match(html, new RegExp(`id="${id}"`), `missing touch control #${id}`);
  }

  // mobile CSS must actually lift the old desktop-only hide rules
  const css = read('css/style.css');
  assert.match(css, /html\.touch #mission[^{]*\{[^}]*display:block!important/);
  assert.match(css, /html\.touch #info[^{]*\{[^}]*display:block!important/);
  assert.match(css, /html\.touch #galPickWrap\{display:block/);
  assert.match(css, /safe-area-inset-bottom/);
});
