/* ============================================================
   state.js — global game state, 3D vector helpers, body
   positions per frame, camera, ship, persistence.
   ============================================================ */

/* ---------- tiny 3D vector helpers (plain {x,y,z}) ---------- */
const V3 = {
  make:(x,y,z)=>({x:x||0,y:y||0,z:z||0}),
  clone:v=>({x:v.x,y:v.y,z:v.z}),
  add:(a,b)=>({x:a.x+b.x,y:a.y+b.y,z:a.z+b.z}),
  sub:(a,b)=>({x:a.x-b.x,y:a.y-b.y,z:a.z-b.z}),
  scale:(a,s)=>({x:a.x*s,y:a.y*s,z:a.z*s}),
  dot:(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z,
  cross:(a,b)=>({x:a.y*b.z-a.z*b.y, y:a.z*b.x-a.x*b.z, z:a.x*b.y-a.y*b.x}),
  len:a=>Math.hypot(a.x,a.y,a.z),
  norm:a=>{ const l=Math.hypot(a.x,a.y,a.z)||1; return {x:a.x/l,y:a.y/l,z:a.z/l}; },
  lerp:(a,b,t)=>({x:a.x+(b.x-a.x)*t, y:a.y+(b.y-a.y)*t, z:a.z+(b.z-a.z)*t}),
};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const TAU=Math.PI*2;

/* ---------- global state ---------- */
const G = {
  systemId:'sol',
  system:null,                 // current system object
  mode:'system',               // 'system' | 'travel'
  timeScale:1,
  simYears:0,
  clock:0,
  selected:null,               // body (planet or star)
  autopilot:null,              // target body or null
  discovered:new Set(),        // "systemId:planetName"
  visited:new Set(),           // destination ids visited
  achievements:new Set(),      // unlocked achievement ids
  stats:{jumps:0, manualTrips:0, maxWarp:1},
  storageKey:'sol3d-progress-v2',
  storageMetaKey:'sol3d-meta-v1',
  cam:{
    yaw:0.85, pitch:0.52, dist:2.5,
    focus:'ship',              // 'ship' | 'body' | 'overview'
    pos:V3.make(),             // computed per frame
    fwd:V3.make(0,0,-1), right:V3.make(1,0,0), up:V3.make(0,1,0),
    fov:62,
  },
  ship:{
    pos:V3.make(0,0,0), vel:V3.make(0,0,0),
    heading:V3.make(0,0,-1),   // direction the nose points
    warp:1, thrusting:false, trail:[], trailTimer:0,
    galaxyPos:V3.make(0,0,0),  // continuous position in interstellar space (AU)
    galaxyVel:V3.make(0,0,0),
  },
  travel:null,                 // {toSys, fromId, t, dur, name}
  screenBodies:[],             // filled by renderer each frame
  hover:null,
  shake:0,
  warpHeld:false,
  warpMax:9.9,
  warpRange:'local', radarZoom:1,                  // user-chosen max warp (⚙ Settings: presets 10…10000, or custom)
  manualWarp:null,              // {id, pct} — manual warp flight toward another system
  timeDilation:1,               // gravitational time dilation near a black hole (<=1)
  destNames:false,              // show names on destination sky markers (off = uncluttered sky)
  shipModel:'odyssey',          // active ship model (see ships.js SHIP_MODELS)
  perf:{ fps:60, stride:1 },    // adaptive quality governor: scenery draw stride 1..3
  perfQuality:'auto',           // 'auto' governor | 'high' | 'med' | 'lite' locked stride (⚙ Settings)
  shipName:'SSV Aurora',        // your ship's name (editable in the hangar)
  shipTint:null,                // hull tint multipliers [r,g,b] or null = stock
  engineColor:'#7dd3fc',        // engine glow colour
  shipLights:true,              // nav lights + lit windows layer
  shipTrail:true,               // warp trail ribbon
  savedSystem:null,             // last destination id from meta (restored at boot)
};

const bookmarkKey='warp-drive-bookmarks-v1';
const bookmarks=new Set();

/* ---------- physical units + warp ----------
   World distance unit = 1 AU.  1 ly = 63241.077 AU.
   Speed unit = AU/s (simulation).  c = 0.00200399 AU/s (real light speed).
   Sub-light thrusters accelerate in AU/s^2. Warp is an Alcubierre-style
   "warp factor" multiplier on c (fictional drive, but speed is computed from c).
   This keeps distances real while making interstellar travel possible.
---------------------------------------------------------------- */
const LY_AU = 63241.07708426628;
const C_AU_S = 173.1446326846693 / 86400; // speed of light in AU/s = 0.0020039888
const G0_AU_S2 = 9.80665 / 149597870700;   // 1g in AU/s^2 (for reference)

function warpNorm(w){ // 0..1 visual intensity scale
  if(w<=1) return 0;
  return clamp(Math.log(w)/Math.log(9.9), 0, 1);
}
// Warp speed in AU/s. WF1 = 1c. Above WF1 uses a fast-but-continuous curve.
// (TNG-like feel: grows quickly, but you can set higher max in settings.)
function warpSpeedAuPerSec(w){
  if(w<=1) return Math.max(0,w) * C_AU_S * 0.001; // sublight impulse range when <1
  // WF -> multiple of c. Smooth curve: ~WF^3 below 9.9, then exponential.
  let mult = Math.pow(w, 3.2);
  if(w>9.9) mult = Math.pow(9.9,3.2) * Math.pow(w/9.9, 1.8);
  return mult * C_AU_S;
}
// Adaptive slipstream is fictional: preserve AU distances and actual position,
// but scale interstellar propulsion to a route's length so exploration is playable.
function slipstreamSpeed(w, totalAu){
  if(w<=1.05) return 0;
  const ly=Math.max(totalAu/LY_AU,0.001);
  const duration=clamp(24+Math.log10(1+ly)*8,24,85);
  const factor=clamp((w-1)/8.9,0,100);
  return Math.min(totalAu/3,Math.max(warpSpeedAuPerSec(w),totalAu/duration*Math.pow(factor,1.5)));
}
function localSpeedCap(w, nearDistance, targetDistance=Infinity){
  if(w<=1.05) return C_AU_S*0.00025;
  const throttle=w<=2?.002*(w-1)**2:.002*(w/2)**4;
  return Math.min(warpSpeedCap(w), throttle, 1.2, Math.max(.000001,nearDistance*.27), Math.max(.000001,targetDistance*.35));
}
function warpSpeedCap(w){ return warpSpeedAuPerSec(w); } // AU/s cap
function warpAccel(w){
  // AU/s^2
  if(w<=1) return 0.0000008; // gentle impulse
  return warpSpeedAuPerSec(w) * 0.35; // spool: reach cap in ~3s
}
function spoolWarp(dt, held){
  const ship=G.ship;
  if(G.warpMax>9.9){
    const target=held?(G.warpMax||9.9):1;
    const k=held?0.9:1.7;                    // exponential spool — reaches ~WF10000 in a few seconds
    ship.warp+=(target-ship.warp)*Math.min(1,dt*k);
    if(!held && ship.warp<1.01) ship.warp=1;
  } else {
    const target=held?(G.warpMax||9.9):1;
    const rate=held?2.4:4.5;
    ship.warp+=clamp(target-ship.warp,-rate*dt,rate*dt);
    if(!held && ship.warp<1.001) ship.warp=1;
  }
}
function blackHoleOf(sys){
  const s=sys||G.system;
  if(!s || !s.stars) return null;
  return s.stars.find(x=>x.blackHole) || null;
}
/* direction (in local world axes) from the current system toward another destination */
/* remaining light-years for a manual-warp trip at fractional progress pct (0..1) */
function manualWarpRemainingLy(ly, pct){
  return Math.max(0, ly||0) * Math.max(0, 1 - clamp(pct||0,0,1));
}
/* human-readable ly string shared by travel bar and sky markers */
function fmtLy(ly){
  ly=Math.max(0, ly||0);
  if(ly>=1e6){                       // millions of light-years for other galaxies
    const s=(ly/1e6).toFixed(ly>=1e7?0:2);
    return s.replace(/\.0+$/,'')+'M ly';
  }
  if(ly>=1000){
    const s=(ly/1000).toFixed(ly>=10000?0:1);
    return s.replace(/\.0$/,'')+'k ly';
  }
  return (ly<100?Number(ly.toFixed(2)):Math.round(ly))+' ly';
}
function destDirection(dest){
  const cur=G.system;
  if(!dest || !cur) return null;
  const rx=(dest.gx||0)-(cur.gx||0), rz=(dest.gz||0)-(cur.gz||0);
  let sum=0; for(let i=0;i<dest.id.length;i++) sum+=dest.id.charCodeAt(i);
  const ry=(((sum%7)-3)*0.055);       // slight elevation so markers sit at varied heights
  const v={x:rx,y:ry,z:rz};
  if(V3.len(v)<0.001) return null;
  return V3.norm(v);
}

function saveProgress(){
  try{ localStorage.setItem(G.storageKey, JSON.stringify([...G.discovered])); }catch(e){}
}

/* ---------- continuous-galaxy travel helpers ---------- */
// Effective interstellar distance (world units) derived from light-years.
// Matches the manual-warp compression so travel time = distance / warp speed.
function effDist(ly){ return (ly||0) * LY_AU; } // real distance in AU
// Galaxy-space distance from current system to a destination
function galaxyDistTo(dest){
  const cur=G.system; if(!cur || !dest) return 0;
  const cp=cur.galaxyPos||{x:0,y:0,z:0}, dp=dest.galaxyPos||{x:0,y:0,z:0};
  return Math.hypot(dp.x-cp.x, dp.y-cp.y, dp.z-cp.z);
}
/* direction in galaxy space from current position toward a destination */
function galaxyDirection(dest){
  const cur=G.system; if(!dest || !cur) return null;
  const cp=cur.galaxyPos||{x:0,y:0,z:0}, dp=dest.galaxyPos||{x:0,y:0,z:0};
  const v={x:dp.x-cp.x, y:dp.y-cp.y, z:dp.z-cp.z};
  const l=V3.len(v); if(l<0.001) return null;
  return V3.norm(v);
}
function loadProgress(){
  try{
    const raw=localStorage.getItem(G.storageKey);
    const d=raw?JSON.parse(raw):null;
    if(Array.isArray(d)) G.discovered=new Set(d.filter(x=>typeof x==='string'));
  }catch(e){}
}
loadProgress();

/* ---------- meta progress: visited destinations, achievements, lifetime stats ---------- */
function saveMeta(){
  try{ localStorage.setItem(G.storageMetaKey, JSON.stringify({
    visited:[...G.visited], achievements:[...G.achievements], stats:G.stats, current:G.systemId })); }catch(e){}
}
function loadMeta(){
  try{
    const d=JSON.parse(localStorage.getItem(G.storageMetaKey)||'null');
    if(!d) return;
    if(Array.isArray(d.visited)) G.visited=new Set(d.visited.filter(x=>typeof x==='string'));
    if(Array.isArray(d.achievements)) G.achievements=new Set(d.achievements.filter(x=>typeof x==='string'));
    if(typeof d.current==='string') G.savedSystem=d.current;
    if(d.stats && typeof d.stats==='object'){
      const num=(v,def)=>Number.isFinite(+v)?Math.max(0,+v):def;
      G.stats={
        jumps:num(d.stats.jumps,0),
        manualTrips:num(d.stats.manualTrips,0),
        maxWarp:Math.max(1,num(d.stats.maxWarp,1))
      };
    }
  }catch(e){}
}
loadMeta();

/* ---------- save export / import ---------- */
function buildSaveObject(){
  return {
    version:1,
    exportedAt:new Date().toISOString(),
    discovered:[...G.discovered],
    bookmarks:[...bookmarks],
    settings:{ warpMax:G.warpMax, warpRange:G.warpRange, radarZoom:G.radarZoom, destNames:G.destNames, quality:G.perfQuality },
    ship:{ model:G.shipModel, tint:G.shipTint, engine:G.engineColor,
           name:G.shipName, lights:G.shipLights, trail:G.shipTrail },
    meta:{ visited:[...G.visited], achievements:[...G.achievements], stats:{...G.stats}, current:G.systemId }
  };
}
function validateSaveObject(d){
  if(!d || typeof d!=='object' || Array.isArray(d)) return false;
  if(!Array.isArray(d.discovered)) return false;
  if(d.bookmarks!==undefined && !Array.isArray(d.bookmarks)) return false;
  if(d.settings!==undefined && (typeof d.settings!=='object' || d.settings===null)) return false;
  if(d.ship!==undefined && (typeof d.ship!=='object' || d.ship===null)) return false;
  if(d.meta!==undefined && (typeof d.meta!=='object' || d.meta===null)) return false;
  return true;
}
function applySaveToLocalStorage(d){
  if(!validateSaveObject(d)) return false;
  try{
    const dests=allDestinations();
    const validSys=new Set(dests.map(s=>s.id));
    const validWorlds=new Set();
    for(const s of dests) for(const p of s.planets) validWorlds.add(s.id+':'+p.name);
    localStorage.setItem(G.storageKey, JSON.stringify(d.discovered.filter(x=>typeof x==='string' && validWorlds.has(x))));
    if(d.ship){
      const s=d.ship;
      const validModel=(typeof SHIP_MODELS!=='undefined' && SHIP_MODELS[s.model]) ? s.model : 'odyssey';
      const validTint=Array.isArray(s.tint)&&s.tint.length===3&&s.tint.every(v=>Number.isFinite(+v))
        ? s.tint.map(v=>clamp(+v,0,3)) : null;
      const validEngine=(typeof s.engine==='string'&&/^#[0-9a-fA-F]{3,8}$/.test(s.engine)) ? s.engine : '#7dd3fc';
      const validName=(typeof s.name==='string'&&s.name.trim()) ? s.name.trim().slice(0,32) : 'SSV Aurora';
      localStorage.setItem('sol3d-ship-v1', JSON.stringify({
        model:validModel, tint:validTint, engine:validEngine,
        name:validName, lights:s.lights==null?true:!!s.lights, trail:s.trail==null?true:!!s.trail }));
    }
    if(d.settings) localStorage.setItem('sol3d-settings-v1', JSON.stringify({
      warpMax:clamp(+d.settings.warpMax||9.9,+d.settings.warpMax>0?1.2:2,100000),
      warpRange:d.settings.warpRange==='deep'?'deep':'local', radarZoom:clamp(+d.settings.radarZoom||1,.25,1048576),
      destNames:!!d.settings.destNames,
      quality:['auto','high','med','lite'].includes(d.settings.quality)?d.settings.quality:'auto' }));
    if(d.meta){
      const meta={};
      if(Array.isArray(d.meta.visited)) meta.visited=d.meta.visited.filter(x=>typeof x==='string' && validSys.has(x));
      if(Array.isArray(d.meta.achievements)) meta.achievements=d.meta.achievements.filter(x=>typeof x==='string');
      if(typeof d.meta.current==='string' && validSys.has(d.meta.current)) meta.current=d.meta.current;
      if(d.meta.stats && typeof d.meta.stats==='object'){
        meta.stats={
          jumps:Math.max(0,+d.meta.stats.jumps||0),
          manualTrips:Math.max(0,+d.meta.stats.manualTrips||0),
          maxWarp:Math.max(1,+d.meta.stats.maxWarp||1)
        };
      }
      localStorage.setItem(G.storageMetaKey, JSON.stringify(meta));
    }
    // An absent field is a legacy save: preserve the local bookmark list.
    // An explicit list replaces it, including an intentionally empty list.
    if(Array.isArray(d.bookmarks)) localStorage.setItem(bookmarkKey, JSON.stringify([...new Set(d.bookmarks.filter(id=>typeof id==='string' && validSys.has(id)))]));
    return true;
  }catch(e){ return false; }
}

/* ---------- ship customisation persistence (hangar choices) ---------- */
function saveShipCfg(){
  try{ localStorage.setItem('sol3d-ship-v1', JSON.stringify({
    model:G.shipModel, tint:G.shipTint, engine:G.engineColor,
    name:G.shipName, lights:G.shipLights, trail:G.shipTrail })); }catch(e){}
}
function sanitizeShipCfg(d){
  const s=(d && typeof d==='object')?d:{};
  const model=(typeof SHIP_MODELS!=='undefined' && SHIP_MODELS[s.model]) ? s.model : G.shipModel;
  const tint=Array.isArray(s.tint)&&s.tint.length===3&&s.tint.every(v=>Number.isFinite(+v))
    ? s.tint.map(v=>clamp(+v,0,3)) : null;
  const engine=(typeof s.engine==='string'&&/^#[0-9a-fA-F]{3,8}$/.test(s.engine)) ? s.engine : G.engineColor;
  const name=(typeof s.name==='string'&&s.name.trim()) ? s.name.trim().slice(0,32) : G.shipName;
  return { model, tint, engine, name,
    lights:s.lights==null?G.shipLights:!!s.lights,
    trail:s.trail==null?G.shipTrail:!!s.trail };
}
function loadShipCfg(){
  try{
    const raw=localStorage.getItem('sol3d-ship-v1');
    if(!raw) return;
    const cfg=sanitizeShipCfg(JSON.parse(raw));
    G.shipModel=cfg.model; G.shipTint=cfg.tint; G.engineColor=cfg.engine;
    G.shipName=cfg.name; G.shipLights=cfg.lights; G.shipTrail=cfg.trail;
  }catch(e){}
}

/* ---------- settings persistence (⚙ menu: warp max, names, quality) ---------- */
function saveSettings(){
  try{ localStorage.setItem('sol3d-settings-v1', JSON.stringify({
    warpMax:G.warpMax, warpRange:G.warpRange, radarZoom:G.radarZoom, destNames:G.destNames, quality:G.perfQuality })); }catch(e){}
}
function loadSettings(){
  try{
    const d=JSON.parse(localStorage.getItem('sol3d-settings-v1')||'null');
    if(!d || typeof d!=='object') return;
    const wm=Number(d.warpMax);
    if(Number.isFinite(wm)) G.warpMax=clamp(wm,wm>0?1.2:2,100000);
    G.warpRange=d.warpRange==='deep'?'deep':'local';
    if(Number.isFinite(+d.radarZoom)) G.radarZoom=clamp(+d.radarZoom,.25,1048576);
    if(d.destNames!=null) G.destNames=!!d.destNames;
    if(['auto','high','med','lite'].includes(d.quality)) G.perfQuality=d.quality;
  }catch(e){}
}

function getSystem(id){
  return SYSTEMS.find(s=>s.id===id)
      || (typeof SITES!=='undefined' ? SITES.find(s=>s.id===id) : null)
      || SYSTEMS[0];
}
function allDestinations(){
  const sites=(typeof SITES!=='undefined')?SITES:[];
  return SYSTEMS.concat(sites);
}
function planetId(p){ return p.systemId+':'+p.name; }
function isDiscovered(p){ return G.discovered.has(planetId(p)); }
function discoveredInSystem(sys){
  return sys && sys.planets ? sys.planets.filter(isDiscovered).length : 0;
}
function isSystemCharted(sys){
  return !!(sys && sys.planets && sys.planets.length && sys.planets.every(isDiscovered));
}

/* ---------- per-frame body positions ---------- */
function starPosOf(sys, idx){
  const s=sys.stars[idx];
  return {x:s.x, y:s.y, z:s.z};
}
function updatePositions(dtSim, dtReal){
  const sys=G.system; if(!sys) return;
  // stars (binary companions orbit the barycentre)
  for(const s of sys.stars){
    s.px=s.x; s.py=s.y; s.pz=s.z;
    if(s.orbitR>0){
      if(dtSim>0) s.angle=(s.angle + dtSim*TAU/s.psec)%TAU;
      s.x=Math.cos(s.angle)*s.orbitR;
      s.z=Math.sin(s.angle)*s.orbitR;
      s.y=Math.sin(s.angle*0.7)*s.orbitR*0.06;
    } else { s.x=0; s.y=0; s.z=0; }
  }
  // planets
  for(const p of sys.planets){
    p.px=p.x; p.py=p.y; p.pz=p.z;
    if(dtSim>0){
      p.angle=(p.angle + dtSim*TAU/p.periodSec)%TAU;
      p.rot += dtSim*p.spin*(p.periodSec>120?0.4:1);
      if(p.moon && p.name==='Earth') p.moonAngle=((p.moonAngle||0)+dtSim*0.9)%TAU;
    }
    const parentPos = p.parent<0 ? {x:0,y:0,z:0} : starPosOf(sys,p.parent);
    const ca=Math.cos(p.angle)*p.orbit, sa=Math.sin(p.angle)*p.orbit;
    p.x = parentPos.x + p.e1[0]*ca + p.e2[0]*sa;
    p.y = parentPos.y + p.e1[1]*ca + p.e2[1]*sa;
    p.z = parentPos.z + p.e1[2]*ca + p.e2[2]*sa;
    if(dtReal>0){
      p.vx=(p.x-p.px)/dtReal; p.vy=(p.y-p.py)/dtReal; p.vz=(p.z-p.pz)/dtReal;
    }
    p.pos = p.pos || V3.make();
    p.pos.x=p.x; p.pos.y=p.y; p.pos.z=p.z;
  }
  // asteroids
  if(sys.asteroids && dtSim>0){
    for(const a of sys.asteroids){
      const per = Math.max(20,120*Math.pow(a.r,1.5));
      a.a=(a.a + dtSim*TAU/per)%TAU;
    }
  }
  // moon of Earth rides along (rendered by renderer via this)
  const earth = sys.planets.find(p=>p.name==='Earth');
  if(earth){
    const ma=earth.moonAngle||0;
    earth.moonPos = earth.moonPos || V3.make();
    earth.moonPos.x=earth.x+Math.cos(ma)*earth.rVis*2.4;
    earth.moonPos.y=earth.y+Math.sin(ma)*earth.rVis*0.9;
    earth.moonPos.z=earth.z+Math.sin(ma)*earth.rVis*2.4;
  }
}
function bodyPos(b){
  if(!b) return V3.make();
  if(b.kind==='star') return {x:b.x,y:b.y,z:b.z};
  return {x:b.x,y:b.y,z:b.z};
}
function parentStarOf(p){
  const sys=getSystem(p.systemId);
  if(p.parent<0){
    // barycentre: use the brightest star for lighting direction
    return sys.stars.reduce((best,s)=> (s.size>(best?best.size:0)?s:best), sys.stars[0]);
  }
  return sys.stars[p.parent];
}
function scanRadius(body){ return Math.max((body.rVis||0.001)*8,0.025); }
function nearestBody(){
  let best=null, bestD=Infinity;
  const sp=G.ship.pos;
  for(const s of G.system.stars){
    const d=V3.len(V3.sub({x:s.x,y:s.y,z:s.z}, sp));
    if(d<bestD){ bestD=d; best=s; }
  }
  for(const p of G.system.planets){
    const d=V3.len(V3.sub({x:p.x,y:p.y,z:p.z}, sp));
    if(d<bestD){ bestD=d; best=p; }
  }
  return {body:best, dist:bestD};
}
function fmtDist(worldDistAu, body){
  // worldDistAu is in AU (1 world unit = 1 AU)
  const au = Math.abs(worldDistAu);
  if(au >= 0.1) return au.toFixed(au<10?3:2)+' AU';
  const km = au * 149597870.7;
  if(km >= 1000000) return (km/1e6).toFixed(2)+' million km';
  if(km >= 1) return Math.round(km).toLocaleString()+' km';
  return Math.max(1, Math.round(km*1000)).toLocaleString()+' m';
}
function totalPlanetCount(){
  return allDestinations().reduce((n,s)=>n+s.planets.length,0);
}
function discoveredCount(){
  return G.discovered.size;
}

/* ---------- system loading ---------- */
function placeShipNear(body, distAU){
  // place the ship beside a body, moving roughly tangentially
  const bp=bodyPos(body);
  const ang=Math.atan2(bp.z,(bp.x||0.0001))+0.6;
  const bodyR = (body && body.rVis) ? body.rVis : ((body&&body.rAU)?body.rAU:0.001);
  const off = Math.max(bodyR*4, 0.003) + (distAU||0.01); // AU
  G.ship.pos.x=bp.x+Math.cos(ang)*off;
  G.ship.pos.y=(bp.y||0)+off*0.25;
  G.ship.pos.z=bp.z+Math.sin(ang)*off;
  const tang={x:-Math.sin(ang), y:0, z:Math.cos(ang)};
  // gentle orbital nudge ~10 km/s in AU/s
  G.ship.vel=V3.scale(tang, 10/149597870.7);
  G.ship.heading=V3.norm(tang);
  G.ship.trail.length=0;
}
function loadSystem(id, opts){
  opts=opts||{};
  const sys=getSystem(id);
  G.system=sys;
  if(G.systemId!==sys.id) G.radarZoom=1;
  G.systemId=sys.id;
  G.visited.add(sys.id);
  saveMeta();
  G.autopilot=null;
  G.travel=null;
  G.manualWarp=null;
  G.manualArrivalPending=false;
  G.mode='system';
  updatePositions(0,0);
  const homeName=G.system.habitable;
  const home=G.system.planets.find(p=>p.name===homeName) || G.system.planets[0];
  if(opts.seamless){
    // Keep ship local position/vel/heading as-is (continuous travel). Just sync context.
    G.selected = home;
  } else {
    // reset camera to a nice chase view
    G.cam.yaw=0.85; G.cam.pitch=0.55; G.cam.dist=0.03; G.cam.focus='ship'; // AU
    placeShipNear(home, 0.02);
    G.ship.warp=1;
    G.selected = home;
    // sync continuous galaxy position (real AU space)
    const gp=sys.galaxyPos||{x:0,y:0,z:0};
    G.ship.galaxyPos.x=gp.x + G.ship.pos.x;
    G.ship.galaxyPos.y=(gp.y||0) + G.ship.pos.y;
    G.ship.galaxyPos.z=gp.z + G.ship.pos.z;
    G.ship.galaxyVel=V3.make(0,0,0);
  }
  if(typeof onSystemLoaded==='function') onSystemLoaded(opts);
  if(typeof selectBody==='function') selectBody(home, true);
  if(typeof refreshMission==='function') refreshMission();
  if(typeof syncCourseBtn==='function') syncCourseBtn();
  if(typeof updateWarpTouchLabel==='function') updateWarpTouchLabel();
}
