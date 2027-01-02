import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');

// A dependency-free VM integration harness: exercises classic-script boot and
// renderer API calls; visual layout/real pointer behavior still need a browser.
function boot({mobile=false,raster=false,saved=[]}={}){
  const all=new Map(), memory=new Map(saved), handlers=new Map(), frames=[];
  const drawCalls=[];
  const gradient={addColorStop(){}};
  const drawing=new Proxy({},{
    get(o,k){
      if(k==='createRadialGradient'||k==='createLinearGradient') return (...args)=>{
        assert.ok(args.every(Number.isFinite), 'non-finite canvas gradient: '+args);
        return gradient;
      };
      if(k==='createImageData'&&raster) return (w,h)=>({width:w,height:h,data:new Uint8ClampedArray(w*h*4)});
      if(k==='putImageData'||k==='drawImage')return ()=>drawCalls.push(k);
      if(k==='measureText') return s=>({width:String(s).length*6});
      if(k==='arc'||k==='ellipse') return (...args)=>{assert.ok(args.every(Number.isFinite), 'non-finite '+k+': '+args); assert.ok(args[2]>=0);drawCalls.push(k);};
      return k in o?o[k]:()=>{};
    }
  });
  class Element{
    constructor(id=''){
      this.id=id;this.textContent='';this.innerHTML='';this.style={};this.dataset={};this.children=[];
      this.attrs={};this.value='';this.hidden=false;this.events=new Map();this.width=384;this.height=304;
      const classes=new Set();
      this.classList={add:(x)=>classes.add(x),remove:x=>classes.delete(x),contains:x=>classes.has(x),
        toggle:(x,force)=>{const b=force===undefined?!classes.has(x):!!force;b?classes.add(x):classes.delete(x);return b;}};
    }
    appendChild(x){this.children.push(x);return x;}
    append(...xs){xs.forEach(x=>this.appendChild(x));}
    replaceChildren(...xs){this.children=xs;}
    addEventListener(k,fn){this.events.set(k,fn);}
    setAttribute(k,v){this.attrs[k]=String(v);}
    getAttribute(k){return this.attrs[k]??null;}
    querySelectorAll(){return [];}
    querySelector(){return null;}
    getContext(){return drawing;}
    getBoundingClientRect(){return {width:this.width,height:this.height,left:0,top:0};}
    getClientRects(){return [{}];}
    focus(){}
    scrollIntoView(){}
    setPointerCapture(){}
    click(){this.onclick?.({preventDefault(){}});this.events.get('click')?.({preventDefault(){}});}
  }
  const html=read('index.html');
  for(const [,id] of html.matchAll(/\bid="([^"]+)"/g)) all.set(id,new Element(id));
  const body=new Element('body');
  const doc={
    body,hidden:false,getElementById:id=>all.get(id)||null,querySelectorAll:()=>[],
    querySelector:()=>null,createElement:()=>new Element(),createTextNode:s=>s,
    createDocumentFragment:()=>new Element(),addEventListener(){},
  };
  const context={
    console,Math,document:doc,innerWidth:1440,innerHeight:900,devicePixelRatio:1,
    navigator:{userAgent:mobile?'Android Mobile':'Desktop'},screen:{width:mobile?390:1440,height:mobile?844:900},
    localStorage:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,String(v)),removeItem:k=>memory.delete(k)},
    addEventListener:(k,f)=>handlers.set(k,f),matchMedia:()=>({matches:mobile,addEventListener(){}}),
    setTimeout:()=>1,clearTimeout(){},performance:{now:()=>1000},requestAnimationFrame:f=>frames.push(f),
    MutationObserver:class {observe(){}},
  };
  context.window=context;
  vm.createContext(context);
  for(const [,file] of html.matchAll(/<script src="([^"]+)"><\/script>/g))vm.runInContext(read(file),context,{filename:file});
  return {context,all,body,memory,drawCalls,run:s=>vm.runInContext(s,context)};
}

test('all scripts boot in HTML order, use catalogue data and render multiple destinations',()=>{
  const app=boot();
  assert.equal(app.run('G.systemId'),'sol');
  assert.equal(app.run('G.system.planets.length'),8);
  assert.equal(app.run('getSystem("alpha").galaxyPos.x'),app.run('REAL_STAR_POS.alpha.x*LY_AU'));
  for(const id of app.run('allDestinations().map(d=>d.id)')){
    app.run(`loadSystem("${id}");updateCamera(0.016);render(1000);drawMinimap();`);
    assert.equal(app.run('G.systemId'),id);
  }
  assert.ok(app.drawCalls.length>100);
});

test('navigation searches names, planets and bookmarks with type/visit filters',()=>{
  const app=boot();
  assert.ok(app.run('searchDestinations(allDestinations(),"andromeda","site",new Set(),new Set()).length')>0);
  assert.equal(app.run('searchDestinations(allDestinations(),"earth","system",new Set(),new Set())[0].id'),'sol');
  assert.equal(app.run('searchDestinations(allDestinations(),"","saved",new Set(["alpha"]),new Set())[0].id'),'alpha');
  assert.equal(app.run('searchDestinations(allDestinations(),"","unvisited",new Set(),new Set(["sol"])).some(d=>d.id==="sol")'),false);
  app.run('selectGalaxySystem("alpha")');app.all.get('btnBookmark').click();
  assert.equal(app.all.get('btnBookmark').getAttribute('aria-pressed'),'true');
  assert.deepEqual(JSON.parse(app.memory.get('warp-drive-bookmarks-v1')),['alpha']);
  app.all.get('btnBookmark').click();assert.equal(app.all.get('btnBookmark').getAttribute('aria-pressed'),'false');
});

test('mobile initialization and cinematic mode can be entered and exited',()=>{
  const app=boot({mobile:true});
  assert.ok(app.body.classList.contains('is-mobile'));
  assert.ok(app.all.get('mobileWarn').classList.contains('show'));
  app.all.get('btnMobileOk').click();
  assert.equal(app.all.get('mobileWarn').classList.contains('show'),false);
  app.all.get('btnPhotoMode').click();assert.ok(app.body.classList.contains('photo-mode'));
  assert.equal(app.run('G.photoMode'),true);
  app.run('updateCamera(.016);render(1000)');
  app.all.get('btnReturnPhoto').click();assert.equal(app.body.classList.contains('photo-mode'),false);
});

test('high warp cannot overshoot the destination and trip progress uses actual distance',()=>{
  const app=boot();
  app.run('loadSystem("alpha");G.warpMax=100000;G.ship.warp=100000;startInterstellarWarp("sol")');
  assert.ok(app.run('G.travel.totalDistAu')>100000);
  app.run('const dpTest=getSystem("sol").galaxyPos;G.ship.galaxyPos=V3.add(dpTest,{x:100,y:0,z:0});updateTravel(.05)');
  assert.equal(app.run('G.systemId'),'sol');
  assert.equal(app.run('G.mode'),'system');
  assert.equal(app.run('G.stats.jumps'),1);
});

test('AU-scaled scan radius and ship geometry no longer use legacy scene distances',()=>{
  const app=boot();
  assert.ok(app.run('scanRadius(G.system.planets.find(p=>p.name==="Earth"))')<.1);
  app.run('G.discovered.clear();checkDiscovery()');
  assert.ok(app.run('G.discovered.size')<8);
  assert.ok(app.run('V3.len(V3.sub(shipWorldPoint([24,0,0],shipBasis()),G.ship.pos))')<.01);
  assert.ok(app.run('_sextent()')<40);
});

test('quick warp factors are selectable and local proximity protection limits close flight',()=>{
  const app=boot();
  const select=app.all.get('warpFactorSelect');
  select.value='1.2';select.onchange({target:select});
  assert.equal(app.run('G.warpMax'),1.2);
  assert.equal(app.run('localSpeedCap(1.2,1)<localSpeedCap(4,1)'),true);
  assert.ok(app.run('localSpeedCap(9.9,0.001)')<.00028);
  app.run('changeWarpPreset(1)');assert.equal(app.run('G.warpMax'),2);
  app.all.get('warpRangeToggle').click();assert.equal(app.run('G.warpRange'),'deep');
  app.all.get('warpRangeToggle').click();assert.equal(app.run('G.warpRange'),'local');
  assert.equal(JSON.parse(app.memory.get('sol3d-settings-v1')).warpMax,2);
});

test('adaptive slipstream makes both nearby and very distant journeys playable',()=>{
  const app=boot();
  for(const dest of ['alpha','andromeda']){
    app.run('loadSystem("sol");G.warpMax=9.9;startInterstellarWarp("'+dest+'");');
    assert.ok(app.run('slipstreamSpeed(9.9,G.travel.totalDistAu)>warpSpeedCap(9.9)'));
    const seconds=app.run('(()=>{let t=0;while(G.mode==="travel"&&t<100){updateTravel(.05);t+=.05;}return t;})()');
    assert.ok(seconds>15&&seconds<95, dest+' travel seconds: '+seconds);
    assert.equal(app.run('G.systemId'),dest);
    assert.equal(app.run('G.warpRange'),'local');
    assert.equal(app.run('G.ship.warp'),1);
  }
});

test('orbital radar zoom is independent of camera and tracks ship when zoomed',()=>{
  const app=boot();
  const before=app.run('radarView().radius'),camera=app.run('G.cam.dist');
  app.all.get('radarIn').click();
  assert.equal(app.run('G.radarZoom'),2);
  assert.equal(app.run('radarView().radius'),before/2);
  assert.equal(app.run('G.cam.dist'),camera);
  assert.equal(app.run('radarView().mx(G.ship.pos.x)'),192);
  app.all.get('radarOut').click();
  assert.equal(app.run('G.radarZoom'),1);
  app.run('setRadarZoom(1e10)');assert.equal(app.run('G.radarZoom'),1048576);
  assert.ok(Number.isFinite(app.run('radarView().scale')));
  app.all.get('radarReset').click();assert.equal(app.run('G.radarZoom'),1);
});

test('expanded fleet has unique original detailed models and preview paths',()=>{
  const app=boot();
  assert.equal(app.run('SHIP_ORDER.length'),12);
  for(const id of ['horizon','kestrel','atlas','peregrine','sanctuary','nomad']){
    app.run('selectShip("'+id+'");updateCamera(.016);render(1200);drawShipPreview(document.createElement("canvas"),SHIP_MODELS["'+id+'"])');
    assert.ok(app.run('SHIP_MODELS["'+id+'"].faces.length')>100);
    assert.equal(app.run('G.shipModel'),id);
  }
});

test('photometric surface maps are deterministic, cached, and rendered with lighting',()=>{
  const app=boot({raster:true});
  app.run('const earthTest=G.system.planets.find(p=>p.name==="Earth"); const tileA=litSphere(earthTest,false,0,[.5,-.4,.76],20); const tileB=litSphere(earthTest,false,0,[.5,-.4,.76],20)');
  assert.ok(app.run('tileA===tileB'));
  assert.equal(app.run('visualStats.maps'),1);
  assert.equal(app.run('visualStats.spheres'),1);
  assert.ok(app.drawCalls.includes('putImageData'));
  assert.equal(app.run('entityKind({type:"Spiral galaxy structure"})'),'galaxy');
  assert.equal(app.run('entityKind({type:"Reflection nebula"})'),'cloud');
  assert.equal(app.run('entityKind({type:"Star · orbits the black hole"})'),'star');
});

function pointer(el,type,id,x=0,y=0){
  el.events.get(type)?.({pointerId:id,pointerType:'touch',clientX:x,clientY:y,cancelable:true,preventDefault(){}});
}
test('mobile sheets and menu replace flight overlays rather than stacking on top',()=>{
  const app=boot({mobile:true});
  assert.equal(app.all.get('dockFlight').getAttribute('aria-pressed'),'true');
  assert.equal(app.all.get('mobileTools').hidden,true);
  app.all.get('mcToolsToggle').click();
  assert.equal(app.all.get('mobileTools').hidden,false);
  pointer(app.all.get('mcUp'),'pointerdown',7);
  assert.equal(app.run('touchState.up'),true);
  app.all.get('dockAtlas').click();
  assert.equal(app.run('G.mobilePanel'),'mission');
  assert.ok(app.body.classList.contains('mobile-sheet-open'));
  assert.ok(app.all.get('mission').classList.contains('active-panel'));
  assert.equal(app.all.get('mobileTools').hidden,true);
  assert.equal(app.run('touchState.up'),false);
  app.all.get('dockRadar').click();
  assert.equal(app.run('G.mobilePanel'),'mapBox');
  assert.equal(app.all.get('mission').classList.contains('active-panel'),false);
  assert.ok(app.all.get('mapBox').classList.contains('active-panel'));
  app.all.get('dockFlight').click();
  assert.equal(app.run('G.mobilePanel'),null);
  assert.equal(app.body.classList.contains('mobile-sheet-open'),false);
  app.all.get('btnMobileMenu').click();
  assert.equal(app.all.get('btnMobileMenu').getAttribute('aria-expanded'),'true');
  app.all.get('menuPhoto').click();
  assert.equal(app.run('G.mobilePanel'),null);
  assert.ok(app.body.classList.contains('photo-mode'));
  app.all.get('btnReturnPhoto').click();
  assert.equal(app.body.classList.contains('photo-mode'),false);
});

test('mobile warp selector mirrors desktop and stays adjustable during plotted travel',()=>{
  const app=boot({mobile:true});
  assert.equal(app.all.get('mcFactor').value,'9.9');
  app.all.get('mcFactorDown').click();
  assert.equal(app.run('G.warpMax'),6);
  assert.equal(app.all.get('warpFactorSelect').value,'6');
  const factor=app.all.get('mcFactor');factor.value='1.2';
  factor.onchange({target:factor});
  assert.equal(app.run('G.warpMax'),1.2);
  assert.equal(app.all.get('mcFactorDown').disabled,true);
  app.all.get('mcFactorUp').click();
  assert.equal(app.run('G.warpMax'),2);
  app.all.get('mcRange').click();
  assert.equal(app.run('G.warpRange'),'deep');
  app.run('startInterstellarWarp("alpha")');
  assert.equal(app.all.get('mcRange').disabled,true);
  assert.equal(app.all.get('mcRange').textContent,'ROUTE');
  assert.ok(app.body.classList.contains('mobile-transit'));
  app.all.get('mcFactorUp').click();
  assert.equal(app.run('G.warpMax'),4);
  app.run('abortTravel()');
  assert.equal(app.body.classList.contains('mobile-transit'),false);
  assert.equal(app.all.get('mcRange').disabled,false);
  assert.equal(app.all.get('mcRange').textContent,'LOCAL');
});

test('touch joystick has deadzone, analog strength and exclusive pointer ownership',()=>{
  const app=boot({mobile:true}),joy=app.all.get('joyZone');
  // Harness bounds: 384x304, so center is 192,152 and radius about 85.
  pointer(joy,'pointerdown',1,194,152);
  assert.equal(app.run('readThrustVector()===null'),true);
  pointer(joy,'pointermove',1,232,152);
  const strength=app.run('V3.len(readThrustVector())');
  assert.ok(strength>.2&&strength<.7);
  pointer(joy,'pointerdown',2,280,152);
  pointer(joy,'pointerup',2,280,152);
  assert.equal(app.run('V3.len(readThrustVector())'),strength);
  pointer(joy,'lostpointercapture',1);
  assert.equal(app.run('readThrustVector()===null'),true);
  pointer(joy,'pointerdown',3,280,152);
  assert.ok(app.run('V3.len(readThrustVector())')>.99);
  app.run('clearFlightInputs()');
  assert.equal(app.run('readThrustVector()===null'),true);
  pointer(joy,'pointermove',3,295,152);
  assert.equal(app.run('readThrustVector()===null'),true);
});

test('touch warp and brake support independent contacts and brake has priority',()=>{
  const app=boot({mobile:true}),warp=app.all.get('mcWarp'),brake=app.all.get('mcBrake');
  pointer(warp,'pointerdown',1);
  assert.equal(app.run('warpIsHeld()'),true);
  pointer(brake,'pointerdown',2);
  assert.equal(app.run('isBraking()'),true);
  assert.equal(app.run('warpIsHeld()'),false);
  pointer(brake,'pointerup',2);
  assert.equal(app.run('warpIsHeld()'),true);
  pointer(warp,'pointercancel',1);
  assert.equal(app.run('warpIsHeld()'),false);
  app.all.get('mcToolsToggle').click();
  const down=app.all.get('mcDown');
  pointer(down,'pointerdown',3);
  assert.equal(app.run('touchState.down'),true);
  app.all.get('mcToolsClose').click();
  assert.equal(app.run('touchState.down'),false);
  app.all.get('mcToolsToggle').click();
  pointer(down,'pointerdown',4);
  assert.equal(app.run('touchState.down'),true);
  app.run('clearFlightInputs()');
  assert.equal(app.run('touchState.down'),false);
});

test('pinching orbital radar changes radar range without changing camera zoom',()=>{
  const app=boot({mobile:true}),radar=app.all.get('minimap'),camera=app.run('G.cam.dist');
  app.all.get('dockRadar').click();
  pointer(radar,'pointerdown',1,100,100);
  pointer(radar,'pointerdown',2,200,100);
  pointer(radar,'pointermove',2,300,100);
  assert.equal(app.run('G.radarZoom'),2);
  assert.equal(app.run('G.cam.dist'),camera);
  pointer(radar,'pointerup',2);
  pointer(radar,'pointerup',1);
  assert.equal(JSON.parse(app.memory.get('sol3d-settings-v1')).radarZoom,2);
});

test('mobile header, sheets and tools preserve desktop fallback and narrow landscape support',()=>{
  const html=read('index.html'), css=read('css/mobile.css');
  assert.ok(html.includes('viewport-fit=cover'));
  assert.ok(html.includes('css/mobile.css'));
  assert.match(css,/body\.is-mobile #warpBox\{display:none!important\}/);
  assert.match(css,/body\.is-mobile\.mobile-sheet-open #mobileControls/);
  assert.match(css,/\(orientation:landscape\).*\(pointer:coarse\)/);
  assert.match(css,/env\(safe-area-inset-bottom,0px\)/);
  const desktop=boot();
  assert.equal(desktop.body.classList.contains('is-mobile'),false);
  desktop.run('keys.KeyW=true');
  assert.ok(Math.abs(desktop.run('V3.len(readThrustVector())')-1)<1e-9);
  const mobile=boot({mobile:true});
  mobile.all.get('btnGalaxyTop').click();
  assert.ok(mobile.all.get('galaxyModal').classList.contains('open'));
  mobile.all.get('btnGalCloseTop').click();
  assert.equal(mobile.all.get('galaxyModal').classList.contains('open'),false);
});

test('opening a mobile sheet cancels scene gestures and clears held flight input',()=>{
  const app=boot({mobile:true}),scene=app.all.get('scene');
  pointer(scene,'pointerdown',1,100,100);
  pointer(scene,'pointerdown',2,200,100);
  pointer(scene,'pointermove',2,300,100);
  const zoom=app.run('G.cam.dist');
  assert.ok(zoom<.03);
  app.all.get('dockTarget').click();
  pointer(scene,'pointermove',2,450,100);
  assert.equal(app.run('G.cam.dist'),zoom);
  assert.equal(app.run('mouse.down'),false);
  assert.equal(app.run('mouse.dragging'),false);
});

test('save export restores bookmarks on restart and legacy imports preserve them',()=>{
  const source=boot({mobile:true});
  source.run('selectGalaxySystem("alpha")');source.all.get('btnBookmark').click();
  source.run('selectGalaxySystem("andromeda")');source.all.get('btnBookmark').click();
  const payload=JSON.parse(source.run('JSON.stringify(buildSaveObject())'));
  assert.equal(payload.version,1);
  assert.deepEqual(payload.bookmarks,['alpha','andromeda']);
  const target=boot({mobile:true});
  assert.equal(target.run('applySaveToLocalStorage('+JSON.stringify(payload)+')'),true);
  const restored=boot({mobile:true,saved:target.memory});
  restored.run('selectGalaxySystem("alpha")');
  assert.equal(restored.all.get('btnBookmark').getAttribute('aria-pressed'),'true');
  assert.deepEqual(JSON.parse(restored.run('JSON.stringify([...bookmarks])')),['alpha','andromeda']);
  assert.equal(restored.run('applySaveToLocalStorage({discovered:[]})'),true);
  assert.deepEqual(JSON.parse(restored.memory.get('warp-drive-bookmarks-v1')),['alpha','andromeda']);
  assert.equal(restored.run('applySaveToLocalStorage({discovered:[],bookmarks:null})'),false);
  assert.deepEqual(JSON.parse(restored.memory.get('warp-drive-bookmarks-v1')),['alpha','andromeda']);
  assert.equal(restored.run('applySaveToLocalStorage({discovered:[],bookmarks:["alpha","alpha","unknown",42]})'),true);
  assert.deepEqual(JSON.parse(restored.memory.get('warp-drive-bookmarks-v1')),['alpha']);
  assert.equal(restored.run('applySaveToLocalStorage({discovered:[],bookmarks:[]})'),true);
  assert.deepEqual(JSON.parse(restored.memory.get('warp-drive-bookmarks-v1')),[]);
});
