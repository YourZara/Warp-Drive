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
function boot({mobile=false}={}){
  const all=new Map(), memory=new Map(), handlers=new Map(), frames=[];
  const drawCalls=[];
  const gradient={addColorStop(){}};
  const drawing=new Proxy({},{
    get(o,k){
      if(k==='createRadialGradient'||k==='createLinearGradient') return (...args)=>{
        assert.ok(args.every(Number.isFinite), 'non-finite canvas gradient: '+args);
        return gradient;
      };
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
