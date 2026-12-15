/* ============================================================
   sites.js — major galactic sites & clusters: destinations
   that are not ordinary star systems (black hole, nebulae,
   globular & open clusters, a pulsar remnant). Each site
   shares the system shape {stars, planets} so the engine can
   fly & scan them, plus extra render data (gas clouds,
   cluster stars, accretion disk particles).
   Depends on data.js (_hashSeed, _rand, DEG) and state.js (TAU).
   ============================================================ */
const SITES = [
{
  id:'sgrA', name:'Sagittarius A*', ly:26000, dir:[-1,0.2], siteKind:'blackhole',
  galAng:0, galFrac:0, habitable:'S2',
  tagline:'Galactic Centre · supermassive black hole',
  desc:'The roaring heart of the Milky Way: a 4.3-million-solar-mass black hole, orbited by a swarm of stars whipping around at thousands of km/s. The whole galaxy revolves around this point.',
  stars:[
    {name:'Sagittarius A*', type:'Supermassive black hole · 4.3M M☉', color:'#ffb36b', glow:'#ff8c3b', size:27,
     dia:'Event horizon ≈ 24M km', temp:'Accretion disk: millions of °C', orbitR:0, psec:0, phase:0, blackHole:true,
     desc:'A black hole so massive it anchors our galaxy. Gas falling in lights up hotter than the surface of the Sun — beware the photon ring.'}
  ],
  planets:[
    {name:'S2', type:'Star · orbits the black hole in 16 years', color:'#dfe9ff', dark:'#7d8fc0', feature:'rocky', orbit:300, r:8, au:0.13, yrs:16, spin:1.2, tilt:0.3,
     dia:'≈ 14× Sun (est.)', period:'16.0 years (real orbital period!)', day:'—', moons:'—', temp:'Blazing',
     desc:'A star tracing a 16-year ellipse around the black hole at 2.7% of light-speed — its orbit proved the black hole is really there.'},
    {name:'S55', type:'Star · orbits in just 12.8 years', color:'#cfe0ff', dark:'#6f87b8', feature:'rocky', orbit:425, r:6, au:0.09, yrs:12.8, spin:1.2, tilt:0.5,
     dia:'Small hot star', period:'12.8 years', day:'—', moons:'—', temp:'Blazing',
     desc:'One of the fastest stars known, slingshotting around Sagittarius A* every 12.8 years.'},
    {name:'IRS 16C', type:'Massive star cluster member', color:'#ffe3ae', dark:'#a07d45', feature:'rocky', orbit:560, r:9, au:0.2, yrs:44, spin:1.0, tilt:0.4,
     dia:'Giant star', period:'≈ 44 years (zone)', day:'—', moons:'—', temp:'Blazing',
     desc:'A heavyweight star in the central cluster, enduring the black hole’s gravity and radiation at point-blank range.'},
  ]
},
{
  id:'orion', name:'Orion Nebula', ly:1344, dir:[0.35,-0.94], siteKind:'nebula',
  galAng:0.10, galFrac:0.50, habitable:'LV-2 proplyd',
  tagline:'Stellar nursery · M42 · star birth in progress',
  desc:'A glowing cloud of gas 1,344 ly away where new stars are being born right now. At its heart, four hot young suns — the Trapezium — light up the nebula like a chandelier.',
  stars:[
    {name:'θ¹ Orionis C (Trapezium core)', type:'Hot young blue star', color:'#dfeaff', glow:'#9fc4ff', size:22, dia:'≈ 2.8M km', temp:'39,000 °C', orbitR:16, psec:26, phase:0,
     desc:'The blazing heart of the Trapezium — its ultraviolet light carves the nebula’s glowing cavity.'},
    {name:'θ¹ Orionis A', type:'Young blue star', color:'#e6efff', glow:'#aecbff', size:17, dia:'≈ 1.9M km', temp:'31,000 °C', orbitR:24, psec:34, phase:2.1,
     desc:'A member of the famous Trapezium quartet, eclipsing and spinning in the nebula’s core.'},
    {name:'θ¹ Orionis B', type:'Young blue star', color:'#d3e4ff', glow:'#9fc4ff', size:16, dia:'≈ 1.7M km', temp:'29,000 °C', orbitR:30, psec:42, phase:4.0,
     desc:'Another Trapezium sister, its wind sculpting bubbles in the surrounding gas.'},
    {name:'θ¹ Orionis D', type:'Young blue star', color:'#cfe0ff', glow:'#8fb8ff', size:15, dia:'≈ 1.6M km', temp:'27,000 °C', orbitR:20, psec:30, phase:5.3,
     desc:'The fourth Trapezium star — together they flood the nursery with blue fire.'}
  ],
  planets:[
    {name:'LV-2 proplyd', type:'Protoplanetary disk · a solar system being born', color:'#d9b48a', dark:'#8a6a45', feature:'rocky', orbit:215, r:10, au:0.002, yrs:0.05, spin:1.2, tilt:0.5, rings:true,
     dia:'Disk ≈ 300 AU across', period:'Orbiting the Trapezium', day:'—', moons:'—', temp:'Warm disk',
     desc:'A teardrop-shaped disk of gas around a newborn star — a solar system mid-construction, silhouetted against the nebula’s glow.'},
    {name:'Orion Bar', type:'Ionization front · edge of the glowing cloud', color:'#c98a5a', dark:'#7a4c2c', feature:'venus', orbit:335, r:12, au:0.004, yrs:0.2, spin:0.6, tilt:0.2,
     dia:'≈ 1 ly long wall of gas', period:'—', day:'—', moons:'—', temp:'10,000 K gas',
     desc:'A bright ridge where the Trapezium’s ultraviolet light slams into cold molecular gas — a shoreline of fire.'},
    {name:'Becklin–Neugebauer Object', type:'Embedded protostar', color:'#e8b48a', dark:'#9a6a45', feature:'mars', orbit:465, r:9, au:0.005, yrs:0.5, spin:1.0, tilt:0.4,
     dia:'Still growing', period:'—', day:'—', moons:'—', temp:'Deeply embedded',
     desc:'A protostar so buried in dust it is invisible in visible light — seen only by its infrared glow, still gathering mass.'},
  ]
},
{
  id:'pleiades', name:'Pleiades Cluster', ly:444, dir:[-0.75,-0.66], siteKind:'cluster',
  galAng:-0.80, galFrac:0.60, habitable:'Maia Nebula',
  tagline:'Open cluster M45 · the Seven Sisters',
  desc:'A sparkling open cluster of young blue giants — the Seven Sisters — ploughing through interstellar dust that lights up around them like veils.',
  stars:[
    {name:'Alcyone', type:'Blue giant · cluster heart', color:'#dfeaff', glow:'#9fc4ff', size:30, dia:'≈ 4.2M km', temp:'12,300 °C', orbitR:0, psec:0, phase:0,
     desc:'The brightest Sister, a rapidly spinning blue giant at the cluster’s heart.'},
    {name:'Atlas', type:'Blue giant', color:'#d3e4ff', glow:'#8fb8ff', size:22, dia:'≈ 2.9M km', temp:'12,000 °C', orbitR:520, psec:2600, phase:1.0,
     desc:'Named for the Titan who holds up the sky — a binary giant on the cluster’s edge.'},
    {name:'Electra', type:'Blue giant', color:'#e6efff', glow:'#aecbff', size:21, dia:'≈ 2.8M km', temp:'11,800 °C', orbitR:390, psec:2200, phase:3.1,
     desc:'A luminous blue giant, one of the Seven Sisters shining through the dust veil.'},
    {name:'Maia', type:'Blue giant', color:'#cfe0ff', glow:'#8fb8ff', size:20, dia:'≈ 2.6M km', temp:'11,200 °C', orbitR:300, psec:1900, phase:5.0,
     desc:'The Sister whose name is given to the brightest reflection nebula in the cluster.'}
  ],
  planets:[
    {name:'Maia Nebula', type:'Reflection nebula', color:'#9fc4e8', dark:'#4d6b8c', feature:'ice', orbit:245, r:13, au:0.01, yrs:0.3, spin:0.5, tilt:0.3,
     dia:'≈ 1 ly veil of dust', period:'—', day:'—', moons:'—', temp:'Starlit dust',
     desc:'A blue veil of dust reflecting the light of the Sisters — the cluster is passing through this cloud right now.'},
    {name:'Merope Nebula', type:'Reflection nebula', color:'#a8c8e8', dark:'#55708f', feature:'ice', orbit:385, r:11, au:0.015, yrs:0.6, spin:0.5, tilt:0.5,
     dia:'≈ 1 ly veil of dust', period:'—', day:'—', moons:'—', temp:'Starlit dust',
     desc:'The bright fan of dust around Merope, being slowly blown away by the cluster’s fierce blue light.'},
  ]
},
{
  id:'omega', name:'Omega Centauri', ly:17400, dir:[-0.85,-0.35], siteKind:'cluster',
  galAng:2.35, galFrac:0.34, habitable:'Central cusp',
  tagline:'Globular cluster · 10 million ancient suns',
  desc:'The largest globular cluster in the Milky Way — some 10 million stars packed into a ball 150 ly across, among the oldest objects in the galaxy. It may be the stripped core of a dwarf galaxy eaten long ago.',
  stars:[
    {name:'Omega Centauri core', type:'Cluster core · 10M stars', color:'#ffd9a0', glow:'#ffbe55', size:34, dia:'Core ≈ 0.5 ly of stars', temp:'Mixed ancient suns', orbitR:0, psec:0, phase:0,
     desc:'At the heart of the swarm, stars are packed a light-week apart — a city of suns. Astronomers suspect an intermediate black hole may lurk here.'},
    {name:'Cluster red giant', type:'Ancient red giant member', color:'#ffb36b', glow:'#ff9a3d', size:13, dia:'≈ 90M km (giant)', temp:'4,200 °C', orbitR:210, psec:1500, phase:1.3,
     desc:'A swollen ancient giant, its star-stuff forged before the Earth existed.'}
  ],
  planets:[
    {name:'Central cusp', type:'Densest star field', color:'#e8c88a', dark:'#9a7a45', feature:'venus', orbit:205, r:14, au:0.005, yrs:0.4, spin:0.4, tilt:0.3,
     dia:'Stars a light-week apart', period:'—', day:'—', moons:'—', temp:'—',
     desc:'The crowded heart of the cluster, where the combined glare of millions of suns merges into one golden blaze.'},
    {name:'Blue horizontal-branch swarm', type:'Ancient stellar population', color:'#aebfe0', dark:'#5d6f88', feature:'rocky', orbit:360, r:10, au:0.008, yrs:0.8, spin:0.7, tilt:0.5,
     dia:'Thousands of blue veterans', period:'—', day:'—', moons:'—', temp:'Hot blue elders',
     desc:'A glittering population of ancient blue stars — survivors from the galaxy’s first generation.'},
    {name:'Tidal stream', type:'Escaping star stream', color:'#b8c4d8', dark:'#68788f', feature:'ice', orbit:520, r:12, au:0.012, yrs:1.2, spin:0.5, tilt:0.6,
     dia:'Stars streaming into the halo', period:'—', day:'—', moons:'—', temp:'—',
     desc:'Stars being slowly stripped from the cluster by the Milky Way’s tides — a river of suns escaping into the galactic halo.'},
  ]
},
{
  id:'crab', name:'Crab Nebula', ly:6500, dir:[0.85,0.5], siteKind:'pulsar',
  galAng:0.40, galFrac:0.68, habitable:'Pulsar wind nebula',
  tagline:'Supernova remnant M1 · spinning pulsar heart',
  desc:'The shredded remains of a star that exploded in 1054 AD — Chinese astronomers recorded it as a “guest star” brighter than Venus. At its centre spins a neutron star 30 times a second.',
  stars:[
    {name:'Crab Pulsar', type:'Neutron star · 30 spins/sec', color:'#cfe8ff', glow:'#8fc4ff', size:15, dia:'≈ 20 km (a city-sized star!)', temp:'Millions of °C', orbitR:0, psec:0, phase:0, pulsar:true,
     desc:'A city-sized ball of neutrons spinning 30 times every second, sweeping lighthouse beams of radiation across the wreckage.'}
  ],
  planets:[
    {name:'Pulsar wind nebula', type:'Particle-wind bubble', color:'#7fb8c9', dark:'#33587a', feature:'neptune', orbit:185, r:14, au:0.01, yrs:0.3, spin:0.8, tilt:0.3,
     dia:'≈ 1 ly bubble', period:'—', day:'—', moons:'—', temp:'Relativistic plasma',
     desc:'The pulsar’s wind of particles radiating outward, lighting the inner nebula in eerie blue X-rays.'},
    {name:'Crab filaments', type:'Supernova ejecta', color:'#d96a3b', dark:'#7a3418', feature:'mars', orbit:345, r:15, au:0.02, yrs:0.9, spin:0.6, tilt:0.6,
     dia:'≈ 11 ly of filaments', period:'Expanding since 1054', day:'—', moons:'—', temp:'10,000 K filaments',
     desc:'Tangled ropes of the star’s shredded atmosphere, still expanding at 1,500 km/s a thousand years after the explosion.'},
  ]
},
{
  id:'eagle', name:'Eagle Nebula', ly:7000, dir:[0.95,0.3], siteKind:'nebula',
  galAng:0.55, galFrac:0.47, habitable:'Eagle Nebula core',
  tagline:'Pillars of Creation · M16 star factory',
  desc:'Home of the Pillars of Creation — towers of cold gas and dust three light-years tall, inside which new stars are being born. Hubble’s most famous photograph was taken here.',
  stars:[
    {name:'NGC 6611 cluster', type:'Young open cluster', color:'#dfeaff', glow:'#9fc4ff', size:26, dia:'Young blue-white suns', temp:'10,000 °C+', orbitR:24, psec:60, phase:0.5,
     desc:'A swarm of newborn stars whose ultraviolet fury carves the Pillars and lights the whole Eagle Nebula.'},
    {name:'Cluster giant (NGC 6611)', type:'Young blue giant', color:'#e6efff', glow:'#aecbff', size:20, dia:'≈ 2.5M km', temp:'12,000 °C', orbitR:38, psec:80, phase:2.8,
     desc:'A blazing youngster still embedded in its nursery cloud.'}
  ],
  planets:[
    {name:'Pillar of Creation I', type:'Gas & dust pillar', color:'#a97e56', dark:'#5f4630', feature:'rocky', orbit:245, r:13, au:0.01, yrs:0.5, spin:0.4, tilt:0.9,
     dia:'≈ 3 ly tall tower', period:'Eroding in starlight', day:'—', moons:'—', temp:'Cold molecular gas',
     desc:'A finger of cold gas pointing at the cluster’s suns, evaporating under their ultraviolet glare — with embryonic stars hiding inside.'},
    {name:'Pillar of Creation II', type:'Gas & dust pillar', color:'#b5895f', dark:'#6b4c36', feature:'rocky', orbit:365, r:12, au:0.015, yrs:0.8, spin:0.4, tilt:0.7,
     dia:'≈ 3 ly tall tower', period:'Eroding in starlight', day:'—', moons:'—', temp:'Cold molecular gas',
     desc:'The middle pillar, its tip sparkling with infant stars just switching on.'},
    {name:'Eagle Nebula core', type:'Star-forming core', color:'#e8a87a', dark:'#9a6a45', feature:'venus', orbit:485, r:14, au:0.02, yrs:1.1, spin:0.5, tilt:0.4,
     dia:'≈ 7 ly across', period:'—', day:'—', moons:'—', temp:'10,000 K gas',
     desc:'The glowing heart of the nebula, where radiation from the young cluster makes hydrogen sing in red light.'},
  ]
},
{
  id:'rogueBH', name:'Rogue Black Hole', ly:152, dir:[0.72,-0.62], siteKind:'blackhole',
  galAng:1.15, galFrac:0.63, habitable:'Orbital debris ring',
  tagline:'Unbound stellar-mass black hole · drifting in the dark',
  desc:'A black hole with no star of its own — the collapsed core of a massive star, flung loose from its birth cluster. It feeds only on wisps of interstellar gas, glowing faintly, and bends the light of every star behind it.',
  stars:[
    {name:'Rogue black hole', type:'Stellar-mass black hole · ~10 M☉', color:'#ffb36b', glow:'#ff8c3b', size:17,
     dia:'Event horizon ≈ 30 km', temp:'Accretion disk: millions of °C', orbitR:0, psec:0, phase:0, blackHole:true,
     desc:'Ten suns crushed into a 30-km-wide abyss, drifting alone between the stars. Its gravity lens warps the whole background sky.'}
  ],
  planets:[
    {name:'Orbital debris ring', type:'Captured rubble & ice', color:'#a8978a', dark:'#65584c', feature:'rocky', orbit:300, r:11, au:0.01, yrs:1.2, spin:0.8, tilt:0.5, rings:true,
     dia:'Captured asteroid swarm', period:'Orbiting the hole', day:'—', moons:'—', temp:'Frozen (est.)',
     desc:'Asteroids and comets snared into orbit around the hole — slowly spiralling inward to become its next meal.'},
    {name:'Accretion stream', type:'Infalling gas stream', color:'#e8a87a', dark:'#9a6a45', feature:'venus', orbit:470, r:13, au:0.018, yrs:2.4, spin:0.7, tilt:0.6,
     dia:'Stream of stolen gas', period:'Spiralling inward', day:'—', moons:'—', temp:'Heating as it falls',
     desc:'A ribbon of interstellar gas being drawn in and heated — the black hole’s only light, and the reason we can see it at all.'},
  ]
}
];

/* ---------- derived data (mirrors data.js conventions) ---------- */
SITES.forEach(sys=>{
  const mag=Math.hypot(sys.dir[0],sys.dir[1])||1;
  const gm=15+34*Math.log10(1+sys.ly);
  sys.gx=sys.dir[0]/mag*gm;
  sys.gz=sys.dir[1]/mag*gm;

  sys.stars.forEach((s,i)=>{
    s.kind='star'; s.systemId=sys.id; s.index=i;
    s.angle=s.phase||0; s.x=s.y=s.z=0; s.px=s.py=s.pz=0;
    s.au=0; s.orbit=0; s.r=s.size;
  });

  sys.planets.forEach((p,i)=>{
    p.kind='planet'; p.systemId=sys.id; p.index=i;
    if(p.parent===undefined) p.parent=0;
    p.periodSec=Math.min(1600, Math.max(8, 9+36*Math.pow(p.yrs,0.62)));
    p.angle=(i*1.37+_hashSeed(p.name)%100/22)%TAU;
    p.x=p.y=p.z=0; p.px=p.py=p.pz=0; p.vx=p.vy=p.vz=0;
    p.incl=((p.incl!==undefined)?p.incl:((_hashSeed(p.name+'i')%100/100)-0.5)*9)*DEG;
    p.node=(_hashSeed(p.name+'n')%100/100)*TAU;
    const rot=(v)=>{
      const y1=v[1]*Math.cos(p.incl)-v[2]*Math.sin(p.incl);
      const z1=v[1]*Math.sin(p.incl)+v[2]*Math.cos(p.incl);
      const x2=v[0]*Math.cos(p.node)+z1*Math.sin(p.node);
      const z2=-v[0]*Math.sin(p.node)+z1*Math.cos(p.node);
      return [x2,y1,z2];
    };
    p.e1=rot([1,0,0]); p.e2=rot([0,0,1]);
    p.rot=(_hashSeed(p.name+'r')%100/16);
    const holder={s:_hashSeed(p.name+'spots')};
    p.spots=[];
    for(let k=0;k<9;k++){
      p.spots.push({lon:_rand(holder)*TAU, lat:(_rand(holder)-0.5)*1.25,
        size:0.10+_rand(holder)*0.20, dark:_rand(holder)<0.6});
    }
    p.pxPerAu=p.orbit/Math.max(p.au,0.001);
  });

  /* --- site-specific scenery, seeded per site --- */
  const H={s:_hashSeed(sys.id+'scenery')};
  const R=()=>_rand(H);
  if(sys.siteKind==='nebula' || sys.siteKind==='pulsar'){
    const palettes={
      nebula:['255,140,90','120,200,255','255,180,120','200,120,255','255,120,150'],
      pulsar:['255,150,80','110,210,230','255,190,120','150,230,255']
    };
    const pal=palettes[sys.siteKind]||palettes.nebula;
    sys.gasClouds=[];
    for(let i=0;i<30;i++){
      const th=R()*TAU, rad=70+Math.pow(R(),0.7)*(sys.siteKind==='pulsar'?380:500);
      sys.gasClouds.push({
        x:Math.cos(th)*rad, z:Math.sin(th)*rad, y:(R()-0.5)*rad*0.75,
        r:60+R()*160, col:pal[(R()*pal.length)|0], a:0.05+R()*0.09
      });
    }
  }
  if(sys.siteKind==='cluster'){
    const dense = sys.id==='omega';
    sys.clusterStars=[];
    const count = dense?950:260;
    const maxR = dense?540:430;
    for(let i=0;i<count;i++){
      const u=R()*2-1, th=R()*TAU, sq=Math.sqrt(1-u*u);
      const rad=maxR*Math.pow(R(), dense?2.1:1.15);
      sys.clusterStars.push({
        x:sq*Math.cos(th)*rad, y:u*rad*(dense?1:0.5), z:sq*Math.sin(th)*rad,
        r:0.6+R()*1.5, a:0.35+R()*0.65, tw:R()*TAU,
        tint: dense?(R()<0.3?'#ffd9a0':(R()<0.2?'#a8c8ff':'#fff3dc'))
                   :(R()<0.55?'#a8c8ff':(R()<0.3?'#ffffff':'#ffd9a0'))
      });
    }
  }
  if(sys.siteKind==='blackhole'){
    sys.diskParticles=[];
    for(let i=0;i<850;i++){
      const rr=96+Math.pow(R(),1.5)*285;         // inner edge at the ISCO — plunging-region gap inside
      sys.diskParticles.push({
        r:rr,
        ang:R()*TAU,
        dy:(R()-0.5)*(6+rr*0.05),                 // disk thickness, grows outward
        size:0.8+R()*2.2,
        hot:R()
      });
    }
    // disk plane: tilted slab, with its normal (jet axis)
    const tilt=0.52;
    sys.diskE1=[1,0,0];
    sys.diskE2=[0,Math.sin(tilt),Math.cos(tilt)];
    const e1=sys.diskE1, e2=sys.diskE2;
    sys.diskNormal=[
      e1[1]*e2[2]-e1[2]*e2[1],
      e1[2]*e2[0]-e1[0]*e2[2],
      e1[0]*e2[1]-e1[1]*e2[0]
    ];
  }
});
