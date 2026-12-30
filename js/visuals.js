/* Celestial imaging and fleet preview. Original procedural artwork, generated
   locally from catalogue attributes. Surfaces are illustrative, not observed
   maps of exoplanets. Cached albedo maps keep rendering inexpensive. */
const surfaceCache=new Map(), entityCache=new Map();
const visualStats={maps:0,spheres:0};
function visualHash(x,y,z,seed){
  let h=Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(z,83492791)^seed;
  h=Math.imul(h^(h>>>16),0x45d9f3b);return ((h^(h>>>16))>>>0)/4294967295;
}
function visualNoise(x,y,z,seed){
  const ix=Math.floor(x),iy=Math.floor(y),iz=Math.floor(z);
  const smooth=t=>t*t*(3-2*t);
  const a=smooth(x-ix),b=smooth(y-iy),c=smooth(z-iz);
  const mix=(l,r,t)=>l+(r-l)*t;
  const p=(dy,dz)=>mix(visualHash(ix,iy+dy,iz+dz,seed),visualHash(ix+1,iy+dy,iz+dz,seed),a);
  return mix(mix(p(0,0),p(1,0),b),mix(p(0,1),p(1,1),b),c);
}
function terrainNoise(x,y,z,seed){
  return .53*visualNoise(x*3,y*3,z*3,seed)+.29*visualNoise(x*8,y*8,z*8,seed+31)+.13*visualNoise(x*21,y*21,z*21,seed+83)+.05*visualNoise(x*52,y*52,z*52,seed+211);
}
function mixRgb(a,b,t){return a.map((v,i)=>v+(b[i]-v)*clamp(t,0,1));}
function visualSurface(body,stellar=false){
  const key=(stellar?'star:':'world:')+body.systemId+':'+body.name;
  let cached=surfaceCache.get(key);
  if(cached){surfaceCache.delete(key);surfaceCache.set(key,cached);return cached;}
  const width=256,height=128, data=new Uint8ClampedArray(width*height*3);
  const base=_hexRgb(body.color),dark=_hexRgb(body.dark||body.color),seed=_hashSeed(key)|0;
  const f=body.feature||'rocky';
  const gas=body.bands||['jupiter','saturn','uranus','neptune','venus'].includes(f);
  const hab=['earth','earthlike'].includes(f);
  for(let j=0;j<height;j++){
    const lat=(j/(height-1)-.5)*Math.PI, y=Math.sin(lat),cl=Math.cos(lat);
    for(let i=0;i<width;i++){
      const lon=i/width*TAU,x=Math.cos(lon)*cl,z=Math.sin(lon)*cl;
      const n=terrainNoise(x,y,z,seed),detail=visualNoise(x*43,y*43,z*43,seed+63);
      let rgb;
      if(stellar){
        // Convection granules and irregular luminous active regions.
        const cell=visualNoise(x*28,y*28,z*28,seed+243);
        rgb=mixRgb(base,[255,252,232],clamp(.04+n*.58+cell*.22,0,1));
        rgb=rgb.map(v=>v*(.7+.31*cell+.09*detail));
      }else if(gas){
        const band=.5+.5*Math.sin(lat*(f==='uranus'?20:43)+n*6+Math.sin(lon*3+lat*10)*.8);
        const contrast=f==='uranus'?.18:f==='venus'?.32:.65;
        rgb=mixRgb(base,mixRgb(dark,[246,232,205],band),contrast);
        rgb=rgb.map(v=>v*(.87+.24*n+.07*detail));
        if(f==='jupiter'){
          const d=Math.hypot(Math.atan2(Math.sin(lon-1.3),Math.cos(lon-1.3))/.44,(lat-.35)/.19);
          if(d<1)rgb=mixRgb(rgb,[192+detail*40,91+detail*40,66+detail*30],(1-d)*.9);
        }
      }else if(hab){
        const continent=n+.07*Math.sin(x*7+z*5);
        rgb=continent>.51?mixRgb([48,86,52],[191,162,107],clamp((n-.49)*4,0,1)):mixRgb([9,29,73],base,.40+n*.9);
        if(continent>.49&&continent<.535)rgb=mixRgb(rgb,[64,144,127],.45);
        const cloud=visualNoise(x*11,y*13,z*11,seed+123)*.65+visualNoise(x*25,y*31,z*25,seed+198)*.35;
        rgb=mixRgb(rgb,[244,248,252],clamp((cloud-.59)*2.4,0,.85));
        rgb=mixRgb(rgb,[222,232,240],clamp((Math.abs(y)-.82)*6,0,.92));
      }else if(f==='lava'){
        const crack=Math.abs(n-.47);
        rgb=crack<.026?mixRgb([255,201,72],[255,76,18],crack/.026):mixRgb([37,23,25],base,n*.9);
      }else{
        rgb=mixRgb(dark,base,clamp(n*1.5+.12,0,1));
        rgb=rgb.map(v=>v*(.77+.38*detail));
        if(f==='ice')rgb=mixRgb(rgb,[218,236,250],clamp((n-.42)*1.1,0,.7));
        if(f==='mars')rgb=mixRgb(rgb,[227,231,222],clamp((Math.abs(y)-.89)*9,0,.87));
        // Sparse dark crater bowls with brighter rims, cut into the texture.
        if(f==='mercury'||f==='rocky'||f==='mars'){
          const crater=visualNoise(x*14,y*14,z*14,seed+13);
          if(crater<.21)rgb=rgb.map(v=>v*.70);
          else if(crater<.25)rgb=rgb.map(v=>v*1.12);
        }
      }
      const k=(j*width+i)*3;for(let c=0;c<3;c++)data[k+c]=rgb[c];
    }
  }
  cached={width,height,data,frame:null,frameKey:null};
  surfaceCache.set(key,cached);visualStats.maps++;
  if(surfaceCache.size>28)surfaceCache.delete(surfaceCache.keys().next().value);
  return cached;
}
let surfaceRasterSupported;
function litSphere(body,stellar,rotation,light,detail){
  if(surfaceRasterSupported===undefined){
    const probe=document.createElement('canvas').getContext('2d');
    surfaceRasterSupported=!!probe?.createImageData(1,1)?.data;
  }
  if(!surfaceRasterSupported)return null;
  const tex=visualSurface(body,stellar);
  const sz=detail>=90?144:detail>=34?96:56;
  // Quantize only cache keys, not the emitted physical geometry.
  const rot=Math.round(rotation*12)/12;
  const lx=Math.round(light[0]*10)/10,ly=Math.round(light[1]*10)/10,lz=Math.round(light[2]*10)/10;
  const key=[sz,rot,lx,ly,lz].join(':');
  if(tex.frameKey===key)return tex.frame;
  const tile=tex.frame||document.createElement('canvas');tile.width=tile.height=sz;
  const g=tile.getContext('2d'),img=g.createImageData(sz,sz);
  if(!img||!img.data)return null;
  const d=img.data,cr=Math.cos(rot),sr=Math.sin(rot);
  for(let j=0;j<sz;j++)for(let i=0;i<sz;i++){
    const x=(i+.5)/sz*2-1,y=(j+.5)/sz*2-1,rr=x*x+y*y;
    if(rr>1)continue;
    const z=Math.sqrt(1-rr),nx=x*cr+z*sr,nz=z*cr-x*sr;
    const lon=(Math.atan2(nz,nx)+TAU)%TAU,lat=Math.asin(clamp(y,-1,1));
    const u=Math.floor(lon/TAU*tex.width)%tex.width,v=clamp(Math.round((lat/Math.PI+.5)*(tex.height-1)),0,tex.height-1);
    const src=(u+v*tex.width)*3,k=(j*sz+i)*4;
    const lambert=clamp(x*lx+y*ly+z*lz,0,1);
    const lum=stellar?.64+.36*z:.055+.92*Math.pow(lambert,.82);
    for(let ch=0;ch<3;ch++)d[k+ch]=tex.data[src+ch]*lum;
    // Only Earth has an inferred night-light layer; speculative worlds remain dark.
    if(body.feature==='earth'&&lambert<.14&&tex.data[src+1]>tex.data[src+2]&&visualHash(u,v,0,1837)>.982){
      const power=.3+visualHash(u,v,3,16)*.55;d[k]=Math.max(d[k],190*power);d[k+1]=Math.max(d[k+1],137*power);d[k+2]=Math.max(d[k+2],53*power);
    }
    d[k+3]=Math.min(255,(1-rr)*sz*190);
  }
  g.putImageData(img,0,0);tex.frame=tile;tex.frameKey=key;visualStats.spheres++;
  return tile;
}
function worldLight(p){
  const star=parentStarOf(p);
  if(!star)return [.55,-.65,.5];
  const l=V3.norm(V3.sub(bodyPos(star),bodyPos(p))),cam=G.cam;
  return [V3.dot(l,cam.right),-V3.dot(l,cam.up),-V3.dot(l,cam.fwd)];
}
function drawDetailedWorld(p,pr,now){
  const r=pr.r;
  if(r<9)return false;
  const light=worldLight(p);
  // Keep the light direction in the tilted surface frame.
  const tilt=p.tilt||0,c=Math.cos(tilt),s=Math.sin(tilt);
  const l=[light[0]*c+light[1]*s,-light[0]*s+light[1]*c,light[2]];
  const tile=litSphere(p,false,((p.rot||0)%TAU),l,r);
  if(!tile)return false;
  const f=p.feature||'rocky',hasAir=['earth','earthlike','venus','jupiter','saturn','uranus','neptune','ice'].includes(f);
  if(hasAir){
    const rgb=_hexRgb(f==='earth'?'#71baff':p.color);
    const glow=ctx.createRadialGradient(pr.x,pr.y,r*.83,pr.x,pr.y,r*1.10);
    glow.addColorStop(0,'rgba(0,0,0,0)');glow.addColorStop(.65,`rgba(${rgb.join(',')},.55)`);glow.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=glow;ctx.beginPath();ctx.arc(pr.x,pr.y,r*1.10,0,TAU);ctx.fill();
  }
  ctx.save();ctx.translate(pr.x,pr.y);ctx.rotate(tilt);
  ctx.imageSmoothingEnabled=true;ctx.drawImage(tile,-r,-r,2*r,2*r);ctx.restore();
  // grazing atmosphere on the illuminated limb only
  if(hasAir&&Math.hypot(light[0],light[1])>.1){
    const a=Math.atan2(light[1],light[0]);
    ctx.strokeStyle='rgba(175,220,255,.48)';ctx.lineWidth=Math.max(.6,r*.017);
    ctx.beginPath();ctx.arc(pr.x,pr.y,r*.994,a-1.05,a+1.05);ctx.stroke();
  }
  return true;
}
function drawStellarSurface(s,pr,now){
  const r=pr.r;if(r<9)return;
  const texture=litSphere(s,true,(now*.000045)%TAU,[0,0,1],r);
  if(texture)ctx.drawImage(texture,pr.x-r,pr.y-r,r*2,r*2);
  const rgb=_hexRgb(s.glow||s.color);
  // Narrow, irregular prominence arcs and outward coronal filaments.
  if(r<16)return;
  ctx.save();ctx.globalCompositeOperation='lighter';
  const seed=_hashSeed(s.name);
  for(let i=0;i<16;i+=G.perf.stride){
    const a=i/16*TAU+Math.sin(now*.0003+i)*.18;
    const height=.07+visualHash(i,0,0,seed)*.32;
    const ax=pr.x+Math.cos(a)*r*.96,ay=pr.y+Math.sin(a)*r*.96;
    const b=a+.12+height*.25;
    ctx.strokeStyle=`rgba(${rgb.join(',')},${.12+height*.6})`;ctx.lineWidth=Math.max(.7,r*.014);
    ctx.beginPath();ctx.moveTo(ax,ay);
    ctx.quadraticCurveTo(pr.x+Math.cos((a+b)/2)*r*(1+height),pr.y+Math.sin((a+b)/2)*r*(1+height),pr.x+Math.cos(b)*r*.97,pr.y+Math.sin(b)*r*.97);
    ctx.stroke();
  }
  ctx.restore();
}
function entityKind(b){
  const t=(b.type||'').toLowerCase();
  if(/black hole/.test(t)&&!/orbits|orbiting|around|near|member/.test(t))return 'hole';
  if(/spiral galaxy|elliptical|satellite galaxy|galaxy structure|dwarf galaxy/.test(t))return 'galaxy';
  if(/cluster|star swarm|star cloud/.test(t)&&!/star ·|cluster member|giant|\bdwarf\b/.test(t))return 'cluster';
  if(/nebula|gas cloud|ionization|molecular cloud|dust lane|shock front|filament|bubble|pillar|gas ridge|remnant|wind|jet|lobe/.test(t))return 'cloud';
  if(/\bstar\b|protostar|white dwarf|pulsar/.test(t)&&!/star.forming|star.birth|star formation|star system|planet/.test(t))return 'star';
  if(/disk|debris|belt|ring/.test(t)&&!/planet/.test(t))return 'disk';
  return null;
}
function entitySprite(b,kind){
  const key=b.systemId+':'+b.name+':'+kind;
  if(entityCache.has(key))return entityCache.get(key);
  const tile=document.createElement('canvas');tile.width=tile.height=192;
  const g=tile.getContext('2d'),seed=_hashSeed(key),rgb=_hexRgb(b.color),c=96;
  g.globalCompositeOperation='lighter';
  function glow(x,y,r,a,col=rgb){
    const grad=g.createRadialGradient(x,y,0,x,y,r);
    grad.addColorStop(0,`rgba(${col.join(',')},${a})`);grad.addColorStop(1,`rgba(${col.join(',')},0)`);
    g.fillStyle=grad;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();
  }
  if(kind==='galaxy'||kind==='disk'){
    glow(c,c,55,.36,[255,224,171]);
    g.save();g.translate(c,c);g.rotate(-.35);g.scale(1,.42);g.translate(-c,-c);
    for(let i=0;i<650;i++){
      const r=8+Math.sqrt(visualHash(i,2,0,seed))*80;
      const angle=i%2*Math.PI+r*.095+(visualHash(i,3,0,seed)-.5)*1.1;
      glow(c+Math.cos(angle)*r,c+Math.sin(angle)*r,2+visualHash(i,4,0,seed)*5,.08+visualHash(i,5,0,seed)*.24);
    }
    g.restore();glow(c,c,17,.7,[255,241,206]);
  }else if(kind==='cluster'){
    glow(c,c,75,.25);
    for(let i=0;i<220;i++){
      const r=Math.pow(visualHash(i,1,0,seed),1.9)*80,a=visualHash(i,2,0,seed)*TAU;
      glow(c+r*Math.cos(a),c+r*Math.sin(a),1+visualHash(i,3,0,seed)*3,.35+visualHash(i,5,0,seed)*.55,[219,234,255]);
    }
  }else{
    for(let i=0;i<96;i++){
      const a=visualHash(i,1,0,seed)*TAU,r=visualHash(i,2,0,seed)*58;
      const col=mixRgb(rgb,[192,212,255],visualHash(i,3,0,seed)*.65).map(Math.round);
      glow(c+Math.cos(a)*r,c+Math.sin(a)*r*.7,13+visualHash(i,4,0,seed)*32,.08+visualHash(i,5,0,seed)*.20,col);
    }
  }
  entityCache.set(key,tile);if(entityCache.size>28)entityCache.delete(entityCache.keys().next().value);return tile;
}
function drawDeepEntity(b,pr,now){
  const kind=entityKind(b);
  if(!kind)return false;
  if(kind==='star'||kind==='hole'){
    drawStarBody({...b,blackHole:kind==='hole',phase:0,glow:b.color},pr,now);return true;
  }
  const r=Math.max(5,pr.r*1.8),tile=entitySprite(b,kind);
  ctx.save();ctx.translate(pr.x,pr.y);ctx.rotate((b.tilt||0)*.5);
  ctx.drawImage(tile,-r,-r,r*2,r*2);ctx.restore();return true;
}

/* Same model data as the flight renderer, shown from a fixed three-quarter angle. */
function drawShipPreview(canvas,model){
  const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
  const bg=g.createRadialGradient(w*.5,h*.4,0,w*.5,h*.5,w*.57);
  bg.addColorStop(0,'#203d4c');bg.addColorStop(1,'#050b14');g.fillStyle=bg;g.fillRect(0,0,w,h);
  g.strokeStyle='#203543';g.lineWidth=1;
  for(let i=0;i<5;i++){g.beginPath();g.ellipse(w/2,h*.77,35+i*25,8+i*5,0,0,TAU);g.stroke();}
  const f=V3.norm({x:.68,y:.48,z:1}),right=V3.norm(V3.cross(f,{x:0,y:1,z:0})),up=V3.cross(right,f);
  const ps=model.verts.map(v=>{const p={x:v[0],y:v[1],z:v[2]};return{x:V3.dot(p,right),y:-V3.dot(p,up),d:V3.dot(p,f)};});
  const minX=Math.min(...ps.map(p=>p.x)),maxX=Math.max(...ps.map(p=>p.x)),minY=Math.min(...ps.map(p=>p.y)),maxY=Math.max(...ps.map(p=>p.y));
  const scale=Math.min(w*.79/(maxX-minX||1),h*.70/(maxY-minY||1));
  for(const p of ps){p.x=w/2+(p.x-(minX+maxX)/2)*scale;p.y=h*.45+(p.y-(minY+maxY)/2)*scale;}
  const faces=model.faces.map(a=>{const p=a.slice(0,3).map(i=>ps[i]);return{p,col:a[3],d:p.reduce((n,p)=>n+p.d,0)/3};}).sort((a,b)=>a.d-b.d);
  for(const f of faces){
    const [a,b,c]=f.p;g.fillStyle=shadeColor(f.col.replace('!',''),f.col.startsWith('!')?.26:clamp((b.y-a.y)/55,-.37,.13));
    g.strokeStyle='rgba(13,27,40,.45)';g.lineWidth=.45;
    g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.lineTo(c.x,c.y);g.closePath();g.fill();g.stroke();
  }
  for(const idx of model.engines){const p=ps[idx];g.fillStyle='#9beeff';g.shadowColor='#63d9ff';g.shadowBlur=12;g.beginPath();g.arc(p.x,p.y,2.1,0,TAU);g.fill();}
  g.shadowBlur=0;
}
