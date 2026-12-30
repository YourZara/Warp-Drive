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
  if(G.cam.focus==='body' && G.selected!==b)G.cam.dist=clamp((b.rVis||b.rAU||.005)*6,.002,500000);
  G.selected=b;
  const star=b.kind==='star', sys=getSystem(b.systemId);
  $('infoKick').textContent = star ? '★ STAR' : '◉ WORLD UNDER INSPECTION';
  $('infoKick').style.color = b.color;
  $('infoName').textContent = b.name;
  $('targetDot').style.background=b.color;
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
  if(!silent && b.kind==='planet' && !isDiscovered(b)){
    // gentle hint only
  }
}
function syncCourseBtn(){
  const btn=$('btnCourse'); if(!btn) return;
  $('mcAuto').setAttribute('aria-pressed',String(!!G.autopilot));
  if(!G.selected || G.selected.kind!=='planet'){
    btn.textContent='Set course'; btn.classList.remove('on'); btn.disabled=true; return;
  }
  btn.disabled=false;
  if(G.autopilot===G.selected){ btn.textContent='Cancel course'; btn.classList.add('on'); }
  else { btn.textContent='Set course'; btn.classList.remove('on'); }
}
function toggleAutopilot(p){
  if(!p || p.kind!=='planet'){ toast('🎯 Select a planet first, then set course'); return; }
  if(G.autopilot===p){ autopilotOff(); toast('Autopilot disengaged — you have the con'); return; }
  G.autopilot=p;
  toast(`🎯 Course set for ${p.name} — hold ${touchState.active?'Warp':'SHIFT'} to accelerate`, 3800);
  AudioEngine.pluck(523);
  syncCourseBtn();
}
function autopilotOff(){ G.autopilot=null; syncCourseBtn(); }

/* ---------- camera focus ---------- */
function setFocusMode(m, silent){
  const old=G.cam.focus;
  G.cam.focus=m;
  if(old!==m){
    if(m==='body' && G.selected) G.cam.dist=clamp((G.selected.rVis||G.selected.rAU||0.005)*6,0.002,500000);
    else if(m==='ship') G.cam.dist=0.03;
    else if(m==='overview') G.cam.dist=clamp(Math.max(1,...G.system.planets.map(p=>p.orbit||0))*2.7,0.03,500000);
  }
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
}
function openLogbook(){
  // keep only one full-screen panel in front at a time
  closePanels('logbookModal');
  renderLogbook();
  const m=$('logbookModal'); if(m) m.classList.add('open');
  const si=$('logSearch'); if(si) setTimeout(()=>si.focus(), 40);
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
      .sort((a,b)=>galaxyDistTo(a)-galaxyDistTo(b))[0];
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
      selectBody(p); closeLogbook();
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
  const ship=G.ship, spd=V3.len(G.mode==='travel'||G.manualWarp?ship.galaxyVel:ship.vel);
  const kmps = spd * 149597870.7;
  const cFrac = kmps/299792.458;
  if(ship.warp>1.05){
    const cTxt = cFrac>=1e6 ? (cFrac/1e6).toFixed(2)+'M c' : cFrac>=1000 ? (cFrac/1000).toFixed(2)+'k c' : cFrac>=1 ? cFrac.toFixed(2)+' c' : (cFrac*100).toFixed(3)+'% c';
    const kmTxt = kmps>=1e9 ? (kmps/1e9).toFixed(2)+'B km/s' : kmps>=1e6 ? (kmps/1e6).toFixed(2)+'M km/s' : Math.round(kmps).toLocaleString()+' km/s';
    $('speedVal').innerHTML=`${cTxt} <small>· ${kmTxt}</small>`;
  } else {
    const kmTxt = kmps>=100 ? Math.round(kmps).toLocaleString() : kmps.toFixed(2);
    $('speedVal').innerHTML=`${kmTxt} <small>km/s · impulse (${(cFrac*100).toFixed(4)}% c)</small>`;
  }
  $('warpStat').textContent=ship.warp>=100?String(Math.round(ship.warp)):ship.warp.toFixed(1);
  $('clockVal').textContent='Mission yr '+G.simYears.toFixed(1)+(G.timeDilation<0.98?` · ⏳×${G.timeDilation.toFixed(2)}`:'');

  $('flightStatus').textContent=G.mode==='travel'?'TRANSIT':G.autopilot?'AUTOPILOT':ship.warp>1.05?'WARP ACTIVE':'IMPULSE';
  const shortSpeed=cFrac>=1e6?(cFrac/1e6).toFixed(1)+'M c':cFrac>=1000?(cFrac/1000).toFixed(1)+'k c':cFrac>=1?cFrac.toFixed(1)+' c':kmps>=1000?(kmps/1000).toFixed(1)+'k km/s':Math.round(kmps)+' km/s';
  const shortMode=G.mode==='travel'?'TRANSIT':G.autopilot?'AUTO':ship.warp>1.05?'WARP '+(ship.warp>=100?Math.round(ship.warp):ship.warp.toFixed(1)):'IMPULSE';
  $('mobileTelemetry').textContent=shortMode+' · '+shortSpeed;
  $('mcAuto').setAttribute('aria-pressed',String(!!G.autopilot));
  $('aimLabel').textContent=G.autopilot?'COURSE: '+G.autopilot.name.toUpperCase():G.cam.focus==='body'?'TARGET LOCK':G.cam.focus==='overview'?'SYSTEM VIEW':'FREE FLIGHT';
  $('btnAutoFlight').classList.toggle('on',!!G.autopilot);
  $('btnAutoFlight').setAttribute('aria-pressed',String(!!G.autopilot));
  const near=nearestBody();
  if(near.body) $('nearestVal').textContent=`${near.body.name} · ${fmtDist(near.dist, near.body)}`;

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
    : clamp((w-1)/Math.max(maxW-1,.2)*100,0,100))+'%';
  $('mobileWarpFill').style.width=$('warpFill').style.width;
  const maxTxt=maxW>=100?String(Math.round(maxW)):maxW.toFixed(1);
  const txt = G.mode==='travel' ? `INTERSTELLAR · WF ${wfTxt}`
    : (logScale ? `WF ${wfTxt}` : `WF ${wfTxt} / ${maxTxt}`);
  if($('warpVal').dataset.t!==txt){ $('warpVal').textContent=txt; $('warpVal').dataset.t=txt; }
  $('warpBox').classList.toggle('hot', w>7.5);
}
function updateWarpTouchLabel(){
  const btn=$('btnWarpTouch'); if(!btn) return;
  syncWarpControls();
  btn.textContent = G.mode==='travel' ? '🌀 WARP IN PROGRESS…' : '🌀 HOLD TO ENGAGE WARP';
}

/* ---------- minimap (top-down, current system) ---------- */
function radarView(){
  const c=$('minimap'), w=c.width,h=c.height;
  const radius=Math.max(.00001,_sextent()*1.15/G.radarZoom);
  // At auto range show the whole system; zooming follows the ship.
  const center=G.radarZoom>1.01?G.ship.pos:{x:0,z:0};
  const scale=(Math.min(w,h)/2-17)/radius;
  return {w,h,radius,center,scale,mx:x=>w/2+(x-center.x)*scale,my:z=>h/2+(z-center.z)*scale};
}
function setRadarZoom(z,persist=true){
  G.radarZoom=clamp(z,.25,1048576); if(persist)saveSettings();drawMinimap();
}
function bindRadarControls(){
  $('radarIn').onclick=()=>setRadarZoom(G.radarZoom*2);
  $('radarOut').onclick=()=>setRadarZoom(G.radarZoom/2);
  $('radarReset').onclick=()=>setRadarZoom(1);
  $('radarZoom').oninput=e=>setRadarZoom(2**Number(e.target.value));
  const radar=$('minimap'),touches=new Map();
  let pinchDistance=0,ignoreClickUntil=-1;
  const distance=()=>{const [a,b]=touches.values();return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0;};
  radar.addEventListener('wheel',e=>{e.preventDefault();setRadarZoom(G.radarZoom*(e.deltaY<0?1.5:1/1.5));},{passive:false});
  radar.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='touch'||touches.size>=2)return;
    touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
    try{radar.setPointerCapture(e.pointerId);}catch(_){}
    if(touches.size===2){pinchDistance=distance();ignoreClickUntil=Infinity;}
  });
  radar.addEventListener('pointermove',e=>{
    if(!touches.has(e.pointerId))return;
    touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(touches.size===2){
      const d=distance();if(pinchDistance>5&&d>5)setRadarZoom(G.radarZoom*d/pinchDistance,false);
      pinchDistance=d;
    }
  });
  const finish=e=>{
    if(!touches.has(e.pointerId))return;
    touches.delete(e.pointerId);
    if(ignoreClickUntil===Infinity){saveSettings();if(!touches.size)ignoreClickUntil=performance.now()+300;}
    pinchDistance=0;
  };
  ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>radar.addEventListener(ev,finish));
  radar.addEventListener('click',e=>{
    if(performance.now()<ignoreClickUntil)return;
    const c=radar,r=c.getBoundingClientRect(),v=radarView();
    const x=(e.clientX-r.left)*v.w/r.width,y=(e.clientY-r.top)*v.h/r.height;
    const b=[...G.system.stars,...G.system.planets].map(b=>({b,d:Math.hypot(v.mx(b.x)-x,v.my(b.z)-y)})).sort((a,b)=>a.d-b.d)[0];
    if(b&&b.d<18) selectBody(b.b);
  });
}
function drawMinimap(){
  const c=$('minimap'); if(!c||!G.system) return;
  const mctx=c.getContext('2d'),{w:W2,h:H2,radius,center,scale,mx,my}=radarView();
  mctx.fillStyle='#050e1b';mctx.fillRect(0,0,W2,H2);
  const cx=W2/2,cy=H2/2,rr=Math.min(W2,H2)/2-17;
  mctx.save();mctx.beginPath();mctx.arc(cx,cy,rr,0,TAU);mctx.clip();
  const bg=mctx.createRadialGradient(cx,cy,0,cx,cy,rr);
  bg.addColorStop(0,'#142c38');bg.addColorStop(1,'#061220');
  mctx.fillStyle=bg;mctx.fillRect(0,0,W2,H2);
  mctx.strokeStyle='rgba(103,217,219,.17)';mctx.lineWidth=1;
  for(let i=1;i<=4;i++){mctx.beginPath();mctx.arc(cx,cy,rr*i/4,0,TAU);mctx.stroke();}
  mctx.beginPath();mctx.moveTo(cx-rr,cy);mctx.lineTo(cx+rr,cy);mctx.moveTo(cx,cy-rr);mctx.lineTo(cx,cy+rr);mctx.stroke();
  const visible=(x,y)=>Math.hypot(x-cx,y-cy)<=rr;
  for(const p of G.system.planets){
    const par=p.parent<0?{x:0,z:0}:G.system.stars[p.parent];
    const px=mx(par.x),py=my(par.z),r=p.orbit*scale,d=Math.hypot(px-cx,py-cy);
    if(Math.abs(d-r)>rr && d>rr) continue;
    if(r>1e6)continue;
    mctx.strokeStyle=G.selected===p?'rgba(110,231,220,.65)':'rgba(150,192,210,.17)';
    mctx.beginPath();mctx.arc(px,py,r,0,TAU);mctx.stroke();
  }
  for(const b of [...G.system.stars,...G.system.planets]){
    const x=mx(b.x), y=my(b.z);if(!visible(x,y))continue;
    const star=b.kind==='star';mctx.fillStyle=star?b.color:isDiscovered(b)?'#6ee7b7':b.color;
    mctx.shadowColor=mctx.fillStyle;mctx.shadowBlur=star?8:0;
    mctx.beginPath();mctx.arc(x,y,clamp((b.rAU||b.rVis||.001)*scale,star?3:2,8),0,TAU);mctx.fill();mctx.shadowBlur=0;
    if(G.selected===b){mctx.strokeStyle='#a7fff2';mctx.beginPath();mctx.arc(x,y,10,0,TAU);mctx.stroke();}
    if(G.selected===b||star||G.radarZoom>=4){
      mctx.font='11px monospace';mctx.fillStyle='#a8c9cd';mctx.fillText(b.name.slice(0,18),x+9,y-5);
    }
  }
  if(G.autopilot){
    mctx.strokeStyle='rgba(125,211,252,.8)';mctx.setLineDash([5,4]);mctx.beginPath();mctx.moveTo(mx(G.ship.pos.x),my(G.ship.pos.z));mctx.lineTo(mx(G.autopilot.x),my(G.autopilot.z));mctx.stroke();mctx.setLineDash([]);
  }
  let sx=mx(G.ship.pos.x),sy=my(G.ship.pos.z);
  const dist=Math.hypot(sx-cx,sy-cy);
  if(dist>rr-10){sx=cx+(sx-cx)/dist*(rr-10);sy=cy+(sy-cy)/dist*(rr-10);}
  mctx.save();mctx.translate(sx,sy);mctx.rotate(Math.atan2(G.ship.heading.z,G.ship.heading.x));
  mctx.fillStyle='#f7c477';mctx.shadowColor='#f7c477';mctx.shadowBlur=7;
  mctx.beginPath();mctx.moveTo(9,0);mctx.lineTo(-6,-5);mctx.lineTo(-2,0);mctx.lineTo(-6,5);mctx.closePath();mctx.fill();mctx.restore();mctx.restore();
  mctx.strokeStyle='#48777d';mctx.beginPath();mctx.arc(cx,cy,rr,0,TAU);mctx.stroke();
  mctx.fillStyle='#90c4c9';mctx.font='10px monospace';mctx.textAlign='center';mctx.fillText('N',cx,12);mctx.fillText('S',cx,H2-4);mctx.textAlign='left';
  $('radarZoom').value=String(Math.log2(G.radarZoom));
  $('radarRange').textContent=fmtDist(radius)+' radius · '+(G.radarZoom>1.01?'SHIP CENTERED':'SYSTEM CENTERED');
}
function _sextent(){
  let ext=Math.max(.01,...G.system.stars.map(s=>Math.hypot(s.x,s.z)+(s.rAU||.01)));
  for(const p of G.system.planets){
    const par = p.parent<0?0:Math.hypot(G.system.stars[p.parent].x,G.system.stars[p.parent].z);
    ext=Math.max(ext, par+p.orbit+(p.rVis||0.001));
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
  // ---- live ship position in galaxy space (projected onto log-scaled map) ----
  const sp=G.ship.galaxyPos;
  let shipMapX=null, shipMapY=null;
  if(sp){
    const r=Math.hypot(sp.x, sp.z);
    if(r>0.001){
      const lyEq=Math.pow(r/5000, 1/0.6);
      const gm=15+34*Math.log10(1+lyEq);
      const dx=sp.x/r, dz=sp.z/r;
      shipMapX=cx+dx*gm*scale; shipMapY=cy+dz*gm*scale;
    } else {
      shipMapX=cx; shipMapY=cy;
    }
  }
  if(shipMapX!=null){
    // route line from current system to ship (when travelling)
    if(G.mode==='travel' && G.travel){
      const dest=getSystem(G.travel.toId);
      const dp=dest?dest.galaxyPos:null;
      if(dp){
        const dr=Math.hypot(dp.x, dp.z);
        let dmx=null, dmy=null;
        if(dr>0.001){
          const dly=Math.pow(dr/5000, 1/0.6);
          const dgm=15+34*Math.log10(1+dly);
          dmx=cx+(dp.x/dr)*dgm*scale; dmy=cy+(dp.z/dr)*dgm*scale;
        } else { dmx=cx; dmy=cy; }
        g.strokeStyle='rgba(251,191,36,.5)'; g.setLineDash([5,5]); g.lineWidth=1.4;
        g.beginPath(); g.moveTo(shipMapX, shipMapY); g.lineTo(dmx, dmy); g.stroke(); g.setLineDash([]);
      }
    }
    // ship dot
    g.save();
    g.translate(shipMapX, shipMapY);
    g.rotate(now*0.002);
    g.fillStyle='#7dd3fc';
    g.beginPath(); g.moveTo(0,-7); g.lineTo(5,3); g.lineTo(2,1); g.lineTo(-2,1); g.lineTo(-5,3); g.closePath(); g.fill();
    g.strokeStyle='#ffffff'; g.lineWidth=1.2;
    g.beginPath(); g.arc(0,0,9,0,TAU); g.stroke();
    g.restore();
    g.fillStyle='#7dd3fc'; g.font='700 11px system-ui'; g.textAlign='center';
    g.fillText('YOUR SHIP', shipMapX, shipMapY-14);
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
  if(typeof applyBookmarkButton==='function') applyBookmarkButton();
  const sys=getSystem(id);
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
        <canvas class="shipPreview" width="330" height="175" data-model="${id}" aria-label="${m.name} hull preview"></canvas>
        <div class="scName">${m.name}</div>
        <div class="scSpec">${m.len||''} · Crew ${m.crew||'?'} · ${m.spec||''}</div>
        <div class="scDesc">${m.desc}</div>
        <div class="scFoot"><span>${sel?'✓ CURRENT SHIP':''}</span><button class="scFly">${sel?'Flying':'Fly this ship'}</button></div>
      </div>`;
    }).join('');
    cards.querySelectorAll('.shipPreview').forEach(c=>drawShipPreview(c,SHIP_MODELS[c.dataset.model]));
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
const WARP_PRESETS=[1.2,2,4,6,9.9];
function syncWarpControls(){
  const sel=$('warpFactorSelect');if(!sel)return;
  const preset=WARP_PRESETS.includes(G.warpMax),transit=G.mode==='travel',deep=G.warpRange==='deep';
  sel.value=preset?String(G.warpMax):'custom';
  const b=$('warpRangeToggle');b.textContent=deep?'DEEP':'LOCAL';
  b.setAttribute('aria-pressed',String(deep));
  $('warpRangeNote').textContent=transit?'ADAPTIVE SLIPSTREAM · ROUTE LOCKED':deep?'DEEP SPACE · aim at a destination marker':'LOCAL FLIGHT · proximity limiter active';
  $('mcFactor').value=sel.value;
  $('mcCustomFactor').textContent=preset?'Custom':G.warpMax>=1000?(G.warpMax/1000).toFixed(G.warpMax%1000===0?0:1)+'k':fmtWarpMax(G.warpMax);
  $('mcFactorDown').disabled=!WARP_PRESETS.some(v=>v<G.warpMax);
  $('mcFactorUp').disabled=!WARP_PRESETS.some(v=>v>G.warpMax);
  const mr=$('mcRange');
  mr.textContent=transit?'ROUTE':deep?'DEEP':'LOCAL';
  mr.disabled=transit;
  mr.setAttribute('aria-pressed',String(!transit&&deep));
  if(transit&&!document.body.classList.contains('mobile-transit')){
    setMobileTools(false);
    if(touchState.active)clearFlightInputs();
  }
  document.body.classList.toggle('mobile-transit',transit);
}
function changeWarpPreset(step){
  const w=G.warpMax;
  const next=step>0?WARP_PRESETS.find(v=>v>w):[...WARP_PRESETS].reverse().find(v=>v<w);
  if(next!=null)applyWarpMax(next,false);
}
function bindWarpControls(){
  const select=e=>{if(e.target.value==='custom'){openSettings();syncWarpControls();}else applyWarpMax(+e.target.value,false);};
  $('warpFactorSelect').onchange=select;
  $('mcFactor').onchange=select;
  $('mcFactorDown').onclick=()=>changeWarpPreset(-1);
  $('mcFactorUp').onclick=()=>changeWarpPreset(1);
  const switchRange=()=>{
    if(G.mode==='travel'){toast('Route transit uses adaptive slipstream automatically.');return;}
    G.warpRange=G.warpRange==='local'?'deep':'local';
    if(G.warpRange==='local') G.manualWarp=null;
    saveSettings();syncWarpControls();updateTravelBar();
  };
  $('warpRangeToggle').onclick=switchRange;
  $('mcRange').onclick=switchRange;
  syncWarpControls();
}
function formatETA(seconds){
  if(!Number.isFinite(seconds)||seconds>86400) return '—';
  const n=Math.ceil(seconds);
  if(n<60)return n+'s';
  return Math.floor(n/60)+'m '+n%60+'s';
}
function applyWarpMax(v,announce=true){
  const raw=Number(v);
  v=Number.isFinite(raw)&&raw>0 ? clamp(Math.round(raw*10)/10,1.2,100000) : 9.9;
  G.warpMax=v;
  if(G.ship.warp>v) G.ship.warp=v; // clamp immediately if the new cap is lower
  saveSettings();
  if(announce) toast(`♾ Max warp set to WF ${fmtWarpMax(v)} — hold SHIFT to spool up to it`);
  syncSettingsUI(); syncWarpControls();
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
}

/* ---------- travel overlay ---------- */
function updateTravelBar(){
  const wrap=$('travelWrap'); if(!wrap) return;
  if(G.mode==='travel' && G.travel){
    const dest=getSystem(G.travel.toId);
    const dp=dest?dest.galaxyPos:null;
    const sp=G.ship.galaxyPos;
    let pct=0, remTxt=G.travel.ly+' ly',eta='—';
    if(dp){
      const distRem=Math.hypot(dp.x-sp.x, dp.y-sp.y, dp.z-sp.z);
      const effD=Math.max(1,G.travel?.totalDistAu||G.manualWarp?.totalDistAu||effDist(dest.ly||0));
      pct=clamp((effD-distRem)/effD*100,0,100);
      const remLy=distRem>0 ? distRem/LY_AU : 0;
      remTxt=fmtLy(remLy);
      eta=formatETA(distRem/Math.max(slipstreamSpeed(G.warpMax,effD)*.98,1e-12));
    }
    wrap.classList.add('show');
    $('travelFill').style.width=pct+'%';
    $('travelText').textContent=`🌀 Slipstream → ${G.travel.toName} · ${remTxt} · ETA ${eta} · ${Math.round(pct)}% · WF ${G.ship.warp>=100?Math.round(G.ship.warp):G.ship.warp.toFixed(1)}`;
  } else if(G.manualWarp){
    wrap.classList.add('show');
    const dest=getSystem(G.manualWarp.id);
    const mw=G.manualWarp;
    const dp=dest?dest.galaxyPos:null;
    const sp=G.ship.galaxyPos;
    let pct=0, remTxt=dest?dest.ly+' ly':'',eta='—';
    if(dp){
      const distRem=Math.hypot(dp.x-sp.x, dp.y-sp.y, dp.z-sp.z);
      const effD=Math.max(1,G.travel?.totalDistAu||G.manualWarp?.totalDistAu||effDist(dest.ly||0));
      pct=clamp((effD-distRem)/effD*100,0,100);
      const remLy=distRem>0 ? distRem/LY_AU : 0;
      remTxt=fmtLy(remLy);
      if(mw.state==='advancing')eta=formatETA(distRem/Math.max(slipstreamSpeed(G.warpMax,effD),1e-12));
    }
    const stateTxt=mw.state==='paused'?' · ⏸ progress held':(mw.state==='offcourse'?' · ⚠ off-course':' — keep heading at the star');
    $('travelFill').style.width=pct+'%';
    $('travelText').textContent=`🧭 Manual warp → ${dest?dest.name:mw.id} · ${Math.round(pct)}% · ≈${remTxt} to go · ETA ${eta} · WF ${G.ship.warp>=100?Math.round(G.ship.warp):G.ship.warp.toFixed(1)}${stateTxt}`;
  } else {
    wrap.classList.remove('show');
  }
}
