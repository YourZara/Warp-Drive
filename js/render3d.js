/* ============================================================
   render3d.js — real-time 3D rendering on Canvas2D:
   perspective projection, orbital camera, lit spheres with
   rotating surface features, true 3D ring planes, asteroid
   belts, starfield shell, warp streaks, and a low-poly
   3D starship mesh with per-face lighting.
   ============================================================ */
let VW = window.innerWidth, VH = window.innerHeight;
addEventListener('resize', ()=>{ VW=window.innerWidth; VH=window.innerHeight; });

/* ---------- starfield shell (directions on a sphere) ---------- */
const skyStars=[];
(function(){
  // distant dim stars (background layer)
  for(let i=0;i<900;i++){
    const u=Math.random()*2-1, th=Math.random()*TAU, s=Math.sqrt(1-u*u);
    skyStars.push({x:s*Math.cos(th), y:u, z:s*Math.sin(th),
      r:Math.random()*0.9+0.3, a:Math.random()*0.35+0.1, tw:Math.random()*TAU,
      layer:0,
      tint:Math.random()<0.08?'#ffd9a0':(Math.random()<0.15?'#a8c8ff':'#dbe6ff')});
  }
  // bright foreground stars
  for(let i=0;i<400;i++){
    const u=Math.random()*2-1, th=Math.random()*TAU, s=Math.sqrt(1-u*u);
    skyStars.push({x:s*Math.cos(th), y:u, z:s*Math.sin(th),
      r:Math.random()*1.8+0.7, a:Math.random()*0.7+0.25, tw:Math.random()*TAU,
      layer:1,
      tint:Math.random()<0.12?'#ffd9a0':(Math.random()<0.22?'#b8d4ff':'#ffffff')});
  }
  // rare colorful giants
  for(let i=0;i<60;i++){
    const u=Math.random()*2-1, th=Math.random()*TAU, s=Math.sqrt(1-u*u);
    skyStars.push({x:s*Math.cos(th), y:u, z:s*Math.sin(th),
      r:Math.random()*2.2+1.2, a:Math.random()*0.5+0.3, tw:Math.random()*TAU,
      layer:2,
      tint:Math.random()<0.35?'#ffb36b':(Math.random()<0.5?'#a8e6ff':'#ff8fab')});
  }
  // milky-way band: dense points concentrated near a tilted great circle
  const n=V3.norm({x:0.35,y:1,z:0.22});
  const u=V3.norm(V3.cross(n,{x:1,y:0,z:0}));
  const v=V3.cross(n,u);
  for(let i=0;i<1400;i++){
    const th=Math.random()*TAU;
    const off=((Math.random()+Math.random()-1)*0.14);
    let d=V3.add(V3.add(V3.scale(u,Math.cos(th)), V3.scale(v,Math.sin(th))), V3.scale(n,off));
    d=V3.norm(d);
    skyStars.push({x:d.x,y:d.y,z:d.z, r:Math.random()*1.0+0.35,
      a:Math.random()*0.45+0.08, tw:Math.random()*TAU,
      layer:1,
      tint:Math.random()<0.30?'#cfe0ff':'#e8eefc'});
  }
  // galactic core direction glow points (toward Sagittarius A* region)
  for(let i=0;i<200;i++){
    const th=Math.random()*TAU;
    const dmag=0.85+Math.random()*0.25;
    const d=V3.norm({x:Math.cos(th)*dmag, y:(Math.random()-0.5)*0.25, z:Math.sin(th)*dmag});
    skyStars.push({x:d.x,y:d.y,z:d.z, r:Math.random()*1.3+0.5,
      a:Math.random()*0.6+0.2, tw:Math.random()*TAU,
      layer:2,
      tint:'#ffd9a0'});
  }
})();

/* interstellar warp tunnel streaks */
const tunnel=[];
for(let i=0;i<240;i++) tunnel.push({ang:Math.random()*TAU, rad:Math.random()*900, speed:0.5+Math.random()*1.4, len:0.5+Math.random()});

/* ---------- colour helpers ---------- */
function shadeColor(hex, amt){ // amt -1..1
  let r,g,b;
  if(hex[0]==='#'){ const n=parseInt(hex.slice(1),16); r=(n>>16)&255; g=(n>>8)&255; b=n&255; }
  else { r=g=b=200; }
  if(amt>=0){ r+= (255-r)*amt; g+=(255-g)*amt; b+=(255-b)*amt; }
  else { r*= (1+amt); g*=(1+amt); b*=(1+amt); }
  return `rgb(${r|0},${g|0},${b|0})`;
}

/* ---------- camera ---------- */
const camSmooth = {pos:V3.make(0,0,0), init:false};
function focusTarget(){
  const cam=G.cam;
  if(cam.focus==='body' && G.selected) return bodyPos(G.selected);
  if(cam.focus==='overview') return {x:0,y:0,z:0};
  // ship: look slightly ahead of the ship's velocity
  const lead = G.ship.warp>1.4 ? 0.30 : 0.12;
  return V3.add(G.ship.pos, V3.scale(G.ship.vel, lead));
}
function updateCamera(dt){
  const cam=G.cam;
  const target=focusTarget();
  if(!camSmooth.init || V3.len(V3.sub(target,camSmooth.pos))>4000){
    camSmooth.pos=V3.clone(target); camSmooth.init=true;
  } else {
    const k=1-Math.pow(0.0001, dt); // smooth ~ fast catch-up
    camSmooth.pos=V3.lerp(camSmooth.pos, target, clamp(k,0,1));
  }
  const cp=Math.cos(cam.pitch), sp=Math.sin(cam.pitch);
  const off={ x:cam.dist*cp*Math.sin(cam.yaw), y:cam.dist*sp, z:cam.dist*cp*Math.cos(cam.yaw) };
  cam.pos=V3.add(camSmooth.pos, off);
  cam.fwd=V3.norm(V3.sub(camSmooth.pos, cam.pos));
  let right=V3.cross(cam.fwd,{x:0,y:1,z:0});
  if(V3.len(right)<0.001) right=V3.cross(cam.fwd,{x:0,y:0,z:1});
  cam.right=V3.norm(right);
  cam.up=V3.cross(cam.right, cam.fwd);
}
let _focal=600;
function project(p){
  const cam=G.cam;
  const dx=p.x-cam.pos.x, dy=p.y-cam.pos.y, dz=p.z-cam.pos.z;
  const depth=dx*cam.fwd.x + dy*cam.fwd.y + dz*cam.fwd.z;
  if(depth<0.000001) return null;
  const x=dx*cam.right.x + dy*cam.right.y + dz*cam.right.z;
  const y=dx*cam.up.x + dy*cam.up.y + dz*cam.up.z;
  const s=_focal/depth;
  return {x:VW/2 + x*s, y:VH/2 - y*s, depth, s};
}

/* ---------- planet sphere ---------- */
function drawPlanetSphere(p, pr, now){
  if(G.system.siteKind && drawDeepEntity(p,pr,now)) return;
  if(drawDetailedWorld(p,pr,now)) return;
  const rPx=Math.max(pr.r, 1.1);
  const star=parentStarOf(p);
  const sp = star._proj;
  let lx=0.6, ly=-0.7; // light direction in screen space (toward star)
  if(sp){ const dx=sp.x-pr.x, dy=sp.y-pr.y, l=Math.hypot(dx,dy)||1; lx=dx/l; ly=dy/l; }

  ctx.save();
  ctx.beginPath(); ctx.arc(pr.x,pr.y,rPx,0,TAU); ctx.clip();

  // base terminator gradient (light side -> dark side)
  const g=ctx.createLinearGradient(pr.x+lx*rPx, pr.y+ly*rPx, pr.x-lx*rPx*1.15, pr.y-ly*rPx*1.15);
  g.addColorStop(0, shadeColor(p.color,0.45));
  g.addColorStop(0.40, p.color);
  g.addColorStop(0.62, shadeColor(p.color,-0.25));
  g.addColorStop(1, p.dark);
  ctx.fillStyle=g; ctx.fillRect(pr.x-rPx, pr.y-rPx, rPx*2, rPx*2);

  // specular highlight on the star-facing limb
  const spec=ctx.createRadialGradient(pr.x+lx*rPx*0.25, pr.y+ly*rPx*0.25, rPx*0.02, pr.x+lx*rPx*0.25, pr.y+ly*rPx*0.25, rPx*0.55);
  spec.addColorStop(0,'rgba(255,255,255,.55)');
  spec.addColorStop(0.45,'rgba(255,255,255,0)');
  spec.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=spec; ctx.fillRect(pr.x-rPx,pr.y-rPx,rPx*2,rPx*2);

  // surface features in the planet's tilted frame
  ctx.save();
  ctx.translate(pr.x,pr.y); ctx.rotate(p.tilt||0);
  const big = rPx>7;
  if(p.bands){
    const bands=['rgba(255,255,255,.22)','rgba(0,0,0,.16)','rgba(255,240,210,.18)','rgba(0,0,0,.12)','rgba(255,255,255,.14)','rgba(0,0,0,.18)'];
    const bh=(rPx*2)/bands.length;
    bands.forEach((c,i)=>{ ctx.fillStyle=c; ctx.fillRect(-rPx*1.05, -rPx+bh*i, rPx*2.1, bh); });
    if(p.name==='Jupiter'){
      const sx=Math.sin(p.rot*0.7)*rPx*0.45;
      ctx.fillStyle='#c95a3d';
      ctx.beginPath(); ctx.ellipse(sx, rPx*0.32, rPx*0.30, rPx*0.16, 0, 0, TAU); ctx.fill();
      ctx.fillStyle='#e8836a';
      ctx.beginPath(); ctx.ellipse(sx, rPx*0.32, rPx*0.17, rPx*0.08, 0, 0, TAU); ctx.fill();
      ctx.fillStyle='#d4a876';
      ctx.beginPath(); ctx.ellipse(sx+3, rPx*0.28, rPx*0.12, rPx*0.06, 0, 0, TAU); ctx.fill();
    }
  }
  if(big){
    for(const spot of p.spots){
      const lon=spot.lon+p.rot;
      const cosL=Math.cos(lon);
      if(cosL<=-0.15) continue; // on the far side
      const sx=Math.sin(lon)*rPx*0.92;
      const sy=spot.lat*rPx;
      const sr=spot.size*rPx*(0.7+0.3*cosL);
      if(p.feature==='earth'){
        ctx.fillStyle='rgba(44,158,82,.90)';
        ctx.beginPath(); ctx.arc(sx,sy,sr,0,TAU); ctx.fill();
        ctx.beginPath(); ctx.arc(sx+sr*0.7,sy+sr*0.3,sr*0.55,0,TAU); ctx.fill();
        ctx.fillStyle='rgba(235,235,240,.5)';
        ctx.beginPath(); ctx.arc(sx+sr*0.2,sy-sr*0.2,sr*0.42,0,TAU); ctx.fill();
      } else if(p.feature==='earthlike'){
        ctx.fillStyle=spot.dark?'rgba(46,110,70,.55)':'rgba(190,170,120,.42)';
        ctx.beginPath(); ctx.arc(sx,sy,sr,0,TAU); ctx.fill();
      } else if(p.feature==='venus'){
        ctx.strokeStyle='rgba(255,240,200,.45)'; ctx.lineWidth=Math.max(1,sr*0.4);
        ctx.beginPath(); ctx.arc(0,sy,rPx*0.88,0.4,2.4); ctx.stroke();
        ctx.strokeStyle='rgba(255,220,160,.25)'; ctx.lineWidth=Math.max(0.6,sr*0.25);
        ctx.beginPath(); ctx.arc(0,sy*0.5,rPx*0.7,0.2,2.6); ctx.stroke();
      } else if(p.feature==='neptune'||p.feature==='ice'){
        ctx.fillStyle=spot.dark?'rgba(10,20,90,.5)':'rgba(235,245,255,.55)';
        ctx.beginPath(); ctx.ellipse(sx,sy,sr*1.4,sr*0.5,0.3,0,TAU); ctx.fill();
      } else if(p.feature==='lava'){
        ctx.fillStyle=spot.dark?'rgba(70,16,4,.6)':'rgba(255,200,90,.78)';
        ctx.shadowColor='#ff8a2a'; ctx.shadowBlur=big?10:0;
        ctx.beginPath(); ctx.arc(sx,sy,sr,0,TAU); ctx.fill();
        ctx.shadowBlur=0;
        if(!spot.dark){
          ctx.fillStyle='rgba(255,248,220,.8)';
          ctx.beginPath(); ctx.arc(sx-sr*0.15,sy-sr*0.15,sr*0.36,0,TAU); ctx.fill();
        }
      } else { // rocky / mercury / mars craters & patches
        ctx.fillStyle=spot.dark?'rgba(0,0,0,.22)':'rgba(255,255,255,.15)';
        ctx.beginPath(); ctx.arc(sx,sy,sr,0,TAU); ctx.fill();
        if(p.feature==='mercury'||p.feature==='rocky'){
          ctx.strokeStyle='rgba(255,255,255,.18)'; ctx.lineWidth=Math.max(0.7,sr*0.16);
          ctx.beginPath(); ctx.arc(sx,sy,sr,Math.PI*1.1,Math.PI*1.8); ctx.stroke();
        }
      }
    }
    if(p.feature==='earth'||p.feature==='earthlike'){
      ctx.fillStyle='rgba(255,255,255,.92)';
      ctx.beginPath(); ctx.ellipse(0,-rPx*0.9,rPx*0.4,rPx*0.17,0,0,TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(0,rPx*0.92,rPx*0.33,rPx*0.14,0,0,TAU); ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.55)';
      ctx.beginPath(); ctx.ellipse(rPx*0.35,-rPx*0.45,rPx*0.28,rPx*0.12,0,0,TAU); ctx.fill();
    }
    if(p.feature==='mars'){
      ctx.fillStyle='rgba(255,255,255,.88)';
      ctx.beginPath(); ctx.ellipse(0,-rPx*0.93,rPx*0.3,rPx*0.13,0,0,TAU); ctx.fill();
    }
    if(p.feature==='earth'){
      ctx.strokeStyle='rgba(255,255,255,.4)'; ctx.lineWidth=Math.max(0.8,rPx*0.07);
      for(let i=-1;i<2;i++){ ctx.beginPath(); ctx.arc(0,i*rPx*0.38,rPx*0.9,0.5,2.1); ctx.stroke(); }
    }
  }
  ctx.restore(); // tilt frame

  // night-side shading + city lights for discovered Earth-like worlds
  const discovered = p.systemId && isDiscovered(p);
  const sh=ctx.createLinearGradient(pr.x+lx*rPx*0.9, pr.y+ly*rPx*0.9, pr.x-lx*rPx*0.35, pr.y-ly*rPx*0.35);
  sh.addColorStop(0.48,'rgba(0,0,8,0)');
  sh.addColorStop(1,'rgba(0,0,12,.55)');
  ctx.fillStyle=sh; ctx.fillRect(pr.x-rPx,pr.y-rPx,rPx*2,rPx*2);
  ctx.restore(); // release the clip set at the top of drawPlanetSphere

  // city lights on the night side of discovered habitable worlds
  if(discovered && (p.feature==='earth'||p.feature==='earthlike')){
    ctx.save();
    ctx.translate(pr.x,pr.y); ctx.rotate(p.tilt||0);
    for(const spot of p.spots){
      const lon=spot.lon+p.rot;
      const cosL=Math.cos(lon);
      if(cosL>=-0.05) continue; // only night side
      const sx=Math.sin(lon)*rPx*0.92;
      const sy=spot.lat*rPx;
      const sr=spot.size*rPx*(0.6+0.4*Math.abs(cosL));
      ctx.fillStyle=`rgba(255,220,140,${0.4+Math.random()*0.3})`;
      ctx.beginPath(); ctx.arc(sx,sy,sr*0.7,0,TAU); ctx.fill();
    }
    ctx.restore();
  }

  // subsurface scattering on terminator
  const ss=ctx.createRadialGradient(pr.x,pr.y,rPx*0.55,pr.x,pr.y,rPx*1.0);
  ss.addColorStop(0,'rgba(0,0,0,0)');
  ss.addColorStop(0.55,'rgba(0,0,0,0)');
  ss.addColorStop(1,'rgba(180,220,255,.12)');
  ctx.fillStyle=ss; ctx.beginPath(); ctx.arc(pr.x,pr.y,rPx*1.0,0,TAU); ctx.fill();

  // atmosphere rim
  ctx.save();
  const rim=ctx.createRadialGradient(pr.x,pr.y,rPx*0.85,pr.x,pr.y,rPx*1.12);
  rim.addColorStop(0,'rgba(0,0,0,0)');
  rim.addColorStop(1, shadeColor(p.color,0.2).replace('rgb','rgba').replace(')',',0.32)'));
  ctx.fillStyle=rim;
  ctx.beginPath(); ctx.arc(pr.x,pr.y,rPx*1.12,0,TAU); ctx.fill();
  ctx.restore();
}

/* rings drawn as true 3D circle bands in the planet's orbital plane */
function ringPasses(p, pr){
  const bands = p.name==='Uranus' ? [1.45,1.55,1.65,1.85,1.95] : [1.30,1.35,1.40,1.52,1.58,1.64,1.87,1.93,2.03,2.10,2.16,2.22,2.38];
  const col = p.ringColor ? p.ringColor.replace(/^rgba?\(/,'').replace(/\)$/,'').split(',').slice(0,3).join(',') : '214,190,145';
  const back=[], front=[];
  for(let bi=0;bi<bands.length;bi++){
    const fr=bands[bi], rr=(p.rVis||0.001)*fr;
    ctx.lineWidth=Math.max(.55, pr.r*(p.name==='Uranus'?.026:.055));
    ctx.strokeStyle=`rgba(${col},${p.name==='Uranus'?0.55:Math.max(.18,.76-bi*.034)})`;
    let prev=null;
    for(let i=0;i<=56;i++){
      const t=i/56*TAU, ca=Math.cos(t)*rr, sa=Math.sin(t)*rr;
      const w={x:p.x+p.e1[0]*ca+p.e2[0]*sa, y:p.y+p.e1[1]*ca+p.e2[1]*sa, z:p.z+p.e1[2]*ca+p.e2[2]*sa};
      const s=project(w);
      if(s && prev){
        const segDepth=(s.depth+prev.depth)/2;
        (segDepth>pr.depth?back:front).push({a:prev,b:s,col:ctx.strokeStyle,w:ctx.lineWidth});
      }
      prev=s;
    }
  }
  return {back, front};
}
function drawRingSegs(segs){
  ctx.lineCap='round';
  for(const sg of segs){
    ctx.strokeStyle=sg.col; ctx.lineWidth=sg.w;
    ctx.beginPath(); ctx.moveTo(sg.a.x,sg.a.y); ctx.lineTo(sg.b.x,sg.b.y); ctx.stroke();
  }
}

/* ---------- star drawing ---------- */
function drawStarBody(s, pr, now){
  const rPx=Math.max(pr.r,2);
  const pulse=1+Math.sin(now*0.002+s.phase*3)*0.02;
  const R=rPx*pulse;
  const tempCol = s.color||'#ffffff';

  if(s.blackHole||/black hole/i.test(s.type||'')){
    // accretion glow ambient — hotter inner, cooler outer
    const halo=ctx.createRadialGradient(pr.x,pr.y,R*0.4,pr.x,pr.y,R*4.2);
    halo.addColorStop(0,'rgba(255,180,90,.35)');
    halo.addColorStop(0.25,'rgba(255,120,40,.18)');
    halo.addColorStop(0.55,'rgba(255,70,20,.08)');
    halo.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=halo;
    ctx.beginPath(); ctx.arc(pr.x,pr.y,R*4.2,0,TAU); ctx.fill();
    // Tilted, multitemperature disk seen through gravitational lensing.
    ctx.save();ctx.translate(pr.x,pr.y);ctx.rotate(-.28);
    for(let i=8;i>=0;i--){
      ctx.strokeStyle=`rgba(255,${128+i*10},${65+i*7},${.12+(8-i)*.045})`;ctx.lineWidth=Math.max(.7,R*.09);
      ctx.beginPath();ctx.ellipse(0,0,R*(1.38+i*.22),R*(.34+i*.07),0,0,TAU);ctx.stroke();
    }
    ctx.restore();
    // the event horizon: a perfect black disc
    ctx.fillStyle='#020205';
    ctx.beginPath(); ctx.arc(pr.x,pr.y,R,0,TAU); ctx.fill();
    // inner photon ring — bright blue-white
    ctx.strokeStyle='rgba(200,230,255,.9)'; ctx.lineWidth=Math.max(1.5,R*0.12);
    ctx.shadowColor='#6fa8ff'; ctx.shadowBlur=20;
    ctx.beginPath(); ctx.arc(pr.x,pr.y,R*1.06,0,TAU); ctx.stroke();
    ctx.shadowBlur=0;
    // outer lensed ring — amber/orange
    ctx.strokeStyle='rgba(255,170,80,.65)'; ctx.lineWidth=Math.max(0.8,R*0.06);
    ctx.shadowColor='#ff9a3d'; ctx.shadowBlur=12;
    ctx.beginPath(); ctx.arc(pr.x,pr.y,R*1.22,0,TAU); ctx.stroke();
    ctx.shadowBlur=0;
    ctx.save();ctx.translate(pr.x,pr.y);ctx.rotate(-.28);
    ctx.strokeStyle='rgba(255,218,156,.8)';ctx.lineWidth=Math.max(.7,R*.1);
    ctx.beginPath();ctx.ellipse(0,0,R*1.85,R*.46,0,0,Math.PI);ctx.stroke();ctx.restore();
    return;
  }
  if(s.pulsar){
    // neutron star: tiny brilliant core with tight blue-white halo and rotation beam hint
    const halo=ctx.createRadialGradient(pr.x,pr.y,0,pr.x,pr.y,R*6);
    halo.addColorStop(0,'rgba(255,255,255,.98)');
    halo.addColorStop(0.15,'rgba(200,235,255,.8)');
    halo.addColorStop(0.4,'rgba(140,200,255,.35)');
    halo.addColorStop(1,'rgba(90,150,255,0)');
    ctx.fillStyle=halo;
    ctx.beginPath(); ctx.arc(pr.x,pr.y,R*6,0,TAU); ctx.fill();
    ctx.fillStyle='#ffffff';
    ctx.beginPath(); ctx.arc(pr.x,pr.y,Math.max(1.8,R*0.65),0,TAU); ctx.fill();
    return;
  }

  // Determine star color temperature for corona tint
  let coronaCol = s.glow||tempCol;
  // Main sequence / giant stars get a coronal aura scaled by size
  const coronaR = R*(2.6 + Math.log10(Math.max(rPx/8,1))*1.2);
  const g=ctx.createRadialGradient(pr.x,pr.y,0,pr.x,pr.y,coronaR);
  g.addColorStop(0, tempCol);
  g.addColorStop(0.14, coronaCol+'aa');
  g.addColorStop(0.32, coronaCol+'44');
  g.addColorStop(0.55, coronaCol+'11');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle=g;
  ctx.beginPath(); ctx.arc(pr.x,pr.y,coronaR,0,TAU); ctx.fill();

  // occasional solar flare / prominence on the limb
  if(s.flarePhase===undefined) s.flarePhase=Math.random()*TAU;
  s.flarePhase += 0.015*(1+s.phase);
  const flareAmp = Math.sin(s.flarePhase)*0.5+0.5;
  if(flareAmp>0.82 && R>4){
    const fx = pr.x + Math.cos(now*0.003+s.phase)*R*0.9;
    const fy = pr.y + Math.sin(now*0.003+s.phase)*R*0.9;
    const fg=ctx.createRadialGradient(fx,fy,0,fx,fy,R*0.7);
    fg.addColorStop(0,'rgba(255,240,180,.9)');
    fg.addColorStop(0.5,'rgba(255,180,80,.35)');
    fg.addColorStop(1,'rgba(255,120,40,0)');
    ctx.fillStyle=fg;
    ctx.beginPath(); ctx.arc(fx,fy,R*0.7,0,TAU); ctx.fill();
  }

  // stellar disk with limb darkening
  const sg=ctx.createRadialGradient(pr.x-R*0.25,pr.y-R*0.25,R*0.08,pr.x,pr.y,R);
  sg.addColorStop(0,'#ffffff');
  sg.addColorStop(0.30, tempCol);
  sg.addColorStop(0.72, shadeColor(tempCol,-0.25));
  sg.addColorStop(1, shadeColor(tempCol,-0.5));
  ctx.fillStyle=sg;
  ctx.shadowColor=s.glow||tempCol; ctx.shadowBlur=R>2?24:14;
  ctx.beginPath(); ctx.arc(pr.x,pr.y,R,0,TAU); ctx.fill();
  ctx.shadowBlur=0;
  drawStellarSurface(s,pr,now);
}

/* ---------- major-site scenery: nebula gas, cluster stars,
   black-hole accretion disk, pulsar beams ---------- */
const SITE_VIS_SCALE=0.003;
function drawSiteExtras(now){
  const sys=G.system;
  if(!sys) return;
  if(!sys.siteKind && !sys.stars.some(s=>s.pulsar)) return;

  if(sys.gasClouds){
    ctx.save();
    ctx.globalCompositeOperation='lighter';
    // first pass: soft outer glow layers
    for(let gi=0;gi<sys.gasClouds.length;gi+=G.perf.stride){ const c=sys.gasClouds[gi];
      const pr=project({x:c.x*SITE_VIS_SCALE,y:c.y*SITE_VIS_SCALE,z:c.z*SITE_VIS_SCALE});
      if(!pr || pr.x<-400 || pr.x>VW+400 || pr.y<-400 || pr.y>VH+400) continue;
      const rr=clamp(c.r*SITE_VIS_SCALE*pr.s*1.6, 20, 520);
      const g=ctx.createRadialGradient(pr.x,pr.y,rr*0.35,pr.x,pr.y,rr);
      g.addColorStop(0,`rgba(${c.col},${c.a*0.35})`);
      g.addColorStop(0.55,`rgba(${c.col},${c.a*0.12})`);
      g.addColorStop(1,`rgba(${c.col},0)`);
      ctx.fillStyle=g;
      ctx.beginPath(); ctx.arc(pr.x,pr.y,rr,0,TAU); ctx.fill();
    }
    // second pass: denser cores with slight elongation (filament hint)
    for(let gi=0;gi<sys.gasClouds.length;gi+=G.perf.stride){ const c=sys.gasClouds[gi];
      const pr=project({x:c.x*SITE_VIS_SCALE,y:c.y*SITE_VIS_SCALE,z:c.z*SITE_VIS_SCALE});
      if(!pr || pr.x<-360 || pr.x>VW+360 || pr.y<-360 || pr.y>VH+360) continue;
      const rr=clamp(c.r*SITE_VIS_SCALE*pr.s, 10, 340);
      ctx.save();
      ctx.translate(pr.x,pr.y);
      ctx.rotate(c.rot||(gi*0.13));
      const g=ctx.createRadialGradient(0,0,rr*0.25,0,0,rr);
      g.addColorStop(0,`rgba(${c.col},${c.a})`);
      g.addColorStop(0.45,`rgba(${c.col},${c.a*0.4})`);
      g.addColorStop(1,`rgba(${c.col},0)`);
      ctx.fillStyle=g;
      ctx.beginPath(); ctx.ellipse(0,0,rr*1.15,rr*0.75,0,0,TAU); ctx.fill();
      ctx.restore();
    }
    // Faint structured dust/ionization texture over the smooth volume.
    const dust=entitySprite({systemId:sys.id,name:'gas volume',color:sys.stars[0]?.glow||'#8eaed4'},'cloud');
    ctx.globalCompositeOperation='screen';
    for(let gi=0;gi<sys.gasClouds.length;gi+=Math.max(5,5*G.perf.stride)){
      const c=sys.gasClouds[gi],pr=project({x:c.x*SITE_VIS_SCALE,y:c.y*SITE_VIS_SCALE,z:c.z*SITE_VIS_SCALE});
      if(!pr||pr.x<-300||pr.x>VW+300||pr.y<-300||pr.y>VH+300)continue;
      const rr=clamp(c.r*SITE_VIS_SCALE*pr.s*1.3,20,380);
      ctx.save();ctx.translate(pr.x,pr.y);ctx.rotate(c.rot||gi*.77);ctx.globalAlpha=clamp(c.a*.7,.025,.23);
      ctx.drawImage(dust,-rr,-rr*.72,rr*2,rr*1.44);ctx.restore();
    }
    ctx.restore();
  }

  if(sys.galaxyParticles){
    ctx.save();
    ctx.globalCompositeOperation='lighter';
    for(let gi=0;gi<sys.galaxyParticles.length;gi+=G.perf.stride){ const gp=sys.galaxyParticles[gi];
      const pr=project({x:gp.x*SITE_VIS_SCALE,y:gp.y*SITE_VIS_SCALE,z:gp.z*SITE_VIS_SCALE});
      if(!pr || pr.x<-12 || pr.x>VW+12 || pr.y<-12 || pr.y>VH+12) continue;
      gp.tw+=0.018;
      ctx.globalAlpha=clamp(gp.a*(0.72+0.28*Math.sin(gp.tw)),0,1);
      ctx.fillStyle=gp.tint;
      ctx.beginPath();
      ctx.arc(pr.x,pr.y,clamp(gp.r*SITE_VIS_SCALE*pr.s*1.3,0.55,3.4),0,TAU);
      ctx.fill();
    }
    ctx.restore();
    ctx.globalAlpha=1;
  }

  if(sys.dustParticles){
    // silhouetted dust lane: dark specks laid over the galaxy glow
    ctx.save();
    for(let gi=0;gi<sys.dustParticles.length;gi+=G.perf.stride){ const dp=sys.dustParticles[gi];
      const pr=project({x:dp.x*SITE_VIS_SCALE,y:dp.y*SITE_VIS_SCALE,z:dp.z*SITE_VIS_SCALE});
      if(!pr || pr.x<-14 || pr.x>VW+14 || pr.y<-14 || pr.y>VH+14) continue;
      ctx.globalAlpha=clamp(dp.a,0,1);
      ctx.fillStyle='rgb(34,20,14)';
      ctx.beginPath();
      ctx.arc(pr.x,pr.y,clamp(dp.r*SITE_VIS_SCALE*pr.s*1.2,0.7,4.2),0,TAU);
      ctx.fill();
    }
    ctx.restore();
    ctx.globalAlpha=1;
  }

  if(sys.clusterStars){
    for(let ci=0;ci<sys.clusterStars.length;ci+=G.perf.stride){ const cs=sys.clusterStars[ci];
      const pr=project({x:cs.x*SITE_VIS_SCALE,y:cs.y*SITE_VIS_SCALE,z:cs.z*SITE_VIS_SCALE});
      if(!pr || pr.x<-10 || pr.x>VW+10 || pr.y<-10 || pr.y>VH+10) continue;
      cs.tw+=0.015;
      ctx.globalAlpha=clamp(cs.a*(0.7+0.3*Math.sin(cs.tw)),0,1);
      ctx.fillStyle=cs.tint;
      ctx.beginPath();
      ctx.arc(pr.x,pr.y,clamp(cs.r*SITE_VIS_SCALE*pr.s,0.6,3),0,TAU);
      ctx.fill();
    }
    ctx.globalAlpha=1;
  }

  if(sys.diskParticles){
    const c0=sys.stars.find(s=>s.blackHole)||sys.stars[0];
    const ctr={x:c0.x,y:c0.y,z:c0.z};
    const e1=sys.diskE1, e2=sys.diskE2;
    const nrm=sys.diskNormal||[0,1,0];
    const camP=G.cam.pos;
    const posOf=(dp,ang)=>{
      const ca=Math.cos(ang)*dp.r*SITE_VIS_SCALE, sa=Math.sin(ang)*dp.r*SITE_VIS_SCALE;
      const dy=(dp.dy||0)*SITE_VIS_SCALE;
      return {
        x:ctr.x+e1[0]*ca+e2[0]*sa+nrm[0]*dy,
        y:ctr.y+e1[1]*ca+e2[1]*sa+nrm[1]*dy,
        z:ctr.z+e1[2]*ca+e2[2]*sa+nrm[2]*dy};
    };
    ctx.save();
    ctx.globalCompositeOperation='lighter';
    ctx.lineCap='round';
    for(let di=0;di<sys.diskParticles.length;di+=G.perf.stride){ const dp=sys.diskParticles[di];
      const ang=dp.ang + now*0.00042*(170/dp.r);
      const wp=posOf(dp,ang);
      const pr=project(wp);
      if(!pr || pr.x<-10 || pr.x>VW+10 || pr.y<-10 || pr.y>VH+10) continue;
      // orbital velocity direction (tangent) vs direction to camera → Doppler beaming
      const sa=Math.sin(ang), ca=Math.cos(ang);
      const tang={
        x:-sa*e1[0]+ca*e2[0],
        y:-sa*e1[1]+ca*e2[1],
        z:-sa*e1[2]+ca*e2[2]};
      const toCam=V3.norm(V3.sub(camP,wp));
      const dop=V3.dot(tang,toCam); // >0 approaching (bright, blue-shifted), <0 receding (dim, red)
      // temperature colour by radius: white-hot inner edge → orange → deep red
      let col;
      if(dp.r<135) col='255,244,224';
      else if(dp.r<210) col='255,186,110';
      else if(dp.r<300) col='255,128,58';
      else col='214,74,38';
      const bright=clamp(0.36+(dp.r<135?0.5:0.25)+dop*0.7, 0.10, 1.15);
      const fadeOuter=clamp(1-(dp.r-96)/330,0.2,1);
      const alpha=clamp(fadeOuter*bright,0.05,1);
      // short streak along the orbit — flowing plasma, not static dots
      const prPrev=project(posOf(dp,ang-0.14));
      ctx.strokeStyle=`rgba(${col},${alpha})`;
      ctx.lineWidth=clamp(dp.size*SITE_VIS_SCALE*pr.s*0.55,0.7,3.2);
      ctx.beginPath();
      if(prPrev){ ctx.moveTo(prPrev.x,prPrev.y); ctx.lineTo(pr.x,pr.y); }
      else { ctx.moveTo(pr.x,pr.y); ctx.lineTo(pr.x+0.1,pr.y+0.1); }
      ctx.stroke();
      // relativistic beaming glint on the approaching side
      if(dop>0.35){
        ctx.fillStyle=`rgba(210,228,255,${(dop-0.35)*0.85*alpha})`;
        ctx.beginPath();
        ctx.arc(pr.x,pr.y,clamp(dp.size*SITE_VIS_SCALE*pr.s*0.5,0.7,3),0,TAU);
        ctx.fill();
      }
    }
    ctx.restore();
    ctx.globalAlpha=1;

    /* lensed far-side disk halo (arcs bent over & under the shadow) + polar jets */
    const bhPr=c0._proj;
    if(bhPr){
      const a1=project({x:ctr.x+e1[0]*280*SITE_VIS_SCALE,y:ctr.y+e1[1]*280*SITE_VIS_SCALE,z:ctr.z+e1[2]*280*SITE_VIS_SCALE});
      const a2=project({x:ctr.x+e2[0]*280*SITE_VIS_SCALE,y:ctr.y+e2[1]*280*SITE_VIS_SCALE,z:ctr.z+e2[2]*280*SITE_VIS_SCALE});
      const nEnd=project({x:ctr.x+nrm[0]*160*SITE_VIS_SCALE,y:ctr.y+nrm[1]*160*SITE_VIS_SCALE,z:ctr.z+nrm[2]*160*SITE_VIS_SCALE});
      if(a1&&a2&&nEnd){
        const ax={x:a1.x-bhPr.x,y:a1.y-bhPr.y}, bx={x:a2.x-bhPr.x,y:a2.y-bhPr.y};
        let nx=nEnd.x-bhPr.x, ny=nEnd.y-bhPr.y;
        const nl=Math.hypot(nx,ny)||1; nx/=nl; ny/=nl;
        ctx.save();
        ctx.globalCompositeOperation='lighter';
        for(const sgn of [1,-1]){
          ctx.strokeStyle=sgn>0?'rgba(255,178,102,.32)':'rgba(255,140,70,.24)';
          ctx.lineWidth=Math.max(2,bhPr.r*0.3);
          ctx.shadowColor='#ff9a3d'; ctx.shadowBlur=14;
          ctx.beginPath();
          for(let i=0;i<=40;i++){
            const t=i/40*TAU;
            const px=bhPr.x+nx*bhPr.r*0.95*sgn+ax.x*Math.cos(t)*0.52+bx.x*Math.sin(t)*0.52;
            const py=bhPr.y+ny*bhPr.r*0.95*sgn+ax.y*Math.cos(t)*0.52+bx.y*Math.sin(t)*0.52;
            if(i===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
          }
          ctx.stroke();
        }
        ctx.restore();
        ctx.shadowBlur=0;
        // relativistic jets along the disk axis (the approaching jet is brighter)
        const jetLen=1150;
        const flicker=0.85+Math.sin(now*0.004)*0.15;
        for(const sgn of [1,-1]){
          const end=project({x:ctr.x+nrm[0]*jetLen*SITE_VIS_SCALE*sgn,y:ctr.y+nrm[1]*jetLen*SITE_VIS_SCALE*sgn,z:ctr.z+nrm[2]*jetLen*SITE_VIS_SCALE*sgn});
          if(!end) continue;
          const toward=sgn*(nrm[0]*(camP.x-ctr.x)+nrm[1]*(camP.y-ctr.y)+nrm[2]*(camP.z-ctr.z));
          const ja=(toward>0?0.5:0.2)*flicker;
          const lg=ctx.createLinearGradient(bhPr.x,bhPr.y,end.x,end.y);
          lg.addColorStop(0,`rgba(190,230,255,${ja})`);
          lg.addColorStop(1,'rgba(190,230,255,0)');
          ctx.strokeStyle=lg;
          ctx.lineWidth=Math.max(2,bhPr.r*0.35);
          ctx.lineCap='round';
          ctx.beginPath(); ctx.moveTo(bhPr.x,bhPr.y); ctx.lineTo(end.x,end.y); ctx.stroke();
        }
      }
    }
  }

  const ps=sys.stars.find(s=>s.pulsar);
  if(ps){
    const pr=ps._proj;
    if(pr){
      ctx.save();
      ctx.translate(pr.x,pr.y);
      ctx.rotate(now*0.0011);
      for(const dir of [-1,1]){
        const lg=ctx.createLinearGradient(0,0,dir*340,0);
        lg.addColorStop(0,'rgba(170,225,255,.34)');
        lg.addColorStop(1,'rgba(170,225,255,0)');
        ctx.fillStyle=lg;
        ctx.beginPath();
        ctx.moveTo(dir*10,-5);
        ctx.lineTo(dir*340,-26);
        ctx.lineTo(dir*340,26);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }
  }
}

/* ---------- other-system sky markers: every destination glows
   in its own colour in the direction it lies. Fly/warp toward a
   marker and it grows — hold warp aligned with it to travel there
   manually (main.js handles the progress & arrival). ---------- */
function _hexRgb(h){
  if(!h || h[0]!=='#') return [255,255,255];
  if(h.length===4) h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];
  const n=parseInt(h.slice(1),16);
  return [(n>>16)&255,(n>>8)&255,n&255];
}
function drawDestMarkers(now){
  if(G.mode!=='system' || !G.system || (G.warpRange!=='deep'&&!G.destNames&&!G.manualWarp)) return;
  const ship=G.ship;
  ctx.save();
  ctx.textAlign='center';
  let aimed=null,bestAlign=.97;
  if(G.warpRange==='deep')for(const d of allDestinations()){
    if(d.id===G.systemId)continue;const dir=galaxyDirection(d);if(!dir)continue;
    const a=V3.dot(dir,G.cam.fwd);if(a>bestAlign){bestAlign=a;aimed=d.id;}
  }
  for(const dest of allDestinations()){
    if(dest.id===G.systemId) continue;
    const dir=galaxyDirection(dest);
    if(!dir) continue;
    const far=V3.add(G.cam.pos,V3.scale(dir,5200));
    const pr=project(far);
    // Only mark destinations that are actually in front of the camera. Anything
    // behind it (project() === null) or well outside the viewport is skipped, so
    // no edge markers or bearing arrows appear for unseen systems.
    if(!pr) continue;
    if(pr.x<-60 || pr.x>VW+60 || pr.y<-40 || pr.y>VH+40) continue;
    const isTarget=!!(G.manualWarp && G.manualWarp.id===dest.id);
    const prog=isTarget?G.manualWarp.pct:0;
    const targeted=prog>0.01;
    // colour of the destination's main star core
    const core=dest.stars[0].color||dest.stars[0].glow||'#ffffff';
    const rgb=_hexRgb(core);
    let mx=pr.x, my=pr.y, edge=false;
    if(mx<54||mx>VW-54||my<64||my>VH-54){
      edge=true; mx=clamp(mx,54,VW-54); my=clamp(my,64,VH-54);
    }
    // Distant systems render as a tiny point in their main star's colour.
    // As manual warp closes in, the target swells and clarifies into a real star.
    const baseR=dest.siteKind?3.4:2.7;
    const grow=1+prog*prog*16;
    const rr2=baseR*grow;
    ctx.save();
    ctx.globalAlpha=edge?0.6:0.92;
    if(isTarget && prog>0.02){
      // corona of the approaching destination — swells as the gap closes
      const corR=rr2*(4+prog*9);
      const cgrad=ctx.createRadialGradient(mx,my,0,mx,my,corR);
      cgrad.addColorStop(0,`rgba(${rgb[0]},${rgb[1]},${rgb[2]},${0.30+prog*0.45})`);
      cgrad.addColorStop(0.45,`rgba(${rgb[0]},${rgb[1]},${rgb[2]},${0.10+prog*0.18})`);
      cgrad.addColorStop(1,`rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`);
      ctx.fillStyle=cgrad;
      ctx.beginPath(); ctx.arc(mx,my,corR,0,TAU); ctx.fill();
    }
    // core point (tiny diamond for major sites, round point for systems)
    ctx.fillStyle=core;
    ctx.shadowColor=core; ctx.shadowBlur=isTarget?16:7;
    if(dest.siteKind){
      ctx.translate(mx,my); ctx.rotate(Math.PI/4);
      const s2=rr2*0.95;
      ctx.fillRect(-s2,-s2,s2*2,s2*2);
      ctx.translate(-mx,-my); ctx.rotate(-Math.PI/4);
    } else {
      ctx.beginPath(); ctx.arc(mx,my,rr2,0,TAU); ctx.fill();
    }
    ctx.shadowBlur=0;
    // manual-warp progress ring around the targeted point
    if(targeted){
      const ringR=rr2+9;
      ctx.strokeStyle='rgba(255,255,255,.9)';
      ctx.lineWidth=3;
      ctx.beginPath();
      ctx.arc(mx,my,ringR,-Math.PI/2,-Math.PI/2+clamp(prog,0,1)*TAU);
      ctx.stroke();
      ctx.strokeStyle='rgba(255,255,255,.25)';
      ctx.lineWidth=1.5;
      ctx.beginPath(); ctx.arc(mx,my,ringR,0,TAU); ctx.stroke();
    }
    ctx.restore();
    // labels: only when toggled on — except the destination being warped toward, always labelled
    if(G.destNames || targeted || dest.id===aimed){
      const nm=dest.name.split('—')[0].trim();
      ctx.font='700 11.5px system-ui, sans-serif';
      const lyTxt=dest.ly===0?'home':fmtLy(dest.ly);
      const remTxt=fmtLy(V3.len(V3.sub(dest.galaxyPos,G.ship.galaxyPos))/LY_AU);
      const lyOff=Math.max(16,rr2+12);
      ctx.fillStyle='rgba(0,0,0,.6)';
      ctx.fillText(nm, mx+1, my-lyOff+1);
      ctx.fillStyle=targeted?'#ffffff':core;
      ctx.fillText(nm, mx, my-lyOff);
      ctx.font='600 10px system-ui, sans-serif';
      ctx.fillStyle='rgba(200,212,245,.85)';
      ctx.fillText(targeted?`warp ${Math.round(prog*100)}% · ≈${remTxt} to go`:lyTxt, mx, my+Math.max(14,rr2+13));
    }
  }
  ctx.restore();
}

/* ---------- 3D ship meshes live in ships.js (SHIP_MODELS) ---------- */
function shipBasis(){
  const F=V3.norm(G.ship.heading);
  const upRef = Math.abs(F.y)>0.92 ? {x:0,y:0,z:1} : {x:0,y:1,z:0};
  const R=V3.norm(V3.cross(F,upRef));
  const U=V3.cross(R,F);
  return {F,R,U};
}
const SHIP_VIS_SCALE=0.00014; // artistically enlarged hull in the AU-based scene
function shipWorldPoint(local, basis){
  const p=G.ship.pos;
  return {
    x:p.x + (basis.F.x*local[0] + basis.U.x*local[1] + basis.R.x*local[2])*SHIP_VIS_SCALE,
    y:p.y + (basis.F.y*local[0] + basis.U.y*local[1] + basis.R.y*local[2])*SHIP_VIS_SCALE,
    z:p.z + (basis.F.z*local[0] + basis.U.z*local[1] + basis.R.z*local[2])*SHIP_VIS_SCALE
  };
}
function nearestStarPos(){
  let best=null, bd=Infinity;
  for(const s of G.system.stars){
    const d=V3.len(V3.sub({x:s.x,y:s.y,z:s.z},G.ship.pos));
    if(d<bd){ bd=d; best={x:s.x,y:s.y,z:s.z}; }
  }
  return best||{x:0,y:0,z:0};
}
function drawShip(now){
  const ship=G.ship, basis=shipBasis();
  const M=SHIP_MODELS[G.shipModel]||SHIP_MODELS.odyssey;
  const verts=M.verts.map(v=>shipWorldPoint(v,basis));
  const projs=verts.map(project);
  const warp01=warpNorm(ship.warp);

  // warp trail: long glowing ribbon (sampled by distance in main.js)
  if(G.shipTrail!==false && ship.trail.length>1){
    ctx.save(); ctx.lineCap='round'; ctx.lineJoin='round';
    const pts=ship.trail.map(tp=>project(tp));
    const hot=ship.warp>1.5;
    // wide soft under-glow pass
    ctx.strokeStyle=hot?'rgba(56,189,248,.15)':'rgba(251,191,36,.12)';
    ctx.lineWidth=hot?9:5;
    ctx.shadowColor=hot?'#38bdf8':'#f59e0b'; ctx.shadowBlur=G.perf.stride>1?0:10; // governor: glow costs GPU time
    ctx.beginPath();
    let pen=false;
    for(const s of pts){
      if(s){ if(!pen){ctx.moveTo(s.x,s.y);pen=true;} else ctx.lineTo(s.x,s.y); }
      else pen=false;
    }
    ctx.stroke();
    // bright core, tapering toward the tail
    for(let i=1;i<pts.length;i++){
      const a=pts[i-1], b=pts[i];
      if(!a||!b) continue;
      const t=i/pts.length;
      ctx.strokeStyle=hot?`rgba(170,225,255,${0.15+t*0.8})`:`rgba(255,205,120,${0.12+t*0.65})`;
      ctx.lineWidth=0.6+t*(hot?3.2:2.2);
      ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
    }
    ctx.restore();
  }

  // warp bubble along heading (screen ellipse)
  const noseP=projs[M.nose], tailP=projs[M.tail];
  if(ship.warp>1.05 && noseP && tailP){
    const cx=(noseP.x+tailP.x)/2, cy=(noseP.y+tailP.y)/2;
    const ang=Math.atan2(noseP.y-tailP.y, noseP.x-tailP.x);
    const len=Math.hypot(noseP.x-tailP.x,noseP.y-tailP.y)||20;
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(ang);
    const brx=len*(0.95+warp01*0.7), bry=brx*0.52;
    const bg=ctx.createRadialGradient(0,0,brx*0.3,0,0,brx);
    bg.addColorStop(0,'rgba(80,180,255,0)');
    bg.addColorStop(0.85,`rgba(90,190,255,${0.10+warp01*0.20})`);
    bg.addColorStop(0.97,`rgba(160,225,255,${0.35+warp01*0.42})`);
    bg.addColorStop(1,'rgba(160,225,255,0)');
    ctx.fillStyle=bg;
    ctx.beginPath(); ctx.ellipse(0,0,brx,bry,0,0,TAU); ctx.fill();
    ctx.restore();
  }

  // engine glow at the model's drive points (customisable colour, flickers with power)
  if(ship.warp>1.2 || ship.thrusting){
    const ec=_hexRgb(G.engineColor||'#7dd3fc');
    for(const idx of M.engines){
      const s=projs[idx]; if(!s) continue;
      const flick=0.88+0.12*Math.sin(now*0.045+idx*1.7)+Math.random()*0.05;
      const gr=(6+warp01*15)*flick;
      const gg=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,gr*2.2);
      gg.addColorStop(0,'rgba(255,255,255,.95)');
      gg.addColorStop(0.35,`rgba(${ec[0]},${ec[1]},${ec[2]},.6)`);
      gg.addColorStop(1,`rgba(${ec[0]},${ec[1]},${ec[2]},0)`);
      ctx.fillStyle=gg; ctx.beginPath(); ctx.arc(s.x,s.y,gr*2.2,0,TAU); ctx.fill();
    }
  }
  // impulse flame
  if(ship.thrusting && ship.warp<2 && noseP && tailP){
    const back=projs[M.flame]||tailP;
    const dx=back.x-noseP.x, dy=back.y-noseP.y, l=Math.hypot(dx,dy)||1;
    const fl=14+Math.random()*10;
    const tip={x:back.x+dx/l*fl, y:back.y+dy/l*fl};
    const fg=ctx.createLinearGradient(back.x,back.y,tip.x,tip.y);
    fg.addColorStop(0,'rgba(255,255,255,.95)'); fg.addColorStop(0.35,'rgba(255,170,60,.9)'); fg.addColorStop(1,'rgba(255,80,20,0)');
    ctx.fillStyle=fg;
    ctx.beginPath();
    ctx.moveTo(back.x-dy/l*3, back.y+dx/l*3);
    ctx.lineTo(tip.x,tip.y);
    ctx.lineTo(back.x+dy/l*3, back.y-dx/l*3);
    ctx.closePath(); ctx.fill();
  }

  // faces, painter-sorted far -> near, lit by nearest star
  const lightPos=nearestStarPos();
  const tint=G.shipTint;
  const tintHex=hex=>{
    if(!tint) return hex;
    const c=_hexRgb(hex);
    const m=v=>clamp(Math.round(v),0,255).toString(16).padStart(2,'0');
    return '#'+m(c[0]*tint[0])+m(c[1]*tint[1])+m(c[2]*tint[2]);
  };
  const faces=[];
  for(const f of M.faces){
    const a=projs[f[0]], b=projs[f[1]], c=projs[f[2]];
    if(!a||!b||!c) continue;
    const A=verts[f[0]],B=verts[f[1]],C=verts[f[2]];
    const n=V3.norm(V3.cross(V3.sub(B,A),V3.sub(C,A)));
    const centroid={x:(A.x+B.x+C.x)/3,y:(A.y+B.y+C.y)/3,z:(A.z+B.z+C.z)/3};
    const ld=V3.norm(V3.sub(lightPos,centroid));
    const diff=Math.abs(V3.dot(n,ld));
    const eye=V3.norm(V3.sub(G.cam.pos,centroid));
    const spec=Math.pow(Math.abs(V3.dot(n,V3.norm(V3.add(ld,eye)))),18);
    const emis=f[3][0]==='!'; // '!' prefix = emissive glow strip (unshaded, ignores tint)
    faces.push({pts:[a,b,c], depth:(a.depth+b.depth+c.depth)/3,
      col:shadeColor(emis?f[3].slice(1):tintHex(f[3]), emis?0.2:clamp(-.62+diff*.70+spec*.23,-.72,.33)), emis});
  }
  faces.sort((p,q)=>q.depth-p.depth);
  for(const fc of faces){
    ctx.fillStyle=fc.col;
    ctx.strokeStyle=fc.emis?'rgba(160,230,255,.28)':'rgba(8,15,24,.32)'; ctx.lineWidth=.55;
    ctx.beginPath();
    ctx.moveTo(fc.pts[0].x,fc.pts[0].y);
    ctx.lineTo(fc.pts[1].x,fc.pts[1].y);
    ctx.lineTo(fc.pts[2].x,fc.pts[2].y);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    const [a,b,c]=fc.pts;
    // Recessed panel seam, visible only at close range on large surfaces.
    const area=Math.abs((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x))*.5;
    if(!fc.emis&&area>115&&G.perf.stride===1){
      ctx.strokeStyle='rgba(12,32,44,.34)';ctx.lineWidth=.65;
      ctx.beginPath();ctx.moveTo(a.x*.24+b.x*.76,a.y*.24+b.y*.76);
      ctx.lineTo(a.x*.24+c.x*.76,a.y*.24+c.y*.76);ctx.stroke();
    }
  }
  // Recessed drive cores visible from astern, with a cool metallic rim.
  if(V3.dot(V3.norm(V3.sub(G.cam.pos,ship.pos)),basis.F)<-.15){
    for(const idx of M.engines){
      const p=projs[idx];if(!p)continue;
      const r=clamp(p.s*SHIP_VIS_SCALE*1.45,1.3,9);
      ctx.save();ctx.fillStyle='#142737';ctx.strokeStyle='#6d9bb2';ctx.lineWidth=Math.max(.7,r*.16);
      ctx.beginPath();ctx.arc(p.x,p.y,r,0,TAU);ctx.fill();ctx.stroke();
      ctx.fillStyle=G.engineColor;ctx.shadowColor=G.engineColor;ctx.shadowBlur=ship.warp>1.05?10:4;
      ctx.beginPath();ctx.arc(p.x,p.y,r*.55,0,TAU);ctx.fill();ctx.restore();
    }
  }
  // canopy highlight
  const can=(M.canopy!=null)?projs[M.canopy]:null;
  if(can){
    ctx.save(); ctx.translate(can.x,can.y);
    ctx.fillStyle='rgba(140,240,255,.95)';
    ctx.shadowColor='#67e8f9'; ctx.shadowBlur=10;
    ctx.beginPath(); ctx.ellipse(0,0,clamp(can.s*3.2*SHIP_VIS_SCALE,1,9),clamp(can.s*1.8*SHIP_VIS_SCALE,0.8,6),0,0,TAU); ctx.fill();
    ctx.restore();
  }

  // distant marker diamond when ship is tiny on screen
  const mid=(noseP&&tailP)?{x:(noseP.x+tailP.x)/2,y:(noseP.y+tailP.y)/2}:null;
  const shipLen=(noseP&&tailP)?Math.hypot(noseP.x-tailP.x,noseP.y-tailP.y):999;
  if(mid && shipLen<34){
    const rr=13+Math.sin(now*0.006)*2;
    ctx.save(); ctx.translate(mid.x,mid.y); ctx.rotate(Math.PI/4);
    ctx.strokeStyle= ship.warp>1.5?'#7dd3fc':'#fbbf24'; ctx.lineWidth=1.6;
    ctx.shadowColor=ctx.strokeStyle; ctx.shadowBlur=7;
    ctx.strokeRect(-rr/1.4,-rr/1.4,rr*1.43,rr*1.43);
    ctx.restore();
  }
  // lit windows + blinking nav lights (detail layer — only when the hull reads on screen)
  if(G.shipLights!==false && shipLen>24){
    if(M.win) for(const idx of M.win){
      const s=projs[idx]; if(!s) continue;
      ctx.fillStyle='rgba(255,214,140,.9)';
      ctx.beginPath(); ctx.arc(s.x,s.y,clamp(s.s*0.55*SHIP_VIS_SCALE,0.8,2.3),0,TAU); ctx.fill();
    }
    if(M.lights) for(const L of M.lights){
      const s=projs[L.v]; if(!s) continue;
      const steady=L.ph<0;
      const on=steady || (((now*0.001+L.ph)%1.6)<0.85);
      if(!on) continue;
      const lr=clamp(s.s*(L.size||1.1)*SHIP_VIS_SCALE,1.1,4.2);
      ctx.save();
      ctx.fillStyle=L.col; ctx.shadowColor=L.col; ctx.shadowBlur=8;
      ctx.beginPath(); ctx.arc(s.x,s.y,lr,0,TAU); ctx.fill();
      ctx.restore();
    }
  }

  // RCS puffs while manoeuvring — little gas bursts at the hull thruster points
  const puffs=ship.puffs||(ship.puffs=[]);
  ship._puffT=ship._puffT||0;
  if(ship.thrusting && ship.warp<2 && now-ship._puffT>120 && M.rcs){
    ship._puffT=now;
    for(const idx of M.rcs){
      if(puffs.length>=70) break;
      const wp=verts[idx]; if(!wp) continue;
      puffs.push({p:{x:wp.x,y:wp.y,z:wp.z},
        v:V3.scale({x:-basis.F.x*16+(Math.random()-0.5)*10, y:-basis.F.y*16+(Math.random()-0.5)*10, z:-basis.F.z*16+(Math.random()-0.5)*10},SHIP_VIS_SCALE),
        born:now});
    }
  }
  if(puffs.length){
    const dtS=clamp((now-(ship._puffLast||now))/1000,0.001,0.05); ship._puffLast=now;
    for(let i=puffs.length-1;i>=0;i--){
      const pf=puffs[i], age=(now-pf.born)/650;
      if(age>=1){ puffs.splice(i,1); continue; }
      pf.p.x+=pf.v.x*dtS; pf.p.y+=pf.v.y*dtS; pf.p.z+=pf.v.z*dtS;
      const pr=project(pf.p); if(!pr) continue;
      ctx.fillStyle=`rgba(205,230,255,${(0.34*(1-age)).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(pr.x,pr.y,clamp((2.5+age*10)*pr.s*0.35*SHIP_VIS_SCALE,0.8,7),0,TAU); ctx.fill();
    }
  }

  // model-swap flash ring when the hull changes in the hangar / with L
  if(ship._swapT && now-ship._swapT<400){
    const t=(now-ship._swapT)/400;
    const sc=project(ship.pos);
    if(sc){
      ctx.save();
      ctx.globalAlpha=1-t;
      ctx.strokeStyle='#bfe9ff'; ctx.lineWidth=2.5;
      ctx.shadowColor='#7dd3fc'; ctx.shadowBlur=12;
      ctx.beginPath(); ctx.arc(sc.x,sc.y,8+t*54,0,TAU); ctx.stroke();
      ctx.restore();
    }
  }

  // nav blink at ship centre
  const centre=project(ship.pos);
  if(centre && Math.sin(now*0.009)>0.55){
    ctx.fillStyle='#ff6b6b';
    ctx.beginPath(); ctx.arc(centre.x,centre.y-4,1.6,0,TAU); ctx.fill();
  }
  return centre;
}

/* ---------- main render ---------- */
function render(now){
  const cam=G.cam, ship=G.ship;
  const warp01=warpNorm(ship.warp);
  const fov=(cam.fov + (G.mode==='travel'?14:warp01*9) + (G.manualWarp?G.manualWarp.pct*11:0)) * Math.PI/180; // closing-in FOV stretch during manual warp
  _focal=(VH*0.5)/Math.tan(fov/2);

  ctx.setTransform(DPR,0,0,DPR,0,0);
  ctx.fillStyle='#02060e'; ctx.fillRect(0,0,VW,VH);

  /* nebula backdrop tinted by camera direction (parallax) */
  ctx.save();
  const nbx=Math.sin(cam.yaw)*120, nby=Math.sin(cam.pitch)*-80;
  const nebs=[
    [VW*0.25+nbx, VH*0.32+nby, Math.max(VW,VH)*0.42,'rgba(69,43,142,0.21)'],
    [VW*0.78+nbx*0.6, VH*0.68+nby*0.5, Math.max(VW,VH)*0.5,'rgba(10,105,132,0.17)'],
    [VW*0.55-nbx*0.8, VH*0.10-nby, Math.max(VW,VH)*0.34,'rgba(155,69,89,0.10)'],
  ];
  for(const [x,y,r,c] of nebs){
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,c); g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.fill();
  }
  ctx.restore();

  /* starfield shell */
  const camVel = cam.focus==='ship' ? ship.vel : {x:0,y:0,z:0};
  const camSpeed=V3.len(camVel);
  // black-hole lensing setup: bending of background light around the hole
  const bhStar=G.system?blackHoleOf(G.system):null;
  let bhP=null, bhRpx=0, bhLensR=0;
  if(bhStar){
    const pr0=project({x:bhStar.x,y:bhStar.y,z:bhStar.z});
    if(pr0){ bhP=pr0; bhRpx=clamp((bhStar.rAU||0.05)*pr0.s,1.5,260); bhLensR=Math.max(135,bhRpx*7); }
  }
  ctx.lineCap='round';
  for(let wi=0;wi<skyStars.length;wi+=G.perf.stride){ const s=skyStars[wi];
    const px=cam.pos.x+s.x*8000, py=cam.pos.y+s.y*8000, pz=cam.pos.z+s.z*8000;
    const pr=project({x:px,y:py,z:pz});
    if(!pr) continue;
    if(pr.x<-40||pr.x>VW+40||pr.y<-40||pr.y>VH+40) continue;
    let sx=pr.x, sy=pr.y;
    if(bhP){
      const dx=sx-bhP.x, dy=sy-bhP.y, d=Math.hypot(dx,dy);
      if(d<bhLensR && d>1){
        const fall=1-d/bhLensR;
        const push=fall*fall*bhRpx*2.4;
        const ux=dx/d, uy=dy/d, tx=-uy, ty=ux;
        sx+=ux*push*0.55 + tx*push*0.85;   // outward + tangential deflection
        sy+=uy*push*0.55 + ty*push*0.85;
      }
    }
    s.tw+=0.02;
    ctx.globalAlpha=clamp(s.a*(.93+.07*Math.sin(s.tw)),0,1);
    if(camSpeed>0.005 && ship.warp>1.4){
      const streak=clamp(Math.log10(1+camSpeed)*400*Math.min(ship.warp,30),18,2800);
      const ux=camVel.x/camSpeed, uy=camVel.y/camSpeed, uz=camVel.z/camSpeed;
      const end=project({x:px-ux*streak, y:py-uy*streak, z:pz-uz*streak});
      if(end){
        ctx.strokeStyle=s.tint; ctx.lineWidth=Math.max(0.7,s.r*0.7);
        ctx.beginPath(); ctx.moveTo(sx,sy); ctx.lineTo(end.x,end.y); ctx.stroke();
        continue;
      }
    }
    ctx.fillStyle=s.tint;
    if(s.layer===2&&G.perf.stride===1&&s.r>2.4){
      ctx.save();ctx.globalAlpha*=.23;ctx.shadowColor=s.tint;ctx.shadowBlur=8;
      ctx.beginPath();ctx.arc(sx,sy,s.r*1.5,0,TAU);ctx.fill();ctx.restore();
    }
    ctx.beginPath(); ctx.arc(sx,sy,s.r*.78,0,TAU); ctx.fill();
  }
  ctx.globalAlpha=1;
  // Einstein ring: lensed light of distant stars smeared into a ring
  if(bhP && bhP.x>-220 && bhP.x<VW+220 && bhP.y>-220 && bhP.y<VH+220){
    ctx.save();
    ctx.strokeStyle='rgba(170,205,255,.20)';
    ctx.lineWidth=1.4;
    ctx.setLineDash([6,9]);
    ctx.lineDashOffset=-now*0.01;
    ctx.beginPath(); ctx.arc(bhP.x,bhP.y,bhRpx*2.15,0,TAU); ctx.stroke();
    ctx.restore();
  }

  if(G.mode==='travel'){
    /* interstellar tunnel */
    const cx=VW/2, cy=VH/2, maxR=Math.hypot(VW,VH)*0.62;
    const dtF=0.016;
    for(const t of tunnel){
      t.rad += t.speed*900*dtF*(0.7+warp01);
      if(t.rad>maxR){ t.rad=Math.random()*80; t.ang=Math.random()*TAU; t.len=0.5+Math.random(); }
      const x1=cx+Math.cos(t.ang)*t.rad, y1=cy+Math.sin(t.ang)*t.rad;
      const ll=t.len*(10+t.rad*0.12);
      const x2=cx+Math.cos(t.ang)*(t.rad+ll), y2=cy+Math.sin(t.ang)*(t.rad+ll);
      ctx.strokeStyle=`rgba(170,220,255,${clamp(t.rad/maxR,0.06,0.9)})`;
      ctx.lineWidth=1+ (t.rad/maxR)*2.2;
      ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
    }
    const cg=ctx.createRadialGradient(cx,cy,0,cx,cy,190);
    cg.addColorStop(0,'rgba(190,230,255,.55)'); cg.addColorStop(1,'rgba(190,230,255,0)');
    ctx.fillStyle=cg; ctx.beginPath(); ctx.arc(cx,cy,190,0,TAU); ctx.fill();
    return;
  }

  const sys=G.system; if(!sys) return;

  /* collect bodies */
  G.screenBodies.length=0;
  const drawables=[];
  for(const s of sys.stars){
    const pr=project({x:s.x,y:s.y,z:s.z}); if(!pr){s._proj=null;continue;}
    const baseR = (s.rAU || (s.size||20)*0.0015);
    pr.r = baseR*pr.s; // AU to screen
    pr.r = clamp(pr.r, 1.5, 260);
    s._proj=pr;
    const rec={body:s, x:pr.x,y:pr.y,r:pr.r,depth:pr.depth,star:true};
    drawables.push(rec); G.screenBodies.push(rec);
  }
  for(const p of sys.planets){
    const pr=project({x:p.x,y:p.y,z:p.z}); if(!pr) continue;
    pr.r=clamp((p.rVis||0.0015)*pr.s, 0.8, 180);
    p._proj=pr;
    const rec={body:p, x:pr.x,y:pr.y,r:pr.r,depth:pr.depth,star:false};
    drawables.push(rec); G.screenBodies.push(rec);
  }

  /* major-site scenery (behind bodies) */
  drawSiteExtras(now);

  /* orbit lines (3D) */
  for(const p of G.photoMode?[]:sys.planets){
    const parent = p.parent<0?{x:0,y:0,z:0}:starPosOf(sys,p.parent);
    const isSel=G.selected===p, isAuto=G.autopilot===p;
    ctx.strokeStyle= isAuto?'rgba(125,211,252,.8)':(isSel?p.color:'rgba(255,255,255,.14)');
    ctx.globalAlpha=isSel||isAuto?0.85:1;
    ctx.lineWidth=isSel||isAuto?1.6:1;
    if(!(isSel||isAuto)) ctx.setLineDash([5,6]);
    ctx.beginPath();
    let pen=false;
    for(let i=0;i<=72;i++){
      const a=i/72*TAU, ca=Math.cos(a)*p.orbit, sa=Math.sin(a)*p.orbit;
      const s=project({
        x:parent.x+p.e1[0]*ca+p.e2[0]*sa,
        y:parent.y+p.e1[1]*ca+p.e2[1]*sa,
        z:parent.z+p.e1[2]*ca+p.e2[2]*sa});
      if(s){ if(!pen){ctx.moveTo(s.x,s.y);pen=true;} else ctx.lineTo(s.x,s.y); }
      else pen=false;
    }
    ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha=1;
  }

  /* asteroid belt */
  if(sys.asteroids && cam.dist<5200){
    const p0=sys.stars[0];
    for(const a of sys.asteroids){
      const pr=project({x:p0.x+Math.cos(a.a)*a.r, y:p0.y+a.y, z:p0.z+Math.sin(a.a)*a.r});
      if(!pr||pr.x<-10||pr.x>VW+10||pr.y<-10||pr.y>VH+10) continue;
      ctx.globalAlpha=0.85;
      ctx.fillStyle=`rgba(${140*a.shade+40|0},${120*a.shade+35|0},${100*a.shade+30|0},.9)`;
      const r=clamp(a.s*pr.s*.0008,.6,5);
      ctx.beginPath();for(let i=0;i<6;i++){const t=i*TAU/6,rr=r*(.76+.22*Math.sin(i*3+a.shade*12));const x=pr.x+Math.cos(t)*rr,y=pr.y+Math.sin(t)*rr;i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.closePath();ctx.fill();
    }
    ctx.globalAlpha=1;
  }

  /* bodies far -> near */
  drawables.sort((a,b)=>b.depth-a.depth);
  for(const d of drawables){
    const b=d.body;
    const onScreen = d.x>-160&&d.x<VW+160&&d.y>-160&&d.y<VH+160;
    if(!onScreen) continue;
    const pr=b._proj;
    if(d.star){ drawStarBody(b,pr,now); continue; }

    let frontSegs=null;
    if(b.rings){ const rp=ringPasses(b,pr); drawRingSegs(rp.back); frontSegs=rp.front; }
    drawPlanetSphere(b,pr,now);
    if(b.rings&&frontSegs) drawRingSegs(frontSegs);

    // Earth moon
    if(b.moon && b.moonPos){
      const mp=project(b.moonPos);
      if(mp){
        mp.r=clamp((b.rVis||0.001)*.27*mp.s,1,60);
        const moon={...b,name:'Moon',feature:'mercury',color:'#bfc4ca',dark:'#555e68',rings:false,tilt:.1,rot:b.moonAngle||0,x:b.moonPos.x,y:b.moonPos.y,z:b.moonPos.z};
        if(!drawDetailedWorld(moon,mp,now)){const gr=ctx.createRadialGradient(mp.x-mp.r*.3,mp.y-mp.r*.3,0,mp.x,mp.y,mp.r);gr.addColorStop(0,'#d9dce0');gr.addColorStop(1,'#515b64');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(mp.x,mp.y,mp.r,0,TAU);ctx.fill();}
      }
    }

    // discovery marker
    if(!G.photoMode && isDiscovered(b)){
      ctx.strokeStyle='rgba(110,255,190,.8)'; ctx.lineWidth=1.3;
      ctx.setLineDash([5,4]);
      ctx.beginPath(); ctx.arc(pr.x,pr.y,pr.r+5+Math.sin(now*0.004)*1.5,0,TAU); ctx.stroke();
      ctx.setLineDash([]);
    }
    // selection reticle
    if(!G.photoMode && G.selected===b){
      const rr=pr.r+11+Math.sin(now*0.005)*2;
      ctx.strokeStyle=b.color; ctx.lineWidth=1.8;
      ctx.beginPath(); ctx.arc(pr.x,pr.y,rr,0,TAU); ctx.stroke();
      for(let k=0;k<4;k++){
        const a3=now*0.0006+k*Math.PI/2+Math.PI/4;
        ctx.beginPath();
        ctx.moveTo(pr.x+Math.cos(a3)*rr, pr.y+Math.sin(a3)*rr);
        ctx.lineTo(pr.x+Math.cos(a3)*(rr+6), pr.y+Math.sin(a3)*(rr+6));
        ctx.stroke();
      }
    }
    if(!G.photoMode && G.autopilot===b){
      ctx.strokeStyle='#7dd3fc'; ctx.lineWidth=2;
      ctx.setLineDash([8,5]);
      ctx.beginPath(); ctx.arc(pr.x,pr.y,pr.r+19+Math.sin(now*0.008)*2,0,TAU); ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  /* autopilot guidance line (3D) */
  if(!G.photoMode && G.autopilot){
    const a=project(ship.pos), b=project(bodyPos(G.autopilot));
    if(a&&b){
      ctx.strokeStyle='rgba(125,211,252,.4)'; ctx.lineWidth=1.4;
      ctx.setLineDash([9,7]);
      ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  const shipCentre=drawShip(now);

  /* labels */
  ctx.textAlign='center';
  const labeledBodies=new Set();
  for(const rec of G.photoMode?[]:G.screenBodies){
    const b=rec.body;
    // Guard against the same body being registered more than once in
    // G.screenBodies, which would draw its label twice (a stray duplicate).
    if(labeledBodies.has(b)) continue;
    labeledBodies.add(b);
    if(rec.x<-80||rec.x>VW+80||rec.y<-60||rec.y>VH+40) continue;
    const dShip=V3.len(V3.sub(bodyPos(b), ship.pos));
    const show = G.selected===b || G.autopilot===b || rec.r>3.2 || dShip<650 || (b.kind==='star'&&cam.dist<4200);
    if(!show) continue;
    const discovered = b.kind==='planet' && isDiscovered(b);
    ctx.font='700 11px system-ui, sans-serif';
    const ly=rec.y-rec.r-9;
    ctx.fillStyle='rgba(0,0,0,.55)';
    ctx.fillText(b.name, rec.x+1, ly+1);
    ctx.fillStyle = G.selected===b?'#ffffff':(discovered?'#a7f3d0':'rgba(228,234,255,.88)');
    ctx.fillText(b.name, rec.x, ly);
    if(G.autopilot===b && dShip>200){
      ctx.font='600 10px system-ui, sans-serif';
      ctx.fillStyle='rgba(125,211,252,.95)';
      ctx.fillText(fmtDist(dShip,b), rec.x, ly-13);
    }
  }
  if(shipCentre&&!G.photoMode){
    const shipLabel=G.shipName||'SSV Aurora';
    ctx.font='800 11px system-ui, sans-serif';
    ctx.fillStyle='rgba(0,0,0,.55)';
    ctx.fillText(shipLabel, shipCentre.x+1, shipCentre.y-22);
    ctx.fillStyle= ship.warp>1.5?'#7dd3fc':'#fde68a';
    ctx.fillText(shipLabel, shipCentre.x, shipCentre.y-23);
  }

  /* coloured markers for every other destination in the sky */
  if(!G.photoMode)drawDestMarkers(now);

  /* warp vignette */
  if(ship.warp>2){
    const a=warp01*0.85;
    const vg=ctx.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*0.35,VW/2,VH/2,Math.max(VW,VH)*0.75);
    vg.addColorStop(0,'rgba(40,80,255,0)');
    vg.addColorStop(1,`rgba(60,90,255,${a*0.18})`);
    ctx.fillStyle=vg; ctx.fillRect(0,0,VW,VH);
  }
}
