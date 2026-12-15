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
