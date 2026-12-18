/* ============================================================
   ui.js — HUD, planet inspector, mission checklist, system
   selector, galaxy map, minimap, toasts, travel overlay.
   ============================================================ */
const $ = id => document.getElementById(id);
function escHtml(s){
  return String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
let toastTimer=null;
function toast(msg, ms){
  const el=$('toast'); if(!el) return;
  el.textContent=msg; el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>el.classList.remove('show'), ms||3000);
}

/* ---------- selection & info panel ---------- */
function selectBody(b, silent){
  if(!b) return;
  G.selected=b;
  const star=b.kind==='star', sys=getSystem(b.systemId);
  $('infoKick').textContent = star ? '★ STAR' : '◉ WORLD UNDER INSPECTION';
  $('infoKick').style.color = b.color;
  $('infoName').textContent = b.name;
  $('infoType').textContent = b.type + (star? '' : ' · '+sys.name.replace(' — Solar System','').replace('Sol','Sol'));
  $('infoDesc').textContent = b.desc||'';
  let rows;
  if(star){
    rows=[['Diameter',b.dia||'—'],['Temperature',b.temp||'—'],
      ['Planets in system', sys.planets.length+' known'],
      ['Distance from Sol', b.systemId==='sol'?'0 ly':(sys.ly+' ly')]];
  } else {
    rows=[['Diameter',b.dia],['Distance from star', b.au+' AU'],
      ['Orbital period',b.period],['Day length',b.day],
      ['Moons',b.moons],['Temperature',b.temp]];
  }
  $('infoGrid').innerHTML=rows.map(([l,v])=>
    `<div class="cell"><div class="lab">${l}</div><div class="v">${v}</div></div>`).join('');
  document.querySelectorAll('.plist').forEach(el=>el.classList.toggle('sel', el.dataset.name===b.name));
  syncCourseBtn();
  // On touch, tapping a world slides up the inspector instead of hiding it.
  if(!silent && isTouchUI()) openMobileSheet('info');
}
function syncCourseBtn(){
  const btn=$('btnCourse'); if(!btn) return;
  const mbtn=$('btnTouchCourse');
  const setMobile=(on,label)=>{
    if(!mbtn) return;
    mbtn.innerHTML=(on?'✖':'🎯')+`<small>${label}</small>`;
    mbtn.classList.toggle('on',on);
  };
  if(!G.selected || G.selected.kind!=='planet'){
    btn.textContent='🎯 Set course'; btn.classList.remove('on');
    setMobile(false,'Course');
    return;
  }
  if(G.autopilot===G.selected){
    btn.textContent='✖ Cancel course'; btn.classList.add('on');
    setMobile(true,'Cancel');
  } else {
    btn.textContent='🎯 Set course'; btn.classList.remove('on');
    setMobile(false,'Course');
  }
}
function toggleAutopilot(p){
  if(!p || p.kind!=='planet'){ toast('🎯 Select a planet first, then set course'); return; }
  if(G.autopilot===p){ autopilotOff(); toast('Autopilot disengaged — you have the con'); return; }
  G.autopilot=p;
  toast(`🎯 Course set for ${p.name} — hold SHIFT to warp there`, 3800);
  AudioEngine.pluck(523);
  syncCourseBtn();
}
function autopilotOff(){ G.autopilot=null; syncCourseBtn(); }

/* ---------- camera focus ---------- */
function setFocusMode(m, silent){
  G.cam.focus=m;
  document.querySelectorAll('[data-focus]').forEach(b=>b.classList.toggle('on', b.dataset.focus===m));
  if(!silent){
    const names={ship:`📷 Camera following ${G.shipName||'SSV Aurora'}`, overview:'📷 System overview — the whole stage', body:`📷 Following ${G.selected?G.selected.name:''}`};
    toast(names[m]||'');
  }
}
function cycleFocus(){
  const order=['ship','body','overview'];
  setFocusMode(order[(order.indexOf(G.cam.focus)+1)%order.length]);
}

/* ---------- mission checklist (current system) ---------- */
function onSystemLoaded(){
  const sys=G.system;
  $('sysName').textContent=sys.name;
  $('missionTitle').textContent='Mission · '+sys.name;
  const sel=$('sysSelect'); if(sel) sel.value=sys.id;
  const mapName=$('mapSysName'); if(mapName) mapName.textContent=sys.name.split('—')[0].trim();
  const plab=$('planetListLab');
  if(plab) plab.textContent = sys.siteKind ? '✦ Sites & features to scan here' : '◉ Worlds to discover here';
  const list=$('planetList');
  list.innerHTML='';
  sys.planets.forEach(p=>{
    const b=document.createElement('button');
    b.className='plist'; b.dataset.name=p.name;
    b.innerHTML=`<span class="dot" style="background:${p.color}"></span><span class="pname">${p.name}</span><span class="check">✓</span>`;
    b.onclick=()=>{ selectBody(p); toast(`${p.name} — F for autopilot, or fly there yourself`); };
    list.appendChild(b);
  });
  // stars row (clickable chips)
  const srow=$('starList'); srow.innerHTML='';
  sys.stars.forEach(s=>{
    const b=document.createElement('button');
    b.className='plist'; b.dataset.name=s.name;
    b.innerHTML=`<span class="dot" style="background:${s.color}"></span><span class="pname">${s.name}</span>`;
    b.onclick=()=>selectBody(s);
    srow.appendChild(b);
  });
  refreshMission();
  document.querySelectorAll('[data-focus]').forEach(b=>b.classList.toggle('on', b.dataset.focus===G.cam.focus));
}
function refreshMission(){
  const sys=G.system; if(!sys) return 0;
  const local=sys.planets.filter(isDiscovered).length;
  $('progText').textContent=`${local}/${sys.planets.length}`;
  $('prog').style.width=(sys.planets.length?local/sys.planets.length*100:0)+'%';
  $('missionNote').textContent=`${discoveredCount()} of ${totalPlanetCount()} known worlds discovered across all systems. Fly close to a world to scan it.`;
  document.querySelectorAll('.plist').forEach(el=>{
    const p=sys.planets.find(q=>q.name===el.dataset.name);
    if(p) el.classList.toggle('done', isDiscovered(p));
  });
  return local;
}

/* ---------- achievements ---------- */
const ACHIEVEMENTS=[
  {id:'first_scan', icon:'🔭', name:'First Contact', desc:'Discover your first world or feature',
   check:()=>G.discovered.size>=1},
  {id:'sol_all', icon:'🌍', name:'Home Sweet Home', desc:'Fully chart all 8 worlds of Sol',
   check:()=>isSystemCharted(SYSTEMS.find(s=>s.id==='sol'))},
  {id:'ten_scans', icon:'🧭', name:'Trailblazer', desc:'Discover 10 worlds/features',
   check:()=>G.discovered.size>=10},
  {id:'fifty_scans', icon:'🗺', name:'Cartographer', desc:'Discover 50 worlds/features',
   check:()=>G.discovered.size>=50},
  {id:'hundred_scans', icon:'🏆', name:'Century Explorer', desc:'Discover 100 worlds/features',
   check:()=>G.discovered.size>=100},
  {id:'twofifty_scans', icon:'🥈', name:'Deep Survey', desc:'Discover 250 worlds/features',
   check:()=>G.discovered.size>=250},
  {id:'fivehundred_scans', icon:'🎖️', name:'Grand Cartographer', desc:'Discover 500 worlds/features',
   check:()=>G.discovered.size>=500},
  {id:'all_scans', icon:'👑', name:'Master of the Void', desc:()=>`Discover all ${totalPlanetCount()} worlds/features`,
   check:()=>G.discovered.size>=totalPlanetCount()},
  {id:'first_warp', icon:'🌠', name:'Across the Stars', desc:'Warp to a second destination',
   check:()=>G.visited.size>=2},
  {id:'ten_visits', icon:'🚀', name:'Galactic Tourist', desc:'Visit 10 destinations',
   check:()=>G.visited.size>=10},
  {id:'all_visits', icon:'🌌', name:'Grand Tour', desc:()=>`Visit all ${allDestinations().length} destinations`,
   check:()=>allDestinations().every(d=>G.visited.has(d.id))},
  {id:'manual_warp', icon:'🧑‍🚀', name:'By Hand', desc:'Complete a manual-warp trip to another system',
   check:()=>G.stats.manualTrips>=1},
  {id:'blackhole', icon:'🕳', name:'Event Horizon', desc:'Visit a black hole destination',
   check:()=>[...G.visited].some(id=>{
     const d=allDestinations().find(x=>x.id===id);
     return d && (d.siteKind==='blackhole' || (d.stars||[]).some(s=>s.blackHole));
   })},
  {id:'warp100', icon:'⚡', name:'Factor One Hundred', desc:'Spool your drive to WF 100 or higher',
   check:()=>G.stats.maxWarp>=100},
  {id:'warp10000', icon:'✨', name:'Beyond the Scale', desc:'Spool your drive to WF 10,000 or higher',
   check:()=>G.stats.maxWarp>=10000},
  {id:'charted5', icon:'✅', name:'Completionist', desc:'Fully chart 5 destinations',
   check:()=>allDestinations().filter(isSystemCharted).length>=5},
  {id:'charted10', icon:'🏅', name:'Systematic Survey', desc:'Fully chart 10 destinations',
   check:()=>allDestinations().filter(isSystemCharted).length>=10},
  {id:'all_charted', icon:'🌟', name:'Omniscient', desc:'Fully chart every destination',
   check:()=>allDestinations().length>0 && allDestinations().every(isSystemCharted)},
  {id:'charted20', icon:'🗺️', name:'Master Cartographer', desc:'Fully chart 20 destinations',
   check:()=>allDestinations().filter(isSystemCharted).length>=20},
  {id:'site_surveyor', icon:'🛰️', name:'Site Surveyor', desc:'Visit 10 major galactic sites',
   check:()=>[...G.visited].filter(id=>{ const d=allDestinations().find(x=>x.id===id); return d && d.siteKind; }).length>=10},
  {id:'island_universe', icon:'🌌', name:'Island Universe', desc:'Visit another galaxy',
   check:()=>[...G.visited].some(id=>{ const d=allDestinations().find(x=>x.id===id); return d && d.siteKind==='galaxy'; })},
  {id:'pulsar_pioneer', icon:'📡', name:'Pulsar Pioneer', desc:'Visit a pulsar destination',
   check:()=>[...G.visited].some(id=>{ const d=allDestinations().find(x=>x.id===id); return d && (d.siteKind==='pulsar' || (d.stars||[]).some(s=>s.pulsar)); })},
  {id:'nebula_nomad', icon:'🌫️', name:'Nebula Nomad', desc:'Visit 5 nebulae or planetary nebulae',
   check:()=>[...G.visited].filter(id=>{ const d=allDestinations().find(x=>x.id===id); return d && (d.siteKind==='nebula' || d.siteKind==='planetary'); }).length>=5},
  {id:'galaxy_trotter', icon:'🌠', name:'Galaxy Trotter', desc:'Visit 5 galaxies',
   check:()=>[...G.visited].filter(id=>{ const d=allDestinations().find(x=>x.id===id); return d && d.siteKind==='galaxy'; }).length>=5},
  {id:'lava_hunter', icon:'🌋', name:'Lava Hunter', desc:'Discover 5 lava worlds',
   check:()=>[...G.discovered].filter(id=>{ const [sid, ...rest]=id.split(':'); const sys=allDestinations().find(x=>x.id===sid); const p=sys && sys.planets.find(q=>q.name===rest.join(':')); return p && p.feature==='lava'; }).length>=5},
  {id:'chart40', icon:'🧭', name:'Atlas Maker', desc:'Fully chart 40 destinations',
   check:()=>allDestinations().filter(isSystemCharted).length>=40},
  {id:'deep_sky', icon:'🔭', name:'Deep-Sky Surveyor', desc:'Visit 20 major galactic sites',
   check:()=>[...G.visited].filter(id=>{ const d=allDestinations().find(x=>x.id===id); return d && d.siteKind; }).length>=20},
  {id:'ring_galaxy', icon:'💍', name:'Cosmic Bullseye', desc:'Visit a ring galaxy',
   check:()=>[...G.visited].some(id=>{ const d=allDestinations().find(x=>x.id===id); return d && (d.ringGalaxy || id==='hoags' || id==='cartwheel'); })},
  {id:'globular_three', icon:'🔮', name:'Ancient Swarms', desc:'Visit 3 globular clusters',
   check:()=>['omega','tucanae','m13'].filter(id=>G.visited.has(id)).length>=3},
  {id:'supernova_ghost', icon:'💥', name:'Stellar Ghost', desc:'Visit a supernova remnant or pulsar wind nebula',
   check:()=>[...G.visited].some(id=>['crab','vela','casa','tycho','veil','geminga'].includes(id))}
];
let _achTimer=null;
function achievementDesc(a){ return typeof a.desc==='function'?a.desc():a.desc; }
function scheduleAchievementCheck(ms){
  clearTimeout(_achTimer);
  _achTimer=setTimeout(()=>checkAchievements(), ms||1400);
}
function checkAchievements(silent){
  const unlocked=[];
  for(const a of ACHIEVEMENTS){
    if(G.achievements.has(a.id)) continue;
    let ok=false;
    try{ ok=!!a.check(); }catch(e){}
    if(ok){ G.achievements.add(a.id); unlocked.push(a); }
  }
  if(unlocked.length){
    saveMeta();
    if(!silent){
      const names=unlocked.map(a=>`${a.icon} ${a.name}`).join(' · ');
      toast(unlocked.length===1?`🏆 Achievement unlocked: ${names}`:`🏆 ${unlocked.length} achievements unlocked: ${names}`, 5200);
      haptic([25,45,25]);
      try{ AudioEngine.pluck(988); setTimeout(()=>AudioEngine.pluck(1175),120); }catch(e){}
    }
    const lb=$('logbookModal');
    if(lb && lb.classList.contains('open')) renderLogbook();
  }
  return unlocked;
}

/* ---------- discovery logbook (galactic codex) ---------- */
let logFilter='all', logQuery='';
function closePanels(exceptId){
  ['galaxyModal','settingsModal','helpModal','logbookModal','shipModal'].forEach(id=>{
    if(id===exceptId) return;
    const el=$(id); if(el) el.classList.remove('open');
  });
  // never leave a bottom sheet floating over a full-screen panel
  if(typeof closeMobileSheets==='function') closeMobileSheets();
}
function openLogbook(){
  // keep only one full-screen panel in front at a time
  closePanels('logbookModal');
  renderLogbook();
  const m=$('logbookModal'); if(m) m.classList.add('open');
  const si=$('logSearch');
  // don't pop the on-screen keyboard every time the logbook opens on a phone
  if(si && !isTouchUI()) setTimeout(()=>si.focus(), 40);
}
function closeLogbook(){ const m=$('logbookModal'); if(m) m.classList.remove('open'); }
function toggleLogbook(force){
  const m=$('logbookModal'); if(!m) return;
  const open=force!==undefined?force:!m.classList.contains('open');
  if(open) openLogbook(); else closeLogbook();
}
function renderLogbook(){
  const m=$('logbookModal'); if(!m) return;
  const total=totalPlanetCount(), found=discoveredCount();
  const dests=[...allDestinations()].sort((a,b)=>a.ly-b.ly), charted=dests.filter(isSystemCharted).length;
  const pct=total?Math.round(found/total*100):0;
  const maxW=G.stats.maxWarp>=100?Math.round(G.stats.maxWarp).toLocaleString('en-US'):G.stats.maxWarp.toFixed(1);
  const stat=(lab,val)=>`<div class="logStat"><div class="lab">${lab}</div><div class="v">${val}</div></div>`;
  const stats=$('logStats');
  if(stats) stats.innerHTML=
    stat('Discovery progress',`${found} <small>/ ${total} · ${pct}%</small>`)+
    stat('Destinations charted',`${charted} <small>/ ${dests.length}</small>`)+
    stat('Destinations visited',`${G.visited.size} <small>/ ${dests.length}</small>`)+
    stat('Warps completed',`${G.stats.jumps} <small>jumps · ${G.stats.manualTrips} manual</small>`)+
    stat('Warp record',`WF ${maxW}`);

  const q=logQuery.trim().toLowerCase();
  const list=$('logList');
  if(list){
    list.innerHTML='';
    const frag=document.createDocumentFragment();
    let shown=0;
    for(const sys of dests){
      if(logFilter==='charted' && !isSystemCharted(sys)) continue;
      if(logFilter==='systems' && sys.siteKind) continue;
      if(logFilter==='sites' && !sys.siteKind) continue;
      const sysMatch = q && (sys.name.toLowerCase().includes(q) || (sys.tagline||'').toLowerCase().includes(q));
      const worlds=sys.planets.filter(p=>{
        if(logFilter==='found' && !isDiscovered(p)) return false;
        if(logFilter==='missing' && isDiscovered(p)) return false;
        if(!q || sysMatch) return true;
        return p.name.toLowerCase().includes(q) || (p.type||'').toLowerCase().includes(q) ||
               (p.desc||'').toLowerCase().includes(q);
      });
      if(!worlds.length) continue;
      shown+=worlds.length;
      const done=discoveredInSystem(sys), chartedSys=isSystemCharted(sys);
      const block=document.createElement('div');
      block.className='logSys'+(chartedSys?' charted':'');
      const lyTxt=sys.ly===0?'home':fmtLy(sys.ly);
      const warpBtn=sys.id!==G.systemId?`<button class="logWarp" data-warp="${escHtml(sys.id)}">🌀 Warp</button>`:'';
      const rows=worlds.map(p=>{
        const d=isDiscovered(p);
        return `<button class="logWorld ${d?'found':'missing'}" data-sys="${escHtml(sys.id)}" data-wi="${sys.planets.indexOf(p)}">
          <span class="dot" style="background:${escHtml(p.color)}"></span>
          <span class="lwName">${escHtml(p.name)}</span>
          <span class="lwType">${escHtml(p.type||'')}</span>
          <span class="lwState">${d?'✓':'○'}</span></button>`;
      }).join('');
      block.innerHTML=`<div class="logSysHead">
          <span class="logSysName">${sys.siteKind?'★ ':''}${escHtml(sys.name)}</span>
          <span class="logSysMeta">${lyTxt} · ${done}/${sys.planets.length} scanned</span>
          ${chartedSys?'<span class="logSysBadge">✓ CHARTED</span>':''}${warpBtn}
        </div><div class="logWorlds">${rows}</div>`;
      frag.appendChild(block);
    }
    if(shown) list.appendChild(frag);
    else list.innerHTML='<div class="logEmpty">No worlds match your filter — try another search or filter.</div>';
  }

  const at=$('achTitle');
  if(at){
    const unlockedN=ACHIEVEMENTS.filter(a=>G.achievements.has(a.id)).length;
    at.textContent=`🏆 Achievements (${unlockedN}/${ACHIEVEMENTS.length})`;
  }
  const ag=$('achGrid');
  if(ag){
    ag.innerHTML=ACHIEVEMENTS.map(a=>{
      const un=G.achievements.has(a.id);
      return `<div class="ach${un?' unlocked':''}">
        <div class="achIcon">${a.icon}</div>
        <div><div class="achName">${escHtml(a.name)}${un?' ✓':''}</div>
        <div class="achDesc">${escHtml(achievementDesc(a))}</div></div></div>`;
    }).join('');
  }
}
function initLogbookUI(){
  const b=$('btnLogbook');
  if(b) b.onclick=()=>{ openLogbook(); AudioEngine.pluck(587); };
  const bc=$('btnLogbookClose'); if(bc) bc.onclick=()=>closeLogbook();
  const m=$('logbookModal');
  if(m) m.addEventListener('click', e=>{ if(e.target===m) closeLogbook(); });
  const si=$('logSearch');
  if(si) si.oninput=()=>{ logQuery=si.value; renderLogbook(); };
  const nb=$('logNearest');
  if(nb) nb.onclick=()=>{
    // closest destination that still has at least one undiscovered world/feature
    const target=allDestinations()
      .filter(d=>d.planets.some(p=>!isDiscovered(p)))
      .sort((a,b)=>a.ly-b.ly)[0];
    if(!target){ toast('🎉 Everything is already discovered!'); return; }
    logFilter='missing'; logQuery=target.name;
    if(si) si.value=target.name;
    document.querySelectorAll('#logFilters button').forEach(x=>x.classList.toggle('sel',x.dataset.filter==='missing'));
    renderLogbook();
    toast(`🎯 Nearest undiscovered: ${target.name} · ${target.ly===0?'home':fmtLy(target.ly)}`, 4200);
  };
  document.querySelectorAll('#logFilters button').forEach(btn=>{
    btn.onclick=()=>{
      logFilter=btn.dataset.filter;
      document.querySelectorAll('#logFilters button').forEach(x=>x.classList.toggle('sel',x===btn));
      renderLogbook();
    };
  });
  const list=$('logList');
  if(list) list.addEventListener('click', e=>{
    const warp=e.target.closest('[data-warp]');
    if(warp){ const id=warp.dataset.warp; closeLogbook(); startInterstellarWarp(id); return; }
    const row=e.target.closest('.logWorld');
    if(!row) return;
    const sys=getSystem(row.dataset.sys);
    const p=sys && sys.planets[+row.dataset.wi];
    if(!p) return;
    if(sys.id===G.systemId){
      selectBody(p);
      toast(`${p.name} — F for autopilot, or fly there yourself`);
    } else {
      closeLogbook();
      galSelectedId=sys.id;
      toggleGalaxy(true);
      selectGalaxySystem(sys.id);
    }
  });
}

/* ---------- HUD ---------- */
function updateHUD(){
  const ship=G.ship, spd=V3.len(ship.vel);
  if(spd>190){
    const cFac=Math.pow(Math.max(ship.warp,1.01),10/3);
    let cTxt;
    if(cFac>=1e9) cTxt=(cFac/1e9).toFixed(2)+' billion×c';
    else if(cFac>=1e6) cTxt=Math.round(cFac/1e6)+'M×c';
    else if(cFac>=10) cTxt=Math.round(cFac)+'×c';
    else cTxt=cFac.toFixed(1)+'×c';
    $('speedVal').innerHTML=`${cTxt} <small>· warp</small>`;
  } else {
    $('speedVal').innerHTML=`${Math.round(spd*0.16)} <small>km/s · impulse</small>`;
  }
  $('warpStat').textContent=ship.warp>=100?String(Math.round(ship.warp)):ship.warp.toFixed(1);
  $('clockVal').textContent='Mission yr '+G.simYears.toFixed(1)+(G.timeDilation<0.98?` · ⏳×${G.timeDilation.toFixed(2)}`:'');

  const near=nearestBody();
  if(near.body) $('nearestVal').textContent=`${near.body.name} · ${fmtDist(near.dist, near.body)}`;
  const miniNear=$('mNearVal');
  if(miniNear) miniNear.textContent=near.body?`⌖ ${near.body.name} · ${fmtDist(near.dist, near.body)}`:'⌖ —';
  const miniClock=$('mClockVal');
  if(miniClock) miniClock.textContent='🕐 Yr '+G.simYears.toFixed(1)+(G.timeDilation<0.98?` · ⏳×${G.timeDilation.toFixed(2)}`:'');

  const b=G.selected;
  if(b){
    const d=V3.len(V3.sub(bodyPos(b), ship.pos));
    const shipLabel=escHtml(G.shipName||'SSV Aurora');
    if(b.kind==='star'){
      $('distShip').innerHTML=`🚀 From ${shipLabel}: <b>${fmtDist(d,b)}</b><br><span style="color:var(--muted)">★ ${b.type||''}</span>`;
    } else {
      const disc=isDiscovered(b);
      $('distShip').innerHTML=`🚀 From ${shipLabel}: <b>${fmtDist(d,b)}</b><br><span style="color:${disc?'#6ee7b7':'#fcd34d'}">${disc?'✓ Discovered & scanned':'○ Not yet discovered — fly close to scan'}</span>${G.autopilot===b?'<br><span style="color:#7dd3fc">🎯 Autopilot engaged — sit back, Captain</span>':''}`;
    }
  }
}
function updateWarpGauge(){
  const w=G.ship.warp;
  const wfTxt=w>=100?String(Math.round(w)):w.toFixed(1);
  const maxW=G.warpMax||9.9;
  // linear gauge up to 9.9; log scale (sized to the user's max) above that
  const logScale=maxW>9.9;
  $('warpFill').style.width=(logScale
    ? clamp(Math.log10(Math.max(w,1))/Math.log10(maxW)*100,0,100)
    : clamp((w-1)/8.9*100,0,100))+'%';
  const maxTxt=maxW>=100?String(Math.round(maxW)):maxW.toFixed(1);
  const txt = G.mode==='travel' ? `INTERSTELLAR · WF ${wfTxt}`
    : (logScale ? `WF ${wfTxt}` : `WF ${wfTxt} / ${maxTxt}`);
  if($('warpVal').dataset.t!==txt){ $('warpVal').textContent=txt; $('warpVal').dataset.t=txt; }
  $('warpBox').classList.toggle('hot', w>7.5);
}
function updateWarpTouchLabel(){
  const btn=$('btnWarpTouch'); if(!btn) return;
  btn.textContent = G.mode==='travel' ? '🌀 WARP IN PROGRESS…' : '🌀 HOLD TO ENGAGE WARP';
}

/* ---------- minimap (top-down, current system) ---------- */
function drawMinimap(){
  const c=$('minimap'); if(!c||!G.system) return;
  const mctx=c.getContext('2d');
  const W2=c.width, H2=c.height;
  mctx.fillStyle='rgba(2,4,14,.94)'; mctx.fillRect(0,0,W2,H2);
  // extent from planet positions
  let ext=_sextent();
  const scale=(Math.min(W2,H2)/2-14)/Math.max(ext,200);
  const mx=x=>W2/2+x*scale, my=z=>H2/2+z*scale;
  // orbits
  mctx.strokeStyle='rgba(255,255,255,.12)'; mctx.lineWidth=1;
  for(const p of G.system.planets){
    const par = p.parent<0?{x:0,z:0}:(()=>{const s=G.system.stars[p.parent];return{x:s.x,z:s.z};})();
    mctx.beginPath(); mctx.arc(mx(par.x),my(par.z),p.orbit*scale,0,TAU); mctx.stroke();
  }
  // stars
  for(const s of G.system.stars){
    mctx.fillStyle=s.color; mctx.shadowColor=s.glow; mctx.shadowBlur=7;
    mctx.beginPath(); mctx.arc(mx(s.x),my(s.z),Math.max(2.4,s.size*0.14),0,TAU); mctx.fill();
    mctx.shadowBlur=0;
  }
  // planets
  for(const p of G.system.planets){
    mctx.fillStyle=isDiscovered(p)?'#6ee7b7':p.color;
    mctx.beginPath(); mctx.arc(mx(p.x),my(p.z),Math.max(1.8,p.r*0.07+1),0,TAU); mctx.fill();
    if(G.selected===p){ mctx.strokeStyle='#fff'; mctx.stroke(); }
  }
  // autopilot course
  if(G.autopilot){
    mctx.strokeStyle='rgba(125,211,252,.75)'; mctx.setLineDash([4,3]);
    mctx.beginPath(); mctx.moveTo(mx(G.ship.pos.x),my(G.ship.pos.z));
    mctx.lineTo(mx(G.autopilot.x),my(G.autopilot.z)); mctx.stroke(); mctx.setLineDash([]);
  }
  // camera sight line
  mctx.strokeStyle='rgba(255,255,255,.25)';
  mctx.beginPath();
  mctx.moveTo(mx(G.cam.pos.x),my(G.cam.pos.z));
  const ft=focusTarget();
  mctx.lineTo(mx(ft.x),my(ft.z)); mctx.stroke();
  // ship triangle (heading in x-z plane)
  mctx.save();
  mctx.translate(mx(G.ship.pos.x),my(G.ship.pos.z));
  mctx.rotate(Math.atan2(G.ship.heading.z, G.ship.heading.x));
  mctx.fillStyle=G.ship.warp>1.5?'#7dd3fc':'#fbbf24';
  mctx.shadowColor=mctx.fillStyle; mctx.shadowBlur=6;
  mctx.beginPath(); mctx.moveTo(6,0); mctx.lineTo(-4,-3.4); mctx.lineTo(-2.2,0); mctx.lineTo(-4,3.4); mctx.closePath(); mctx.fill();
  mctx.restore();
}
function _sextent(){
  let ext=300;
  for(const p of G.system.planets){
    const par = p.parent<0?0:Math.hypot(G.system.stars[p.parent].x,G.system.stars[p.parent].z);
    ext=Math.max(ext, par+p.orbit+p.r);
  }
  return ext;
}

/* ---------- galaxy map ---------- */
let galSelectedId='sol';
let galHoverId=null;
function galLabelFits(g, boxes, x, y, text, force){
  const w=g.measureText(text).width+8, h=14;
  const box={x:x-w/2, y:y-h+3, w, h};
  if(!force){
    for(const b of boxes){
      if(box.x < b.x+b.w && box.x+box.w > b.x && box.y < b.y+b.h && box.y+box.h > b.y) return false;
    }
  }
  boxes.push(box);
  return true;
}
function galShortName(sys){ return sys.name.split('—')[0].trim(); }
function drawGalHoverTip(g, sys, w, h){
  if(!sys) return;
  const nm=galShortName(sys);
  const sub=(sys.ly===0?'Home system':fmtLy(sys.ly)+' away')+' · '+(sys.tagline||'');
  const subTxt=sub.length>52?sub.slice(0,50)+'…':sub;
  g.font='700 12px system-ui';
  const tw=Math.max(g.measureText(nm).width, (()=>{ g.font='500 10.5px system-ui'; return g.measureText(subTxt).width; })());
  const bw=Math.min(w-16, tw+22), bh=42;
  const bx=14, by=h-bh-14;
  g.fillStyle='rgba(6,10,24,.92)'; g.strokeStyle='rgba(125,211,252,.45)'; g.lineWidth=1;
  g.beginPath(); g.roundRect ? g.roundRect(bx,by,bw,bh,9) : g.rect(bx,by,bw,bh); g.fill(); g.stroke();
  g.textAlign='left'; g.fillStyle='#f1f5ff'; g.font='700 12px system-ui';
  g.fillText(nm,bx+11,by+17);
  g.fillStyle='rgba(190,205,240,.85)'; g.font='500 10.5px system-ui';
  g.fillText(subTxt,bx+11,by+32);
}
const galBgStars=[];
(function(){
  const h={s:12345};
  const rnd=()=>{ h.s=(Math.imul(h.s,1664525)+1013904223)>>>0; return h.s/4294967296; };
  for(let i=0;i<260;i++) galBgStars.push({x:rnd(),y:rnd(),r:rnd()*1.3+0.4,a:0.25+rnd()*0.6});
})();
/* galaxy-structure view: schematic Milky Way with spiral arms */
let galView='local';
const GAL_ARMS=[
  {a:-0.20, name:'Sagittarius Arm'},
  {a:1.35,  name:'Perseus Arm'},
  {a:2.95,  name:'Scutum–Centaurus Arm'},
  {a:4.55,  name:'Norma Arm'},
];
const galArmDots=[];
(function(){
  const h={s:987654};
  const rnd=()=>{ h.s=(Math.imul(h.s,1664525)+1013904223)>>>0; return h.s/4294967296; };
  for(const arm of GAL_ARMS){
    for(let i=0;i<300;i++){
      const t=Math.pow(rnd(),0.75);
      galArmDots.push({
        ang:arm.a + t*2.35 + (rnd()+rnd()-1)*0.30*(1-t*0.55),
        radF:0.10+0.90*t,
        r:0.6+rnd()*1.7, a:0.22+rnd()*0.6,
        tint:rnd()<0.16?'#ffb3c8':(rnd()<0.3?'#ffe3ae':'#bcd4ff')
      });
    }
  }
  for(let i=0;i<420;i++){ // central bulge
    galArmDots.push({ang:rnd()*TAU, radF:Math.pow(rnd(),2)*0.24,
      r:0.6+rnd()*1.5, a:0.3+rnd()*0.6, tint:rnd()<0.6?'#ffe3ae':'#ffffff'});
  }
})();
function galCenter(w,h){ return {x:w*0.36, y:h*0.5}; }
function galRadius(w,h){ return Math.min(w,h)*0.47; }
function galSunPos(w,h){
  const c=galCenter(w,h), R=galRadius(w,h), a=-0.45;
  return {x:c.x+Math.cos(a)*R*0.58, y:c.y+Math.sin(a)*R*0.58};
}
function _clampMapPoint(p,w,h){
  // keep far-away destinations (e.g. Andromeda, 2.5M ly) clickable inside the canvas
  return {x:clamp(p.x,32,w-32), y:clamp(p.y,38,h-30)};
}
function galaxyDestPos(sys, w, h){
  if(galView!=='galaxy') return galaxyMapPos(sys,w,h);
  if(sys.siteKind){
    const c=galCenter(w,h), R=galRadius(w,h);
    const a=sys.galAng||0, f=sys.galFrac||0;
    return _clampMapPoint({x:c.x+Math.cos(a)*R*f, y:c.y+Math.sin(a)*R*f},w,h);
  }
  const sun=galSunPos(w,h);
  return _clampMapPoint({x:sun.x+sys.gx*0.66, y:sun.y+sys.gz*0.66},w,h);
}
function drawGalMarker(g, sys, p, isCur, isSel, now, showLabel){
  const col=sys.stars[0].color, glow=sys.stars[0].glow;
  const rad=isCur?9:6.5;
  const grd=g.createRadialGradient(p.x,p.y,0,p.x,p.y,rad*3.2);
  grd.addColorStop(0,col); grd.addColorStop(0.3,glow+'77'); grd.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=grd; g.beginPath(); g.arc(p.x,p.y,rad*3.2,0,TAU); g.fill();
  if(sys.siteKind){
    // diamond marker for major sites
    g.save(); g.translate(p.x,p.y); g.rotate(Math.PI/4);
    g.fillStyle= sys.blackHoleMarker?'#000':'#ffffff';
    g.strokeStyle=glow; g.lineWidth=1.6;
    const s2=isCur?5.4:4.2;
    g.beginPath(); g.rect(-s2,-s2,s2*2,s2*2); g.fill(); g.stroke();
    g.restore();
  } else {
    g.fillStyle='#fff';
    g.beginPath(); g.arc(p.x,p.y,isCur?3.6:2.6,0,TAU); g.fill();
  }
  if(isCur){
    const rr=rad+5+Math.sin(now*0.005)*2;
    g.strokeStyle='#7dd3fc'; g.lineWidth=1.6;
    g.beginPath(); g.arc(p.x,p.y,rr,0,TAU); g.stroke();
  }
  if(isSel&&!isCur){
    g.strokeStyle='#fff'; g.lineWidth=1.6;
    g.beginPath(); g.arc(p.x,p.y,rad+5,0,TAU); g.stroke();
  }
  const charted=typeof isSystemCharted==='function' && isSystemCharted(sys);
  if(charted){
    g.strokeStyle='rgba(110,255,190,.9)'; g.lineWidth=1.5;
    g.beginPath(); g.arc(p.x,p.y,rad+9,0,TAU); g.stroke();
  }
  if(showLabel){
    const nm=sys.name.split('—')[0].trim();
    g.font=(isSel?'800':'600')+' 11px system-ui'; g.textAlign='center';
    g.fillStyle='rgba(0,0,0,.65)'; g.fillText(nm,p.x+1,p.y-rad-8);
    g.fillStyle=isSel?'#ffffff':'rgba(220,228,255,.9)';
    g.fillText(nm,p.x,p.y-rad-9);
  }
}
function drawGalaxyStructure(g, w, h, now){
  const c=galCenter(w,h), R=galRadius(w,h);
  const sun=galSunPos(w,h);
  // halo
  let hg=g.createRadialGradient(c.x,c.y,R*0.1,c.x,c.y,R*1.05);
  hg.addColorStop(0,'rgba(120,140,230,.10)');
  hg.addColorStop(1,'rgba(120,140,230,0)');
  g.fillStyle=hg; g.beginPath(); g.arc(c.x,c.y,R*1.05,0,TAU); g.fill();
  // spiral arms + bulge dots
  for(const d of galArmDots){
    const rr=d.radF*R;
    const x=c.x+Math.cos(d.ang)*rr, y=c.y+Math.sin(d.ang)*rr;
    g.globalAlpha=d.a; g.fillStyle=d.tint;
    g.beginPath(); g.arc(x,y,d.r,0,TAU); g.fill();
  }
  g.globalAlpha=1;
  // central bulge glow
  const bg=g.createRadialGradient(c.x,c.y,0,c.x,c.y,R*0.27);
  bg.addColorStop(0,'rgba(255,214,150,.30)');
  bg.addColorStop(1,'rgba(255,214,150,0)');
  g.fillStyle=bg; g.beginPath(); g.arc(c.x,c.y,R*0.27,0,TAU); g.fill();
  // distance rings
  g.strokeStyle='rgba(255,255,255,.09)'; g.setLineDash([4,6]);
  [0.3,0.58,0.85].forEach((f,i)=>{
    g.beginPath(); g.arc(c.x,c.y,R*f,0,TAU); g.stroke();
    g.fillStyle='rgba(180,195,235,.5)'; g.font='10px system-ui'; g.textAlign='left';
    g.fillText(['~10k ly','~26k ly · Sun\'s orbit','~50k ly'][i], c.x+R*f*0.72, c.y-R*f*0.72);
  });
  g.setLineDash([]);
  // arm labels
  g.font='600 11px system-ui'; g.textAlign='center';
  for(const arm of GAL_ARMS){
    const a=arm.a+0.82*2.35, rr=R*0.84;
    const x=c.x+Math.cos(a)*rr, y=c.y+Math.sin(a)*rr;
    g.fillStyle='rgba(160,190,255,.55)';
    g.fillText(arm.name, x, y);
  }
  // route: Sun -> selected major site
  const selDest=getSystem(galSelectedId);
  if(selDest && selDest.siteKind && selDest.id!==G.systemId){
    const p=galaxyDestPos(selDest,w,h);
    g.strokeStyle='rgba(251,191,36,.55)'; g.setLineDash([6,5]); g.lineWidth=1.4;
    g.beginPath(); g.moveTo(sun.x,sun.y); g.lineTo(p.x,p.y); g.stroke();
    g.setLineDash([]);
  }
  // local-systems inset around the Sun
  g.strokeStyle='rgba(125,211,252,.4)'; g.setLineDash([5,5]);
  g.beginPath(); g.arc(sun.x,sun.y,94,0,TAU); g.stroke(); g.setLineDash([]);
  g.fillStyle='rgba(125,211,252,.75)'; g.font='700 10px system-ui'; g.textAlign='center';
  g.fillText('LOCAL SYSTEMS · magnified', sun.x, sun.y+108);
  // destinations (markers first, then collision-managed labels)
  const dests=allDestinations(), labelBoxes=[], labelQueue=[];
  for(const sys of dests){
    const p=galaxyDestPos(sys,w,h);
    const isCur=sys.id===G.systemId, isSel=sys.id===galSelectedId, isHov=sys.id===galHoverId;
    drawGalMarker(g, sys, p, isCur, isSel, now, false);
    if(isHov && !isSel){
      g.strokeStyle='rgba(125,211,252,.8)'; g.lineWidth=1.4;
      g.beginPath(); g.arc(p.x,p.y,12,0,TAU); g.stroke();
    }
    if(isCur){
      g.fillStyle='#7dd3fc'; g.font='700 10px system-ui'; g.textAlign='center';
      g.fillText('YOU ARE HERE', p.x, p.y+26);
    }
    labelQueue.push({sys,p,pri:(isSel||isHov||isCur)?2:(sys.siteKind?1:0),force:isSel||isHov||isCur});
  }
  labelQueue.sort((a,b)=>b.pri-a.pri);
  for(const {sys,p,force} of labelQueue){
    // Phones: only label the local neighbourhood + whatever is selected.
    // Every marker stays tappable and the destination picker lists them all.
    if(isTouchUI() && !force && !(sys.ly<=60)) continue;
    if(!force && !sys.siteKind && sys.id!=='sol' && !(sys.ly<=50)) continue;
    const nm=galShortName(sys);
    g.font=(sys.id===galSelectedId?'800':'600')+' 11px system-ui';
    if(!galLabelFits(g,labelBoxes,p.x,p.y-12,nm,force)) continue;
    g.textAlign='center';
    g.fillStyle='rgba(0,0,0,.65)'; g.fillText(nm,p.x+1,p.y-8);
    g.fillStyle=(sys.id===galSelectedId||sys.id===galHoverId)?'#ffffff':'rgba(220,228,255,.9)';
    g.fillText(nm,p.x,p.y-9);
  }
  drawGalHoverTip(g, galHoverId ? getSystem(galHoverId) : null, w, h);
  // galactic centre caption
  g.fillStyle='rgba(255,214,150,.8)'; g.font='700 10px system-ui'; g.textAlign='center';
  g.fillText('GALACTIC CENTRE', c.x, c.y-R*0.30);
  const t=$('galHint');
  if(t) t.textContent='The Milky Way (schematic) · Sol sits in the Orion Spur between the Sagittarius & Perseus arms · ★ = major sites · green ring = fully charted · click any marker';
}
function galaxyMapPos(sys, w, h){
  const cx=w*0.40, cy=h*0.5;
  const scale=Math.min(w,h)*0.0038;
  return _clampMapPoint({x:cx+sys.gx*scale, y:cy+sys.gz*scale},w,h);
}
function drawGalaxy(now){
  const c=$('galaxyCanvas'); if(!c) return;
  const g=c.getContext('2d');
  const w=c.width, h=c.height;
  g.fillStyle='#040612'; g.fillRect(0,0,w,h);
  for(const s of galBgStars){
    g.globalAlpha=s.a; g.fillStyle='#dbe4ff';
    g.beginPath(); g.arc(s.x*w,s.y*h,s.r,0,TAU); g.fill();
  }
  g.globalAlpha=1;
  if(galView==='galaxy'){ drawGalaxyStructure(g,w,h,now); return; }
  const cx=w*0.40, cy=h*0.5;
  // distance rings (log scale, matching gx/gz)
  const scale=Math.min(w,h)*0.0038;
  [10,50,250,1000].forEach(ly=>{
    const rm=(15+34*Math.log10(1+ly))*scale;
    g.strokeStyle='rgba(255,255,255,.10)'; g.setLineDash([5,6]);
    g.beginPath(); g.arc(cx,cy,rm,0,TAU); g.stroke(); g.setLineDash([]);
    g.fillStyle='rgba(180,195,235,.55)'; g.font='11px system-ui'; g.textAlign='left';
    g.fillText(ly+' ly', cx+rm*0.72, cy-rm*0.72);
  });
  // routes from current system (faint)
  const cur=G.system;
  const cp=galaxyMapPos(cur,w,h);
  for(const sys of allDestinations()){
    if(sys.id===cur.id) continue;
    const p=galaxyMapPos(sys,w,h);
    g.strokeStyle='rgba(125,211,252,.13)';
    g.beginPath(); g.moveTo(cp.x,cp.y); g.lineTo(p.x,p.y); g.stroke();
  }
  // systems & major sites (markers first, then cooperative labels)
  const dests=allDestinations(), labels=[], labelBoxes=[];
  for(const sys of dests){
    const p=galaxyMapPos(sys,w,h);
    const isCur=sys.id===G.systemId, isSel=sys.id===galSelectedId, isHov=sys.id===galHoverId;
    const col=sys.stars[0].color;
    const rad=isCur?10:7;
    const grd=g.createRadialGradient(p.x,p.y,0,p.x,p.y,rad*3.4);
    grd.addColorStop(0,col); grd.addColorStop(0.25,sys.stars[0].glow+'88'); grd.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=grd; g.beginPath(); g.arc(p.x,p.y,rad*3.4,0,TAU); g.fill();
    if(sys.siteKind){
      g.save(); g.translate(p.x,p.y); g.rotate(Math.PI/4);
      g.fillStyle= sys.id==='sgrA' ? '#000000' : '#ffffff';
      g.strokeStyle=sys.stars[0].glow; g.lineWidth=1.8;
      const s2=isCur?6:4.6;
      g.beginPath(); g.rect(-s2,-s2,s2*2,s2*2); g.fill(); g.stroke();
      g.restore();
    } else {
      g.fillStyle='#fff'; g.beginPath(); g.arc(p.x,p.y,isCur?4:3,0,TAU); g.fill();
    }
    if(isCur){
      const rr=rad+5+Math.sin(now*0.005)*2;
      g.strokeStyle='#7dd3fc'; g.lineWidth=1.6;
      g.beginPath(); g.arc(p.x,p.y,rr,0,TAU); g.stroke();
      g.fillStyle='#7dd3fc'; g.font='700 11px system-ui'; g.textAlign='center';
      g.fillText('YOU ARE HERE', p.x, p.y+rr+16);
    }
    if(isHov && !isSel){
      g.strokeStyle='rgba(125,211,252,.8)'; g.lineWidth=1.4;
      g.beginPath(); g.arc(p.x,p.y,rad+4,0,TAU); g.stroke();
    }
    if(isSel&&!isCur){
      g.strokeStyle='#fff'; g.lineWidth=1.6;
      g.beginPath(); g.arc(p.x,p.y,rad+6,0,TAU); g.stroke();
    }
    if(isSystemCharted(sys)){
      g.strokeStyle='rgba(110,255,190,.9)'; g.lineWidth=1.6;
      g.beginPath(); g.arc(p.x,p.y,rad+10,0,TAU); g.stroke();
    }
    labels.push({sys,p,rad,pri:(isSel||isHov||isCur)?3:(sys.siteKind?2:(sys.ly<=50?1:0)),force:isSel||isHov||isCur});
  }
  labels.sort((a,b)=>b.pri-a.pri);
  for(const {sys,p,rad,force} of labels){
    if(isTouchUI() && !force && !(sys.ly<=60)) continue;
    const nm=galShortName(sys);
    g.font=(sys.id===galSelectedId?'800':'600')+' 12px system-ui';
    if(!galLabelFits(g,labelBoxes,p.x,p.y-rad-3,nm,force)) continue;
    g.textAlign='center';
    g.fillStyle='rgba(0,0,0,.6)'; g.fillText(nm,p.x+1,p.y-rad-8);
    g.fillStyle=(sys.id===galSelectedId||sys.id===galHoverId)?'#ffffff':'rgba(220,228,255,.85)';
    g.fillText(nm,p.x,p.y-rad-9);
  }
  drawGalHoverTip(g, galHoverId ? getSystem(galHoverId) : null, w, h);
  const t=$('galHint');
  if(t) t.textContent=`${allDestinations().length} destinations (★ = major sites) · green ring = fully charted · distances true, directions schematic · click a marker to choose where to warp`;
}
function selectGalaxySystem(id){
  galSelectedId=id;
  const sys=getSystem(id);
  const pick=$('galPick');
  if(pick && pick.value!==id && [...pick.options].some(o=>o.value===id)) pick.value=id;
  $('galName').textContent=sys.name;
  $('galKick').style.color=sys.stars[0].color;
  $('galKick').textContent = sys.siteKind ? '★ MAJOR SITE' : 'DESTINATION SYSTEM';
  const done=discoveredInSystem(sys), total=sys.planets.length;
  $('galMeta').textContent=`${sys.ly===0?'Home system':sys.ly+' light-years away'} · ${sys.tagline} · ${done}/${total} scanned${isSystemCharted(sys)?' ✓':''}`;
  $('galDesc').textContent=sys.desc;
  $('galPlanets').innerHTML=sys.planets.map(p=>{
    const d=isDiscovered(p);
    return `<span class="gchip"><i style="background:${p.color}"></i>${p.name}${d?' ✓':''}</span>`;
  }).join('');
  const btn=$('btnGalWarp');
  if(id===G.systemId){
    btn.textContent='● You are here'; btn.classList.remove('on'); btn.disabled=true;
  } else {
    btn.textContent=`🌀 Warp to ${sys.name.split('—')[0].trim()}`; btn.classList.add('on'); btn.disabled=false;
  }
}
function toggleGalaxy(force){
  const m=$('galaxyModal');
  const open = force!==undefined?force:!m.classList.contains('open');
  if(open){
    closePanels('galaxyModal');
    galHoverId=null;
  }
  m.classList.toggle('open', open);
  if(open){ galSelectedId=G.systemId; selectGalaxySystem(galSelectedId); drawGalaxy(performance.now()); }
}
function toggleHelp(force){
  const m=$('helpModal'); if(!m) return;
  const open=force!==undefined?force:!m.classList.contains('open');
  if(open) closePanels('helpModal');
  m.classList.toggle('open', open);
}

/* ---------- ship hangar: fleet selection + customisation ---------- */
const SHIP_TINTS=[
  ['Stock hull',null,'#c7d2e8'],
  ['Solar gold',[1.3,1.05,0.55],'#e8c268'],
  ['Crimson',[1.35,0.55,0.5],'#e06060'],
  ['Nebula teal',[0.55,1.2,1.15],'#3fd8c8'],
  ['Void dark',[0.42,0.48,0.68],'#46506e'],
  ['Rose quartz',[1.25,0.72,0.98],'#f0a6d8']
];
const ENGINE_COLORS=[
  ['Ion blue','#7dd3fc'],['Amber drive','#fbbf24'],['Plasma green','#4ade80'],
  ['Violet impulse','#a78bfa'],['Crimson burn','#f87171']
];
function syncShipBtn(){
  const M=SHIP_MODELS[G.shipModel];
  const b=$('btnShipModel');
  if(b) b.textContent='🚀 Ship: '+(M?M.name:G.shipModel);
  const hud=$('shipNameHud');
  if(hud){
    hud.textContent='Ship: ';
    const nameEl=document.createElement('b');
    nameEl.textContent=G.shipName||'SSV Aurora';
    hud.appendChild(nameEl);
    hud.appendChild(document.createTextNode(' · '+(M?M.name:'explorer')));
  }
}
function selectShip(id){
  if(!SHIP_MODELS[id]) return;
  G.shipModel=id;
  G.ship._swapT=performance.now();
  saveShipCfg(); syncShipBtn();
  const sm=$('shipModal');
  if(sm && sm.classList.contains('open')) buildHangar();
  AudioEngine.pluck(500+SHIP_ORDER.indexOf(id)*70);
}
function cycleShip(){
  const i=SHIP_ORDER.indexOf(G.shipModel);
  selectShip(SHIP_ORDER[(i+1)%SHIP_ORDER.length]);
  toast(`🚀 ${SHIP_MODELS[G.shipModel].name} — ${SHIP_MODELS[G.shipModel].desc}`);
}
function openHangar(){
  closePanels('shipModal');
  buildHangar();
  $('shipModal').classList.add('open');
}
function closeHangar(){ const sm=$('shipModal'); if(sm) sm.classList.remove('open'); }
function buildHangar(){
  const M=SHIP_MODELS[G.shipModel];
  const pn=$('shipPanelName');
  if(pn) pn.textContent=(G.shipName||'SSV Aurora')+' · '+M.name;
  const cards=$('shipCards');
  if(cards){
    cards.innerHTML=SHIP_ORDER.map(id=>{
      const m=SHIP_MODELS[id], sel=id===G.shipModel;
      return `<div class="shipCard${sel?' sel':''}" data-ship="${id}">
        <div class="scName">${m.name}</div>
        <div class="scSpec">${m.len||''} · Crew ${m.crew||'?'} · ${m.spec||''}</div>
        <div class="scDesc">${m.desc}</div>
        <div class="scFoot"><span>${sel?'✓ CURRENT SHIP':''}</span><button class="scFly">${sel?'Flying':'Fly this ship'}</button></div>
      </div>`;
    }).join('');
    cards.querySelectorAll('.shipCard').forEach(c=>c.onclick=()=>selectShip(c.dataset.ship));
  }
  const tr=$('tintRow');
  if(tr){
    tr.innerHTML=SHIP_TINTS.map((t,i)=>`<button class="sw${JSON.stringify(G.shipTint)===JSON.stringify(t[1])?' sel':''}" data-tint="${i}" title="${t[0]}" style="background:${t[2]}"></button>`).join('');
    tr.querySelectorAll('.sw').forEach(b=>b.onclick=()=>{
      G.shipTint=SHIP_TINTS[+b.dataset.tint][1];
      saveShipCfg(); buildHangar(); AudioEngine.pluck(740);
    });
  }
  const er=$('engRow');
  if(er){
    er.innerHTML=ENGINE_COLORS.map((c,i)=>`<button class="sw${G.engineColor===c[1]?' sel':''}" data-eng="${i}" title="${c[0]}" style="background:${c[1]}"></button>`).join('');
    er.querySelectorAll('.sw').forEach(b=>b.onclick=()=>{
      G.engineColor=ENGINE_COLORS[+b.dataset.eng][1];
      saveShipCfg(); buildHangar(); AudioEngine.pluck(820);
    });
  }
  const ni=$('shipNameIn');
  if(ni){
    ni.value=G.shipName||'SSV Aurora';
    ni.oninput=()=>{
      G.shipName=ni.value.trim()||'SSV Aurora';
      const p2=$('shipPanelName');
      if(p2) p2.textContent=G.shipName+' · '+SHIP_MODELS[G.shipModel].name;
      saveShipCfg(); syncShipBtn();
    };
  }
  const tl=$('tglLights');
  if(tl){
    tl.textContent='💡 Nav lights & windows: '+(G.shipLights?'ON':'OFF');
    tl.classList.toggle('on',!!G.shipLights);
    tl.onclick=()=>{ G.shipLights=!G.shipLights; saveShipCfg(); buildHangar(); AudioEngine.pluck(660); };
  }
  const tt=$('tglTrail');
  if(tt){
    tt.textContent='🌠 Warp trail: '+(G.shipTrail?'ON':'OFF');
    tt.classList.toggle('on',!!G.shipTrail);
    tt.onclick=()=>{ G.shipTrail=!G.shipTrail; saveShipCfg(); buildHangar(); AudioEngine.pluck(660); };
  }
}

/* ---------- settings menu (⚙): max warp, display, quality, data ---------- */
function fmtWarpMax(v){ return v>=100?Math.round(v).toLocaleString('en-US'):v.toFixed(1); }
function applyWarpMax(v,announce=true){
  const raw=Number(v);
  v=Number.isFinite(raw)&&raw>0 ? clamp(Math.round(raw*10)/10,2,100000) : 9.9;
  G.warpMax=v;
  if(G.ship.warp>v) G.ship.warp=v; // clamp immediately if the new cap is lower
  saveSettings();
  if(announce) toast(`♾ Max warp set to WF ${fmtWarpMax(v)} — hold SHIFT to spool up to it`);
  syncSettingsUI();
  AudioEngine.pluck(740);
}
function openSettings(){
  closePanels('settingsModal');
  syncSettingsUI();
  $('settingsModal').classList.add('open');
}
function closeSettings(){ const m=$('settingsModal'); if(m) m.classList.remove('open'); }
function syncSettingsUI(){
  const now=$('warpMaxNow');
  if(now) now.textContent='WF '+fmtWarpMax(G.warpMax);
  document.querySelectorAll('.warpPresets button').forEach(b=>b.classList.toggle('sel',Math.abs(+b.dataset.max-G.warpMax)<0.001));
  const sn=$('setNames');
  if(sn){ sn.textContent='🏷 Destination names: '+(G.destNames?'ON':'OFF'); sn.classList.toggle('on',!!G.destNames); }
  const ss=$('setSound');
  const syncSound=()=>{
    if(ss){ ss.textContent=AudioEngine.on?'🔊 Sound: ON':'🔇 Sound: OFF'; ss.classList.toggle('on',!!AudioEngine.on); }
    const bs=$('btnSound');
    if(bs){ bs.textContent=AudioEngine.on?'🔊 Sound on':'🔇 Sound off'; bs.classList.toggle('on',!!AudioEngine.on); }
  };
  syncSound();
  const qr=$('qualityRow');
  if(qr){
    const modes=[['auto','Auto'],['high','High'],['med','Balanced'],['lite','Lite']];
    qr.innerHTML=modes.map(m=>`<button class="qBtn${G.perfQuality===m[0]?' sel':''}" data-q="${m[0]}">${m[1]}</button>`).join('');
    qr.querySelectorAll('.qBtn').forEach(b=>b.onclick=()=>{ G.perfQuality=b.dataset.q; saveSettings(); syncSettingsUI(); AudioEngine.pluck(700); });
  }
  const fl=$('btnFullscreen');
  if(fl){
    const on=!!document.fullscreenElement;
    fl.textContent=on?'⛶ Exit fullscreen':'⛶ Fullscreen';
    fl.classList.toggle('on',on);
  }
  const wl=$('btnWakeLock');
  if(wl){
    wl.textContent='💡 Keep screen awake: '+(G.keepAwake?'ON':'OFF');
    wl.classList.toggle('on',!!G.keepAwake);
  }
}

/* ============================================================
   MOBILE COCKPIT — joystick, action pad, bottom sheets, galaxy
   destination picker, fullscreen / rotation lock / wake lock.
   ============================================================ */
const MOBILE_SHEETS=['mission','info'];
function closeMobileSheets(){
  MOBILE_SHEETS.forEach(id=>{
    const el=$(id); if(el) el.classList.remove('showMobile');
  });
  const sc=$('sheetScrim'); if(sc) sc.classList.remove('show');
}
function openMobileSheet(id){
  const el=$(id); if(!el) return;
  MOBILE_SHEETS.forEach(x=>{
    const e=$(x); if(e && x!==id) e.classList.remove('showMobile');
  });
  el.classList.add('showMobile');
  const sc=$('sheetScrim'); if(sc) sc.classList.add('show');
  haptic(8);
}
function toggleMobileSheet(id){
  const el=$(id);
  if(el && el.classList.contains('showMobile')) closeMobileSheets();
  else openMobileSheet(id);
}
function showTouchTips(){
  const w=$('mobileWarn'); if(!w) return;
  w.classList.add('show');
}
function hideTouchTips(){
  const w=$('mobileWarn'); if(w) w.classList.remove('show');
  try{ localStorage.setItem('sol3d-touch-tip-v1','1'); }catch(e){}
}
function toggleFullscreen(){
  const el=document.documentElement;
  if(!document.fullscreenElement){
    try{
      const p=el.requestFullscreen && el.requestFullscreen({navigationUI:'hide'});
      if(p && p.catch) p.catch(()=>toast('⛶ Fullscreen is not available in this browser'));
      haptic(10);
    }catch(e){ toast('⛶ Fullscreen is not available in this browser'); }
  } else {
    try{ const p=document.exitFullscreen && document.exitFullscreen(); if(p&&p.catch) p.catch(()=>{}); }catch(e){}
  }
}
function lockLandscape(){
  if(!document.fullscreenElement) toggleFullscreen();
  setTimeout(()=>{
    const so=(typeof screen!=='undefined')?screen.orientation:null;
    if(so && so.lock){
      so.lock('landscape').then(()=>toast('🔁 Landscape locked')).catch(()=>toast('🔁 Rotation lock is not available here'));
    } else {
      toast('🔁 Rotation lock is not available here');
    }
  }, 420);
}
function initMobileUI(){
  initTouchStick($('stickBase'), $('stickKnob'));
  initTouchFlight($('btnThrustUp'), $('btnThrustDown'), $('btnTouchBrake'));

  const course=$('btnTouchCourse');
  if(course) course.onclick=()=>{ toggleAutopilot(G.selected&&G.selected.kind==='planet'?G.selected:null); haptic(10); };
  const cam=$('btnTouchCam');
  if(cam) cam.onclick=()=>{ cycleFocus(); haptic(8); };
  const info=$('btnTouchInfo');
  if(info) info.onclick=()=>{ openMobileSheet('info'); haptic(8); };
  const mission=$('btnTouchMission');
  if(mission) mission.onclick=()=>{ toggleMobileSheet('mission'); haptic(8); };
  const map=$('btnTouchMap');
  if(map) map.onclick=()=>{ toggleGalaxy(true); haptic(8); };
  const galX=$('btnGalCloseX');
  if(galX) galX.onclick=()=>toggleGalaxy(false);
  const hangar=$('btnHangarTop');
  if(hangar) hangar.onclick=()=>{ openHangar(); AudioEngine.pluck(587); };

  const mc=$('btnMissionClose'); if(mc) mc.onclick=()=>closeMobileSheets();
  const ic=$('btnInfoClose'); if(ic) ic.onclick=()=>closeMobileSheets();
  const scrim=$('sheetScrim'); if(scrim) scrim.onclick=()=>closeMobileSheets();

  // tutorial / help
  const ok=$('btnMobileOk');
  if(ok) ok.onclick=()=>{ hideTouchTips(); if(typeof syncWakeLock==='function') syncWakeLock(); AudioEngine.pluck(660); };
  const mh=$('btnMobileHelp');
  if(mh) mh.onclick=()=>{ hideTouchTips(); toggleHelp(true); };

  // display helpers
  const fs=$('btnFullscreen'); if(fs) fs.onclick=()=>toggleFullscreen();
  const ls=$('btnLandscape'); if(ls) ls.onclick=()=>lockLandscape();
  const wl=$('btnWakeLock');
  if(wl) wl.onclick=()=>{
    G.keepAwake=!G.keepAwake; saveSettings(); syncSettingsUI();
    if(typeof syncWakeLock==='function') syncWakeLock();
    haptic(10);
  };
  const tips=$('btnTouchTips');
  if(tips) tips.onclick=()=>{ closeSettings(); showTouchTips(); };

  // mobile canvas: draw the galaxy map at (roughly) CSS resolution so its
  // labels and markers stay legible on a phone instead of shrinking 920→360.
  const gc=$('galaxyCanvas');
  if(gc && isTouchUI()){
    const fit=()=>{
      const w=clamp(Math.round(window.innerWidth),340,760);
      if(gc.width!==w){ gc.width=w; gc.height=Math.round(w*560/920); }
      const m=$('galaxyModal');
      if(m && m.classList.contains('open')) drawGalaxy(performance.now());
    };
    fit();
    addEventListener('resize', fit);
  }

  // mobile-first destination picker inside the galaxy map
  const pick=$('galPick');
  if(pick && !pick.options.length){
    const add=(label,list)=>{
      if(!list || !list.length) return;
      const og=document.createElement('optgroup'); og.label=label;
      list.forEach(s=>{
        const o=document.createElement('option');
        o.value=s.id;
        o.textContent=`${s.siteKind?'★ ':''}${s.name}${s.ly===0?' · home':' · '+fmtLy(s.ly)}`;
        og.appendChild(o);
      });
      pick.appendChild(og);
    };
    add('Star systems',SYSTEMS);
    add('Major galactic sites',typeof SITES!=='undefined'?SITES:[]);
    pick.value=G.systemId;
    pick.onchange=()=>{
      if(!pick.value) return;
      galSelectedId=pick.value;
      selectGalaxySystem(pick.value);
      drawGalaxy(performance.now());
      AudioEngine.pluck(740);
      haptic(8);
    };
  }
}
document.addEventListener('fullscreenchange',()=>{
  if(typeof syncSettingsUI==='function') syncSettingsUI();
});

/* ---------- travel overlay ---------- */
function updateTravelBar(){
  const wrap=$('travelWrap'); if(!wrap) return;
  if(G.mode==='travel' && G.travel){
    wrap.classList.add('show');
    const pct=clamp(G.travel.t/G.travel.dur*100,0,100);
    $('travelFill').style.width=pct+'%';
    $('travelText').textContent=`🌀 Interstellar warp → ${G.travel.toName} · ${G.travel.ly} ly · ${Math.round(pct)}%`;
  } else if(G.manualWarp){
    wrap.classList.add('show');
    const dest=getSystem(G.manualWarp.id);
    const mw=G.manualWarp;
    const pct=clamp(mw.pct*100,0,100);
    const remTxt=fmtLy(manualWarpRemainingLy(dest?dest.ly:0, mw.pct));
    const stateTxt=mw.state==='paused'?' · ⏸ progress held':(mw.state==='offcourse'?' · ⚠ off-course':' — keep heading at the star');
    $('travelFill').style.width=pct+'%';
    $('travelText').textContent=`🧭 Manual warp → ${dest?dest.name:mw.id} · ${Math.round(pct)}% · ≈${remTxt} to go · WF ${G.ship.warp>=100?Math.round(G.ship.warp):G.ship.warp.toFixed(1)}${stateTxt}`;
  } else {
    wrap.classList.remove('show');
  }
}
