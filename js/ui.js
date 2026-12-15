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
  if(!silent && b.kind==='planet' && !isDiscovered(b)){
    // gentle hint only
  }
}
function syncCourseBtn(){
  const btn=$('btnCourse'); if(!btn) return;
  if(!G.selected || G.selected.kind!=='planet'){
    btn.textContent='🎯 Set course'; btn.classList.remove('on'); return;
  }
  if(G.autopilot===G.selected){ btn.textContent='✖ Cancel course'; btn.classList.add('on'); }
  else { btn.textContent='🎯 Set course'; btn.classList.remove('on'); }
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
  // destinations
  for(const sys of allDestinations()){
    const p=galaxyDestPos(sys,w,h);
    const isCur=sys.id===G.systemId, isSel=sys.id===galSelectedId;
    const showLabel = !!sys.siteKind || isCur || isSel || sys.id==='sol';
    drawGalMarker(g, sys, p, isCur, isSel, now, showLabel);
    if(isCur){
      g.fillStyle='#7dd3fc'; g.font='700 10px system-ui'; g.textAlign='center';
      g.fillText('YOU ARE HERE', p.x, p.y+26);
    }
  }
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
  // systems & major sites
  for(const sys of allDestinations()){
    const p=galaxyMapPos(sys,w,h);
    const isCur=sys.id===G.systemId, isSel=sys.id===galSelectedId;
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
    if(isSel&&!isCur){
      g.strokeStyle='#fff'; g.lineWidth=1.6;
      g.beginPath(); g.arc(p.x,p.y,rad+6,0,TAU); g.stroke();
    }
    if(isSystemCharted(sys)){
      g.strokeStyle='rgba(110,255,190,.9)'; g.lineWidth=1.6;
      g.beginPath(); g.arc(p.x,p.y,rad+10,0,TAU); g.stroke();
    }
    // label
    g.font=(isSel?'800':'600')+' 12px system-ui'; g.textAlign='center';
    g.fillStyle='rgba(0,0,0,.6)'; g.fillText(sys.name.split('—')[0].trim(), p.x+1, p.y-rad-9);
    g.fillStyle=isSel?'#ffffff':'rgba(220,228,255,.85)';
    g.fillText(sys.name.split('—')[0].trim(), p.x, p.y-rad-10);
  }
  const t=$('galHint');
  if(t) t.textContent=`${allDestinations().length} destinations (★ = major sites) · green ring = fully charted · distances true, directions schematic · click a marker to choose where to warp`;
}
function selectGalaxySystem(id){
  galSelectedId=id;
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
  m.classList.toggle('open', open);
  if(open){ galSelectedId=G.systemId; selectGalaxySystem(galSelectedId); drawGalaxy(performance.now()); }
}
function toggleHelp(force){
  const m=$('helpModal'); if(!m) return;
  const open=force!==undefined?force:!m.classList.contains('open');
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
