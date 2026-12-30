/* ============================================================
   ships.js — playable ship models (low-poly Canvas2D meshes).
   Local verts: [x = forward, y = up, z = right].
   Faces: [i, j, k, "#colour"]. Indices: nose / tail / flame are
   marker verts used for the warp bubble & impulse flame;
   engines[] get warp glow; canopy gets a cyan highlight (or null).
   ============================================================ */
const SHIP_MODELS = {

  /* BC-304 Odyssey (Stargate) — sleek arrowhead battlecruiser */
  odyssey: {
    name: 'BC-304 Odyssey',
    desc: 'Stargate Asgard–Earth battlecruiser — sleek arrowhead hull, spine ridge, twin rear drives',
    verts: [
      [24,0,0],[4,2.8,-6],[4,2.8,6],[-14,2.2,-8],[-14,2.2,8],[-20,0.8,-5],[-20,0.8,5],
      [10,-1.2,-9],[10,-1.2,9],[-8,-2.2,-7],[-8,-2.2,7],[-18,-1.8,-11],[-18,-1.8,11],
      [-10,4.6,0],[-20,2.6,-4],[-20,2.6,4]
    ],
    faces: [
      [0,1,2,'#e6edf9'],
      [1,13,3,'#d7e1f3'],[2,4,13,'#d7e1f3'],
      [3,14,5,'#c3d0ec'],[4,6,15,'#c3d0ec'],
      [1,3,7,'#9fb0d4'],[2,8,4,'#9fb0d4'],
      [0,7,1,'#b7c5e2'],[0,2,8,'#b7c5e2'],
      [7,9,3,'#8fa1c4'],[8,4,10,'#8fa1c4'],
      [7,10,9,'#6d7fb2'],
      [3,11,9,'#7d8fc0'],[4,10,12,'#7d8fc0'],
      [14,9,5,'#8fa1c4'],[15,6,10,'#8fa1c4'],
      [1,13,2,'!#7dd3fc']
    ],
    nose:0, tail:5, flame:6, engines:[14,15], canopy:13,
    len:'211 m', crew:'218', spec:'Asgard beaming arrays',
    win:[1,2,3,4], rcs:[7,8],
    lights:[{v:11,col:'#f87171',ph:-1},{v:12,col:'#4ade80',ph:-1},{v:13,col:'#ffffff',ph:0.4}]
  },

  /* SSV Pathfinder — the original survey ship (twin nacelles) */
  explorer: {
    name: 'SSV Pathfinder',
    desc: 'Original survey ship — twin nacelles and swept wings, a balanced all-rounder',
    verts: [
      [21,0,0],[2,4.5,0],[2,-4.5,0],[-17,3,0],[-17,-3,0],
      [-3,0,-8],[-3,0,8],[-19,0,-27],[-19,0,27],[-7,1,-14],[-7,1,14],
      [-2,3.6,-16],[-22,3.6,-16],[-2,3.6,16],[-22,3.6,16],
      [-3,-2,-7],[-3,-2,7],[-2,0.8,-16],[-22,0.8,-16],[-2,0.8,16],[-22,0.8,16],
      [12,2.8,0]
    ],
    faces: [
      [0,5,1,'#e9efff'],[0,1,6,'#d3ddef'],[0,2,5,'#aebadd'],[0,6,2,'#c2cdec'],
      [1,3,5,'#dbe4f7'],[1,6,3,'#ccd8f0'],[2,15,4,'#8fa1c4'],[2,4,16,'#9db0d2'],
      [1,5,3,'#e2eaf9'],[1,3,6,'#d6e0f3'],[2,4,15,'#97a9cc'],[2,16,4,'#a5b6d6'],
      [5,9,7,'#7d8fc0'],[5,7,3,'#6d7fb2'],[6,8,10,'#7d8fc0'],[6,3,8,'#6d7fb2'],
      [5,7,9,'#57679a'],[6,10,8,'#57679a'],
      [11,12,18,'#aebadd'],[11,18,17,'#aebadd'],[11,17,9,'#8fa1c4'],
      [13,19,14,'#aebadd'],[13,14,20,'#aebadd'],[13,10,19,'#8fa1c4'],
      [21,9,10,'#67e8f9'],
      [11,17,18,'!#38bdf8'],[13,20,19,'!#38bdf8']
    ],
    nose:0, tail:3, flame:4, engines:[12,14], canopy:21,
    len:'64 m', crew:'12', spec:'Twin warp nacelles',
    win:[5,6,9,10], rcs:[5,6],
    lights:[{v:7,col:'#f87171',ph:-1},{v:8,col:'#4ade80',ph:-1},{v:12,col:'#ffffff',ph:0},{v:14,col:'#ffffff',ph:0.8}]
  },

  /* Ha'tak mothership (Gou'ld) — golden pyramid with triple prongs */
  hatak: {
    name: "Ha'tak Mothership",
    desc: "Gou'ld pyramid mothership — golden hull and triple rear prongs",
    verts: [
      [16,9,0],[2,3.5,-9],[2,3.5,9],[-14,0,-13],[-14,0,13],
      [-14,-6,-13],[-14,-6,13],[-6,-4,-10],[-6,-4,10],
      [-22,0,-16],[-22,0,16],[-22,-8,0],[2,-1,0],[-14,-8,0],
      [9,6,-4.5],[9,6,4.5]
    ],
    faces: [
      [0,1,2,'#e8b93b'],
      [0,3,1,'#d4a017'],[0,2,4,'#d4a017'],
      [1,3,7,'#b8860b'],[2,8,4,'#b8860b'],
      [0,12,1,'#c9971c'],[0,2,12,'#c9971c'],
      [1,12,7,'#8c6510'],[2,8,12,'#8c6510'],
      [3,5,7,'#a8790f'],[4,8,6,'#a8790f'],
      [5,13,7,'#7a5c0d'],[6,13,8,'#7a5c0d'],
      [5,6,13,'#6e520b'],
      [3,9,5,'#d4a017'],[4,6,10,'#d4a017'],
      [5,11,13,'#b8860b'],[6,13,11,'#b8860b'],
      [0,14,15,'!#f59e0b']
    ],
    nose:0, tail:11, flame:13, engines:[9,10,11], canopy:null,
    len:'~700 m', crew:'Thousands of Jaffa', spec:'Pyramid assault carrier',
    win:[1,2,7,8], rcs:[7,8],
    lights:[{v:9,col:'#fbbf24',ph:0},{v:10,col:'#fbbf24',ph:0.53},{v:11,col:'#fde68a',ph:1.06}]
  },

  /* Federation cruiser (Star Trek style) — saucer, neck hull, twin nacelles */
  federation: {
    name: 'Federation Cruiser',
    desc: 'Saucer-section cruiser with engineering hull and twin warp nacelles',
    verts: [
      [10,2.6,0],[16,1.6,0],[12,1.6,7.8],[12,1.6,-7.8],[4,1.6,10.5],[4,1.6,-10.5],
      [-2,1.6,7.8],[-2,1.6,-7.8],[-4,1.6,0],[10,0.4,0],
      [-6,-1.2,0],[-16,-2.2,0],[-8,-4.4,0],[-4,0.2,-3],[-4,0.2,3],
      [-10,0.8,-11],[-24,0.8,-11],[-10,0.8,11],[-24,0.8,11],[-16,-1.4,-11],[-16,-1.4,11],
      [12,3.6,0],
      [-12,1.7,-11],[-26,1.7,-11],[-12,1.7,11],[-26,1.7,11],[17.5,0.9,0]
    ],
    faces: [
      [0,1,2,'#e8ecf4'],[0,2,4,'#e8ecf4'],[0,4,6,'#e8ecf4'],[0,6,8,'#e8ecf4'],
      [0,8,7,'#e8ecf4'],[0,7,5,'#e8ecf4'],[0,5,3,'#e8ecf4'],[0,3,1,'#e8ecf4'],
      [1,9,2,'#c2cfe2'],[2,9,4,'#c2cfe2'],[4,9,6,'#c2cfe2'],[6,9,8,'#c2cfe2'],
      [8,9,7,'#c2cfe2'],[7,9,5,'#c2cfe2'],[5,9,3,'#c2cfe2'],[3,9,1,'#c2cfe2'],
      [0,1,21,'#7dd3fc'],[0,21,3,'#7dd3fc'],
      [8,6,10,'#dde5f2'],[8,10,7,'#dde5f2'],
      [9,10,12,'#8fa1c4'],[10,12,11,'#aebadd'],
      [13,15,10,'#c8d2e4'],[14,10,17,'#c8d2e4'],
      [15,16,19,'#d7e1f3'],[15,19,13,'#9fb0d4'],
      [17,18,20,'#d7e1f3'],[17,20,14,'#9fb0d4'],
      [15,22,23,'!#60a5fa'],[15,23,16,'!#60a5fa'],[17,24,25,'!#60a5fa'],[17,25,18,'!#60a5fa']
    ],
    nose:1, tail:11, flame:11, engines:[16,18], canopy:21,
    len:'289 m', crew:'~430', spec:'Photon torpedoes · deflector',
    win:[1,2,3,4,5,6,7,8], rcs:[4,5],
    lights:[{v:16,col:'#f87171',ph:-1},{v:18,col:'#4ade80',ph:-1},{v:26,col:'#67e8f9',ph:-1,size:2.4},{v:8,col:'#ffffff',ph:0.3}]
  },

  /* Orville-type ship — crescent loop wings, triple rear drives */
  orville: {
    name: 'Orville-Type Ship',
    desc: 'Crescent-loop hull sweeping into twin arcs with triple rear drives',
    verts: [
      [18,0.6,0],[8,2.2,-3],[8,2.2,3],[-6,1.8,-4],[-6,1.8,4],
      [-14,0.8,-3],[-14,0.8,3],[6,-1.6,-5],[6,-1.6,5],[-10,-2.2,-4],[-10,-2.2,4],
      [-4,1.2,-10],[-16,1.8,-17],[-24,1.2,-19],[-4,1.2,10],[-16,1.8,17],[-24,1.2,19],
      [-20,0.2,-9],[-20,0.2,9],[-16,2.6,0],[4,3.2,0],
      [-10,0.5,-13.5],[-20,0.5,-18],[-10,0.5,13.5],[-20,0.5,18]
    ],
    faces: [
      [0,1,2,'#eef4f2'],
      [1,19,3,'#dfeeea'],[2,4,19,'#dfeeea'],
      [3,19,5,'#cfe6e0'],[4,6,19,'#cfe6e0'],
      [0,7,1,'#b9d8d2'],[0,2,8,'#b9d8d2'],
      [1,9,3,'#9fc8c0'],[2,4,10,'#9fc8c0'],
      [7,10,8,'#7fb3aa'],[5,9,10,'#6fa89e'],[5,10,6,'#6fa89e'],
      [3,11,12,'#a8e6da'],[11,13,12,'#8fd8ca'],
      [11,17,12,'#3f8f86'],[12,17,13,'#357a72'],
      [4,14,15,'#a8e6da'],[14,16,15,'#8fd8ca'],
      [14,18,15,'#3f8f86'],[15,18,16,'#357a72'],
      [20,1,2,'#67e8f9'],
      [11,21,22,'!#2dd4bf'],[11,22,12,'!#2dd4bf'],[14,23,24,'!#2dd4bf'],[14,24,15,'!#2dd4bf']
    ],
    nose:0, tail:5, flame:6, engines:[13,19,16], canopy:20,
    len:'107 m', crew:'220+', spec:'Quantum drive arcs',
    win:[1,2,3,4], rcs:[11,14],
    lights:[{v:13,col:'#f87171',ph:-1},{v:16,col:'#4ade80',ph:-1},{v:19,col:'#ffffff',ph:0.2}]
  },

  /* Replicator warship (Stargate) — silvered Asgard hull, forked prow,
     layered plating, dorsal spine fin */
  replicator: {
    name: 'Replicator Warship',
    desc: 'Stargate Replicator warship — silvered hull, forked prow and layered armour',
    verts: [
      [26,0,-4],[26,0,4],[18,0,0],[20,2.6,0],[2,3,-9],[2,3,9],
      [2,-2.6,-8],[2,-2.6,8],[-16,2,-7],[-16,2,7],[-16,-3,-6],[-16,-3,6],
      [-10,6,0],[-20,3.4,0],[-6,1,-14],[-14,1,-12],[-6,1,14],[-14,1,12],
      [-22,1.4,-4],[-22,1.4,4],[-8,-4.6,0]
    ],
    faces: [
      [3,0,2,'#d7deeb'],[3,2,1,'#d7deeb'],
      [3,4,0,'#c3ccdf'],[3,1,5,'#c3ccdf'],
      [0,6,2,'#9aa7c2'],[1,2,7,'#9aa7c2'],
      [3,4,5,'#d7deeb'],
      [4,12,8,'#c3ccdf'],[5,9,12,'#c3ccdf'],
      [4,8,6,'#aeb8cc'],[5,7,9,'#aeb8cc'],
      [6,10,8,'#8b96b0'],[7,9,11,'#8b96b0'],
      [6,20,7,'#7c89a6'],[6,10,20,'#7c89a6'],[7,20,11,'#7c89a6'],
      [8,12,13,'#c3ccdf'],[9,13,12,'#c3ccdf'],
      [8,18,13,'#9aa7c2'],[9,13,19,'#9aa7c2'],
      [10,18,13,'#8b96b0'],[11,19,13,'#8b96b0'],
      [4,14,15,'#b9c3d8'],[14,15,6,'#6d7a99'],
      [5,16,17,'#b9c3d8'],[16,17,7,'#6d7a99'],
      [0,2,1,'!#67e8f9']
    ],
    nose:2, tail:13, flame:13, engines:[18,19], canopy:3,
    len:'~1,400 m', crew:'Replicator swarm', spec:'Adaptive grey armour',
    win:[3,4,5], rcs:[4,5],
    lights:[{v:0,col:'#67e8f9',ph:0},{v:1,col:'#67e8f9',ph:0.8},{v:12,col:'#ffffff',ph:0.4}]
  }
};
/* cycle order for the 🚀 Ship button */
const SHIP_ORDER = ['odyssey','explorer','hatak','federation','orville','replicator'];

/* Original fleet: pressure hulls, modular drives and structural trusses.
   Each component is a closed triangulated mesh, with real 3D depth. */
function buildFleetShip(meta, assemble){
  const m={...meta,verts:[],faces:[],engines:[],win:[],rcs:[],lights:[]};
  const v=(x,y,z)=>m.verts.push([x,y,z])-1;
  const tri=(a,b,c,col)=>m.faces.push([a,b,c,col]);
  const quad=(a,b,c,d,col)=>{tri(a,b,c,col);tri(a,c,d,col);};
  function section(rows,col,sides=10){
    const rings=rows.map(([x,y,z,ry,rz])=>Array.from({length:sides},(_,j)=>{
      const a=(j+.5)*Math.PI*2/sides;return v(x,y+Math.cos(a)*ry,z+Math.sin(a)*rz);
    }));
    for(let i=1;i<rings.length;i++) for(let j=0;j<sides;j++){
      const k=(j+1)%sides;
      quad(rings[i-1][j],rings[i-1][k],rings[i][k],rings[i][j],Array.isArray(col)?col[(i+j)%col.length]:col);
    }
    for(const i of [0,rings.length-1]){
      const [x,y,z]=rows[i], center=v(x,y,z);
      for(let j=0;j<sides;j++)tri(center,rings[i][j],rings[i][(j+1)%sides],i===0?'#384854':'#212e39');
    }
    return rings;
  }
  function box(x1,x2,y,z,ry,rz,col){return section([[x1,y,z,ry,rz],[x2,y,z,ry,rz]],col,4);}
  function drive(x1,x2,y,z,r,col='#aebfce'){
    section([[x1,y,z,r*.75,r*.75],[x1-2,y,z,r,r],[x2+1,y,z,r,r],[x2,y,z,r*.76,r*.76]],['#526678',col,'#849bad'],12);
    section([[x2-.02,y,z,r*.62,r*.62],[x2-.5,y,z,r*.48,r*.48]],'!#65dfff',12);
    m.engines.push(v(x2-.6,y,z));
  }
  function bridge(x,y,z,sz=1){
    section([[x+4*sz,y,z,.3*sz,.9*sz],[x+2*sz,y,z,1.2*sz,2.1*sz],[x-2*sz,y,z,1.2*sz,2.1*sz],[x-4*sz,y,z,.4*sz,1.1*sz]],['#758a9e','!#5bbddc','#abbccc'],8);
    m.canopy=v(x+1*sz,y+1.25*sz,z);
  }
  function windows(x1,x2,y,z,num=7){
    for(let i=0;i<num;i++)m.win.push(v(x1+(x2-x1)*i/Math.max(1,num-1),y,z));
  }
  function nav(x,y,z,c){m.lights.push({v:v(x,y,z),col:c,ph:-1,size:.7});}
  function wings(x,y,z,spread,col){
    for(const s of [-1,1]){
      const a=v(x+5,y,z),b=v(x-6,y+.5,z+s*spread),c=v(x-13,y-.5,z+s*spread*.8),d=v(x-6,y-1.1,z);
      quad(a,b,c,d,col);tri(a,d,b,'#425769');tri(d,c,b,'#273b4a');
      nav(x-6,y+.6,z+s*spread,s<0?'#f87171':'#4ade80');
    }
  }
  assemble({section,box,drive,bridge,windows,nav,wings,v,m});
  // Markers remain independent of triangulation.
  const xs=m.verts.map(a=>a[0]);
  m.nose=v(Math.max(...xs),0,0);m.tail=v(Math.min(...xs),0,0);m.flame=m.engines[0]??m.tail;
  if(m.canopy==null)m.canopy=null;
  return m;
}
const fleetPlate=['#aab9c7','#7f94a5','#c5d0d9','#667b8c'];
Object.assign(SHIP_MODELS,{
  horizon:buildFleetShip({name:'Horizon LX',desc:'Long-range scientific surveyor with a reinforced sensor bow and four plasma drives.',len:'142 m',crew:'38',spec:'Deep-field interferometer'},({section,drive,bridge,windows,wings,box,nav})=>{
    section([[25,0,0,.5,.6],[19,0,0,2.7,3.3],[7,0,0,4.4,5.2],[-9,0,0,3.4,5.4],[-22,0,0,2.1,3]],fleetPlate,12);
    bridge(7,3.6,0,1.1);wings(-8,0,0,17,'#a4b5c3');
    for(const s of [-1,1]){box(-6,-13,0,s*9,1.1,4.8,'#546d80');drive(-6,-24,0,s*12,2.8);drive(-13,-24,-2,s*5,1.9);windows(3,-12,1.5,s*4.9);}
    nav(22,1,0,'#fff');
  }),
  kestrel:buildFleetShip({name:'Kestrel R-7',desc:'Agile compact courier with swept radiator wings, ceramic thermal tiles and twin ion engines.',len:'29 m',crew:'2',spec:'Precision survey & courier'},({section,drive,bridge,wings,windows})=>{
    section([[22,0,0,.2,.3],[14,0,0,1.6,2.2],[4,0,0,2.8,4.5],[-10,0,0,2.8,4.5],[-18,0,0,1.8,3]],['#e8d6b8','#c99b67','#66737b'],10);
    bridge(8,2.4,0,.9);wings(-3,-.3,0,18,'#d4a86c');
    for(const s of [-1,1]){drive(-5,-21,0,s*4.3,2.3,'#c89250');windows(4,-5,.8,s*4.1,4);}
  }),
  atlas:buildFleetShip({name:'Atlas T-90',desc:'Heavy expedition transport with modular cargo bays and separated habitation decks.',len:'310 m',crew:'84',spec:'Cargo & colony support'},({section,drive,bridge,box,windows,nav})=>{
    section([[23,0,0,1.8,2.2],[18,0,0,4.5,5],[-18,0,0,4.5,5],[-23,0,0,2.8,4]],fleetPlate,8);
    bridge(15,4.2,0,1.1);
    for(const s of [-1,1]){
      for(let j=0;j<3;j++)box(8-j*9,1-j*9,0,s*8,3.6,3,'#ad895b');
      drive(-9,-25,0,s*10,3.3);drive(-14,-25,3,s*5,2.1);windows(16,-15,4,s*3.7,11);nav(-14,3,s*11,s<0?'#f87171':'#4ade80');
    }
  }),
  peregrine:buildFleetShip({name:'Peregrine S-4',desc:'Stealth-black research interceptor with angular heat shielding and offset drive pods.',len:'54 m',crew:'6',spec:'Low-emission reconnaissance'},({section,drive,bridge,wings,windows})=>{
    section([[25,0,0,.2,.3],[12,0,0,2,3],[0,0,0,3.8,6],[-17,0,0,2.4,4],[-22,0,0,1.5,3]],['#6b7b89','#364550','#536472'],8);
    bridge(9,2.1,0,.8);wings(-5,0,0,20,'#526575');
    for(const s of [-1,1]){drive(-3,-24,0,s*11,2.5,'#465867');windows(5,-8,1.8,s*4.7,5);}
  }),
  sanctuary:buildFleetShip({name:'Sanctuary H-12',desc:'Civilian habitat ship with rotating-looking ring architecture, observation modules and isolated reactor drives.',len:'520 m',crew:'240',spec:'Life-support & mobile habitat'},({section,drive,bridge,box,windows,nav})=>{
    section([[24,0,0,1.3,1.3],[19,0,0,3,3],[-22,0,0,3,3],[-25,0,0,1.8,1.8]],fleetPlate,12);bridge(17,2.7,0,.8);
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6,y=9*Math.cos(a),z=9*Math.sin(a);
      section([[6,y,z,2.1,2.1],[0,y,z,2.5,2.5],[-6,y,z,2.1,2.1]],['#d1d9d9','#6b9398','#aec5c2'],8);
      windows(4,-4,y+1.8,z,4);
      if(i%3===0)box(3,-3,y/2,z/2,1.1,1.2,'#6c8a98');
    }
    for(const s of [-1,1]){drive(-14,-27,0,s*5.5,2.4);nav(0,0,s*11,s<0?'#f87171':'#4ade80');}
  }),
  nomad:buildFleetShip({name:'Nomad EX',desc:'Rugged outer-system scout with asymmetrical utility module, radiator panels and copper-toned engine housings.',len:'89 m',crew:'16',spec:'Frontier exploration'},({section,drive,bridge,box,windows,nav})=>{
    section([[22,0,0,.7,1.1],[14,0,0,3.2,3.8],[-16,0,0,3.8,4.2],[-22,0,0,2.5,3]],['#9aa9b1','#b8c1bf','#687b84'],10);
    bridge(12,3,0,.9);box(3,-12,1,7,2.2,3,'#aa744c');box(5,-10,0,-7,1.2,5,'#4a7182');
    for(const s of [-1,1]){drive(-10,-25,0,s*6,2.6,'#b9855c');windows(8,-12,1.7,s*3.7);nav(-6,0,s*10,s<0?'#f87171':'#4ade80');}
  })
});
SHIP_ORDER.push('horizon','kestrel','atlas','peregrine','sanctuary','nomad');
