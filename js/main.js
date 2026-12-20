/* ============================================================
   main.js — boot, UI wiring, flight physics, autopilot,
   interstellar warp travel, discovery scanning, main loop.
   ============================================================ */
const canvas=document.getElementById('scene');
const ctx=canvas.getContext('2d');
const DPR=Math.min(window.devicePixelRatio||1,1.75); // capped pixel ratio — keeps GPU load sane on hi-DPI screens

function resizeCanvas(){
  canvas.width=window.innerWidth*DPR;
  canvas.height=window.innerHeight*DPR;
  canvas.style.width=window.innerWidth+'px';
  canvas.style.height=window.innerHeight+'px';
}
addEventListener('resize', resizeCanvas);
resizeCanvas();

/* ---------- interstellar travel ---------- */
function startInterstellarWarp(id){
  if(G.mode==='travel') return;
  const to=getSystem(id);
  if(id===G.systemId){ toast('📍 You are already in this system'); return; }
  G.mode='travel';
  G.travel={toId:id, toName:to.name, ly:to.ly, t:0, dur:0};
  G.autopilot=null;
  G.manualWarp=null;
  // continuous ship position in galaxy space starts at current system
  G.ship.galaxyPos.x=G.system.galaxyPos.x; G.ship.galaxyPos.y=0; G.ship.galaxyPos.z=G.system.galaxyPos.z;
  G.ship.galaxyVel=V3.make(0,0,0);
  if(typeof syncCourseBtn==='function') syncCourseBtn();
  toggleGalaxy(false);
  updateWarpTouchLabel(); updateTravelBar();
  toast(`🌀 Interstellar warp engaged — setting course for ${to.name} (${fmtLy(to.ly)})`, 3600);
  AudioEngine.pluck(392); setTimeout(()=>AudioEngine.pluck(587),180);
}
function abortTravel(){
  if(G.mode!=='travel') return;
  G.mode='system'; G.travel=null; G.manualWarp=null; G.ship.warp=1;
  updateWarpTouchLabel(); updateTravelBar();
  toast('✖ Warp aborted — holding position in this system');
}
/* ---------- continuous interstellar travel: ship flies through galaxy space
   at real warp speed, no teleporting. Arrival when within threshold. ---------- */
function updateTravel(dt){
  const tr=G.travel; if(!tr) return;
  const dest=getSystem(tr.toId);
  if(!dest){ abortTravel(); return; }
  const dp=dest.galaxyPos||{x:0,y:0,z:0};
  const sp=G.ship.galaxyPos;
  // direction from ship to destination in galaxy space
  const dir=galaxyDirection(dest);
  if(!dir){ abortTravel(); return; }
  // warp spool (respects the user's max-warp setting)
  const held=true;
  spoolWarp(dt, held);
  const warping=G.ship.warp>1.05;
  const speedCap=warping?warpSpeedCap(G.ship.warp):165;
  // physical travel: integrate galaxy position toward destination
  const moveSpeed=clamp(speedCap*0.85, 100, speedCap);
  G.ship.galaxyVel=V3.scale(dir, moveSpeed);
  sp.x+=G.ship.galaxyVel.x*dt; sp.y+=G.ship.galaxyVel.y*dt; sp.z+=G.ship.galaxyVel.z*dt;
  // local ship pos stays near origin during travel (rendered in tunnel)
  const distRem=Math.hypot(dp.x-sp.x, dp.y-sp.y, dp.z-sp.z);
  const arrivalRadius=600;
  const effD=effDist(dest.ly||0);
  const pct=clamp((effD-distRem)/effD*100,0,100);
  tr.t=pct/100*999; // keep travel bar time-like
  updateTravelBar();
  if(distRem<arrivalRadius){
    const id=dest.id, name=dest.name, ly=dest.ly;
    G.stats.jumps++;
    loadSystem(id);
    G.ship.warp=1;
    G.ship.galaxyPos.x=dest.galaxyPos.x; G.ship.galaxyPos.y=0; G.ship.galaxyPos.z=dest.galaxyPos.z;
    G.ship.galaxyVel=V3.make(0,0,0);
    G.ship.pos=V3.make(0,0,0); G.ship.vel=V3.make(0,0,0);
    G.ship.trail.length=0;
    toast(`🌟 Arrival: ${name} — ${fmtLy(ly)} from Sol. Welcome, Captain!`, 4500);
    AudioEngine.pluck(523); setTimeout(()=>AudioEngine.pluck(659),140); setTimeout(()=>AudioEngine.pluck(784),300);
    updateWarpTouchLabel(); updateTravelBar();
    scheduleAchievementCheck(1900);
  }
}
/* ---------- manual warp: fly toward a coloured destination star.
   Travel is physical — ship position integrates through galaxy space at
   real warp speed toward the target. Arrival when within range, no pop. ---------- */
function updateManualWarp(dt){
  const ship=G.ship;
  const spd=V3.len(ship.vel);
  let best=null, bestAlign=0;
  if(G.warpHeld && spd>260 && ship.warp>1.4){
    const vdir=V3.scale(ship.vel,1/spd);
    for(const dest of allDestinations()){
      if(dest.id===G.systemId) continue;
      const dir=galaxyDirection(dest);
      if(!dir) continue;
      const align=V3.dot(vdir,dir);
      if(align>0.88 && align>bestAlign){ best=dest; bestAlign=align; }
    }
  }
  if(best){
    const alignF=clamp((bestAlign-0.88)/0.12,0.2,1.15);
    if(!G.manualWarp || G.manualWarp.id!==best.id){
      G.manualWarp={id:best.id, name:best.name, ly:best.ly, pct:G.manualWarp?G.manualWarp.pct*0.3:0, t0:performance.now(), maxWarp:ship.warp, state:'advancing'};
    }
    G.manualWarp.maxWarp=Math.max(G.manualWarp.maxWarp,ship.warp);
    // physical travel: integrate galaxy position toward destination
    const dir=galaxyDirection(best);
    if(dir){
      const dp=best.galaxyPos||{x:0,y:0,z:0};
      const sp=ship.galaxyPos;
      const moveSpeed=clamp(spd*alignF, 50, warpSpeedCap(ship.warp));
      ship.galaxyVel=V3.scale(dir, moveSpeed);
      sp.x+=ship.galaxyVel.x*dt; sp.y+=ship.galaxyVel.y*dt; sp.z+=ship.galaxyVel.z*dt;
      const distRem=Math.hypot(dp.x-sp.x, dp.y-sp.y, dp.z-sp.z);
      const arrivalRadius=600;
      const effD=effDist(best.ly||0);
      const pct=clamp((effD-distRem)/effD*100,0,100);
      G.manualWarp.pct=pct/100;
      G.manualWarp.state='advancing';
      if(distRem<arrivalRadius){ manualWarpArrive(best); }
    }
  } else if(G.manualWarp){
    const target=allDestinations().find(d=>d.id===G.manualWarp.id);
    const dir=target?galaxyDirection(target):null;
    let away=false;
    if(dir && spd>60){
      const vdir=V3.scale(ship.vel,1/spd);
      away=V3.dot(vdir,dir)<0.2;
    }
    if(away){
      G.manualWarp.pct-=dt*0.02;
      G.manualWarp.state='offcourse';
      if(G.manualWarp.pct<=0.01) G.manualWarp=null;
    } else {
      G.manualWarp.state='paused';
    }
  }
  updateTravelBar();
}
function manualWarpArrive(dest){
  const mw=G.manualWarp;
  const elapsed=((performance.now()-mw.t0)/1000).toFixed(1);
  const peak=mw.maxWarp;
  const peakTxt=peak>=100?String(Math.round(peak)):peak.toFixed(1);
  G.manualWarp=null;
  G.stats.manualTrips++;
  saveMeta();
  const fl=$('warpFlash');
  if(fl){ fl.style.transition='opacity .22s ease-in'; fl.style.opacity=1; }
  setTimeout(()=>{
    loadSystem(dest.id);
    G.ship.warp=1;
    G.ship.galaxyPos.x=dest.galaxyPos.x; G.ship.galaxyPos.y=0; G.ship.galaxyPos.z=dest.galaxyPos.z;
    G.ship.galaxyVel=V3.make(0,0,0);
    G.ship.pos=V3.make(0,0,0); G.ship.vel=V3.make(0,0,0);
    G.ship.trail.length=0;
    if(fl){ fl.style.transition='opacity .6s ease-out'; fl.style.opacity=0; }
    toast(`🌟 Arrived at ${dest.name} — ${dest.ly} ly covered by manual warp in ${elapsed}s (peak WF ${peakTxt})`,5200);
    AudioEngine.pluck(523); setTimeout(()=>AudioEngine.pluck(659),140); setTimeout(()=>AudioEngine.pluck(784),300);
    scheduleAchievementCheck(1900);
  },240);
}

/* ---------- flight physics ---------- */
function headingTowards(dir, dt, rate){
  const d=V3.norm(dir);
  const t=clamp(dt*(rate||7),0,1);
  G.ship.heading=V3.norm(V3.lerp(G.ship.heading, d, t));
}
/* ---------- manual warp: fly toward a coloured destination star.
   Travel is physical — progress integrates your ACTUAL ship speed against
   a distance derived from the destination's light-years, so higher warp
   really means a faster trip, and the destination star visibly swells as
   the gap closes. Arrival drops you out of warp behind a flash (no pop). ---------- */
function updateManualWarp(dt){
  const ship=G.ship;
  const spd=V3.len(ship.vel);
  let best=null, bestAlign=0;
  if(G.warpHeld && spd>260 && ship.warp>1.4){
    const vdir=V3.scale(ship.vel,1/spd);
    for(const dest of allDestinations()){
      if(dest.id===G.systemId) continue;
      const dir=galaxyDirection(dest);
      if(!dir) continue;
      const align=V3.dot(vdir,dir);
      if(align>0.88 && align>bestAlign){ best=dest; bestAlign=align; }
    }
  }
  if(best){
    const alignF=clamp((bestAlign-0.88)/0.12,0.2,1.15);
    if(!G.manualWarp || G.manualWarp.id!==best.id){
      G.manualWarp={id:best.id, name:best.name, ly:best.ly, pct:G.manualWarp?G.manualWarp.pct*0.3:0, t0:performance.now(), maxWarp:ship.warp, state:'advancing'};
    }
    G.manualWarp.maxWarp=Math.max(G.manualWarp.maxWarp,ship.warp);
    // physical travel: integrate galaxy position toward destination
    const dir=galaxyDirection(best);
    if(dir){
      const dp=best.galaxyPos||{x:0,y:0,z:0};
      const sp=ship.galaxyPos;
      const moveSpeed=clamp(spd*alignF, 50, warpSpeedCap(ship.warp));
      ship.galaxyVel=V3.scale(dir, moveSpeed);
      sp.x+=ship.galaxyVel.x*dt; sp.y+=ship.galaxyVel.y*dt; sp.z+=ship.galaxyVel.z*dt;
      const distRem=Math.hypot(dp.x-sp.x, dp.y-sp.y, dp.z-sp.z);
      const arrivalRadius=600;
      const effD=effDist(best.ly||0);
      const pct=clamp((effD-distRem)/effD*100,0,100);
      G.manualWarp.pct=pct/100;
      G.manualWarp.state='advancing';
      if(distRem<arrivalRadius){ manualWarpArrive(best); }
    }
  } else if(G.manualWarp){
    const target=allDestinations().find(d=>d.id===G.manualWarp.id);
    const dir=target?galaxyDirection(target):null;
    let away=false;
    if(dir && spd>60){
      const vdir=V3.scale(ship.vel,1/spd);
      away=V3.dot(vdir,dir)<0.2;
    }
    if(away){
      G.manualWarp.pct-=dt*0.02;
      G.manualWarp.state='offcourse';
      if(G.manualWarp.pct<=0.01) G.manualWarp=null;
    } else {
      G.manualWarp.state='paused';
    }
  }
  updateTravelBar();
}
function manualWarpArrive(dest){
  const mw=G.manualWarp;
  const elapsed=((performance.now()-mw.t0)/1000).toFixed(1);
  const peak=mw.maxWarp;
  const peakTxt=peak>=100?String(Math.round(peak)):peak.toFixed(1);
  G.manualWarp=null;
  G.stats.manualTrips++;
  saveMeta();
  const fl=$('warpFlash');
  if(fl){ fl.style.transition='opacity .22s ease-in'; fl.style.opacity=1; }
  setTimeout(()=>{
    loadSystem(dest.id);
    G.ship.warp=1;
    G.ship.galaxyPos.x=dest.galaxyPos.x; G.ship.galaxyPos.y=0; G.ship.galaxyPos.z=dest.galaxyPos.z;
    G.ship.galaxyVel=V3.make(0,0,0);
    G.ship.pos=V3.make(0,0,0); G.ship.vel=V3.make(0,0,0);
    G.ship.trail.length=0;
    if(fl){ fl.style.transition='opacity .6s ease-out'; fl.style.opacity=0; }
    toast(`🌟 Arrived at ${dest.name} — ${dest.ly} ly covered by manual warp in ${elapsed}s (peak WF ${peakTxt})`,5200);
    AudioEngine.pluck(523); setTimeout(()=>AudioEngine.pluck(659),140); setTimeout(()=>AudioEngine.pluck(784),300);
    scheduleAchievementCheck(1900);
  },240);
}
function updateFlight(dt){
  const ship=G.ship;
  const held=warpIsHeld();
  G.warpHeld=held;

  // warp spool (WF<=9.9 normally; up to WF10000 with the limit removed)
  spoolWarp(dt, held);
  const warping=ship.warp>1.05;
  const speedCap=warping?warpSpeedCap(ship.warp):165;

  let thrusting=false;

  // --- autopilot ---
  if(G.autopilot){
    const manual=readThrustVector();
    if(manual){
      autopilotOff();
      toast('Manual control — autopilot off');
    } else {
      const tp=G.autopilot;
      const tPos=bodyPos(tp);
      const dist=V3.len(V3.sub(tPos,ship.pos));
      const arrive=Math.max(tp.r+55, 70);
      if(dist<arrive){
        const nm=tp.name;
        autopilotOff();
        toast(`🛰 Arrived at ${nm} — welcome to orbit!`);
        AudioEngine.pluck(880);
      } else {
        // intercept course: aim where the planet will be
        const leadT=clamp(dist/320,0,3.2);
        const aim={x:tPos.x+(tp.vx||0)*leadT, y:tPos.y+(tp.vy||0)*leadT, z:tPos.z+(tp.vz||0)*leadT};
        const dir=V3.norm(V3.sub(aim,ship.pos));
        const desiredSpeed=clamp(dist*0.55, 20, held?speedCap*0.85:150);
        const desired=V3.scale(dir,desiredSpeed);
        let accelV=V3.scale(V3.sub(desired,ship.vel),1.9);
        const amax=warping?Math.max(2400,warpAccel(ship.warp)*0.8):430;
        const al=V3.len(accelV);
        if(al>amax) accelV=V3.scale(accelV,amax/al);
        ship.vel=V3.add(ship.vel,V3.scale(accelV,dt));
        if(al>8) headingTowards(dir,dt,5);
        thrusting=true;
      }
    }
  }

  // --- manual / warp-cruise thrust ---
  if(!G.autopilot){
    const manual=readThrustVector();
    let dir=null;
    if(manual) dir=manual;
    else if(held) dir=G.cam.fwd; // warp-cruise: fly where you're looking
    if(dir){
      const accel=warping?warpAccel(ship.warp):235;
      ship.vel=V3.add(ship.vel,V3.scale(dir,accel*dt));
      headingTowards(dir,dt, manual?8:4);
      thrusting=true;
    }
  }
  ship.thrusting=thrusting;

  // --- drag & brake ---
  if(isBraking()){
    const d=Math.pow(0.02,dt);
    ship.vel=V3.scale(ship.vel,d);
  } else if(!thrusting){
    const d=Math.pow(warping?0.6:0.28,dt);
    ship.vel=V3.scale(ship.vel,d);
  }

  // --- speed cap (follows the falling cap as warp spools down) ---
  const spd=V3.len(ship.vel);
  if(spd>speedCap) ship.vel=V3.scale(ship.vel, speedCap/spd);

  ship.pos=V3.add(ship.pos,V3.scale(ship.vel,dt));

  // --- black hole gravity, tidal warning & capture ---
  const bh=blackHoleOf(G.system);
  if(bh){
    const bp={x:bh.x,y:bh.y,z:bh.z};
    const toBH=V3.sub(bp,ship.pos);
    const dBH=V3.len(toBH);
    const rs=bh.size;
    if(dBH>rs*1.7){
      const gAcc=clamp(2200000/(dBH*dBH+400),0,1600);
      ship.vel=V3.add(ship.vel, V3.scale(V3.norm(toBH), gAcc*dt));
    }
    if(dBH<rs*5.2 && !ship._bhWarn){
      ship._bhWarn=true;
      toast('⚠ Gravitational tidal forces — your clock is dilating near the black hole…',3500);
    }
    if(dBH>rs*8) ship._bhWarn=false;
    if(dBH<rs*1.7){
      ship._bhWarn=false;
      const home=G.system.planets.find(p=>p.name===G.system.habitable)||G.system.planets[0];
      toast('🕳 Spaghettified! Emergency reconstitution at a safe orbit…',5000);
      AudioEngine.pluck(110);
      if(home) placeShipNear(home,120);
      ship.warp=1; ship.trail.length=0;
    }
  }

  // --- warp trail: distance-sampled ribbon, much longer at warp ---
  const spdNow=V3.len(ship.vel);
  if(spdNow>16){
    const back=V3.sub(ship.pos, V3.scale(ship.heading,20));
    const last=ship.trail[ship.trail.length-1];
    const step=warping?13:22;
    if(!last || V3.len(V3.sub(back,last))>step){
      ship.trail.push(back);
      const capLen=warping?430:170;
      while(ship.trail.length>capLen) ship.trail.shift();
    }
  } else if(ship.trail.length){
    ship.trail.shift();
  }

  // --- leaving the system warning ---
  const dc=V3.len(ship.pos);
  if(dc>2400 && !ship._oob){
    ship._oob=true;
    toast('🌌 Beyond the charted planets… only this star system is modelled here. Turn back, Captain!',4200);
  }
  if(dc<2000) ship._oob=false;
}

/* ---------- discovery ---------- */
function checkDiscovery(){
  const sys=G.system;
  for(const p of sys.planets){
    if(isDiscovered(p)) continue;
    const d=V3.len(V3.sub({x:p.x,y:p.y,z:p.z},G.ship.pos));
    if(d < p.r+95){
      G.discovered.add(planetId(p));
      saveProgress();
      const localN=refreshMission();
      AudioEngine.pluck(659); setTimeout(()=>AudioEngine.pluck(880),130);
      if(localN===sys.planets.length){
        toast(`🏆 ${sys.name} fully charted! All ${localN} worlds scanned. Warp somewhere new — press M`,5500);
      } else {
        toast(`🔭 ${p.name} discovered & scanned! (${localN}/${sys.planets.length} in this system · ${discoveredCount()}/${totalPlanetCount()} total)`,4200);
      }
      if(G.selected===p) selectBody(p,true);
      scheduleAchievementCheck(localN===sys.planets.length?2800:1900);
    }
  }
}

/* ---------- UI wiring ---------- */
function initUI(){
  initPointer(canvas);
  initWarpButton($('btnWarpTouch'));
  if(typeof initLogbookUI==='function') initLogbookUI();

  $('btnCourse').onclick=()=>toggleAutopilot(G.selected&&G.selected.kind==='planet'?G.selected:null);
  $('btnFocusBody').onclick=()=>{
    if(G.cam.focus==='body') setFocusMode('ship');
    else setFocusMode('body');
  };
  document.querySelectorAll('[data-focus]').forEach(b=>{
    b.onclick=()=>setFocusMode(b.dataset.focus);
  });

  // system selector (grouped: star systems vs major galactic sites)
  const sel=$('sysSelect');
  const addSysGroup=(label,list)=>{
    if(!list.length) return;
    const og=document.createElement('optgroup');
    og.label=label;
    list.forEach(s=>{
      const o=document.createElement('option');
      o.value=s.id;
      const lyTxt=s.ly===0?'home':fmtLy(s.ly);
      o.textContent=`${s.siteKind?'★ ':''}${s.name} · ${lyTxt}`;
      og.appendChild(o);
    });
    sel.appendChild(og);
  };
  addSysGroup('Star systems', SYSTEMS);
  addSysGroup('Major galactic sites', typeof SITES!=='undefined'?SITES:[]);
  sel.onchange=()=>{ if(sel.value!==G.systemId) startInterstellarWarp(sel.value); };

  $('btnGalaxyTop').onclick=()=>toggleGalaxy(true);
  $('btnGalaxyMap').onclick=()=>toggleGalaxy(true);
  $('btnGalClose').onclick=()=>toggleGalaxy(false);
  $('galaxyModal').addEventListener('click', e=>{ if(e.target===$('galaxyModal')) toggleGalaxy(false); });
  $('btnGalWarp').onclick=()=>startInterstellarWarp(galSelectedId);
  const bgr=$('btnGalRandom');
  if(bgr) bgr.onclick=()=>{
    const pool=allDestinations().filter(d=>d.id!==G.systemId);
    if(!pool.length) return;
    const pick=pool[Math.floor(Math.random()*pool.length)];
    galSelectedId=pick.id;
    selectGalaxySystem(pick.id);
    drawGalaxy(performance.now());
    toast(`🎲 Cosmic dice rolled → ${pick.name} — ${pick.tagline}`);
    AudioEngine.pluck(660);
  };

  // galaxy map view toggle: local neighbourhood <-> galaxy structure
  const setGalView=v=>{
    galView=v;
    $('galViewLocal').classList.toggle('on', v==='local');
    $('galViewGalaxy').classList.toggle('on', v==='galaxy');
    drawGalaxy(performance.now());
  };
  $('galViewLocal').onclick=()=>setGalView('local');
  $('galViewGalaxy').onclick=()=>setGalView('galaxy');

  const gc=$('galaxyCanvas');
  const galaxyPoint=(e)=>{
    const rect=gc.getBoundingClientRect();
    return {
      x:(e.clientX-rect.left)*(gc.width/rect.width),
      y:(e.clientY-rect.top)*(gc.height/rect.height)
    };
  };
  const galaxyNearest=(x,y)=>{
    let best=null,bd=1e9;
    for(const sys of allDestinations()){
      const p=galaxyDestPos(sys,gc.width,gc.height);
      const d=Math.hypot(p.x-x,p.y-y);
      if(d<bd){ bd=d; best=sys; }
    }
    return {best,bd};
  };
  gc.addEventListener('mousemove', e=>{
    const {x,y}=galaxyPoint(e);
    const {best,bd}=galaxyNearest(x,y);
    const hit=(best && bd<22)?best.id:null;
    if(hit!==galHoverId){
      galHoverId=hit;
      gc.style.cursor=hit?'pointer':'crosshair';
      drawGalaxy(performance.now());
    }
  });
  gc.addEventListener('mouseleave', ()=>{
    if(galHoverId){ galHoverId=null; gc.style.cursor='crosshair'; drawGalaxy(performance.now()); }
  });
  gc.addEventListener('click', e=>{
    const {x,y}=galaxyPoint(e);
    let {best,bd}=galaxyNearest(x,y);
    // prefer the hovered marker when several are packed closely together
    if(galHoverId){
      const hp=allDestinations().find(s=>s.id===galHoverId);
      if(hp){
        const p=galaxyDestPos(hp,gc.width,gc.height);
        if(Math.hypot(p.x-x,p.y-y)<26){ best=hp; bd=0; }
      }
    }
    if(best && bd<30){ galSelectedId=best.id; selectGalaxySystem(best.id); AudioEngine.pluck(740); drawGalaxy(performance.now()); }
  });

  // ⚙ Settings menu: custom max warp, destination names, sound, quality, help, data reset
  const bset=$('btnSettings');
  if(bset) bset.onclick=()=>{ openSettings(); AudioEngine.pluck(587); };
  const bxSet=$('btnSettingsClose');
  if(bxSet) bxSet.onclick=()=>closeSettings();
  const smodSet=$('settingsModal');
  if(smodSet) smodSet.addEventListener('pointerdown',e=>{ if(e.target===smodSet) closeSettings(); });
  document.querySelectorAll('.warpPresets button').forEach(b=>b.onclick=()=>applyWarpMax(+b.dataset.max));
  const bwa=$('btnWarpMaxApply');
  if(bwa) bwa.onclick=()=>{ const inp=$('warpMaxIn'); const v=inp?+inp.value:NaN; if(Number.isFinite(v)&&v>=2&&v<=100000) applyWarpMax(v); else toast('♾ Enter a warp value between 2 and 100,000'); };
  const bsn=$('setNames');
  if(bsn) bsn.onclick=()=>{ G.destNames=!G.destNames; saveSettings(); syncSettingsUI(); AudioEngine.pluck(G.destNames?880:440); };
  const bss=$('setSound');
  if(bss) bss.onclick=()=>{ AudioEngine.toggle(); syncSettingsUI(); };
  const bsh=$('btnSetHelp');
  if(bsh) bsh.onclick=()=>{ closeSettings(); toggleHelp(); };
  const bsr=$('btnSetReset');
  if(bsr) bsr.onclick=()=>{
    if(bsr.dataset.arm==='1'){
      try{
        localStorage.removeItem(G.storageKey);
        localStorage.removeItem('sol3d-ship-v1');
        localStorage.removeItem('sol3d-settings-v1');
        localStorage.removeItem(G.storageMetaKey);
      }catch(e){}
      // reset in-memory progress, achievements, ship customisation and settings to defaults
      G.discovered.clear();
      G.visited=new Set([G.systemId]);
      G.achievements.clear();
      G.stats={jumps:0,manualTrips:0,maxWarp:1};
      G.manualWarp=null; G.autopilot=null; G.savedSystem=null;
      G.warpMax=9.9; G.destNames=false; G.perfQuality='auto';
      G.perf.fps=60; G.perf.stride=1;
      if(G.ship.warp>G.warpMax) G.ship.warp=G.warpMax;
      G.shipModel='odyssey'; G.shipTint=null; G.engineColor='#7dd3fc';
      G.shipName='SSV Aurora'; G.shipLights=true; G.shipTrail=true;
      if(AudioEngine.on) AudioEngine.toggle();
      bsr.dataset.arm=''; bsr.textContent='Reset saved data';
      closeSettings();
      refreshMission();
      syncSettingsUI();
      syncShipBtn();
      updateHUD();
      updateWarpGauge();
      updateTravelBar();
      toast('🧹 Saved progress & settings cleared — a fresh universe, Captain');
      AudioEngine.pluck(330);
    } else {
      bsr.dataset.arm='1'; bsr.textContent='⚠️ Click again to confirm reset';
      setTimeout(()=>{ if(bsr.dataset.arm==='1'){ bsr.dataset.arm=''; bsr.textContent='Reset saved data'; } },3500);
    }
  };

  // save export / import
  const bex=$('btnExportSave');
  if(bex) bex.onclick=()=>{
    try{
      const data=buildSaveObject();
      const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
      const url=URL.createObjectURL(blob);
      const a=document.createElement('a');
      a.href=url;
      a.download='warp-drive-save-'+new Date().toISOString().slice(0,10)+'.json';
      a.click();
      setTimeout(()=>URL.revokeObjectURL(url),1500);
      toast('💾 Save exported — keep it safe, Captain');
    }catch(e){ toast('⚠ Could not export save'); }
  };
  const bim=$('btnImportSave'), bif=$('importFile');
  if(bim && bif){
    bim.onclick=()=>bif.click();
    bif.onchange=()=>{
      const f=bif.files && bif.files[0]; if(!f) return;
      if(f.size>2*1024*1024){ toast('⚠ Save file is too large — nothing imported'); bif.value=''; return; }
      const rd=new FileReader();
      rd.onload=()=>{
        try{
          const data=JSON.parse(String(rd.result));
          if(!validateSaveObject(data)) throw new Error('invalid save');
          if(!applySaveToLocalStorage(data)) throw new Error('storage failed');
          toast('📂 Save imported — reloading…');
          setTimeout(()=>location.reload(),450);
        }catch(e){ toast('⚠ Invalid save file — nothing imported'); }
        bif.value='';
      };
      rd.onerror=()=>{ toast('⚠ Could not read that file'); bif.value=''; };
      rd.readAsText(f);
    };
  }

  // (destination-names toggle lives in ⚙ Settings — keeps the warp box uncluttered)

  // ship hangar button — opens the fleet panel (ui.js); L key quick-cycles hulls
  const bship=$('btnShipModel');
  syncShipBtn();
  if(bship) bship.onclick=()=>{ openHangar(); AudioEngine.pluck(587); };
  const bxShip=$('btnShipClose');
  if(bxShip) bxShip.onclick=()=>closeHangar();
  const smodal=$('shipModal');
  if(smodal) smodal.addEventListener('pointerdown',e=>{ if(e.target===smodal) closeHangar(); });

  $('btnZoomIn').onclick=()=>{ G.cam.dist=clamp(G.cam.dist*0.78,42,6500); };
  $('btnZoomOut').onclick=()=>{ G.cam.dist=clamp(G.cam.dist*1.28,42,6500); };
  $('btnShot').onclick=()=>{
    const a=document.createElement('a');
    a.download='stellar-voyage-'+G.systemId+'-'+Date.now()+'.png';
    a.href=canvas.toDataURL('image/png'); a.click();
    toast('📸 Screenshot saved');
  };
  $('btnSound').onclick=()=>{
    const on=AudioEngine.toggle();
    $('btnSound').textContent=on?'🔊 Sound on':'🔇 Sound off';
    $('btnSound').classList.toggle('on',on);
    if(on){ AudioEngine.pluck(659); toast('🔊 Engine audio on — warp hum follows WF'); }
  };
  $('btnRestartSys').onclick=()=>{
    const sys=G.system;
    sys.planets.forEach(p=>G.discovered.delete(planetId(p)));
    saveProgress(); refreshMission();
    toast(`↺ ${sys.name} discovery log reset — fly the worlds again`);
  };
  $('btnHelp').onclick=()=>toggleHelp(true);
  $('btnHelpClose').onclick=()=>toggleHelp(false);
  $('helpModal').addEventListener('click', e=>{ if(e.target===$('helpModal')) toggleHelp(false); });
  $('btnAbortTravel').onclick=()=>abortTravel();

  document.querySelectorAll('#timeRow button').forEach(b=>{
    b.onclick=()=>{
      G.timeScale=parseFloat(b.dataset.t);
      document.querySelectorAll('#timeRow button').forEach(x=>x.classList.toggle('on',x===b));
      toast(G.timeScale===0?'⏸ Orbital motion paused (you can still fly)':`🕐 Orbital time ${G.timeScale}×`);
    };
  });
}

/* ---------- main loop ---------- */
let lastT=performance.now(), hudTimer=0, mapTimer=0, galTimer=0, perfTimer=0;
function loop(now){
  requestAnimationFrame(loop);
  let dtRaw=(now-lastT)/1000; lastT=now;
  // adaptive quality governor: if frame rate sags, scenery draws at stride 2-3
  // (fewer starfield/disk/cluster particles, no costly glows) — and recovers
  // automatically when the device can handle full density again
  if(G.perfQuality==='auto'){
    if(dtRaw>0 && dtRaw<0.5) G.perf.fps=G.perf.fps*0.95+(1/dtRaw)*0.05;
    perfTimer+=dtRaw;
    if(perfTimer>1.2){
      perfTimer=0;
      if(G.perf.fps<42 && G.perf.stride<3) G.perf.stride++;
      else if(G.perf.fps>57 && G.perf.stride>1) G.perf.stride--;
    }
  } else {
    const want={high:1,med:2,lite:3}[G.perfQuality]||1; // locked quality from ⚙ Settings
    if(G.perf.stride!==want) G.perf.stride=want;
  }
  let dt=clamp(dtRaw,0,0.05);
  G.clock+=dt;

  if(G.mode==='travel'){
    updateTravel(dt);
    // keep audio humming
    AudioEngine.update(G.ship.warp, true);
  } else {
    // gravitational time dilation: orbital motion slows near a black hole
    let dil=1;
    const bh=blackHoleOf(G.system);
    if(bh){
      const dBH=V3.len(V3.sub({x:bh.x,y:bh.y,z:bh.z},G.ship.pos));
      const rs=bh.size*1.4;
      dil=clamp(Math.sqrt(Math.max(0.08,1-rs/Math.max(dBH,rs*1.01))),0.28,1);
    }
    G.timeDilation=dil;
    const dtSim=dt*G.timeScale*dil;
    G.simYears+=dtSim/45;
    updatePositions(dtSim, dt);
    updateFlight(dt);
    updateManualWarp(dt);
    checkDiscovery();
    AudioEngine.update(G.ship.warp, G.ship.warp>1.4);
  }

  // lifetime warp record + milestone checks
  if(G.ship.warp>G.stats.maxWarp){
    const prev=G.stats.maxWarp;
    G.stats.maxWarp=G.ship.warp;
    if((prev<100 && G.stats.maxWarp>=100) || (prev<10000 && G.stats.maxWarp>=10000)){
      saveMeta();
      scheduleAchievementCheck(300);
    }
  }

  updateCamera(dt);
  render(now);
  updateWarpGauge();

  // hover cursor
  if(!mouse.down && G.mode==='system'){
    let hov=false;
    for(const rec of G.screenBodies){
      if(Math.hypot(rec.x-mouse.sx,rec.y-mouse.sy)<Math.max(rec.r+4,15)){ hov=true; break; }
    }
    canvas.style.cursor=hov?'pointer':'grab';
  } else {
    canvas.style.cursor=mouse.dragging?'grabbing':'grab';
  }

  hudTimer+=dt; mapTimer+=dt; galTimer+=dt;
  if(hudTimer>0.12){ hudTimer=0; updateHUD(); }
  if(mapTimer>0.09){ mapTimer=0; if(G.mode==='system') drawMinimap(); }
  if(galTimer>0.15){
    galTimer=0;
    const m=$('galaxyModal');
    if(m && m.classList.contains('open')) drawGalaxy(now);
  }
}

/* ---------- boot ---------- */
loadShipCfg();
loadSettings();
initUI();
const startId=(G.savedSystem && allDestinations().some(d=>d.id===G.savedSystem)) ? G.savedSystem : 'sol';
loadSystem(startId);
setFocusMode('ship', true);
updateWarpTouchLabel();
updateTravelBar();
updateHUD();
setTimeout(()=>toast('👋 Welcome to the 3D stellar neighbourhood, Captain. Drag to orbit the camera — hold SHIFT to warp. Press M for the galaxy map!',4800),700);

// pause audio when the tab is hidden (saves CPU/battery; rAF stalls on its own)
document.addEventListener('visibilitychange',()=>{
  if(!AudioEngine.ctx) return;
  if(document.hidden) AudioEngine.ctx.suspend();
  else if(AudioEngine.on) AudioEngine.ctx.resume();
});

// mobile/tablet warning — the game is designed for a laptop with keyboard & mouse
(function(){
  const coarse=!!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
  const small=Math.min(window.screen.width||9999, window.screen.height||9999)<900;
  const ua=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||'');
  if((coarse&&small)||ua){
    const w=$('mobileWarn');
    if(w) w.classList.add('show');
  }
  const ok=$('btnMobileOk');
  if(ok) ok.onclick=()=>{ const w=$('mobileWarn'); if(w) w.classList.remove('show'); };
})();

requestAnimationFrame(loop);
