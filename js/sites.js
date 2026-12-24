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
},
{
  id:'andromeda', name:'Andromeda Galaxy', ly:2537000, dir:[-0.98,-0.55], siteKind:'galaxy',
  galAng:2.85, galFrac:1.08, habitable:'Andromeda Spiral Arms',
  tagline:'M31 · the nearest giant spiral galaxy',
  desc:'The nearest major galaxy to our own — a spiral city of a trillion stars 2.5 million light-years away, on a slow collision course with the Milky Way in about 4.5 billion years.',
  stars:[
    {name:'Andromeda Core (M31*)', type:'Supermassive black hole · 100M M☉', color:'#ffe0a0', glow:'#ffbe55', size:34,
     dia:'Event horizon ≈ 600M km', temp:'Accretion disk: millions of °C', orbitR:0, psec:0, phase:0,
     desc:'A supermassive black hole about 100 million solar masses sitting in the bright bulge of Andromeda.'}
  ],
  planets:[
    {name:'Andromeda Spiral Arms', type:'Spiral galaxy structure', color:'#bcd4ff', dark:'#5d6f9e', feature:'ice', orbit:290, r:18, au:50000, yrs:250, spin:0.4, tilt:0.5,
     dia:'≈ 220,000 ly across', period:'—', day:'—', moons:'—', temp:'Starlight & gas',
     desc:'Sweeping spiral arms of blue young stars, pink star-forming regions and dark dust lanes — a whole galaxy rendered in miniature.'},
    {name:'M32 Satellite', type:'Compact elliptical satellite galaxy', color:'#ffe3ae', dark:'#a07d45', feature:'venus', orbit:480, r:12, au:30000, yrs:900, spin:0.5, tilt:0.4,
     dia:'≈ 6,500 ly across', period:'Orbits Andromeda', day:'—', moons:'—', temp:'Ancient stars',
     desc:'A dense dwarf elliptical galaxy that orbits Andromeda closely — possibly the stripped core of a larger galaxy.'},
    {name:'M110 Satellite', type:'Dwarf elliptical satellite galaxy', color:'#d8c8a8', dark:'#80705a', feature:'rocky', orbit:640, r:11, au:70000, yrs:1600, spin:0.4, tilt:0.55,
     dia:'≈ 17,000 ly across', period:'Orbits Andromeda', day:'—', moons:'—', temp:'Faint starlight',
     desc:'Andromeda’s second bright companion — a faint, elongated dwarf galaxy visible in small telescopes.'},
  ]
},
{
  id:'lmc', name:'Large Magellanic Cloud', ly:163000, dir:[0.35,0.95], siteKind:'galaxy',
  galAng:1.85, galFrac:1.04, habitable:'Tarantula Nebula',
  tagline:'Satellite galaxy · home of the Tarantula Nebula',
  desc:'A dwarf galaxy orbiting the Milky Way 163,000 light-years away — a glowing patch of the southern sky and the site of the most furious star-forming region in our galactic neighbourhood.',
  stars:[
    {name:'LMC Core', type:'Dwarf galaxy core · 10B M☉', color:'#ffe0a0', glow:'#ffbe55', size:30,
     dia:'Galaxy ≈ 14,000 ly across', temp:'Mixed stellar populations', orbitR:0, psec:0, phase:0,
     desc:'A small, gas-rich galaxy being stretched into a bar by the Milky Way’s gravity — and heading toward a close pass in a few billion years.'}
  ],
  planets:[
    {name:'Tarantula Nebula', type:'Giant H II star-forming region', color:'#ff8a5a', dark:'#7a3e18', feature:'venus', orbit:250, r:16, au:1000, yrs:1, spin:0.5, tilt:0.4,
     dia:'≈ 650 ly across', period:'—', day:'—', moons:'—', temp:'10,000 K gas',
     desc:'A ferocious stellar nursery so bright it would cast shadows on Earth if it were as close as the Orion Nebula — home to the massive star R136a1.'},
    {name:'LMC Bar', type:'Galactic bar · dense old stars', color:'#e8d0a0', dark:'#8a7a5a', feature:'rocky', orbit:430, r:12, au:3000, yrs:12, spin:0.4, tilt:0.5,
     dia:'≈ 7,000 ly bar', period:'—', day:'—', moons:'—', temp:'Mixed starlight',
     desc:'The bright central bar of the dwarf galaxy, made of older yellow-red stars stretching across its core.'},
    {name:'N44 Superbubble', type:'Superbubble · blown by massive stars', color:'#8fd8dd', dark:'#3f7d88', feature:'ice', orbit:330, r:11, au:1700, yrs:4, spin:0.5, tilt:0.6,
     dia:'≈ 250 ly bubble', period:'—', day:'—', moons:'—', temp:'Shock-heated gas',
     desc:'A giant cavity carved in the interstellar gas by the winds and explosions of young, massive stars.'},
  ]
},
{
  id:'ring', name:'Ring Nebula', ly:2570, dir:[0.78,0.35], siteKind:'planetary',
  galAng:-0.35, galFrac:0.42, habitable:'Ring Nebula shell',
  tagline:'Planetary nebula M57 · a dying sun’s smoke ring',
  desc:'A glowing shell of gas thrown off by a dying Sun-like star, 2,570 ly away in Lyra. From Earth it looks like a tiny smoke ring — and at its centre sits a white-dwarf ember.',
  stars:[
    {name:'Ring central white dwarf', type:'White dwarf · dying sun core', color:'#dfeaff', glow:'#aecbff', size:12, dia:'≈ 10,000 km', temp:'≈ 60,000 °C', orbitR:0, psec:0, phase:0,
     desc:'The hot exposed core of the star that shed the Ring Nebula — a dense Earth-sized ember that will slowly cool for billions of years.'}
  ],
  planets:[
    {name:'Ring Nebula shell', type:'Ionised gas shell · planetary nebula', color:'#7fb8c9', dark:'#33587a', feature:'ice', orbit:245, r:14, au:0.3, yrs:0.2, spin:0.5, tilt:0.4,
     dia:'≈ 1.3 ly across', period:'Expanding at 20 km/s', day:'—', moons:'—', temp:'10,000–20,000 K',
     desc:'A barrel-shaped shell of gas glowing blue-green from oxygen and red from hydrogen, seen almost down its axis from Earth.'},
    {name:'Ring inner cavity', type:'Hot bubble inside the ring', color:'#a8c8e8', dark:'#55708f', feature:'venus', orbit:360, r:12, au:0.5, yrs:0.4, spin:0.4, tilt:0.5,
     dia:'Hot low-density bubble', period:'—', day:'—', moons:'—', temp:'Hot plasma',
     desc:'A lower-density cavity carved by the fast wind of the central star as it shed its outer layers.'},
    {name:'Ring outer halo', type:'Faint outer halo knots', color:'#c98a5a', dark:'#7a4c2c', feature:'rocky', orbit:485, r:10, au:0.8, yrs:0.8, spin:0.4, tilt:0.55,
     dia:'Ragged outer shell', period:'—', day:'—', moons:'—', temp:'Cooling gas',
     desc:'A faint, ragged outer rim of knots and filaments thrown out before the main shell — a fossil record of the star’s final breaths.'},
  ]
},
{
  id:'helix', name:'Helix Nebula', ly:655, dir:[-0.5,-0.7], siteKind:'planetary',
  galAng:0.9, galFrac:0.32, habitable:'Helix Nebula shell',
  tagline:'Planetary nebula NGC 7293 · the “Eye of God”',
  desc:'One of the closest planetary nebulae to Earth — the glowing eye-like remains of a dying star 655 ly away. Its cometary knots are each about the size of our Solar System.',
  stars:[
    {name:'Helix central white dwarf', type:'White dwarf · dying sun core', color:'#dfeaff', glow:'#aecbff', size:12, dia:'≈ 12,000 km', temp:'≈ 120,000 °C', orbitR:0, psec:0, phase:0,
     desc:'A blistering white dwarf so hot its radiation makes the surrounding gas fluoresce.'}
  ],
  planets:[
    {name:'Helix Nebula shell', type:'Planetary nebula · ionised shell', color:'#8fb8c9', dark:'#476b7a', feature:'ice', orbit:255, r:15, au:0.3, yrs:0.25, spin:0.5, tilt:0.35,
     dia:'≈ 2.9 ly across', period:'—', day:'—', moons:'—', temp:'≈ 12,000 K',
     desc:'A huge glowing eye of gas with a bright inner rim and a blue-green tint from doubly ionised oxygen.'},
    {name:'Cometary knots', type:'Dense gas knots · cometary tails', color:'#d9a08a', dark:'#8a5f4a', feature:'rocky', orbit:385, r:13, au:0.6, yrs:0.5, spin:0.4, tilt:0.5,
     dia:'20,000+ knots', period:'—', day:'—', moons:'—', temp:'Cool dense clumps',
     desc:'Thousands of dense, dark knots streaming away from the star with tails pointing outward — each knot roughly the size of our Solar System.'},
    {name:'Helix outer halo', type:'Faint outer shell & arcs', color:'#8fa8c9', dark:'#4d6484', feature:'venus', orbit:520, r:11, au:0.9, yrs:0.9, spin:0.4, tilt:0.55,
     dia:'Faint outer arcs', period:'—', day:'—', moons:'—', temp:'Cool gas',
     desc:'Faint arcs and filaments extending far beyond the bright inner ring, thrown off in earlier pulses of mass loss.'},
  ]
},
{
  id:'lagoon', name:'Lagoon Nebula', ly:4100, dir:[0.15,0.78], siteKind:'nebula',
  galAng:0.28, galFrac:0.56, habitable:'Hourglass Nebula',
  tagline:'M8 · giant star-forming lagoon in Sagittarius',
  desc:'A vast glowing cloud of hydrogen 4,100 ly away, split by a dark lagoon of dust. At its heart, the Hourglass Nebula flares around one of the youngest massive stars known.',
  stars:[
    {name:'Hourglass central star (Herschel 36)', type:'O-type massive young star', color:'#dfeaff', glow:'#9fc4ff', size:26, dia:'≈ 9× Sun', temp:'33,000 °C', orbitR:0, psec:0, phase:0,
     desc:'A colossal newborn star only about a million years old, blasting a cavity in the gas around it.'},
    {name:'NGC 6530 cluster star', type:'Young blue cluster member', color:'#e6efff', glow:'#aecbff', size:19, dia:'≈ 3× Sun', temp:'18,000 °C', orbitR:32, psec:60, phase:1.7,
     desc:'One of dozens of young stars born together in the nebula and now drifting apart.'}
  ],
  planets:[
    {name:'Hourglass Nebula', type:'Bright emission nebula core', color:'#ffb36b', dark:'#8a5a2e', feature:'venus', orbit:235, r:14, au:0.01, yrs:0.4, spin:0.5, tilt:0.3,
     dia:'≈ 2 ly across', period:'—', day:'—', moons:'—', temp:'10,000 K gas',
     desc:'A brilliant hourglass-shaped blaze where fierce stellar winds from Herschel 36 carve through the surrounding gas.'},
    {name:'Lagoon dark lane', type:'Dark dust lane · silhouette', color:'#5a4a44', dark:'#2a201c', feature:'rocky', orbit:350, r:13, au:0.015, yrs:0.7, spin:0.4, tilt:0.5,
     dia:'≈ 5 ly long', period:'—', day:'—', moons:'—', temp:'Cold dust',
     desc:'A thick river of cold dust blocking the light behind it — the “lagoon” that gives the nebula its name.'},
    {name:'Lagoon core', type:'Dense star-forming core', color:'#d9a08a', dark:'#8a5f4a', feature:'mars', orbit:470, r:12, au:0.02, yrs:1.1, spin:0.5, tilt:0.4,
     dia:'≈ 8 ly across', period:'—', day:'—', moons:'—', temp:'Warm molecular gas',
     desc:'A hidden stellar nursery of collapsing gas clumps, protostars and masers glowing at radio wavelengths.'},
  ]
},
{
  id:'hyades', name:'Hyades Cluster', ly:153, dir:[-0.65,0.45], siteKind:'cluster',
  galAng:-0.62, galFrac:0.50, habitable:'Ain debris disk',
  tagline:'Nearest open star cluster · the Bull’s face',
  desc:'The closest open star cluster to the Sun, 153 ly away in Taurus — its V-shaped pattern forms the face of the bull. At about 650 million years old, it is a testbed for how stars age together.',
  stars:[
    {name:'Ain (Epsilon Tauri)', type:'K0 III · orange giant', color:'#ffb86b', glow:'#ff9a3d', size:28, dia:'≈ 12× Sun', temp:'4,900 °C', orbitR:0, psec:0, phase:0,
     desc:'An orange giant in the Hyades with a confirmed giant planet orbiting it — one of the few planets known in a star cluster.'},
    {name:'Gamma Tauri', type:'G9 III · yellow giant', color:'#ffd98c', glow:'#ffbf55', size:25, dia:'≈ 10× Sun', temp:'5,000 °C', orbitR:380, psec:2400, phase:1.4,
     desc:'The bright tip of the Hyades V, a yellow giant that began life as a star like the Sun.'},
    {name:'Theta Tauri', type:'A7 III · white giant', color:'#e8f0ff', glow:'#a8c8ff', size:24, dia:'≈ 4× Sun', temp:'8,000 °C', orbitR:520, psec:3200, phase:3.6,
     desc:'A hot white giant in the heart of the cluster, part of a binary system.'}
  ],
  planets:[
    {name:'Ain debris disk', type:'Debris disk feature', color:'#c9a189', dark:'#7a5a48', feature:'ice', orbit:240, r:12, au:2, yrs:3, spin:0.6, tilt:0.35, rings:true,
     dia:'Dusty ring', period:'—', day:'—', moons:'—', temp:'Warm dust',
     desc:'A dusty ring around the giant star Ain, sculpted by the gravitational pull of its planet.'},
    {name:'Hyades tidal tail', type:'Tidal stream · escaping stars', color:'#b8c4d8', dark:'#68788f', feature:'ice', orbit:400, r:12, au:30, yrs:40, spin:0.4, tilt:0.5,
     dia:'Thousands of stars stretching away', period:'—', day:'—', moons:'—', temp:'Mixed starlight',
     desc:'A river of stars pulled out of the cluster by the Milky Way’s gravity, trailing across the sky toward the Sun.'},
    {name:'Hyades core', type:'Cluster core · hundreds of stars', color:'#e8c88a', dark:'#9a7a45', feature:'venus', orbit:520, r:11, au:10, yrs:12, spin:0.4, tilt:0.45,
     dia:'≈ 10 ly core', period:'—', day:'—', moons:'—', temp:'Mixed starlight',
     desc:'The dense heart of the cluster, where hundreds of stars share a common origin and drift through space together.'},
  ]
},
{
  id:'vela', name:'Vela Pulsar', ly:800, dir:[0.72,0.68], siteKind:'pulsar',
  galAng:4.1, galFrac:0.66, habitable:'Vela pulsar wind nebula',
  tagline:'Supernova remnant · young, violent pulsar',
  desc:'A young neutron star left behind by a supernova about 11,000 years ago, only 800 ly away. It spins 11 times a second and launches jets that glow across the sky.',
  stars:[
    {name:'Vela Pulsar', type:'Neutron star · 11 spins/sec', color:'#cfe8ff', glow:'#8fc4ff', size:15, dia:'≈ 20 km', temp:'≈ 1 million °C', orbitR:0, psec:0, phase:0, pulsar:true,
     desc:'A city-sized neutron star spinning 11 times a second, sweeping the sky with beams of radio waves and gamma rays.'}
  ],
  planets:[
    {name:'Vela pulsar wind nebula', type:'Particle-wind nebula', color:'#7fb8c9', dark:'#33587a', feature:'neptune', orbit:205, r:14, au:0.01, yrs:0.3, spin:0.7, tilt:0.3,
     dia:'≈ 4 ly bubble', period:'—', day:'—', moons:'—', temp:'Relativistic plasma',
     desc:'A glowing bubble inflated by the pulsar’s wind of high-energy particles as it plows through the surrounding gas.'},
    {name:'Vela supernova filaments', type:'Supernova ejecta filaments', color:'#d9754a', dark:'#7a3218', feature:'mars', orbit:360, r:15, au:0.02, yrs:0.8, spin:0.5, tilt:0.55,
     dia:'≈ 100 ly remnant', period:'Expanding for 11,000 years', day:'—', moons:'—', temp:'Shock-heated gas',
     desc:'Delicate tangled ribbons of gas shocked by the supernova blast wave, still expanding across the Gum Nebula.'},
    {name:'Vela jet', type:'Relativistic pulsar jet', color:'#a8c8ff', dark:'#4d6b8c', feature:'ice', orbit:500, r:10, au:0.04, yrs:1.2, spin:0.4, tilt:0.7,
     dia:'≈ 0.7 ly jet', period:'—', day:'—', moons:'—', temp:'Extreme energy',
     desc:'A narrow beam of particles shooting out along the pulsar’s spin axis at a significant fraction of light-speed.'},
  ]
},
{
  id:'carina', name:'Carina Nebula', ly:8500, dir:[-0.35,0.26], siteKind:'nebula',
  galAng:5.35, galFrac:0.70, habitable:'Carina Nebula gas',
  tagline:'NGC 3372 · colossal stellar nursery with Eta Carinae',
  desc:'One of the largest and brightest nebulae in the Milky Way, 8,500 ly away — a roaring factory of massive stars dominated by the unstable supergiant Eta Carinae and its bipolar Homunculus Nebula.',
  stars:[
    {name:'Eta Carinae A', type:'Luminous blue variable · supernova candidate', color:'#e6efff', glow:'#9fc4ff', size:32, dia:'≈ 100× Sun', temp:'≈ 30,000 °C', orbitR:0, psec:0, phase:0,
     desc:'A colossal unstable star with more than 100 solar masses — expected to explode as a supernova (or hypernova) someday.'},
    {name:'Eta Carinae B', type:'O-type hot companion', color:'#dfeaff', glow:'#9fc4ff', size:22, dia:'≈ 30× Sun', temp:'≈ 37,000 °C', orbitR:60, psec:120, phase:1.9,
     desc:'A scorching massive companion whipping around Eta Carinae A every 5.5 years in a highly eccentric orbit.'}
  ],
  planets:[
    {name:'Carina Nebula gas', type:'Giant H II emission nebula', color:'#ff9a6b', dark:'#7a3e18', feature:'venus', orbit:235, r:16, au:1, yrs:1, spin:0.5, tilt:0.35,
     dia:'≈ 300 ly across', period:'—', day:'—', moons:'—', temp:'10,000 K gas',
     desc:'A vast glowing cloud of ionised hydrogen sculpted by fierce ultraviolet light and stellar winds.'},
    {name:'Homunculus Nebula', type:'Bipolar dust shell · 1843 outburst', color:'#d9a08a', dark:'#8a5f4a', feature:'venus', orbit:370, r:13, au:0.5, yrs:1.6, spin:0.5, tilt:0.65,
     dia:'≈ 1 ly across', period:'Expanding since 1843', day:'—', moons:'—', temp:'Warm dust',
     desc:'Two glowing lobes of dust thrown out by Eta Carinae during its “Great Eruption” in the 1840s, when it briefly became one of the brightest stars in the sky.'},
    {name:'Mystic Mountain', type:'Dust pillar · star-forming nursery', color:'#c98a5a', dark:'#7a4c2c', feature:'mars', orbit:505, r:12, au:1.2, yrs:2.5, spin:0.4, tilt:0.5,
     dia:'≈ 3 ly tall pillar', period:'—', day:'—', moons:'—', temp:'Cold dense dust',
     desc:'A towering pillar of cold gas and dust with newborn stars firing off jets from its peaks — made famous by Hubble.'},
  ]
},
{
  id:'whirlpool', name:'Whirlpool Galaxy', ly:23000000, dir:[0.92,-0.72], siteKind:'galaxy',
  galAng:0.55, galFrac:1.16, habitable:'Whirlpool Spiral Arms',
  tagline:'M51 · grand-design spiral galaxy in a cosmic dance',
  desc:'The archetypal “grand-design” spiral galaxy 23 million light-years away, seen face-on and linked by a bridge of gas and stars to its dwarf companion NGC 5195. Its sweeping arms are traced by pink star-forming regions and dark dust lanes.',
  stars:[
    {name:'Whirlpool Core (M51*)', type:'Supermassive black hole · ~1M M☉', color:'#ffe0a0', glow:'#ffbe55', size:32,
     dia:'Galaxy ≈ 76,000 ly across', temp:'Accretion disk: millions of °C', orbitR:0, psec:0, phase:0,
     desc:'A relatively modest supermassive black hole at the heart of a spectacular spiral galaxy.'}
  ],
  planets:[
    {name:'Whirlpool Spiral Arms', type:'Grand-design spiral arms', color:'#bcd4ff', dark:'#5d6f9e', feature:'ice', orbit:285, r:18, au:40000, yrs:200, spin:0.4, tilt:0.5,
     dia:'≈ 76,000 ly across', period:'—', day:'—', moons:'—', temp:'Starlight & gas',
     desc:'Two sweeping, well-defined spiral arms lined with bright blue young stars and glowing pink nebulae.'},
    {name:'NGC 5195 Companion', type:'Dwarf companion galaxy', color:'#e8d0a0', dark:'#8a7a5a', feature:'venus', orbit:470, r:13, au:60000, yrs:800, spin:0.4, tilt:0.5,
     dia:'≈ 25,000 ly across', period:'Interacting with M51', day:'—', moons:'—', temp:'Ancient stars',
     desc:'A yellowish dwarf galaxy passing behind the Whirlpool — its gravity is thought to have triggered the spiral arms.'},
    {name:'Whirlpool Dust Lanes', type:'Dark interstellar dust lanes', color:'#5a4a44', dark:'#2a201c', feature:'rocky', orbit:630, r:11, au:90000, yrs:1500, spin:0.4, tilt:0.55,
     dia:'Filamentary dust network', period:'—', day:'—', moons:'—', temp:'Cold dust',
     desc:'Filamentary lanes of cold dust silhouetted against the bright galactic core and arms.'},
  ]
},
{
  id:'triangulum', name:'Triangulum Galaxy', ly:2730000, dir:[0.12,-0.98], siteKind:'galaxy',
  galAng:3.35, galFrac:1.11, habitable:'Triangulum Spiral Arms',
  tagline:'M33 · the third-largest galaxy in the Local Group',
  desc:'The third-largest member of our Local Group, 2.7 million light-years away — a delicate, flocculent spiral with a modest core and a sparkling tapestry of star-forming regions, possibly a distant satellite of Andromeda.',
  stars:[
    {name:'Triangulum Core (M33*)', type:'Stellar-mass/IMBH candidate', color:'#ffe0a0', glow:'#ffbe55', size:26,
     dia:'Galaxy ≈ 60,000 ly across', temp:'Hot gas & young stars', orbitR:0, psec:0, phase:0,
     desc:'A faint central region possibly harbouring an intermediate-mass black hole, much smaller than those in grander galaxies.'}
  ],
  planets:[
    {name:'Triangulum Spiral Arms', type:'Flocculent spiral structure', color:'#bcd4ff', dark:'#5d6f9e', feature:'ice', orbit:275, r:17, au:30000, yrs:180, spin:0.4, tilt:0.48,
     dia:'≈ 60,000 ly across', period:'—', day:'—', moons:'—', temp:'Starlight & gas',
     desc:'Loose, patchy spiral arms bursting with young blue star clusters rather than clean grand-design sweeps.'},
    {name:'Triangulum HII Regions', type:'Giant star-forming complexes', color:'#ff9ec4', dark:'#7a3e55', feature:'venus', orbit:410, r:14, au:45000, yrs:500, spin:0.4, tilt:0.5,
     dia:'≈ 1,500 ly nebula', period:'—', day:'—', moons:'—', temp:'10,000 K gas',
     desc:'NGC 604 — one of the largest known star-forming regions, spanning nearly 1,500 light-years and blazing with newborn massive stars.'},
    {name:'Triangulum Star Cluster', type:'Young massive cluster', color:'#e6f0ff', dark:'#6b7a99', feature:'ice', orbit:560, r:11, au:65000, yrs:1000, spin:0.4, tilt:0.55,
     dia:'Dense blue cluster', period:'—', day:'—', moons:'—', temp:'Hot young stars',
     desc:'A rich swarm of bright, newly formed stars lighting up the galaxy’s outer disk.'},
  ]
},
{
  id:'tucanae', name:'47 Tucanae', ly:14700, dir:[-0.52,0.76], siteKind:'cluster',
  galAng:5.9, galFrac:0.62, habitable:'47 Tucanae core',
  tagline:'NGC 104 · second-brightest globular cluster in the sky',
  desc:'A magnificent globular cluster 14,700 light-years away, packed with millions of ancient stars around a dense, brilliant core — and home to a rare family of millisecond pulsars.',
  stars:[
    {name:'47 Tucanae Core', type:'Globular cluster core · ~1M stars', color:'#ffe3ae', glow:'#ffc266', size:24, dia:'≈ 120 ly across', temp:'Ancient stars · 10,000 K+',
     orbitR:0, psec:0, phase:0,
     desc:'A gravitationally bound swarm of ancient stars orbiting the Milky Way’s halo — one of the densest stellar environments nearby.'}
  ],
  planets:[
    {name:'47 Tucanae core', type:'Dense stellar core', color:'#ffe3ae', dark:'#a07d45', feature:'venus', orbit:230, r:15, au:7, yrs:8, spin:0.4, tilt:0.3,
     dia:'Thousands of stars per cubic light-year', period:'—', day:'—', moons:'—', temp:'Dense starlight',
     desc:'A dazzling crush of golden stars around the cluster’s centre of gravity.'},
    {name:'47 Tucanae blue stragglers', type:'Blue straggler stars · stellar mergers', color:'#e6f0ff', dark:'#6b7a99', feature:'ice', orbit:360, r:12, au:20, yrs:30, spin:0.4, tilt:0.45,
     dia:'Hot blue stars in a golden swarm', period:'—', day:'—', moons:'—', temp:'Hot blue stars',
     desc:'Stars that appear younger and bluer than their neighbours — likely rejuvenated by stealing mass from companions or merging with them.'},
    {name:'47 Tucanae tidal halo', type:'Outer cluster halo · tidal tails', color:'#d8c8a8', dark:'#80705a', feature:'rocky', orbit:520, r:11, au:100, yrs:150, spin:0.4, tilt:0.55,
     dia:'≈ 120–200 ly across', period:'—', day:'—', moons:'—', temp:'Ancient stars',
     desc:'A diffuse outer envelope of stars slowly being tugged away by the Milky Way’s gravity.'},
  ]
},
{
  id:'northamerica', name:'North America Nebula', ly:2200, dir:[0.45,-0.2], siteKind:'nebula',
  galAng:0.42, galFrac:0.61, habitable:'North America Nebula gas',
  tagline:'NGC 7000 · glowing continent of ionised hydrogen',
  desc:'A vast emission nebula 2,200 light-years away in Cygnus whose shape resembles North America, glowing under the ultraviolet light of massive young stars and sculpted by the nearby Deneb region.',
  stars:[
    {name:'Deneb', type:'A2 Ia · blue-white supergiant', color:'#eaf2ff', glow:'#a8c8ff', size:42, dia:'≈ 200× Sun', temp:'≈ 8,500 °C', orbitR:0, psec:0, phase:0,
     desc:'One of the brightest stars in the Milky Way — a blue supergiant helping to ionise and light up the surrounding Cygnus clouds.'}
  ],
  planets:[
    {name:'North America Nebula gas', type:'H II emission region', color:'#ff8a6b', dark:'#7a3e2e', feature:'venus', orbit:225, r:15, au:0.5, yrs:0.4, spin:0.5, tilt:0.35,
     dia:'≈ 100 ly across', period:'—', day:'—', moons:'—', temp:'~10,000 K gas',
     desc:'A continent-shaped cloud of glowing hydrogen with a bright eastern coast and a dark gulf of dust.'},
    {name:'Cygnus Wall', type:'Ionised front · ridge of gas', color:'#ffb36b', dark:'#8a5a2e', feature:'mars', orbit:365, r:13, au:0.8, yrs:0.9, spin:0.5, tilt:0.45,
     dia:'≈ 20 ly ridge', period:'—', day:'—', moons:'—', temp:'Eroding gas front',
     desc:'The brightest part of the nebula — a sharp ridge where radiation from young stars eats into the surrounding molecular cloud.'},
    {name:'Pelican Nebula', type:'Emission nebula · stellar nursery', color:'#ff9ec4', dark:'#7a3e55', feature:'venus', orbit:500, r:12, au:1.1, yrs:1.6, spin:0.4, tilt:0.5,
     dia:'≈ 40 ly across', period:'—', day:'—', moons:'—', temp:'Warm ionised gas',
     desc:'A neighbouring star-forming cloud separated from the North America Nebula by a dark lane of dust.'},
  ]
},
{
  id:'horsehead', name:'Horsehead Nebula', ly:1375, dir:[-0.15,-0.95], siteKind:'nebula',
  galAng:-0.72, galFrac:0.42, habitable:'Horsehead dark cloud',
  tagline:'Barnard 33 · the most famous dark nebula in the sky',
  desc:'A cold, dark cloud of dust and gas 1,375 light-years away in Orion’s Belt, silhouetted like a horse’s head against a glowing red backdrop of ionised hydrogen.',
  stars:[
    {name:'Sigma Orionis', type:'O-type / B-type multiple system', color:'#e6efff', glow:'#9fc4ff', size:26, dia:'≈ 8× Sun', temp:'≈ 33,000 °C', orbitR:0, psec:0, phase:0,
     desc:'A brilliant multiple star system whose ultraviolet light ionises the glowing backdrop behind the Horsehead.'}
  ],
  planets:[
    {name:'Horsehead dark cloud', type:'Dense dark nebula · silhouette', color:'#5a4a44', dark:'#2a201c', feature:'rocky', orbit:235, r:14, au:0.1, yrs:0.5, spin:0.5, tilt:0.35,
     dia:'≈ 3.5 ly long', period:'—', day:'—', moons:'—', temp:'≈ −260 °C dust',
     desc:'A towering pillar of cold molecular dust shaped by stellar winds — opaque enough to block the light of everything behind it.'},
    {name:'IC 434 emission ridge', type:'Glowing hydrogen backdrop', color:'#ff7a6b', dark:'#7a2e2e', feature:'venus', orbit:360, r:13, au:0.2, yrs:1, spin:0.5, tilt:0.5,
     dia:'≈ 25 ly ridge', period:'—', day:'—', moons:'—', temp:'Warm ionised gas',
     desc:'A bright wall of glowing hydrogen behind the Horsehead that outlines its dark silhouette.'},
    {name:'Flame Nebula', type:'Emission nebula · NGC 2024', color:'#ffb36b', dark:'#8a5a2e', feature:'mars', orbit:500, r:12, au:0.35, yrs:1.8, spin:0.4, tilt:0.55,
     dia:'≈ 30 ly across', period:'—', day:'—', moons:'—', temp:'Hot gas & dust',
     desc:'A fiery-looking star-forming region near the Horsehead, bright in infrared but partly hidden behind a dark dust lane.'},
  ]
},
{
  id:'rosette', name:'Rosette Nebula', ly:5000, dir:[0.7,-0.35], siteKind:'nebula',
  galAng:0.32, galFrac:0.72, habitable:'Rosette Nebula gas',
  tagline:'NGC 2237 · a cosmic rose in Monoceros',
  desc:'A circular flower-shaped emission nebula 5,000 light-years away, ringed with glowing gas and dust and hollowed out by the young star cluster NGC 2244 at its centre.',
  stars:[
    {name:'NGC 2244 cluster', type:'Young open star cluster · O & B stars', color:'#dfeaff', glow:'#9fc4ff', size:28, dia:'≈ 30 ly cluster', temp:'20,000–35,000 °C', orbitR:0, psec:0, phase:0,
     desc:'A clutch of hot luminous stars born together from the nebula — their winds and radiation have blown a bubble at its heart.'},
    {name:'HD 46150', type:'O-type massive star · cluster member', color:'#e6efff', glow:'#aecbff', size:23, dia:'≈ 20× Sun', temp:'≈ 40,000 °C', orbitR:48, psec:150, phase:2.2,
     desc:'One of the most massive stars in NGC 2244, helping to carve the nebula’s central cavity.'}
  ],
  planets:[
    {name:'Rosette Nebula gas', type:'Ring-shaped emission nebula', color:'#ff8a9a', dark:'#7a2e3a', feature:'venus', orbit:235, r:15, au:0.5, yrs:0.4, spin:0.5, tilt:0.35,
     dia:'≈ 130 ly across', period:'—', day:'—', moons:'—', temp:'~10,000 K gas',
     desc:'A vast wreath of glowing hydrogen and oxygen shaped like a rose, with darker dust filaments threading through it.'},
    {name:'Rosette central cavity', type:'Blown-out hot bubble', color:'#8fb8c9', dark:'#476b7a', feature:'ice', orbit:365, r:12, au:0.8, yrs:0.9, spin:0.4, tilt:0.45,
     dia:'≈ 30 ly cavity', period:'—', day:'—', moons:'—', temp:'Hot low-density gas',
     desc:'A hollowed-out region carved by the winds of the central NGC 2244 cluster.'},
    {name:'Rosette dust pillars', type:'Elephant-trunk globules', color:'#c98a5a', dark:'#7a4c2c', feature:'mars', orbit:505, r:11, au:1.1, yrs:1.6, spin:0.4, tilt:0.55,
     dia:'Tiny dense pillars', period:'—', day:'—', moons:'—', temp:'Cold dense dust',
     desc:'Small dark globules sculpted by radiation, some likely to collapse into new stars.'},
  ]
},
{
  id:'sombra', name:'Sombrero Galaxy', ly:29300000, dir:[-0.42,-0.9], siteKind:'galaxy',
  galAng:2.45, galFrac:1.17, habitable:'Sombrero Spiral Bulge',
  tagline:'M104 · the galaxy with a glowing hat brim',
  desc:'A stunning edge-on spiral galaxy 29 million light-years away, famous for its brilliant bulge and the dark dust ring across its middle that gives it the look of a wide-brimmed hat.',
  stars:[
    {name:'Sombrero Core (M104)', type:'Supermassive black hole · ~1B M☉', color:'#ffe0a0', glow:'#ffbe55', size:32,
     dia:'Galaxy ≈ 50,000 ly across', temp:'Accretion disk: hot', orbitR:0, psec:0, phase:0,
     desc:'One of the most massive nearby black holes, lurking in the bright heart of the Sombrero.'}
  ],
  planets:[
    {name:'Sombrero Spiral Bulge', type:'Huge glowing galactic bulge', color:'#ffe3ae', dark:'#a07d45', feature:'venus', orbit:280, r:17, au:20000, yrs:220, spin:0.4, tilt:0.45,
     dia:'≈ 40,000 ly bulge', period:'—', day:'—', moons:'—', temp:'Ancient stars',
     desc:'An unusually large, luminous bulge of ancient stars that dominates the galaxy’s light.'},
    {name:'Sombrero Dust Ring', type:'Edge-on dust lane · silhouette', color:'#5a4a44', dark:'#2a201c', feature:'rocky', orbit:420, r:13, au:35000, yrs:500, spin:0.4, tilt:0.15,
     dia:'≈ 50,000 ly ring', period:'—', day:'—', moons:'—', temp:'Cold dust',
     desc:'A crisp dark ring of dust and gas seen nearly edge-on, crossed by cold molecular clouds and star-forming rings.'},
    {name:'Sombrero Globular Halo', type:'Globular cluster halo · ~2,000 clusters', color:'#d8c8a8', dark:'#80705a', feature:'ice', orbit:590, r:11, au:70000, yrs:1200, spin:0.4, tilt:0.55,
     dia:'≈ 200,000 ly halo', period:'—', day:'—', moons:'—', temp:'Ancient stars',
     desc:'An enormous halo containing thousands of globular clusters — far more than our Milky Way hosts.'},
  ]
},
{
  id:'casa', name:'Cassiopeia A', ly:11000, dir:[-0.25,0.42], siteKind:'pulsar',
  galAng:5.1, galFrac:0.66, habitable:'Cassiopeia A shell',
  tagline:'Supernova remnant · youngest known in the Milky Way',
  desc:'The glowing wreckage of a star that exploded about 340 years ago (as seen from Earth) — the youngest known supernova remnant in our galaxy, 11,000 light-years away, with a neutron star at its heart.',
  stars:[
    {name:'Cassiopeia A central compact object', type:'Neutron star · young & hot', color:'#cfe8ff', glow:'#8fc4ff', size:13, dia:'≈ 20 km', temp:'≈ 1 million °C', orbitR:0, psec:0, phase:0, pulsar:true,
     desc:'The city-sized collapsed core left behind by the supernova — a young neutron star still cooling from the blast.'}
  ],
  planets:[
    {name:'Cassiopeia A shell', type:'Supernova remnant · expanding shell', color:'#ff9a6b', dark:'#7a3e18', feature:'mars', orbit:220, r:15, au:0.02, yrs:0.4, spin:0.5, tilt:0.35,
     dia:'≈ 10 ly across', period:'Expanding at ~5,000 km/s', day:'—', moons:'—', temp:'Millions of °C shock gas',
     desc:'A turbulent shell of shock-heated stellar debris glowing in X-rays, optical light and radio waves.'},
    {name:'Cassiopeia A jets', type:'Ejecta jets · asymmetric explosion', color:'#a8c8ff', dark:'#4d6b8c', feature:'ice', orbit:365, r:12, au:0.05, yrs:1, spin:0.4, tilt:0.7,
     dia:'≈ 4 ly jets', period:'—', day:'—', moons:'—', temp:'Relativistic ejecta',
     desc:'Opposing jets of stellar debris blasting out from the explosion site — evidence that the blast was lopsided.'},
    {name:'Cassiopeia A ejecta knots', type:'Heavy-element-rich debris knots', color:'#ffb36b', dark:'#8a5a2e', feature:'venus', orbit:500, r:11, au:0.08, yrs:1.6, spin:0.4, tilt:0.5,
     dia:'Fragments of shattered star', period:'—', day:'—', moons:'—', temp:'Cooling ejecta',
     desc:'Fingerprint-like knots of silicon, oxygen, iron and other elements forged inside the star and flung into space.'},
  ]
}
,
{
  id:'smc', name:'Small Magellanic Cloud', ly:200000, dir:[-0.8,0.55], siteKind:'galaxy',
  galAng:2.15, galFrac:1.03, habitable:'SMC Bar',
  tagline:'Dwarf satellite galaxy · the Wing and NGC 346',
  desc:'A small, irregular companion galaxy 200,000 light-years away, being stretched and pulled apart by the Milky Way and its larger neighbour, the Large Magellanic Cloud. Its bright bar and star-forming Wing glow with young blue clusters.',
  stars:[
    {name:'SMC Core', type:'Dwarf galaxy core · hundreds of millions of stars', color:'#ffe3ae', glow:'#ffbe55', size:30, dia:'≈ 7,000 ly across', temp:'Mixed star populations', orbitR:0, psec:0, phase:0,
     desc:'The crowded, elongated heart of the Small Magellanic Cloud, dominated by older stars and gas streams torn loose by gravity.'}
  ],
  planets:[
    {name:'SMC Bar', type:'Elongated stellar bar', color:'#ffe3ae', dark:'#a07d45', feature:'venus', orbit:235, r:15, au:500, yrs:4, spin:0.4, tilt:0.3,
     dia:'≈ 7,000 ly long', period:'—', day:'—', moons:'—', temp:'Older stars',
     desc:'The bright central bar of the galaxy — a dense, stretched ribbon of stars shaped by tidal forces.'},
    {name:'SMC Wing', type:'Star-forming wing', color:'#bcd4ff', dark:'#546f94', feature:'ice', orbit:365, r:13, au:1200, yrs:12, spin:0.4, tilt:0.5,
     dia:'≈ 3,000 ly across', period:'—', day:'—', moons:'—', temp:'Young hot stars',
     desc:'A bridge of gas and young blue stars reaching toward the Large Magellanic Cloud, lit up by vigorous star formation.'},
    {name:'NGC 346', type:'Bright open cluster · stellar nursery', color:'#dfeaff', dark:'#6b7c9c', feature:'neptune', orbit:500, r:11, au:1800, yrs:20, spin:0.4, tilt:0.6,
     dia:'≈ 200 ly across', period:'—', day:'—', moons:'—', temp:'Hot ionised gas',
     desc:'The brightest star-forming region in the Small Magellanic Cloud — a glittering nursery of massive young stars and glowing gas.'},
  ]
},
{
  id:'pinwheel', name:'Pinwheel Galaxy', ly:21000000, dir:[0.25,-0.95], siteKind:'galaxy',
  galAng:5.55, galFrac:1.15, habitable:'Pinwheel Spiral Arms',
  tagline:'M101 · a face-on grand-design spiral in Ursa Major',
  desc:'One of the largest and most beautiful face-on spiral galaxies in the sky, 21 million light-years away. Its lopsided, sprawling arms are studded with pink star-forming regions and blue clusters, tugged by companion galaxies.',
  stars:[
    {name:'M101 Core', type:'Supermassive black hole · ~30M M☉', color:'#ffe3ae', glow:'#ffbe55', size:30, dia:'Galaxy ≈ 170,000 ly across', temp:'Hot core', orbitR:0, psec:0, phase:0,
     desc:'A modest supermassive black hole anchoring the bright yellow nucleus of the Pinwheel Galaxy.'}
  ],
  planets:[
    {name:'Pinwheel Spiral Arms', type:'Grand-design spiral arms', color:'#bcd4ff', dark:'#546f94', feature:'ice', orbit:260, r:17, au:30000, yrs:300, spin:0.4, tilt:0.4,
     dia:'≈ 170,000 ly span', period:'—', day:'—', moons:'—', temp:'Young star-forming disk',
     desc:'Long, luminous arms of gas, dust and young blue stars winding outward from the core — their lopsided shape hints at a past galactic collision.'},
    {name:'M101 Starburst Knots', type:'Giant H II regions', color:'#ff9ec4', dark:'#7a3e55', feature:'venus', orbit:400, r:13, au:50000, yrs:600, spin:0.4, tilt:0.55,
     dia:'Thousands of pink nebulae', period:'—', day:'—', moons:'—', temp:'Hot ionised hydrogen',
     desc:'Brilliant pink knots scattered along the spiral arms, each a vast stellar nursery blazing with newborn massive stars.'},
    {name:'NGC 5474 Companion', type:'Distorted companion galaxy', color:'#ffe0b0', dark:'#9a7a45', feature:'mars', orbit:540, r:11, au:80000, yrs:1200, spin:0.4, tilt:0.65,
     dia:'≈ 30,000 ly across', period:'—', day:'—', moons:'—', temp:'Mixed stars & gas',
     desc:'A smaller peculiar galaxy orbiting M101 and visibly warped by its massive neighbour’s gravity.'},
  ]
},
{
  id:'catseye', name:"Cat's Eye Nebula", ly:3300, dir:[0.62,-0.78], siteKind:'planetary',
  galAng:1.60, galFrac:0.60, habitable:"Cat's Eye inner bubble",
  tagline:'NGC 6543 · intricate rings from a dying sun',
  desc:'One of the most complex planetary nebulae known, 3,300 light-years away: a dying Sun-like star has shed glowing shells that form a hypnotic eye of concentric rings, jets and bubbles.',
  stars:[
    {name:"Cat's Eye central star", type:'White dwarf · dying sun', color:'#e6f2ff', glow:'#9fd4ff', size:12, dia:'≈ 15,000 km', temp:'≈ 80,000 °C', orbitR:0, psec:0, phase:0,
     desc:'A blisteringly hot white dwarf — the exposed core of a Sun-like star that puffed off its outer layers and is now fading into the dark.'}
  ],
  planets:[
    {name:"Cat's Eye inner bubble", type:'Bright inner shell', color:'#7fe8d0', dark:'#2e7a70', feature:'ice', orbit:225, r:14, au:0.05, yrs:0.4, spin:0.5, tilt:0.35,
     dia:'≈ 0.2 ly across', period:'—', day:'—', moons:'—', temp:'Hot ionised gas',
     desc:'A glowing turquoise bubble of gas inflated by the central star’s fast wind, sculpted by mysterious jet-like outflows.'},
    {name:"Cat's Eye rings", type:'Concentric gas shells', color:'#ff9a8a', dark:'#8a3e3a', feature:'venus', orbit:365, r:13, au:0.15, yrs:0.9, spin:0.4, tilt:0.45,
     dia:'≈ 0.5 ly across', period:'—', day:'—', moons:'—', temp:'Cooling gas',
     desc:'A bullseye of faint concentric rings expelled in pulses every 1,500 years or so — a fossil record of the dying star’s final heartbeats.'},
    {name:"Cat's Eye jets", type:'Bipolar outflows', color:'#b8a8ff', dark:'#5d4c8c', feature:'neptune', orbit:505, r:11, au:0.25, yrs:1.6, spin:0.4, tilt:0.75,
     dia:'≈ 0.4 ly jets', period:'—', day:'—', moons:'—', temp:'Fast shock gas',
     desc:'Narrow jets shooting out of the nebula’s poles, punching through the glowing shells and creating knots and arcs far from the core.'},
  ]
},
{
  id:'dumbbell', name:'Dumbbell Nebula', ly:1360, dir:[-0.78,0.25], siteKind:'planetary',
  galAng:2.75, galFrac:0.52, habitable:'Dumbbell core',
  tagline:'M27 · the first planetary nebula ever discovered',
  desc:'The first planetary nebula ever spotted, in 1764: a glowing hourglass-shaped cloud 1,360 light-years away, thrown off by a dying star and shining pink and turquoise across its twin lobes.',
  stars:[
    {name:'Dumbbell central star', type:'White dwarf · hot stellar remnant', color:'#e6f2ff', glow:'#9fd4ff', size:11, dia:'≈ 12,000 km', temp:'≈ 90,000 °C', orbitR:0, psec:0, phase:0,
     desc:'The tiny, fierce white dwarf at the heart of the Dumbbell — the fuel-exhausted core of the star that created the nebula.'}
  ],
  planets:[
    {name:'Dumbbell core', type:'Bright central hourglass', color:'#ff8aa8', dark:'#7a2e4a', feature:'venus', orbit:220, r:14, au:0.05, yrs:0.4, spin:0.5, tilt:0.35,
     dia:'≈ 0.3 ly across', period:'—', day:'—', moons:'—', temp:'Hot ionised gas',
     desc:'The bright pink waist of the nebula, where gas glows intensely under the white dwarf’s ultraviolet glare.'},
    {name:'Dumbbell lobes', type:'Twin expanding lobes', color:'#7fd8e8', dark:'#2e6a7a', feature:'ice', orbit:365, r:13, au:0.12, yrs:0.9, spin:0.4, tilt:0.5,
     dia:'≈ 1.5 ly long', period:'—', day:'—', moons:'—', temp:'Cooling plasma',
     desc:'Two huge lobes of gas stretching away from the central star, shaped like a dumbbell and glowing turquoise with oxygen emission.'},
    {name:'Dumbbell outer halo', type:'Faint extended halo', color:'#b8c4e0', dark:'#5d6a88', feature:'neptune', orbit:500, r:11, au:0.3, yrs:1.6, spin:0.4, tilt:0.65,
     dia:'≈ 3 ly across', period:'—', day:'—', moons:'—', temp:'Very cold faint gas',
     desc:'A vast, dim envelope of gas expelled earlier in the star’s life, still expanding into interstellar space.'},
  ]
},
{
  id:'veil', name:'Veil Nebula', ly:2400, dir:[0.15,0.98], siteKind:'nebula',
  galAng:4.75, galFrac:0.58, habitable:'Eastern Veil',
  tagline:'Cygnus Loop · a supernova’s glowing shockwave',
  desc:'A delicate lacework of glowing gas 2,400 light-years away — the expanding shockwave of a supernova that exploded between 10,000 and 20,000 years ago, now stretched across the sky in coloured filaments.',
  stars:[
    {name:'52 Cygni', type:'K0 III · foreground star', color:'#ffd9a0', glow:'#ffbe55', size:26, dia:'≈ 9 million km', temp:'≈ 4,500 °C', orbitR:0, psec:0, phase:0,
     desc:'A bright orange giant that happens to lie along the line of sight to the Western Veil, lighting up the dust in front of it.'}
  ],
  planets:[
    {name:'Eastern Veil', type:'NGC 6992 · shock filaments', color:'#7fe8d0', dark:'#2e7a70', feature:'ice', orbit:235, r:15, au:0.1, yrs:0.4, spin:0.5, tilt:0.35,
     dia:'≈ 50 ly of filaments', period:'—', day:'—', moons:'—', temp:'Shock-heated gas',
     desc:'A brilliant curtain of turquoise filamentary gas — the supernova blast wave slamming into interstellar material and lighting it up.'},
    {name:'Western Veil', type:'NGC 6960 · the Witch’s Broom', color:'#ff8a8a', dark:'#7a2e2e', feature:'venus', orbit:365, r:13, au:0.2, yrs:0.9, spin:0.4, tilt:0.5,
     dia:'≈ 35 ly long', period:'—', day:'—', moons:'—', temp:'Hot ionised gas',
     desc:'A long, sweeping broom of red and turquoise gas crossing in front of the star 52 Cygni — a favourite target for astrophotographers.'},
    {name:"Pickering's Triangle", type:'Faint supernova shock sheet', color:'#b8a8ff', dark:'#5d4c8c', feature:'neptune', orbit:505, r:11, au:0.3, yrs:1.6, spin:0.4, tilt:0.65,
     dia:'≈ 20 ly sheet', period:'—', day:'—', moons:'—', temp:'Cool shock gas',
     desc:'A faint triangular wisp between the brighter Veil branches, where the supernova shockwave appears to ripple across the sky.'},
  ]
}

,
{
  id:'cigar', name:'Cigar Galaxy', ly:12000000, dir:[-0.25,0.9], siteKind:'galaxy',
  galAng:4.60, galFrac:1.05, habitable:'M82 Starburst Core',
  tagline:'M82 · a starburst galaxy blazing with newborn stars',
  desc:'A starburst galaxy 12 million light-years away, seen nearly edge-on and violently churning out stars after a close encounter with the nearby spiral M81. Its core blazes with infrared light and it streams a colossal bipolar superwind into space.',
  stars:[
    {name:'M82 Core', type:'Starburst galaxy core · extreme star formation', color:'#ffe3ae', glow:'#ffbe55', size:30, dia:'Galaxy ≈ 40,000 ly across', temp:'Intense starburst', orbitR:0, psec:0, phase:0,
     desc:'The turbulent heart of the Cigar Galaxy, forming stars hundreds of times faster than the Milky Way.'}
  ],
  planets:[
    {name:'M82 Starburst Core', type:'Violent starburst nucleus', color:'#ffb36b', dark:'#8a5a2e', feature:'venus', orbit:240, r:15, au:2000, yrs:20, spin:0.4, tilt:0.3,
     dia:'≈ 2,000 ly across', period:'—', day:'—', moons:'—', temp:'Hot gas & newborn stars',
     desc:'A blazing region packed with young massive stars, supernova remnants and glowing dust lanes.'},
    {name:'M82 Superwind', type:'Bipolar galactic superwind', color:'#ff8a8a', dark:'#7a2e2e', feature:'neptune', orbit:370, r:14, au:5000, yrs:60, spin:0.4, tilt:0.4,
     dia:'≈ 10,000 ly plumes', period:'—', day:'—', moons:'—', temp:'Hot million-degree gas',
     desc:'Enormous fountains of gas blasting out of the galaxy’s poles, powered by hundreds of supernovae — bright in X-rays and glowing red in visible light.'},
    {name:'M81 Companion', type:'Grand-design spiral galaxy', color:'#bcd4ff', dark:'#546f94', feature:'ice', orbit:540, r:12, au:9000, yrs:150, spin:0.4, tilt:0.55,
     dia:'≈ 90,000 ly across', period:'—', day:'—', moons:'—', temp:'Older star disk',
     desc:'Bode’s Galaxy, a magnificent grand-design spiral whose gravitational tug likely triggered the Cigar Galaxy’s starburst.'},
  ]
},
{
  id:'antennae', name:'Antennae Galaxies', ly:45000000, dir:[0.06,-0.92], siteKind:'galaxy',
  galAng:5.0, galFrac:1.1, habitable:'Antennae Cores',
  tagline:'NGC 4038/4039 · two galaxies in a cosmic collision',
  desc:'Two spiral galaxies 45 million light-years away caught in the middle of a violent merger. Their gravitational dance has flung out two long tails of stars and gas like insect antennae, while their tangled cores ignite a storm of new star formation.',
  stars:[
    {name:'NGC 4038/4039 Nucleus', type:'Interacting double galaxy nucleus', color:'#ffe3ae', glow:'#ffbe55', size:30, dia:'Merging galaxy pair', temp:'Starburst nuclei', orbitR:0, psec:0, phase:0,
     desc:'The colliding hearts of two spirals, slowly coalescing into a single galaxy.'}
  ],
  planets:[
    {name:'Antennae Cores', type:'Two colliding galactic nuclei', color:'#ffe0b0', dark:'#9a7a45', feature:'venus', orbit:240, r:15, au:5000, yrs:40, spin:0.4, tilt:0.35,
     dia:'Millions of stars', period:'—', day:'—', moons:'—', temp:'Dense dusty starburst',
     desc:'Two brilliant knots of stars, gas and dust swinging past each other as the galaxies merge.'},
    {name:'Antennae Tidal Tails', type:'Gravitationally flung star streams', color:'#b8c8ff', dark:'#546a94', feature:'ice', orbit:390, r:15, au:20000, yrs:300, spin:0.4, tilt:0.5,
     dia:'≈ 300,000 ly tails', period:'—', day:'—', moons:'—', temp:'Young tidal stars',
     desc:'Vast arcs of stars and gas torn from the galaxies and flung into intergalactic space — the “antennae” that give the pair its name.'},
    {name:'Antennae Starburst Knots', type:'Super star clusters', color:'#ff9ec4', dark:'#7a3e55', feature:'neptune', orbit:540, r:12, au:30000, yrs:600, spin:0.4, tilt:0.65,
     dia:'Thousand-star clusters', period:'—', day:'—', moons:'—', temp:'Hot blue clusters',
     desc:'Thousands of brilliant, compact star clusters bursting to life where shock fronts compress the colliding gas clouds.'},
  ]
},
{
  id:'butterfly', name:'Butterfly Nebula', ly:3800, dir:[0.68,0.55], siteKind:'planetary',
  galAng:4.20, galFrac:0.44, habitable:'Butterfly Wings',
  tagline:'NGC 6302 · a dying star’s fiery wings',
  desc:'One of the most spectacular planetary nebulae known, 3,800 light-years away: a dying star with surface temperatures around 250,000 °C has thrown off immense bipolar wings of gas and dust, earning it the name Butterfly Nebula.',
  stars:[
    {name:'Butterfly central star', type:'White dwarf · ultra-hot remnant', color:'#e6f2ff', glow:'#9fd4ff', size:12, dia:'≈ 12,000 km', temp:'≈ 250,000 °C', orbitR:0, psec:0, phase:0,
     desc:'A fierce white dwarf, one of the hottest stars known — its intense radiation lights up the butterfly-shaped gas around it.'}
  ],
  planets:[
    {name:'Butterfly Wings', type:'Bipolar glowing gas lobes', color:'#ff9a8a', dark:'#8a3e3a', feature:'venus', orbit:225, r:15, au:0.1, yrs:0.4, spin:0.5, tilt:0.35,
     dia:'≈ 2 ly wingspan', period:'—', day:'—', moons:'—', temp:'Hot ionised gas',
     desc:'Two vast wings of gas stretching away from the central star, glowing red with ionised hydrogen and blue with oxygen.'},
    {name:'Butterfly Dust Lane', type:'Dark equatorial waist', color:'#5a4a44', dark:'#2a201c', feature:'rocky', orbit:360, r:13, au:0.2, yrs:0.9, spin:0.4, tilt:0.5,
     dia:'≈ 0.5 ly dust band', period:'—', day:'—', moons:'—', temp:'Cold dense dust',
     desc:'A thick lane of cold dust pinching the nebula’s waist — hiding the central star and shaping the hourglass outflow.'},
    {name:'Butterfly Outer Halo', type:'Faint extended envelope', color:'#b8a8ff', dark:'#5d4c8c', feature:'neptune', orbit:505, r:12, au:0.4, yrs:1.6, spin:0.4, tilt:0.65,
     dia:'≈ 4 ly across', period:'—', day:'—', moons:'—', temp:'Cool faint gas',
     desc:'A delicate outer halo of gas shed earlier in the star’s death throes, still expanding into the interstellar medium.'},
  ]
},
{
  id:'eskimo', name:'Eskimo Nebula', ly:2870, dir:[-0.55,0.72], siteKind:'planetary',
  galAng:2.10, galFrac:0.70, habitable:'Eskimo Face',
  tagline:'NGC 2392 · a cosmic face framed by a hood',
  desc:'A planetary nebula 2,870 light-years away that looks like a face framed by a parka hood — the glowing remains of a Sun-like star, sculpted by fast winds and crowded with comet-like knots of gas.',
  stars:[
    {name:'Eskimo central star', type:'White dwarf · hot central star', color:'#e6f2ff', glow:'#9fd4ff', size:11, dia:'≈ 12,000 km', temp:'≈ 50,000 °C', orbitR:0, psec:0, phase:0,
     desc:'The hot white-dwarf core of the star that cast off the Eskimo Nebula, still flooding its surroundings with ultraviolet light.'}
  ],
  planets:[
    {name:'Eskimo Face', type:'Inner bubble with cometary knots', color:'#7fe8d0', dark:'#2e7a70', feature:'ice', orbit:225, r:14, au:0.05, yrs:0.4, spin:0.5, tilt:0.35,
     dia:'≈ 0.3 ly across', period:'—', day:'—', moons:'—', temp:'Hot ionised gas',
     desc:'The bright inner disk of the nebula, speckled with dense knots of gas that point inward like comets toward the central star.'},
    {name:'Eskimo Hood', type:'Outer filamentary ring', color:'#ffb36b', dark:'#8a5a2e', feature:'venus', orbit:365, r:13, au:0.15, yrs:0.9, spin:0.4, tilt:0.5,
     dia:'≈ 0.8 ly across', period:'—', day:'—', moons:'—', temp:'Cooler glowing gas',
     desc:'A wide orange ring of filaments surrounding the inner face — the “parka hood” that gives the nebula its nickname.'},
    {name:'Eskimo Outer Halo', type:'Faint extended shell', color:'#b8c4e0', dark:'#5d6a88', feature:'neptune', orbit:505, r:11, au:0.35, yrs:1.6, spin:0.4, tilt:0.65,
     dia:'≈ 1.5 ly across', period:'—', day:'—', moons:'—', temp:'Very faint cool gas',
     desc:'A tenuous outer shell of gas expelled in an earlier episode of mass loss, fading into the dark sky.'},
  ]
},
{
  id:'tycho', name:"Tycho's Supernova Remnant", ly:8000, dir:[0.95,0.22], siteKind:'nebula',
  galAng:3.75, galFrac:0.58, habitable:'Tycho Shock Shell',
  tagline:'SN 1572 · the supernova that changed astronomy',
  desc:'The expanding wreckage of a Type Ia supernova observed by Tycho Brahe in 1572, when a brilliant new star suddenly blazed in Cassiopeia. Eight thousand light-years away, its shockwave still races outward, heating gas and dust to millions of degrees.',
  stars:[
    {name:'Tycho G', type:'G-type subgiant · possible companion', color:'#ffe0a0', glow:'#ffbe55', size:22, dia:'≈ 1.5 million km', temp:'≈ 5,500 °C', orbitR:0, psec:0, phase:0,
     desc:'A Sun-like star racing through space beside the remnant — possibly the surviving companion of the white dwarf that exploded.'}
  ],
  planets:[
    {name:'Tycho Shock Shell', type:'Expanding blast wave shell', color:'#ff9a6b', dark:'#7a3e18', feature:'mars', orbit:230, r:15, au:0.03, yrs:0.4, spin:0.5, tilt:0.35,
     dia:'≈ 20 ly across', period:'Expanding at ~5,000 km/s', day:'—', moons:'—', temp:'Millions of °C shock gas',
     desc:'A nearly spherical shell of shock-heated gas where the supernova blast wave slams into the surrounding interstellar medium.'},
    {name:'Tycho Ejecta Knots', type:'Heavy-element-rich debris', color:'#ffb36b', dark:'#8a5a2e', feature:'venus', orbit:365, r:12, au:0.06, yrs:0.9, spin:0.4, tilt:0.5,
     dia:'Clumps of forged elements', period:'—', day:'—', moons:'—', temp:'Cooling ejecta',
     desc:'Knots of iron, silicon and other elements forged in the thermonuclear explosion, flung outward at thousands of kilometres per second.'},
    {name:'Tycho X-ray Arc', type:'Hard X-ray rim', color:'#a8c8ff', dark:'#4d6b8c', feature:'ice', orbit:505, r:11, au:0.1, yrs:1.6, spin:0.4, tilt:0.65,
     dia:'Bright narrow rim', period:'—', day:'—', moons:'—', temp:'Extreme shock heating',
     desc:'A thin, brilliant rim of X-ray emission around the remnant’s edge, marking where the shock front is accelerating particles to near light speed.'},
  ]
}

,
{
  id:'southernring', name:'Southern Ring Nebula', ly:2000, dir:[-0.62,0.42], siteKind:'planetary',
  galAng:3.1, galFrac:0.50, habitable:'Southern Ring Inner Shell',
  tagline:'NGC 3132 · layered petals of a dying sun',
  desc:'A glowing planetary nebula 2,000 light-years away in Vela, made famous by the James Webb Space Telescope. Concentric shells of gas look like translucent petals around a dying star — with a cooler companion star hidden in the glare.',
  stars:[
    {name:'NGC 3132 White Dwarf', type:'White dwarf · dying sun', color:'#e6f2ff', glow:'#9fd4ff', size:12, dia:'≈ 10,000 km', temp:'≈ 100,000 °C', orbitR:0, psec:0, phase:0,
     desc:'The blisteringly hot core of the star that shed the Southern Ring Nebula, flooding the shells with ultraviolet light.'},
    {name:'NGC 3132 Companion', type:'Binary companion star · cooler sun', color:'#ffcf9a', glow:'#ffae55', size:24, dia:'≈ 1.0 million km', temp:'≈ 5,500 °C', orbitR:55, psec:340, phase:1.1,
     desc:'A cooler companion star revealed by JWST, partly wrapped in dust and circling the white dwarf.'}
  ],
  planets:[
    {name:'Southern Ring Inner Shell', type:'Bright inner ring', color:'#7fe8d0', dark:'#2e7a70', feature:'ice', orbit:230, r:15, au:0.06, yrs:0.4, spin:0.5, tilt:0.35,
     dia:'≈ 0.4 ly across', period:'—', day:'—', moons:'—', temp:'Hot ionised gas',
     desc:'A bright turquoise ring of gas sculpted by the central star’s winds, glowing with oxygen emission.'},
    {name:'Southern Ring Outer Shell', type:'Layered petal-like shells', color:'#ff9a8a', dark:'#8a3e3a', feature:'venus', orbit:365, r:14, au:0.18, yrs:0.9, spin:0.4, tilt:0.48,
     dia:'≈ 1.5 ly across', period:'—', day:'—', moons:'—', temp:'Cooling gas',
     desc:'A series of nested, translucent shells expelled in pulses, each ring glowing red-orange with ionised hydrogen.'},
    {name:'NGC 3132 Dust Ribbons', type:'Radial dust lanes', color:'#b8a8ff', dark:'#5d4c8c', feature:'neptune', orbit:510, r:11, au:0.3, yrs:1.6, spin:0.4, tilt:0.68,
     dia:'Fine radial spokes', period:'—', day:'—', moons:'—', temp:'Cool molecular dust',
     desc:'Streaks of cool dust radiating outward from the centre like spokes on a wheel — visible in infrared light as red and gold edges.'},
  ]
},
{
  id:'ghostjupiter', name:'Ghost of Jupiter', ly:4800, dir:[0.52,0.68], siteKind:'planetary',
  galAng:4.1, galFrac:0.52, habitable:'Ghost of Jupiter Eye',
  tagline:'NGC 3242 · the Eye Nebula',
  desc:'A planetary nebula 4,800 light-years away in Hydra, called the Ghost of Jupiter for its eerie resemblance to a tiny blue planet. At its heart lies a white dwarf and a bright elliptical bubble ringed by a faint red halo and fast jets.',
  stars:[
    {name:'NGC 3242 White Dwarf', type:'White dwarf · central star', color:'#e6f2ff', glow:'#9fd4ff', size:12, dia:'≈ 10,000 km', temp:'≈ 75,000 °C', orbitR:0, psec:0, phase:0,
     desc:'The hot, exposed core of the nebula’s progenitor star, blazing in ultraviolet light.'}
  ],
  planets:[
    {name:'Ghost of Jupiter Eye', type:'Bright inner bubble', color:'#8fd8e8', dark:'#356f82', feature:'ice', orbit:225, r:15, au:0.05, yrs:0.4, spin:0.5, tilt:0.35,
     dia:'≈ 0.3 ly across', period:'—', day:'—', moons:'—', temp:'Hot glowing gas',
     desc:'A crisp, bluish-green elliptical bubble of ionised gas that looks startlingly like a ghostly eye.'},
    {name:'Ghost of Jupiter Halo', type:'Outer red-glowing halo', color:'#ff9a8a', dark:'#8a3e3a', feature:'venus', orbit:365, r:13, au:0.15, yrs:0.9, spin:0.4, tilt:0.5,
     dia:'≈ 2 ly across', period:'—', day:'—', moons:'—', temp:'Cooling gas',
     desc:'A faint reddish envelope surrounding the blue eye — older gas expelled before the main bubble was blown.'},
    {name:'NGC 3242 Jets', type:'Fast low-ionisation jets', color:'#b8a8ff', dark:'#5d4c8c', feature:'neptune', orbit:505, r:11, au:0.28, yrs:1.6, spin:0.4, tilt:0.68,
     dia:'≈ 0.2 ly jets', period:'—', day:'—', moons:'—', temp:'Fast shock gas',
     desc:'Two narrow jets punching out through the eye along its poles, carving bright knots far beyond the main shell.'},
  ]
},
{
  id:'littledumbbell', name:'Little Dumbbell Nebula', ly:2500, dir:[-0.82,-0.45], siteKind:'planetary',
  galAng:2.4, galFrac:0.38, habitable:'Little Dumbbell Ring',
  tagline:'M76 · a tiny bipolar hourglass in Perseus',
  desc:'A planetary nebula about 2,500 light-years away in Perseus, also catalogued as NGC 650 and NGC 651. Two glowing lobes of gas flank a bright central ring, giving the nebula the shape of a tiny dumbbell.',
  stars:[
    {name:'M76 Central Star', type:'White dwarf · faint central star', color:'#e6f2ff', glow:'#9fd4ff', size:11, dia:'≈ 10,000 km', temp:'≈ 60,000 °C', orbitR:0, psec:0, phase:0,
     desc:'A faint white dwarf at the heart of the Little Dumbbell, the collapsed core of the star that shed the nebula.'}
  ],
  planets:[
    {name:'Little Dumbbell Ring', type:'Bright equatorial ring', color:'#7fe8d0', dark:'#2e7a70', feature:'ice', orbit:225, r:14, au:0.05, yrs:0.4, spin:0.5, tilt:0.35,
     dia:'≈ 0.3 ly across', period:'—', day:'—', moons:'—', temp:'Hot ionised gas',
     desc:'A bright central ring of gas glowing blue-green, seen almost edge-on.'},
    {name:'Little Dumbbell Lobes', type:'Twin bipolar lobes', color:'#ff8aa8', dark:'#7a2e4a', feature:'venus', orbit:365, r:14, au:0.14, yrs:0.9, spin:0.4, tilt:0.5,
     dia:'≈ 1 ly end to end', period:'—', day:'—', moons:'—', temp:'Cooling plasma',
     desc:'Two lobe-shaped clouds extending on either side of the ring, glowing red from hydrogen and blue-green from oxygen.'},
    {name:'Little Dumbbell Halo', type:'Faint outer envelope', color:'#b8c4e0', dark:'#5d6a88', feature:'neptune', orbit:505, r:11, au:0.3, yrs:1.6, spin:0.4, tilt:0.65,
     dia:'≈ 2 ly across', period:'—', day:'—', moons:'—', temp:'Very faint cool gas',
     desc:'A tenuous outer halo of gas expelled long before the bright bipolar lobes, slowly fading into the interstellar dark.'},
  ]
},
{
  id:'boomerang', name:'Boomerang Nebula', ly:5000, dir:[0.42,-0.3], siteKind:'nebula',
  galAng:5.3, galFrac:0.42, habitable:'Boomerang Cold Lobes',
  tagline:'The coldest place in the universe',
  desc:'A pre-planetary nebula 5,000 light-years away in Centaurus and the coldest natural place known: its expanding gas is chilled to about 1 kelvin (−272 °C), just above absolute zero. It is shaped like a two-lobed boomerang by a hidden central star.',
  stars:[
    {name:'Boomerang Central Star', type:'Pre-white-dwarf star · hidden core', color:'#fff0d0', glow:'#ffd9a0', size:14, dia:'Hidden by dust', temp:'≈ 5,000 °C (est.)', orbitR:0, psec:0, phase:0,
     desc:'A dying star still hidden inside a thick cocoon of dust, feeding the fastest-expanding nebular wind known.'}
  ],
  planets:[
    {name:'Boomerang Cold Lobes', type:'Ultra-cold expanding gas lobes', color:'#7fc8ff', dark:'#3a6a94', feature:'ice', orbit:230, r:15, au:0.2, yrs:0.5, spin:0.5, tilt:0.35,
     dia:'≈ 1 ly across', period:'Expanding at 164 km/s', day:'—', moons:'—', temp:'≈ 1 K (−272 °C) — coldest known natural place',
     desc:'Two expanding lobes of gas chilled far below the cosmic microwave background — the coldest natural object ever measured.'},
    {name:'Boomerang Dust Core', type:'Dense central dust cocoon', color:'#8a6a5a', dark:'#3a2a24', feature:'rocky', orbit:365, r:12, au:0.08, yrs:0.9, spin:0.4, tilt:0.5,
     dia:'≈ 0.2 ly across', period:'—', day:'—', moons:'—', temp:'Cold dense dust',
     desc:'A thick shroud of dust hiding the central star and shaping the outflow into its boomerang-like form.'},
    {name:'Boomerang Outer Halo', type:'Faint warm glow', color:'#b8a8ff', dark:'#5d4c8c', feature:'neptune', orbit:505, r:11, au:0.5, yrs:1.6, spin:0.4, tilt:0.68,
     dia:'≈ 2 ly across', period:'—', day:'—', moons:'—', temp:'Cool faint gas',
     desc:'A faint halo of older gas glowing in visible light around the frozen expanding lobes.'},
  ]
},
{
  id:'california', name:'California Nebula', ly:1000, dir:[0.62,0.75], siteKind:'nebula',
  galAng:0.9, galFrac:0.40, habitable:'California Gas Ridge',
  tagline:'NGC 1499 · a glowing red state of ionised hydrogen',
  desc:'A vast emission nebula about 1,000 light-years away in Perseus. Its elongated shape reminded astronomers of the state of California, and its red glow comes from hydrogen ionised by the nearby blue giant star Xi Persei.',
  stars:[
    {name:'Xi Persei', type:'O7.5 III · blue giant', color:'#bcd8ff', glow:'#7fb4ff', size:44, dia:'≈ 15 million km', temp:'≈ 30,000 °C', orbitR:0, psec:0, phase:0,
     desc:'Also known as Menkib, a hot, massive blue giant whose ultraviolet light makes the California Nebula glow.'}
  ],
  planets:[
    {name:'California Gas Ridge', type:'Bright H II emission ridge', color:'#ff8a6b', dark:'#7a3e2e', feature:'venus', orbit:235, r:16, au:0.5, yrs:0.5, spin:0.5, tilt:0.35,
     dia:'≈ 100 ly long', period:'—', day:'—', moons:'—', temp:'≈ 10,000 K ionised gas',
     desc:'A long, dense ridge of gas glowing deep red with hydrogen-alpha emission — the brightest part of the nebula.'},
    {name:'NGC 1499 Filaments', type:'Wispy ionised filaments', color:'#ff9ec4', dark:'#7a3e55', feature:'ice', orbit:365, r:13, au:1.0, yrs:1.0, spin:0.4, tilt:0.5,
     dia:'≈ 100 ly span', period:'—', day:'—', moons:'—', temp:'Hot ionised gas',
     desc:'Delicate threads and waves of glowing gas stretching along the nebula, shaped by stellar winds and magnetic fields.'},
    {name:'Perseus Dust Lane', type:'Dark molecular cloud', color:'#6a5a6a', dark:'#2a222a', feature:'rocky', orbit:505, r:11, au:1.5, yrs:1.8, spin:0.4, tilt:0.65,
     dia:'Dense cold dust', period:'—', day:'—', moons:'—', temp:'Cold molecular gas',
     desc:'A dark band of cool dust silhouetted against the glowing gas — a stellar nursery still waiting to collapse into new suns.'},
  ]
},
{
  id:'bubble', name:'Bubble Nebula', ly:11000, dir:[0.08,0.88], siteKind:'nebula',
  galAng:3.9, galFrac:0.66, habitable:'Bubble Shell',
  tagline:'NGC 7635 · a cosmic bubble blown by a stellar wind',
  desc:'A glowing nebula roughly 11,000 light-years away in Cassiopeia. A massive young star called BD+60 2522 blows a fierce wind at 2,000 km/s, inflating a near-perfect bubble of gas more than 7 light-years across.',
  stars:[
    {name:'BD+60 2522', type:'O6.5 III · massive blue star', color:'#cfe0ff', glow:'#8fb8ff', size:46, dia:'≈ 12 million km', temp:'≈ 35,000 °C', orbitR:0, psec:0, phase:0,
     desc:'A massive, extremely luminous O-type star roughly 44 times the Sun’s mass, driving the nebula’s expanding bubble with its intense wind.'}
  ],
  planets:[
    {name:'Bubble Shell', type:'Thin glowing outer shell', color:'#7fd8e8', dark:'#2e6a7a', feature:'ice', orbit:230, r:16, au:0.4, yrs:0.5, spin:0.5, tilt:0.35,
     dia:'≈ 7 ly across', period:'Expanding at 2,000 km/s winds', day:'—', moons:'—', temp:'Hot ionised gas',
     desc:'A thin, nearly spherical shell of swept-up gas glowing blue-green, the outer edge of the stellar wind bubble.'},
    {name:'Bubble Inner Cavity', type:'Hot low-density cavity', color:'#ffb36b', dark:'#8a5a2e', feature:'venus', orbit:365, r:12, au:0.7, yrs:0.9, spin:0.4, tilt:0.5,
     dia:'≈ 4 ly across', period:'—', day:'—', moons:'—', temp:'Hot low-density plasma',
     desc:'The hollow interior blown clear by the central star’s wind, glowing faintly with ionised gas.'},
    {name:'Bubble Bow Shock', type:'Shock-heated gas ridge', color:'#ff8a8a', dark:'#7a2e2e', feature:'mars', orbit:505, r:11, au:1.0, yrs:1.6, spin:0.4, tilt:0.65,
     dia:'Bright compression arc', period:'—', day:'—', moons:'—', temp:'Shock-heated gas',
     desc:'The bright curved rim where the expanding bubble slams into denser surrounding molecular clouds.'},
  ]
},
{
  id:'m87', name:'M87 (Virgo A)', ly:53000000, dir:[-0.92,0.28], siteKind:'galaxy', elliptical:true,
  galAng:2.95, galFrac:0.90, habitable:'M87 Globular Cluster Swarm',
  tagline:'Virgo A · giant elliptical galaxy with the first black hole ever imaged',
  desc:'A colossal elliptical galaxy 53 million light-years away, dominating the heart of the Virgo Cluster. At its core sits M87*, a supermassive black hole of 6.5 billion solar masses — the first black hole ever photographed — blasting a relativistic jet thousands of light-years into space.',
  stars:[
    {name:'M87*', type:'Supermassive black hole · 6.5B M☉', color:'#ffd9a0', glow:'#ff9a3d', size:24, dia:'Event horizon ≈ 57 billion km across', temp:'Accretion disk: billions of °C', orbitR:0, psec:0, phase:0, blackHole:true,
     desc:'The supermassive black hole at the heart of M87, weighing 6.5 billion Suns. Its shadow was captured by the Event Horizon Telescope in 2019.'}
  ],
  planets:[
    {name:'M87* Event Horizon', type:'Black hole shadow & accretion disk', color:'#ffb36b', dark:'#8a4c1c', feature:'venus', orbit:230, r:14, au:5000, yrs:40, spin:0.4, tilt:0.32,
     dia:'≈ 57 billion km across', period:'—', day:'—', moons:'—', temp:'Relativistic plasma',
     desc:'The dark shadow of M87* surrounded by a blazing orange ring of infalling gas, heated to billions of degrees.'},
    {name:'M87 Relativistic Jet', type:'Polar plasma jet · near light speed', color:'#bcd8ff', dark:'#546a94', feature:'ice', orbit:380, r:14, au:40000, yrs:300, spin:0.4, tilt:0.55,
     dia:'≈ 5,000 ly long', period:'—', day:'—', moons:'—', temp:'Particle jet at near light speed',
     desc:'A narrow beam of plasma blasted from the black hole’s polar region, reaching thousands of light-years into the Virgo Cluster and glowing blue in X-rays.'},
    {name:'M87 Globular Cluster Swarm', type:'Rich globular cluster system', color:'#ffe3ae', dark:'#9a7a45', feature:'neptune', orbit:540, r:12, au:60000, yrs:600, spin:0.4, tilt:0.65,
     dia:'≈ 12,000 star clusters', period:'—', day:'—', moons:'—', temp:'Ancient starlight',
     desc:'One of the largest known families of globular clusters — over 12,000 tightly bound swarms of ancient stars orbiting the giant galaxy.'},
  ]
},
{
  id:'cenA', name:"Centaurus A (NGC 5128)", ly:13000000, dir:[-0.35, -0.9], siteKind:'galaxy',
  elliptical:true, dustLane:true,
  galAng:3.65, galFrac:0.88, habitable:"Cen A* Event Horizon",
  tagline:"Virgo’s violent neighbour · dust lane & relativistic jets",
  desc:"A colossal lenticular galaxy 13 million light-years away in Centaurus, and the nearest active galaxy to Earth. A dark dust lane slices across its glowing ellipsoid while a supermassive black hole at the core fires a jet of plasma thousands of light-years into space.",
  stars:[
    {name:"Cen A*", type:"Supermassive black hole · ≈55M M☉", color:'#ffd9a0', glow:'#ff9a3d', size:22, dia:"Event horizon ≈ 330 million km across", temp:"Accretion flow: millions of °C", orbitR:0, psec:0, phase:0, blackHole:true,
     desc:"The active heart of Centaurus A, a black hole about 55 million times the Sun’s mass, accelerating particles to near light speed."}
  ],
  planets:[
    {name:"Cen A* Event Horizon", type:"Black hole shadow & accretion flow", color:'#ffb36b', dark:'#8a4c1c', feature:'venus', orbit:230, r:14, au:4000, yrs:30, spin:0.4, tilt:0.32,
     dia:"≈ 330 million km across", period:"—", day:"—", moons:"—", temp:"Relativistic plasma",
     desc:"The dark shadow of the central black hole, ringed by a hot, turbulent accretion flow."},
    {name:"Centaurus A Jet", type:"Polar plasma jet · near light speed", color:'#bcd8ff', dark:'#546a94', feature:'ice', orbit:380, r:14, au:40000, yrs:300, spin:0.4, tilt:0.56,
     dia:"≈ 5,000 ly long", period:"—", day:"—", moons:"—", temp:"Particle jet at near light speed",
     desc:"A brilliant beam of plasma launched from the black hole’s poles, visible across X-rays and radio waves."},
    {name:"Centaurus A Dust Lane", type:"Dark band of dust & cold gas", color:'#8a6a5a', dark:'#2a1a14', feature:'rocky', orbit:540, r:12, au:60000, yrs:600, spin:0.4, tilt:0.68,
     dia:"≈ 30,000 ly long", period:"—", day:"—", moons:"—", temp:"Cold molecular dust",
     desc:"A thick warped band of dust across the galaxy — the wreckage of a smaller spiral galaxy Centaurus A swallowed long ago."}
  ]
},
{
  id:'hoags', name:"Hoag's Object", ly:600000000, dir:[0.7, -0.6], siteKind:'galaxy',
  ringGalaxy:"hoag",
  galAng:5.75, galFrac:0.95, habitable:"Hoag's Blue Ring",
  tagline:"A nearly perfect ring of young stars around an ancient core",
  desc:"A rare ring galaxy about 600 million light-years away in Serpens. A smooth, yellow core of ancient stars sits inside a nearly perfect blue ring of young stars, with a vast dark gap between them — the result of a long-ago collision or gravitational resonance.",
  stars:[
    {name:"Hoag's Core", type:"Ancient stellar core · yellow old stars", color:'#ffd98a', glow:'#ffb84d', size:26, dia:"≈ 20,000 ly across", temp:"Billions of years old", orbitR:0, psec:0, phase:0,
     desc:"The galaxy’s old, yellow heart, made of stars that formed long before the blue ring around it."}
  ],
  planets:[
    {name:"Hoag's Core Light", type:"Old yellow stellar population", color:'#ffe3ae', dark:'#9a7a45', feature:'neptune', orbit:230, r:14, au:20000, yrs:200, spin:0.4, tilt:0.32,
     dia:"≈ 20,000 ly across", period:"—", day:"—", moons:"—", temp:"Ancient starlight",
     desc:"The smooth, golden core of Hoag’s Object — a relic population of old stars."},
    {name:"Hoag's Blue Ring", type:"Ring of young blue stars", color:'#bcd4ff', dark:'#546a94', feature:'ice', orbit:380, r:15, au:50000, yrs:500, spin:0.4, tilt:0.55,
     dia:"≈ 100,000 ly across", period:"—", day:"—", moons:"—", temp:"Hot young stars",
     desc:"A near-perfect ring of bright blue stars, bursting with new star formation."},
    {name:"Hoag's Empty Gap", type:"Dark gap between core and ring", color:'#6a5a6a', dark:'#2a222a', feature:'rocky', orbit:540, r:11, au:30000, yrs:300, spin:0.4, tilt:0.68,
     dia:"≈ 30,000 ly wide", period:"—", day:"—", moons:"—", temp:"Dark space",
     desc:"The strange, star-poor gap that separates the old core from the young ring."}
  ]
},
{
  id:'cartwheel', name:"Cartwheel Galaxy", ly:500000000, dir:[-0.8, -0.45], siteKind:'galaxy',
  ringGalaxy:"cartwheel",
  galAng:5.05, galFrac:0.98, habitable:"Cartwheel Outer Ring",
  tagline:"A cosmic bullseye forged by a head-on collision",
  desc:"A spectacular ring galaxy about 500 million light-years away in Sculptor. A smaller galaxy punched straight through its centre hundreds of millions of years ago, launching a wave of star formation that spread outward as a brilliant blue ring.",
  stars:[
    {name:"Cartwheel Core", type:"Collisional galaxy core", color:'#ffe3ae', glow:'#ffb84d', size:25, dia:"≈ 15,000 ly across", temp:"Ancient starlight", orbitR:0, psec:0, phase:0,
     desc:"The compact leftover core of the galaxy that was struck by an intruder long ago."}
  ],
  planets:[
    {name:"Cartwheel Core Remnant", type:"Compact old stellar core", color:'#ffe3ae', dark:'#9a7a45', feature:'neptune', orbit:230, r:14, au:15000, yrs:150, spin:0.4, tilt:0.32,
     dia:"≈ 15,000 ly across", period:"—", day:"—", moons:"—", temp:"Ancient starlight",
     desc:"The dense, yellow core left behind after the collision."},
    {name:"Cartwheel Outer Ring", type:"Bright ring of newborn stars", color:'#bcd4ff', dark:'#546a94', feature:'ice', orbit:380, r:15, au:70000, yrs:700, spin:0.4, tilt:0.54,
     dia:"≈ 150,000 ly across", period:"—", day:"—", moons:"—", temp:"Young blue stars",
     desc:"A vast expanding ring of hot young stars and glowing gas, still racing outward from the impact."},
    {name:"Cartwheel Spokes", type:"Radial dust & star lanes", color:'#ffb36b', dark:'#8a4c1c', feature:'venus', orbit:540, r:12, au:40000, yrs:400, spin:0.4, tilt:0.66,
     dia:"Spokes across the ring", period:"—", day:"—", moons:"—", temp:"Dust and young stars",
     desc:"Dark spokes of dust and star-forming lanes connecting the core to the outer ring."}
  ]
},
{
  id:'bodes', name:"Bode's Galaxy (M81)", ly:11800000, dir:[0.9, 0.2], siteKind:'galaxy',
  dustLane:true,
  galAng:1.18, galFrac:0.98, habitable:"M81 Spiral Arms",
  tagline:"Grand-design spiral · the brighter twin of the M81 group",
  desc:"A grand-design spiral galaxy 11.8 million light-years away in Ursa Major. Its sweeping arms, glowing core and pink star-forming knots make it one of the brightest galaxies in Earth’s sky, and it is gravitationally entangled with the Cigar Galaxy.",
  stars:[
    {name:"M81 Core", type:"Galactic core · old yellow stars", color:'#ffe3ae', glow:'#ffb84d', size:25, dia:"≈ 10,000 ly across", temp:"Ancient starlight", orbitR:0, psec:0, phase:0,
     desc:"The bright, compact nucleus of M81, packed with old stars and a central supermassive black hole."}
  ],
  planets:[
    {name:"M81 Core", type:"Old yellow stellar nucleus", color:'#ffe3ae', dark:'#9a7a45', feature:'neptune', orbit:230, r:14, au:10000, yrs:100, spin:0.4, tilt:0.32,
     dia:"≈ 10,000 ly across", period:"—", day:"—", moons:"—", temp:"Ancient starlight",
     desc:"A brilliant golden nucleus surrounded by tightly wound spiral arms."},
    {name:"M81 Spiral Arms", type:"Grand-design spiral arms", color:'#bcd4ff', dark:'#546a94', feature:'ice', orbit:380, r:15, au:50000, yrs:500, spin:0.4, tilt:0.55,
     dia:"≈ 90,000 ly across", period:"—", day:"—", moons:"—", temp:"Young blue stars",
     desc:"Two sweeping arms of blue young stars and dark dust, wound tightly around the core."},
    {name:"M81 H II Regions", type:"Pink star-forming knots", color:'#ff9ec4', dark:'#7a3e55', feature:'venus', orbit:540, r:12, au:30000, yrs:300, spin:0.4, tilt:0.68,
     dia:"Thousands of nebulae", period:"—", day:"—", moons:"—", temp:"Glowing hydrogen gas",
     desc:"Bright pink clouds of ionised hydrogen where new stars are being born along the arms."}
  ]
},
{
  id:'sculptor', name:"Sculptor Galaxy (NGC 253)", ly:11400000, dir:[-0.15, -0.98], siteKind:'galaxy',
  dustLane:true,
  galAng:2.05, galFrac:0.93, habitable:"Sculptor Starburst Disk",
  tagline:"A dusty starburst galaxy · a factory of new suns",
  desc:"A bright starburst spiral about 11.4 million light-years away in Sculptor. Thick dust lanes obscure its core, where stars are forming hundreds of times faster than in the Milky Way, powered by a burst of gas funneled inward.",
  stars:[
    {name:"NGC 253 Core", type:"Starburst galaxy core", color:'#ffd9a0', glow:'#ff9a3d', size:24, dia:"≈ 8,000 ly across", temp:"Hot young stars & dust", orbitR:0, psec:0, phase:0,
     desc:"A hidden, dust-shrouded nucleus blazing with the light of millions of newborn stars."}
  ],
  planets:[
    {name:"Sculptor Galaxy Core", type:"Dust-shrouded starburst nucleus", color:'#ffe3ae', dark:'#9a7a45', feature:'neptune', orbit:230, r:14, au:8000, yrs:80, spin:0.4, tilt:0.32,
     dia:"≈ 8,000 ly across", period:"—", day:"—", moons:"—", temp:"Intense starburst",
     desc:"A compact nucleus hidden behind dust but blazing in infrared light."},
    {name:"Sculptor Starburst Disk", type:"Frantic star-forming disk", color:'#ffb36b', dark:'#8a4c1c', feature:'venus', orbit:380, r:15, au:50000, yrs:500, spin:0.4, tilt:0.55,
     dia:"≈ 70,000 ly across", period:"—", day:"—", moons:"—", temp:"Newborn stars & hot gas",
     desc:"A wide disk forming stars at a prodigious rate, lighting up the galaxy from within."},
    {name:"Sculptor Dust Lanes", type:"Dark dust filaments", color:'#8a6a5a', dark:'#2a1a14', feature:'rocky', orbit:540, r:12, au:30000, yrs:300, spin:0.4, tilt:0.68,
     dia:"Filaments across the disk", period:"—", day:"—", moons:"—", temp:"Cold molecular dust",
     desc:"Veins of dust so thick they hide the galaxy’s heart in visible light."}
  ]
},
{
  id:'blackeye', name:"Black Eye Galaxy (M64)", ly:17000000, dir:[0.3, 0.82], siteKind:'galaxy',
  dustLane:true,
  galAng:4.35, galFrac:0.96, habitable:"M64 Dark Dust Band",
  tagline:"A dark dust band around a bright core · two disks spinning opposite ways",
  desc:"A striking spiral galaxy 17 million light-years away in Coma Berenices, named for the dark lane of dust across its bright nucleus. Its inner and outer disks rotate in opposite directions — probably the aftermath of a merger.",
  stars:[
    {name:"M64 Core", type:"Galaxy core · old stars", color:'#ffe3ae', glow:'#ffb84d', size:24, dia:"≈ 10,000 ly across", temp:"Ancient starlight", orbitR:0, psec:0, phase:0,
     desc:"The bright nucleus of the Black Eye Galaxy, partly hidden behind its famous dust band."}
  ],
  planets:[
    {name:"M64 Core", type:"Bright old stellar nucleus", color:'#ffe3ae', dark:'#9a7a45', feature:'neptune', orbit:230, r:14, au:10000, yrs:100, spin:0.4, tilt:0.32,
     dia:"≈ 10,000 ly across", period:"—", day:"—", moons:"—", temp:"Ancient starlight",
     desc:"A luminous core peeking out from behind the dark dust lane."},
    {name:"M64 Dark Dust Band", type:"Dark lane across the core", color:'#6a5a6a', dark:'#2a222a', feature:'rocky', orbit:380, r:15, au:20000, yrs:200, spin:0.4, tilt:0.55,
     dia:"≈ 20,000 ly long", period:"—", day:"—", moons:"—", temp:"Cold dust",
     desc:"A dramatic band of dust that gives the galaxy its black-eye appearance."},
    {name:"M64 Counter-Rotating Disk", type:"Outer disk spinning backwards", color:'#bcd4ff', dark:'#546a94', feature:'ice', orbit:540, r:12, au:50000, yrs:500, spin:0.4, tilt:0.68,
     dia:"≈ 50,000 ly across", period:"—", day:"—", moons:"—", temp:"Young blue stars",
     desc:"A vast outer disk rotating opposite to the gas inside it — the fingerprint of a galactic merger."}
  ]
},
{
  id:'trifid', name:"Trifid Nebula (M20)", ly:4100, dir:[0.75, 0.5], siteKind:'nebula',
  galAng:0.72, galFrac:0.58, habitable:"Trifid Emission Lobes",
  tagline:"Three-lobed nursery · red emission, blue reflection & dark dust",
  desc:"A complex star-forming region 4,100 light-years away in Sagittarius. A pink emission nebula, a blue reflection nebula and dark lanes of dust divide the cloud into three lobes, while a hot young central star carves a cavity through it.",
  stars:[
    {name:"HD 164492", type:"O-type star · ionising the nebula", color:'#dfeaff', glow:'#9fc4ff', size:30, dia:"≈ 6 million km", temp:"≈ 30,000 °C", orbitR:0, psec:0, phase:0,
     desc:"A hot, massive multiple star whose ultraviolet light makes the Trifid’s hydrogen glow."}
  ],
  planets:[
    {name:"Trifid Emission Lobes", type:"Pink hydrogen emission clouds", color:'#ff8aa8', dark:'#7a2e4a', feature:'venus', orbit:235, r:16, au:1.0, yrs:0.5, spin:0.5, tilt:0.35,
     dia:"≈ 20 ly across", period:"—", day:"—", moons:"—", temp:"≈ 10,000 K ionised gas",
     desc:"Glowing red-pink lobes of hydrogen, ionised by the embedded young stars."},
    {name:"Trifid Reflection Nebula", type:"Blue starlight-scattered dust", color:'#8fb8e8', dark:'#476b8a', feature:'ice', orbit:365, r:13, au:2.0, yrs:1.0, spin:0.4, tilt:0.5,
     dia:"≈ 5 ly across", period:"—", day:"—", moons:"—", temp:"Starlit dust",
     desc:"A blue haze of dust reflecting the light of nearby young stars."},
    {name:"Trifid Dark Lanes", type:"Dark dust dividing the nebula", color:'#5a4a4a', dark:'#221a1a', feature:'rocky', orbit:505, r:11, au:3.0, yrs:1.6, spin:0.4, tilt:0.68,
     dia:"Three dark lanes", period:"—", day:"—", moons:"—", temp:"Cold molecular dust",
     desc:"Dense dust lanes that split the glowing cloud into its three famous lobes."}
  ]
},
{
  id:'swanneb', name:"Omega Nebula (M17)", ly:5500, dir:[0.35, 0.88], siteKind:'nebula',
  galAng:0.48, galFrac:0.63, habitable:"Swan Nebula Body",
  tagline:"The Swan Nebula · one of the Milky Way’s brightest stellar nurseries",
  desc:"A brilliant star-forming region 5,500 light-years away in Sagittarius, also called the Swan or Horseshoe Nebula. A glowing bar of gas curls into a swan-like shape around a young cluster of massive stars hidden within the cloud.",
  stars:[
    {name:"NGC 6618 Cluster", type:"Young open cluster · 35 hot stars", color:'#dfeaff', glow:'#8fb8ff', size:29, dia:"≈ 15 ly across", temp:"≈ 30,000 °C (hottest members)", orbitR:0, psec:0, phase:0,
     desc:"A hidden cluster of young, massive stars whose radiation lights up the Omega Nebula."}
  ],
  planets:[
    {name:"Swan Nebula Body", type:"Bright bar of glowing gas", color:'#ff8a6b', dark:'#7a3e2e', feature:'venus', orbit:235, r:16, au:10, yrs:1.0, spin:0.5, tilt:0.35,
     dia:"≈ 15 ly across", period:"—", day:"—", moons:"—", temp:"≈ 10,000 K ionised gas",
     desc:"The brilliant central bar of the nebula, glowing red with hydrogen emission."},
    {name:"Swan Nebula Hook", type:"Curved northern arm", color:'#ffb36b', dark:'#8a5a2e', feature:'ice', orbit:365, r:13, au:15, yrs:1.4, spin:0.4, tilt:0.5,
     dia:"≈ 10 ly long", period:"—", day:"—", moons:"—", temp:"Ionised gas",
     desc:"The curved “neck” of the Swan, wrapping around the central star cluster."},
    {name:"M17 Star-Forming Core", type:"Embedded protostars & pillars", color:'#ff9ec4', dark:'#7a3e55', feature:'venus', orbit:505, r:11, au:8, yrs:0.8, spin:0.4, tilt:0.68,
     dia:"Dense molecular core", period:"—", day:"—", moons:"—", temp:"Hot young stars",
     desc:"A dense, dusty core where protostars are still forming inside the glowing cloud."}
  ]
},
{
  id:'flame', name:"Flame Nebula (NGC 2024)", ly:1400, dir:[-0.62, 0.72], siteKind:'nebula',
  galAng:6.0, galFrac:0.49, habitable:"Flame Nebula Glow",
  tagline:"A glowing orange flame beside Alnitak",
  desc:"An emission nebula about 1,400 light-years away in Orion, glowing orange-red beside the bright blue supergiant Alnitak. Dark dust lanes thread through it, and a hidden cluster of young stars lights the cloud from within.",
  stars:[
    {name:"Alnitak", type:"O9.7 Iab · blue supergiant", color:'#cfe0ff', glow:'#8fb8ff', size:42, dia:"≈ 20 million km", temp:"≈ 29,000 °C", orbitR:0, psec:0, phase:0,
     desc:"The eastern star of Orion’s Belt, a hot blue supergiant whose ultraviolet light helps energise the Flame Nebula."}
  ],
  planets:[
    {name:"Flame Nebula Glow", type:"Orange-red emission cloud", color:'#ff9a5a', dark:'#8a4a2e', feature:'venus', orbit:235, r:16, au:5, yrs:0.5, spin:0.5, tilt:0.35,
     dia:"≈ 30 ly across", period:"—", day:"—", moons:"—", temp:"Ionised hydrogen",
     desc:"A warm orange glow of ionised gas, flickering like a cosmic flame."},
    {name:"Alnitak’s Shadow", type:"Dark dust silhouette", color:'#6a5a5a', dark:'#2a2222', feature:'rocky', orbit:365, r:13, au:6, yrs:0.8, spin:0.4, tilt:0.5,
     dia:"Dark dust lanes", period:"—", day:"—", moons:"—", temp:"Cold dust",
     desc:"A dark curtain of dust thrown into silhouette by the brilliant star beside it."},
    {name:"NGC 2024 Filaments", type:"Young stellar filaments", color:'#ff8aa8', dark:'#7a2e4a', feature:'ice', orbit:505, r:11, au:4, yrs:0.4, spin:0.4, tilt:0.68,
     dia:"Filamentary nursery", period:"—", day:"—", moons:"—", temp:"Embedded young stars",
     desc:"Threads of gas and newborn stars hidden inside the glowing flame."}
  ]
},
{
  id:'iris', name:"Iris Nebula (NGC 7023)", ly:1300, dir:[-0.9, -0.2], siteKind:'nebula',
  galAng:1.72, galFrac:0.45, habitable:"Iris Blue Reflection Cloud",
  tagline:"A blue iris of dust lit by a young star",
  desc:"A reflection nebula about 1,300 light-years away in Cepheus. A young, hot star called HD 200775 illuminates a flower-shaped cloud of dust, painting it deep blue, while dark filaments frame the glowing petals.",
  stars:[
    {name:"HD 200775", type:"Young B-type star", color:'#cfe0ff', glow:'#8fb8ff', size:36, dia:"≈ 4 million km", temp:"≈ 17,000 °C", orbitR:0, psec:0, phase:0,
     desc:"A young, hot star still embedded in the cloud that formed it, lighting the Iris Nebula from inside."}
  ],
  planets:[
    {name:"Iris Blue Reflection Cloud", type:"Blue starlit dust petals", color:'#8fb8e8', dark:'#476b8a', feature:'ice', orbit:235, r:16, au:2, yrs:0.5, spin:0.5, tilt:0.35,
     dia:"≈ 6 ly across", period:"—", day:"—", moons:"—", temp:"Starlit dust",
     desc:"A flower-shaped cloud of dust reflecting the blue light of HD 200775."},
    {name:"Iris Dark Dust Filaments", type:"Dark filaments framing the petals", color:'#5a4a5a', dark:'#221a22', feature:'rocky', orbit:365, r:13, au:3, yrs:0.8, spin:0.4, tilt:0.5,
     dia:"≈ 4 ly long", period:"—", day:"—", moons:"—", temp:"Cold dust",
     desc:"Wispy dark strands of dust that outline the nebula’s glowing petals."},
    {name:"Iris Central Cavity", type:"Hollowed-out inner cloud", color:'#bcd8e8', dark:'#546a7a', feature:'venus', orbit:505, r:11, au:1, yrs:0.3, spin:0.4, tilt:0.68,
     dia:"≈ 1 ly across", period:"—", day:"—", moons:"—", temp:"Hot ionised gas",
     desc:"A cavity carved out of the cloud by the young star’s wind and radiation."}
  ]
},
{
  id:'pelican', name:"Pelican Nebula (IC 5070)", ly:1800, dir:[0.62, 0.22], siteKind:'nebula',
  galAng:0.02, galFrac:0.55, habitable:"Pelican Nebula Body",
  tagline:"A stellar nursery shaped like a pelican, beside the North America Nebula",
  desc:"A large emission nebula about 1,800 light-years away in Cygnus, separated from the North America Nebula by a dark dust lane. Its glowing gas and dark silhouettes form the shape of a pelican, with a long neck stretching across the sky.",
  stars:[
    {name:"Pelican Ionising Star", type:"Hot young star · embedded in the nebula", color:'#dfeaff', glow:'#8fb8ff', size:28, dia:"≈ 5 million km", temp:"≈ 25,000 °C", orbitR:0, psec:0, phase:0,
     desc:"A hot young star whose radiation lights the Pelican’s glowing gas."}
  ],
  planets:[
    {name:"Pelican Nebula Body", type:"Broad glowing emission cloud", color:'#ff8a8a', dark:'#7a3e3e', feature:'venus', orbit:235, r:16, au:10, yrs:1.0, spin:0.5, tilt:0.35,
     dia:"≈ 30 ly across", period:"—", day:"—", moons:"—", temp:"Ionised hydrogen",
     desc:"A broad red cloud of hydrogen, shaped by winds and radiation."},
    {name:"Pelican Long Neck", type:"Curved dark dust silhouette", color:'#6a5a5a', dark:'#2a2222', feature:'rocky', orbit:365, r:13, au:15, yrs:1.4, spin:0.4, tilt:0.5,
     dia:"≈ 20 ly long", period:"—", day:"—", moons:"—", temp:"Cold dust",
     desc:"A long neck of dark dust outlined by glowing gas — the pelican’s most recognizable feature."},
    {name:"Pelican Dark Dust Lane", type:"Dust lane dividing the nebulae", color:'#5a4a4a', dark:'#221a1a', feature:'ice', orbit:505, r:11, au:20, yrs:1.8, spin:0.4, tilt:0.68,
     dia:"Molecular cloud", period:"—", day:"—", moons:"—", temp:"Cold molecular gas",
     desc:"The dark channel that separates the Pelican from its larger neighbour, the North America Nebula."}
  ]
},
{
  id:'wizard', name:"Wizard Nebula (NGC 7380)", ly:7200, dir:[-0.25, -0.85], siteKind:'nebula',
  galAng:4.62, galFrac:0.64, habitable:"Wizard Nebula Cloak",
  tagline:"A sorcerer-shaped cloud around a young star cluster",
  desc:"An emission nebula about 7,200 light-years away in Cepheus, wrapped around the young open cluster NGC 7380. Its glowing gas and dark dust form a wizard-like silhouette, with a hot binary star providing the illumination.",
  stars:[
    {name:"DH Cephei", type:"Massive O-type binary · cluster core", color:'#dfeaff', glow:'#8fb8ff', size:34, dia:"≈ 12 million km", temp:"≈ 35,000 °C", orbitR:0, psec:0, phase:0,
     desc:"A massive double star at the heart of NGC 7380, blasting ultraviolet light through the surrounding cloud."}
  ],
  planets:[
    {name:"Wizard Nebula Cloak", type:"Teal & pink glowing gas", color:'#7fe8d0', dark:'#2e7a70', feature:'ice', orbit:235, r:16, au:10, yrs:1.0, spin:0.5, tilt:0.35,
     dia:"≈ 25 ly across", period:"—", day:"—", moons:"—", temp:"Ionised gas",
     desc:"A swirling cloak of glowing gas, coloured by ionised oxygen and hydrogen."},
    {name:"Wizard Central Cavity", type:"Wind-blown hollow", color:'#ffb36b', dark:'#8a5a2e', feature:'venus', orbit:365, r:13, au:15, yrs:1.4, spin:0.4, tilt:0.5,
     dia:"≈ 8 ly across", period:"—", day:"—", moons:"—", temp:"Hot plasma",
     desc:"A cavity blown clear by the winds of the young cluster stars."},
    {name:"NGC 7380 Cluster", type:"Young open star cluster", color:'#bcd4ff', dark:'#546a94', feature:'neptune', orbit:505, r:11, au:12, yrs:1.2, spin:0.4, tilt:0.68,
     dia:"≈ 20 ly across", period:"—", day:"—", moons:"—", temp:"Young hot stars",
     desc:"A cluster of young stars still wrapped in the nebula that gave them birth."}
  ]
},
{
  id:'m13', name:"Hercules Cluster (M13)", ly:22200, dir:[0.9, -0.1], siteKind:'cluster',
  galAng:2.18, galFrac:0.3, habitable:"M13 Central Cusp",
  tagline:"The Great Globular Cluster · 300,000 ancient suns",
  desc:"The brightest globular cluster in the northern sky, about 22,200 light-years away in Hercules. Around 300,000 old stars are packed into a ball 145 light-years across; in 1974 the Arecibo radio telescope beamed a message toward it.",
  stars:[
    {name:"M13 Core", type:"Globular cluster core · 300,000 stars", color:'#ffd9a0', glow:'#ffbe55', size:34, dia:"Core ≈ 0.5 ly of stars", temp:"Mixed ancient suns", orbitR:0, psec:0, phase:0,
     desc:"The blazing heart of M13, where stars are packed hundreds of times more densely than in the Sun’s neighbourhood."},
    {name:"M13 Red Giant", type:"Ancient red giant member", color:'#ffb36b', glow:'#ff9a3d', size:13, dia:"≈ 100 million km", temp:"≈ 3,500 °C", orbitR:190, psec:1500, phase:1.3,
     desc:"A swollen old red giant near the end of its life, one of many in the cluster."}
  ],
  planets:[
    {name:"M13 Central Cusp", type:"Densest star field", color:'#ffe3ae', dark:'#9a7a45', feature:'neptune', orbit:230, r:14, au:0.005, yrs:0.4, spin:0.4, tilt:0.32,
     dia:"Stars a light-week apart", period:"—", day:"—", moons:"—", temp:"Ancient starlight",
     desc:"The crowded centre of M13, where the combined light of 300,000 suns blurs into one golden glow."},
    {name:"M13 Blue Stragglers", type:"Young-looking blue stars", color:'#bcd4ff', dark:'#546a94', feature:'ice', orbit:380, r:13, au:0.008, yrs:0.8, spin:0.4, tilt:0.55,
     dia:"Blue straggler population", period:"—", day:"—", moons:"—", temp:"Hot blue stars",
     desc:"Stars that appear younger than the cluster itself — likely the products of stellar collisions and mergers."},
    {name:"M13 Tidal Halo", type:"Outer halo & tidal tails", color:'#b8c4d8', dark:'#68788f', feature:'rocky', orbit:540, r:11, au:0.012, yrs:1.2, spin:0.4, tilt:0.68,
     dia:"Stars streaming outward", period:"—", day:"—", moons:"—", temp:"Old halo stars",
     desc:"A sparse outer halo of stars slowly being stripped away by the Milky Way’s gravity."}
  ]
},
{
  id:'doublecl', name:"Double Cluster", ly:7500, dir:[0.35, -0.75], siteKind:'cluster',
  galAng:1.95, galFrac:0.43, habitable:"h Persei Star Swarm",
  tagline:"Twin open clusters · h and χ Persei",
  desc:"Two brilliant open clusters about 7,500 light-years away in Perseus, visible to the naked eye as a single fuzzy patch. h Persei and χ Persei are both young, hot clusters born together and still sweeping through the Perseus OB1 association.",
  stars:[
    {name:"h Persei Core", type:"Young open cluster · NGC 869", color:'#dfeaff', glow:'#9fc4ff', size:28, dia:"≈ 15 ly across", temp:"≈ 12 million years old", orbitR:0, psec:0, phase:0,
     desc:"The denser of the twin clusters, packed with hot blue stars and a few red supergiants."},
    {name:"Chi Persei Core", type:"Young open cluster · NGC 884", color:'#d3e4ff', glow:'#8fb8ff', size:26, dia:"≈ 15 ly across", temp:"≈ 14 million years old", orbitR:200, psec:1800, phase:1.2,
     desc:"The second twin, a similarly young cluster drifting alongside h Persei."}
  ],
  planets:[
    {name:"h Persei Star Swarm", type:"Dense young cluster core", color:'#bcd4ff', dark:'#546a94', feature:'ice', orbit:230, r:14, au:0.008, yrs:0.4, spin:0.4, tilt:0.32,
     dia:"Thousands of hot stars", period:"—", day:"—", moons:"—", temp:"Young blue stars",
     desc:"The brilliant core of h Persei, full of freshly formed blue stars."},
    {name:"Chi Persei Star Swarm", type:"Twin cluster core", color:'#cfe0ff', dark:'#5d6f88', feature:'ice', orbit:380, r:13, au:0.012, yrs:0.8, spin:0.4, tilt:0.55,
     dia:"Thousands of hot stars", period:"—", day:"—", moons:"—", temp:"Young blue stars",
     desc:"χ Persei’s own swarm of young stars, glowing through the Milky Way’s dust."},
    {name:"Inter-Cluster Bridge", type:"Faint stellar bridge", color:'#b8c4d8', dark:'#68788f', feature:'rocky', orbit:540, r:11, au:0.02, yrs:1.2, spin:0.4, tilt:0.68,
     dia:"≈ 100 ly span", period:"—", day:"—", moons:"—", temp:"Sparse stellar bridge",
     desc:"A faint scattering of stars between the twins — evidence that they were born from the same cloud."}
  ]
},
{
  id:'geminga', name:"Geminga Pulsar", ly:815, dir:[-0.72, 0.48], siteKind:'pulsar',
  galAng:1.12, galFrac:0.36, habitable:"Geminga Pulsar Wind Nebula",
  tagline:"The Geminga pulsar · a nearby neutron star with a gamma-ray trail",
  desc:"A neutron star only about 815 light-years away in Gemini and one of the closest known pulsars. Geminga spins once every 237 milliseconds, sweeping the sky with gamma rays and leaving a long comet-like trail as it races through interstellar space.",
  stars:[
    {name:"Geminga", type:"Neutron star · 237 ms period", color:'#cfe8ff', glow:'#8fc4ff', size:14, dia:"≈ 20 km", temp:"≈ 1 million °C", orbitR:0, psec:0, phase:0, pulsar:true,
     desc:"A city-sized neutron star spinning more than four times a second, the crushed core of a star that exploded long ago."}
  ],
  planets:[
    {name:"Geminga Pulsar Wind Nebula", type:"Particle-wind bubble", color:'#7fb8c9', dark:'#33587a', feature:'neptune', orbit:230, r:14, au:0.01, yrs:0.3, spin:0.4, tilt:0.32,
     dia:"≈ 1 ly across", period:"—", day:"—", moons:"—", temp:"Relativistic plasma",
     desc:"A faint bubble of particles blown outward by the pulsar’s intense wind."},
    {name:"Geminga Bow Shock", type:"Shock front where the pulsar meets the interstellar medium", color:'#ff9a8a', dark:'#8a3e3a', feature:'venus', orbit:380, r:13, au:0.2, yrs:0.6, spin:0.4, tilt:0.55,
     dia:"Parabolic shock arc", period:"—", day:"—", moons:"—", temp:"Shock-heated gas",
     desc:"A curved bow shock where Geminga plows through the Milky Way’s gas at hundreds of kilometres per second."},
    {name:"Geminga Gamma-Ray Trail", type:"Long high-energy trail", color:'#b8a8ff', dark:'#5d4c8c', feature:'ice', orbit:540, r:11, au:0.5, yrs:1.0, spin:0.4, tilt:0.68,
     dia:"≈ 5 ly long", period:"—", day:"—", moons:"—", temp:"Gamma-ray glow",
     desc:"A comet-like trail of high-energy emission stretching behind the speeding pulsar."}
  ]
}
,
{
  id:'m22', name:"Messier 22", ly:10600, dir:[-0.3, 0.62], siteKind:'cluster',
  galAng:2.95, galFrac:0.34, habitable:"M22 Central Core",
  tagline:"One of the nearest globular clusters · a swarm of 80,000 ancient suns",
  desc:"A bright globular cluster in Sagittarius, about 10,600 light-years away and one of the closest to Earth. Around 80,000 old stars are packed into a ball roughly 100 light-years across, and the cluster is racing through the Milky Way on a steep orbit that carries it through the galactic bulge.",
  stars:[
    {name:"M22 Core", type:"Globular cluster core · ~80,000 stars", color:'#ffd9a0', glow:'#ffbe55', size:32, dia:"Core ≈ 1 ly of stars", temp:"Mixed ancient suns", orbitR:0, psec:0, phase:0,
     desc:"The blazing heart of M22, where stars are packed hundreds of times more densely than in the Sun's neighbourhood."},
    {name:"M22 Red Giant", type:"Ancient red giant member", color:'#ffb36b', glow:'#ff9a3d', size:12, dia:"≈ 100 million km", temp:"≈ 3,400 °C", orbitR:185, psec:1600, phase:1.1,
     desc:"A swollen old red giant near the end of its life, one of many in the cluster."}
  ],
  planets:[
    {name:"M22 Central Core", type:"Densest star field", color:'#ffe3ae', dark:'#9a7a45', feature:'neptune', orbit:230, r:14, au:0.005, yrs:0.4, spin:0.4, tilt:0.32,
     dia:"Stars a light-week apart", period:"—", day:"—", moons:"—", temp:"Ancient starlight",
     desc:"The crowded centre of M22, where the combined light of tens of thousands of suns blurs into one glow."},
    {name:"M22 Blue Stragglers", type:"Young-looking blue stars", color:'#bcd4ff', dark:'#546a94', feature:'ice', orbit:380, r:13, au:0.008, yrs:0.8, spin:0.4, tilt:0.55,
     dia:"Blue straggler population", period:"—", day:"—", moons:"—", temp:"Hot blue stars",
     desc:"Stars that look younger than the cluster itself — likely products of stellar collisions and mergers."},
    {name:"M22 Tidal Halo", type:"Outer halo & tidal stream", color:'#b8c4d8', dark:'#68788f', feature:'rocky', orbit:540, r:11, au:0.012, yrs:1.2, spin:0.4, tilt:0.68,
     dia:"Stars streaming outward", period:"—", day:"—", moons:"—", temp:"Old halo stars",
     desc:"A sparse outer halo of stars slowly being stripped away by the Milky Way's gravity."}
  ]
},
{
  id:'psr1919', name:"PSR B1919+21", ly:2283, dir:[0.55, 0.55], siteKind:'pulsar',
  galAng:3.35, galFrac:0.42, habitable:"PSR B1919+21 Neutron Star",
  tagline:"The first pulsar ever discovered · a cosmic lighthouse",
  desc:"The first pulsar ever detected, found by Jocelyn Bell Burnell in 1967 and nicknamed \"LGM-1\" before its true nature was understood. This neutron star in Vulpecula spins once every 1.34 seconds, sweeping a beam of radio waves across the sky.",
  stars:[
    {name:"PSR B1919+21", type:"Neutron star · 1.34 s period", color:'#cfe8ff', glow:'#8fc4ff', size:15, dia:"≈ 20 km", temp:"≈ 1 million °C", orbitR:0, psec:0, phase:0, pulsar:true,
     desc:"A city-sized neutron star spinning once every 1.34 seconds — the collapsed core of a massive star, and the first pulsar ever found."}
  ],
  planets:[
    {name:"PSR B1919+21 Neutron Star", type:"The first pulsar discovered", color:'#cfe8ff', dark:'#5d7fa8', feature:'neptune', orbit:230, r:14, au:0.01, yrs:0.3, spin:0.4, tilt:0.32,
     dia:"≈ 20 km across", period:"1.34 seconds", day:"—", moons:"—", temp:"≈ 1 million °C",
     desc:"The tiny, incredibly dense star whose clock-like radio pulses revealed the existence of neutron stars."},
    {name:"Pulsar Wind Bubble", type:"Candidate particle-wind bubble", color:'#7fb8c9', dark:'#33587a', feature:'ice', orbit:380, r:13, au:0.4, yrs:0.7, spin:0.4, tilt:0.55,
     dia:"≈ 1 ly across (est.)", period:"—", day:"—", moons:"—", temp:"Relativistic plasma",
     desc:"A faint bubble of relativistic particles possibly blown by the pulsar's wind — a candidate feature inferred from its spin-down energy."},
    {name:"Interstellar Scattering Screen", type:"Turbulent gas along the line of sight", color:'#b8a8ff', dark:'#5d4c8c', feature:'venus', orbit:540, r:11, au:1.0, yrs:1.1, spin:0.4, tilt:0.68,
     dia:"Scattering region", period:"—", day:"—", moons:"—", temp:"Ionised interstellar gas",
     desc:"The turbulent interstellar plasma that scatters and scintillates the pulsar's radio pulses."}
  ]
},
{
  id:'cocoon', name:"Cocoon Nebula (IC 5146)", ly:4000, dir:[-0.55, 0.35], siteKind:'nebula',
  galAng:4.15, galFrac:0.52, habitable:"Cocoon Emission Cloud",
  tagline:"A glowing cocoon of gas and dust around a newborn cluster",
  desc:"A star-forming region about 4,000 light-years away in Cygnus, where a young cluster (Collinder 470) has carved a glowing cavity out of a dark molecular cloud. The bright emission nebula is wrapped in a larger cloud of cold dust, with a long dark \"tail\" trailing away from it.",
  stars:[
    {name:"Collinder 470", type:"Young open cluster · ionising the cocoon", color:'#dfeaff', glow:'#9fc4ff', size:30, dia:"≈ 12 ly across", temp:"≈ 25,000 °C (hottest members)", orbitR:0, psec:0, phase:0,
     desc:"A cluster of hot young stars whose ultraviolet light makes the Cocoon Nebula glow."}
  ],
  planets:[
    {name:"Cocoon Emission Cloud", type:"Pink hydrogen emission nebula", color:'#ff8aa8', dark:'#7a2e4a', feature:'venus', orbit:235, r:16, au:2, yrs:0.5, spin:0.5, tilt:0.35,
     dia:"≈ 20 ly across", period:"—", day:"—", moons:"—", temp:"≈ 10,000 K ionised gas",
     desc:"A glowing pink cocoon of ionised hydrogen, lit from inside by the young cluster."},
    {name:"Cocoon Reflection Haze", type:"Blue starlight-scattered dust", color:'#8fb8e8', dark:'#476b8a', feature:'ice', orbit:365, r:13, au:3, yrs:0.8, spin:0.4, tilt:0.5,
     dia:"≈ 8 ly across", period:"—", day:"—", moons:"—", temp:"Starlit dust",
     desc:"A blue haze of dust reflecting the light of the newborn stars."},
    {name:"Cocoon Dark Tail", type:"Long dark molecular cloud", color:'#5a4a4a', dark:'#221a1a', feature:'rocky', orbit:505, r:11, au:6, yrs:1.4, spin:0.4, tilt:0.68,
     dia:"≈ 30 ly long", period:"—", day:"—", moons:"—", temp:"Cold molecular gas",
     desc:"A dark streamer of dense gas and dust trailing away from the glowing nebula."}
  ]
},
{
  id:'pacman', name:"Pacman Nebula (NGC 281)", ly:9200, dir:[0.2, 0.7], siteKind:'nebula',
  galAng:5.35, galFrac:0.58, habitable:"Pacman Emission Complex",
  tagline:"An H II region that looks like a cosmic Pac-Man",
  desc:"A bright star-forming region about 9,200 light-years away in Cassiopeia. Dark lanes of dust cut into its glowing gas, giving it the shape of the video-game character Pac-Man; the young cluster IC 1590 sits at its heart, along with dense Bok globules where new stars are forming.",
  stars:[
    {name:"IC 1590", type:"Young open cluster · NGC 281 core", color:'#dfeaff', glow:'#8fb8ff', size:30, dia:"≈ 10 ly across", temp:"≈ 30,000 °C (hottest members)", orbitR:0, psec:0, phase:0,
     desc:"The compact young cluster whose hot stars power the Pacman Nebula's glow."}
  ],
  planets:[
    {name:"Pacman Emission Complex", type:"Red hydrogen emission cloud", color:'#ff8a8a', dark:'#7a3e3e', feature:'venus', orbit:235, r:16, au:10, yrs:1.0, spin:0.5, tilt:0.35,
     dia:"≈ 40 ly across", period:"—", day:"—", moons:"—", temp:"Ionised hydrogen",
     desc:"A broad red cloud of ionised gas, carved into its distinctive shape by dark dust."},
    {name:"Pacman Dust Lanes", type:"Dark dust shaping the \"mouth\"", color:'#5a4a4a', dark:'#221a1a', feature:'rocky', orbit:365, r:13, au:14, yrs:1.4, spin:0.4, tilt:0.5,
     dia:"≈ 20 ly long", period:"—", day:"—", moons:"—", temp:"Cold molecular dust",
     desc:"Dense dust lanes that bite into the nebula, creating its famous Pac-Man silhouette."},
    {name:"Pacman Bok Globules", type:"Dense star-forming globules", color:'#ff9ec4', dark:'#7a3e55', feature:'venus', orbit:505, r:11, au:8, yrs:0.9, spin:0.4, tilt:0.68,
     dia:"Dozens of globules", period:"—", day:"—", moons:"—", temp:"Cold dense gas",
     desc:"Small, dark knots of dense gas where new stars are being born inside the glowing nebula."}
  ]
},
{
  id:'monkeyhead', name:"Monkey Head Nebula (NGC 2174)", ly:6400, dir:[-0.85, -0.15], siteKind:'nebula',
  galAng:1.45, galFrac:0.6, habitable:"Monkey Head Emission Cloud",
  tagline:"A nebula that looks like a monkey's head",
  desc:"An emission nebula about 6,400 light-years away in Orion, on the edge of the Orion molecular cloud. Its glowing gas and dark dust form the profile of a monkey's head, while the young cluster NGC 2175 lights the scene and pillar-like structures hide embryonic stars.",
  stars:[
    {name:"NGC 2175", type:"Young open cluster · nebula core", color:'#dfeaff', glow:'#8fb8ff', size:29, dia:"≈ 15 ly across", temp:"≈ 28,000 °C (hottest members)", orbitR:0, psec:0, phase:0,
     desc:"A young cluster of hot stars embedded in the Monkey Head Nebula."}
  ],
  planets:[
    {name:"Monkey Head Emission Cloud", type:"Glowing hydrogen and dust", color:'#ff9a8a', dark:'#7a3e3e', feature:'venus', orbit:235, r:16, au:12, yrs:1.0, spin:0.5, tilt:0.35,
     dia:"≈ 40 ly across", period:"—", day:"—", moons:"—", temp:"Ionised gas",
     desc:"A warm red-orange cloud of ionised gas shaped like a monkey's head."},
    {name:"Monkey Head Pillars", type:"Eroded pillars and proplyds", color:'#ffb36b', dark:'#8a5a2e', feature:'ice', orbit:365, r:13, au:16, yrs:1.3, spin:0.4, tilt:0.5,
     dia:"Pillars several ly long", period:"—", day:"—", moons:"—", temp:"Dense gas & dust",
     desc:"Towers of gas and dust being eroded by the radiation of the young cluster, hiding embryonic stars."},
    {name:"NGC 2175 Cluster", type:"Hot young cluster stars", color:'#bcd4ff', dark:'#546a94', feature:'neptune', orbit:505, r:11, au:10, yrs:1.0, spin:0.4, tilt:0.68,
     dia:"≈ 15 ly across", period:"—", day:"—", moons:"—", temp:"Young hot stars",
     desc:"The cluster that supplies the ultraviolet light illuminating the nebula."}
  ]
},
{
  id:'seagull', name:"Seagull Nebula (IC 2177)", ly:3650, dir:[0.65, 0.1], siteKind:'nebula',
  galAng:0.3, galFrac:0.66, habitable:"Seagull Wings",
  tagline:"A vast nebula shaped like a flying seagull",
  desc:"A huge star-forming complex about 3,650 light-years away, straddling the border of Canis Major and Monoceros. Its glowing hydrogen clouds form the wings and body of a seagull in flight, with the bright star HD 53367 marking the bird's head.",
  stars:[
    {name:"HD 53367", type:"B-type star · the seagull's head", color:'#dfeaff', glow:'#9fc4ff', size:34, dia:"≈ 8 million km", temp:"≈ 25,000 °C", orbitR:0, psec:0, phase:0,
     desc:"A hot, massive star whose radiation lights up the Seagull Nebula and marks the bird's head."}
  ],
  planets:[
    {name:"Seagull Wings", type:"Broad ionised hydrogen clouds", color:'#ff8a9a', dark:'#7a3e4a', feature:'venus', orbit:235, r:16, au:15, yrs:1.0, spin:0.5, tilt:0.35,
     dia:"≈ 100 ly across", period:"—", day:"—", moons:"—", temp:"Ionised hydrogen",
     desc:"Two vast wings of glowing gas stretching across the sky."},
    {name:"Seagull Body", type:"Dense central cloud", color:'#ffb36b', dark:'#8a5a2e', feature:'ice', orbit:365, r:13, au:20, yrs:1.4, spin:0.4, tilt:0.5,
     dia:"≈ 30 ly across", period:"—", day:"—", moons:"—", temp:"Warm ionised gas",
     desc:"The brighter central body of the nebula, rich in young stars and glowing gas."},
    {name:"Seagull Dust Lane", type:"Dark dust between the wings", color:'#5a4a4a', dark:'#221a1a', feature:'rocky', orbit:505, r:11, au:25, yrs:1.7, spin:0.4, tilt:0.68,
     dia:"Molecular cloud", period:"—", day:"—", moons:"—", temp:"Cold molecular dust",
     desc:"A dark lane of dust that separates the wings and gives the seagull its shape."}
  ]
},
{
  id:'m83', name:"Southern Pinwheel Galaxy (M83)", ly:15000000, dir:[0.45, -0.7], siteKind:'galaxy',
  dustLane:true,
  galAng:6.25, galFrac:0.9, habitable:"M83 Starburst Core",
  tagline:"A grand barred spiral · the Southern Pinwheel",
  desc:"A magnificent barred spiral galaxy about 15 million light-years away in Hydra, seen nearly face-on. Its glowing core is a starburst factory, and six supernovae have been recorded in its arms — more than in almost any other galaxy.",
  stars:[
    {name:"M83 Core", type:"Barred spiral nucleus · starburst", color:'#ffe3ae', glow:'#ffb84d', size:26, dia:"≈ 15,000 ly across", temp:"Ancient starlight", orbitR:0, psec:0, phase:0,
     desc:"The bright, compact nucleus of M83, where a burst of star formation is underway."}
  ],
  planets:[
    {name:"M83 Starburst Core", type:"Dusty starburst nucleus", color:'#ffe3ae', dark:'#9a7a45', feature:'neptune', orbit:230, r:14, au:15000, yrs:150, spin:0.4, tilt:0.32,
     dia:"≈ 15,000 ly across", period:"—", day:"—", moons:"—", temp:"Dense star clusters",
     desc:"A compact nucleus blazing with the light of countless young star clusters."},
    {name:"M83 Spiral Arms", type:"Grand-design barred spiral arms", color:'#bcd4ff', dark:'#546a94', feature:'ice', orbit:380, r:15, au:60000, yrs:600, spin:0.4, tilt:0.55,
     dia:"≈ 100,000 ly across", period:"—", day:"—", moons:"—", temp:"Young blue stars",
     desc:"Sweeping arms of blue young stars and dark dust unwinding from the central bar."},
    {name:"M83 Supernova Fields", type:"Historic supernova sites", color:'#ff9ec4', dark:'#7a3e55', feature:'venus', orbit:540, r:12, au:40000, yrs:400, spin:0.4, tilt:0.68,
     dia:"Six recorded supernovae", period:"—", day:"—", moons:"—", temp:"Supernova remnants",
     desc:"Star-forming knots and remnant fields where six supernovae have been caught in the last century."}
  ]
},
{
  id:'m94', name:"Crocodile Eye Galaxy (M94)", ly:16000000, dir:[-0.6, -0.55], siteKind:'galaxy',
  galAng:0.95, galFrac:0.86, habitable:"M94 Inner Starburst Ring",
  tagline:"A brilliant inner ring bursting with new stars",
  desc:"A face-on spiral galaxy about 16 million light-years away in Canes Venatici, nicknamed the Crocodile Eye for its bright core and surrounding ring. The inner ring is a starburst zone where stars form at a furious rate, while the faint outer disk is almost devoid of young stars.",
  stars:[
    {name:"M94 Core", type:"Active starburst nucleus", color:'#ffe3ae', glow:'#ffb84d', size:25, dia:"≈ 12,000 ly across", temp:"Ancient starlight", orbitR:0, psec:0, phase:0,
     desc:"The brilliant nucleus of M94, ringed by a wave of newborn stars."}
  ],
  planets:[
    {name:"M94 Inner Starburst Ring", type:"Bright star-forming ring", color:'#ffd9a0', dark:'#9a7a45', feature:'neptune', orbit:230, r:14, au:12000, yrs:120, spin:0.4, tilt:0.32,
     dia:"≈ 25,000 ly across", period:"—", day:"—", moons:"—", temp:"Millions of young stars",
     desc:"A dazzling ring of newborn stars encircling the core."},
    {name:"M94 Core", type:"Old stellar nucleus", color:'#ffe3ae', dark:'#9a7a45', feature:'ice', orbit:380, r:14, au:6000, yrs:60, spin:0.4, tilt:0.55,
     dia:"≈ 6,000 ly across", period:"—", day:"—", moons:"—", temp:"Ancient starlight",
     desc:"The compact old nucleus inside the starburst ring."},
    {name:"M94 Outer Disk", type:"Faint outer stellar disk", color:'#b8c4d8', dark:'#68788f', feature:'rocky', orbit:540, r:11, au:50000, yrs:500, spin:0.4, tilt:0.68,
     dia:"≈ 70,000 ly across", period:"—", day:"—", moons:"—", temp:"Old disk stars",
     desc:"A faint, extended disk of older stars surrounding the bright inner ring."}
  ]
},
{
  id:'ngc4565', name:"Needle Galaxy (NGC 4565)", ly:40000000, dir:[0.15, 0.95], siteKind:'galaxy',
  dustLane:true,
  galAng:3.9, galFrac:0.92, habitable:"NGC 4565 Central Bulge",
  tagline:"An edge-on spiral · a needle of light across the sky",
  desc:"One of the finest edge-on spiral galaxies, about 40 million light-years away in Coma Berenices. Seen exactly side-on, its thin disk appears as a needle of light split by a dark dust lane, with a bright central bulge and a halo of globular clusters.",
  stars:[
    {name:"NGC 4565 Bulge", type:"Edge-on spiral bulge", color:'#ffe3ae', glow:'#ffb84d', size:24, dia:"≈ 12,000 ly across", temp:"Ancient starlight", orbitR:0, psec:0, phase:0,
     desc:"The glowing central bulge of the Needle Galaxy, packed with old stars."}
  ],
  planets:[
    {name:"NGC 4565 Central Bulge", type:"Bright old stellar bulge", color:'#ffe3ae', dark:'#9a7a45', feature:'neptune', orbit:230, r:14, au:12000, yrs:120, spin:0.4, tilt:0.32,
     dia:"≈ 12,000 ly across", period:"—", day:"—", moons:"—", temp:"Ancient starlight",
     desc:"A bright bulge of ancient stars, cut by the galaxy's famous dust lane."},
    {name:"NGC 4565 Disk", type:"Thin edge-on stellar disk", color:'#bcd4ff', dark:'#546a94', feature:'ice', orbit:380, r:14, au:50000, yrs:500, spin:0.4, tilt:0.55,
     dia:"≈ 120,000 ly across", period:"—", day:"—", moons:"—", temp:"Young & old stars",
     desc:"A razor-thin disk of stars seen exactly edge-on."},
    {name:"NGC 4565 Dust Lane", type:"Dark lane across the disk", color:'#6a5a5a', dark:'#2a222a', feature:'rocky', orbit:540, r:12, au:40000, yrs:400, spin:0.4, tilt:0.68,
     dia:"≈ 100,000 ly long", period:"—", day:"—", moons:"—", temp:"Cold dust",
     desc:"The dark band of dust that splits the galaxy's light in two."}
  ]
}
,
{
  id:'thor', name:"Thor's Helmet (NGC 2359)", ly:12000, dir:[-0.95, 0.05], siteKind:'nebula',
  galAng:2.5, galFrac:0.55, habitable:"Thor's Helmet Bubble Shell",
  tagline:"A Wolf-Rayet bubble shaped like a Viking helmet",
  desc:"A striking emission nebula about 12,000 light-years away in Canis Major, blown by the fierce wind of the Wolf-Rayet star WR 7 (HD 56925). The star's rapid mass loss has carved a complex bubble with two wing-like lobes, giving it the look of Thor's helmet.",
  stars:[
    {name:"WR 7 (HD 56925)", type:"Wolf-Rayet star · NGC 2359 core", color:'#dfeaff', glow:'#9fc4ff', size:34, dia:"≈ 8 million km", temp:"≈ 55,000 °C", orbitR:0, psec:0, phase:0,
     desc:"A dying massive star shedding its outer layers at millions of kilometres per hour, driving the Thor's Helmet bubble."}
  ],
  planets:[
    {name:"Thor's Helmet Bubble Shell", type:"Wind-blown emission shell", color:'#7fe8d0', dark:'#2e7a70', feature:'venus', orbit:235, r:16, au:30, yrs:1.0, spin:0.5, tilt:0.35,
     dia:"≈ 30 ly across", period:"—", day:"—", moons:"—", temp:"Ionised gas",
     desc:"A glowing shell of gas swept up by the Wolf-Rayet star's ferocious wind."},
    {name:"Thor's Helmet Wings", type:"Twin lobe filaments", color:'#8fb8e8', dark:'#476b8a', feature:'ice', orbit:365, r:13, au:45, yrs:1.4, spin:0.4, tilt:0.5,
     dia:"≈ 20 ly across", period:"—", day:"—", moons:"—", temp:"Shock-excited gas",
     desc:"Two wing-like lobes of gas thrown out by the star, glowing in oxygen and hydrogen emission."},
    {name:"WR 7 Stellar Wind", type:"Fast Wolf-Rayet wind", color:'#ffb36b', dark:'#8a5a2e', feature:'venus', orbit:505, r:11, au:20, yrs:0.8, spin:0.4, tilt:0.68,
     dia:"Wind region", period:"—", day:"—", moons:"—", temp:"Hot plasma",
     desc:"A torrent of hot plasma streaming off the dying star, sculpting the surrounding bubble."}
  ]
},
{
  id:'runchicken', name:"Running Chicken Nebula (IC 2944)", ly:6500, dir:[0.85, -0.25], siteKind:'nebula',
  galAng:3.1, galFrac:0.6, habitable:"Running Chicken Emission Cloud",
  tagline:"A star-forming complex with dark globules and a running-bird shape",
  desc:"A large emission nebula about 6,500 light-years away in Centaurus, lit by the young cluster IC 2948. Its glowing gas and dark dust trace the outline of a running chicken, and inside it sit Thackeray's globules — dense, dark knots of gas silhouetted against the bright nebula.",
  stars:[
    {name:"IC 2948", type:"Young open cluster · nebula core", color:'#dfeaff', glow:'#8fb8ff', size:30, dia:"≈ 12 ly across", temp:"≈ 28,000 °C (hottest members)", orbitR:0, psec:0, phase:0,
     desc:"A young cluster of hot stars whose radiation lights the Running Chicken Nebula."}
  ],
  planets:[
    {name:"Running Chicken Emission Cloud", type:"Broad pink emission nebula", color:'#ff8aa8', dark:'#7a2e4a', feature:'venus', orbit:235, r:16, au:15, yrs:1.0, spin:0.5, tilt:0.35,
     dia:"≈ 50 ly across", period:"—", day:"—", moons:"—", temp:"Ionised hydrogen",
     desc:"A vast pink cloud of ionised hydrogen, shaped by winds from the embedded cluster."},
    {name:"Thackeray's Globules", type:"Dense dark gas globules", color:'#5a4a4a', dark:'#221a1a', feature:'rocky', orbit:365, r:13, au:20, yrs:1.4, spin:0.4, tilt:0.5,
     dia:"A few ly across", period:"—", day:"—", moons:"—", temp:"Cold dense gas",
     desc:"Dark, compact knots of gas where stars are forming — silhouetted against the glowing nebula."},
    {name:"IC 2948 Cluster", type:"Hot young cluster stars", color:'#bcd4ff', dark:'#546a94', feature:'neptune', orbit:505, r:11, au:12, yrs:1.0, spin:0.4, tilt:0.68,
     dia:"≈ 12 ly across", period:"—", day:"—", moons:"—", temp:"Young hot stars",
     desc:"The young cluster that powers the nebula's glow."}
  ]
},
{
  id:'m78', name:"Messier 78 (NGC 2068)", ly:1600, dir:[0.1, 0.62], siteKind:'nebula',
  galAng:5.7, galFrac:0.47, habitable:"M78 Reflection Cloud",
  tagline:"The brightest reflection nebula in the sky",
  desc:"A blue reflection nebula about 1,600 light-years away in Orion, and the brightest of its kind. Dust grains scatter the light of two young B-type stars, HD 38563A and B, while dark lanes cut across the glowing cloud and hide newborn stars.",
  stars:[
    {name:"HD 38563 A", type:"B-type star · illuminates M78", color:'#dfeaff', glow:'#9fc4ff', size:32, dia:"≈ 6 million km", temp:"≈ 20,000 °C", orbitR:0, psec:0, phase:0,
     desc:"One of the two hot young stars whose light is scattered by the dust of M78."}
  ],
  planets:[
    {name:"M78 Reflection Cloud", type:"Blue starlit dust", color:'#8fb8e8', dark:'#476b8a', feature:'ice', orbit:235, r:16, au:4, yrs:0.5, spin:0.5, tilt:0.35,
     dia:"≈ 8 ly across", period:"—", day:"—", moons:"—", temp:"Starlit dust",
     desc:"A blue cloud of dust reflecting the light of the young stars inside it."},
    {name:"HD 38563 Binary", type:"Illuminating star pair", color:'#cfe0ff', dark:'#8fb8ff', feature:'neptune', orbit:365, r:13, au:3, yrs:0.8, spin:0.4, tilt:0.5,
     dia:"Two hot young stars", period:"—", day:"—", moons:"—", temp:"Hot young stars",
     desc:"The pair of B-type stars that light up the nebula."},
    {name:"M78 Dark Lanes", type:"Dark dust across the glow", color:'#5a4a5a', dark:'#221a22', feature:'rocky', orbit:505, r:11, au:5, yrs:1.0, spin:0.4, tilt:0.68,
     dia:"≈ 5 ly long", period:"—", day:"—", moons:"—", temp:"Cold dust",
     desc:"Dark filaments of dust that split the blue reflection nebula."}
  ]
},
{
  id:'m4', name:"Messier 4", ly:7200, dir:[-0.7, -0.6], siteKind:'cluster',
  galAng:4.65, galFrac:0.32, habitable:"M4 Central Core",
  tagline:"A nearby globular with ancient white dwarfs and a pulsar planet",
  desc:"A loose globular cluster in Scorpius, only 7,200 light-years away — one of the closest. About 75,000 ancient stars fill a ball roughly 75 light-years across, including a large population of white dwarfs and the pulsar PSR B1620-26 with its planet Methuselah.",
  stars:[
    {name:"M4 Core", type:"Globular cluster core · ~75,000 stars", color:'#ffd9a0', glow:'#ffbe55', size:30, dia:"Core ≈ 1.5 ly of stars", temp:"Mixed ancient suns", orbitR:0, psec:0, phase:0,
     desc:"The heart of M4, where old stars crowd together at the centre of the cluster."},
    {name:"M4 White Dwarf", type:"Ancient stellar remnant", color:'#dfeaff', glow:'#9fc4ff', size:9, dia:"≈ 10,000 km", temp:"≈ 10,000 °C", orbitR:190, psec:1700, phase:1.4,
     desc:"One of the thousands of white dwarfs in M4 — the burnt-out cores of stars that died long ago."}
  ],
  planets:[
    {name:"M4 Central Core", type:"Densest star field", color:'#ffe3ae', dark:'#9a7a45', feature:'neptune', orbit:230, r:14, au:0.005, yrs:0.4, spin:0.4, tilt:0.32,
     dia:"Stars a light-week apart", period:"—", day:"—", moons:"—", temp:"Ancient starlight",
     desc:"The crowded centre of M4, glowing with the combined light of tens of thousands of old stars."},
    {name:"M4 White Dwarf Field", type:"Ancient stellar remnants", color:'#cfe0ff', dark:'#5d7fa8', feature:'ice', orbit:380, r:13, au:0.008, yrs:0.8, spin:0.4, tilt:0.55,
     dia:"Thousands of white dwarfs", period:"—", day:"—", moons:"—", temp:"Hot stellar embers",
     desc:"A population of white dwarfs used to date the cluster at about 12 billion years old."},
    {name:"M4 Tidal Halo", type:"Outer halo & tidal stream", color:'#b8c4d8', dark:'#68788f', feature:'rocky', orbit:540, r:11, au:0.012, yrs:1.2, spin:0.4, tilt:0.68,
     dia:"Stars streaming outward", period:"—", day:"—", moons:"—", temp:"Old halo stars",
     desc:"A sparse outer halo of stars slowly being stripped away by the Milky Way."}
  ]
},
{
  id:'m74', name:"Phantom Galaxy (M74)", ly:32000000, dir:[0.6, -0.8], siteKind:'galaxy',
  galAng:1.7, galFrac:0.87, habitable:"M74 Grand-Design Core",
  tagline:"A perfect face-on grand-design spiral",
  desc:"A textbook grand-design spiral galaxy about 32 million light-years away in Pisces, seen perfectly face-on. Two sweeping arms wound around a small, bright nucleus are laced with pink star-forming knots and dark dust lanes — the \"Phantom Galaxy\" made famous by JWST's infrared portrait.",
  stars:[
    {name:"M74 Core", type:"Grand-design spiral nucleus", color:'#ffe3ae', glow:'#ffb84d', size:25, dia:"≈ 10,000 ly across", temp:"Ancient starlight", orbitR:0, psec:0, phase:0,
     desc:"The small, bright nucleus of M74, surrounded by two near-perfect spiral arms."}
  ],
  planets:[
    {name:"M74 Grand-Design Core", type:"Old yellow stellar nucleus", color:'#ffe3ae', dark:'#9a7a45', feature:'neptune', orbit:230, r:14, au:10000, yrs:100, spin:0.4, tilt:0.32,
     dia:"≈ 10,000 ly across", period:"—", day:"—", moons:"—", temp:"Ancient starlight",
     desc:"A compact golden nucleus at the centre of the two sweeping arms."},
    {name:"M74 Spiral Arms", type:"Grand-design spiral arms", color:'#bcd4ff', dark:'#546a94', feature:'ice', orbit:380, r:15, au:60000, yrs:600, spin:0.4, tilt:0.55,
     dia:"≈ 100,000 ly across", period:"—", day:"—", moons:"—", temp:"Young blue stars",
     desc:"Two near-perfect arms of blue young stars and dust, wound tightly around the core."},
    {name:"M74 H II Knots", type:"Pink star-forming regions", color:'#ff9ec4', dark:'#7a3e55', feature:'venus', orbit:540, r:12, au:40000, yrs:400, spin:0.4, tilt:0.68,
     dia:"Thousands of nebulae", period:"—", day:"—", moons:"—", temp:"Glowing hydrogen gas",
     desc:"Bright pink knots of ionised hydrogen strung along the arms, each a stellar nursery."}
  ]
}
,
{
  id:'ngc1300', name:"NGC 1300", ly:61000000, dir:[-0.15, -0.9], siteKind:'galaxy',
  dustLane:true,
  galAng:5.5, galFrac:0.93, habitable:"NGC 1300 Bar",
  tagline:"A majestic barred spiral with a spiral inside its bar",
  desc:"One of the finest barred spiral galaxies, about 61 million light-years away in Eridanus. Its grand bar spans 150,000 light-years, and inside it a smaller spiral unwinds around the nucleus — a classic example of a galaxy within a galaxy.",
  stars:[
    {name:"NGC 1300 Core", type:"Barred spiral nucleus", color:'#ffe3ae', glow:'#ffb84d', size:25, dia:"≈ 12,000 ly across", temp:"Ancient starlight", orbitR:0, psec:0, phase:0,
     desc:"The bright nucleus of NGC 1300, nested inside a remarkable inner spiral."}
  ],
  planets:[
    {name:"NGC 1300 Bar", type:"Grand stellar bar", color:'#ffe3ae', dark:'#9a7a45', feature:'neptune', orbit:230, r:14, au:12000, yrs:120, spin:0.4, tilt:0.32,
     dia:"≈ 150,000 ly long", period:"—", day:"—", moons:"—", temp:"Old bar stars",
     desc:"A vast bar of old stars spanning the galaxy, funneling gas toward the core."},
    {name:"NGC 1300 Spiral Arms", type:"Arms unwinding from the bar", color:'#bcd4ff', dark:'#546a94', feature:'ice', orbit:380, r:15, au:70000, yrs:700, spin:0.4, tilt:0.55,
     dia:"≈ 120,000 ly across", period:"—", day:"—", moons:"—", temp:"Young blue stars",
     desc:"Two arms of young stars and dust sweeping out from the ends of the bar."},
    {name:"NGC 1300 Inner Spiral", type:"Spiral nested inside the bar", color:'#ff9ec4', dark:'#7a3e55', feature:'venus', orbit:540, r:12, au:30000, yrs:300, spin:0.4, tilt:0.68,
     dia:"Mini-spiral inside the bar", period:"—", day:"—", moons:"—", temp:"Gas & young stars",
     desc:"A smaller spiral of gas and newborn stars winding around the nucleus inside the main bar."}
  ]
},
{
  id:'m15', name:"Messier 15", ly:33600, dir:[0.75, -0.45], siteKind:'cluster',
  galAng:0.9, galFrac:0.36, habitable:"M15 Collapsed Core",
  tagline:"One of the densest globulars · a collapsed core of ancient stars",
  desc:"A massive globular cluster about 33,600 light-years away in Pegasus. Its core has collapsed into an extraordinarily dense swarm of stars, and it harbours a rare planetary nebula, Pease 1, along with a suspected intermediate-mass black hole.",
  stars:[
    {name:"M15 Core", type:"Collapsed globular core · ~170,000 stars", color:'#ffd9a0', glow:'#ffbe55', size:32, dia:"Core < 1 ly across", temp:"Mixed ancient suns", orbitR:0, psec:0, phase:0,
     desc:"The ultra-dense, collapsed heart of M15, where stars crowd together at extraordinary density."},
    {name:"Pease 1", type:"Planetary nebula inside M15", color:'#8fe8d0', glow:'#3e8a7a', size:10, dia:"≈ 3 ly across", temp:"≈ 10,000 °C", orbitR:190, psec:1650, phase:1.0,
     desc:"A rare planetary nebula glowing inside the globular cluster — one of the few known in such a dense environment."}
  ],
  planets:[
    {name:"M15 Collapsed Core", type:"Ultra-dense star field", color:'#ffe3ae', dark:'#9a7a45', feature:'neptune', orbit:230, r:14, au:0.004, yrs:0.4, spin:0.4, tilt:0.32,
     dia:"Stars packed at extreme density", period:"—", day:"—", moons:"—", temp:"Ancient starlight",
     desc:"A core so dense that stars are separated by only fractions of a light-year."},
    {name:"Pease 1", type:"Planetary nebula in a globular", color:'#8fe8d0', dark:'#3e8a7a', feature:'ice', orbit:380, r:13, au:0.006, yrs:0.8, spin:0.4, tilt:0.55,
     dia:"≈ 3 ly across", period:"—", day:"—", moons:"—", temp:"Ionised gas",
     desc:"A rare planetary nebula shining inside one of the densest globular clusters known."},
    {name:"M15 Tidal Stream", type:"Outer halo & tidal debris", color:'#b8c4d8', dark:'#68788f', feature:'rocky', orbit:540, r:11, au:0.01, yrs:1.2, spin:0.4, tilt:0.68,
     dia:"Stars streaming outward", period:"—", day:"—", moons:"—", temp:"Old halo stars",
     desc:"A sparse outer halo of stars being slowly torn away by the Milky Way."}
  ]
},
{
  id:'catspaw', name:"Cat's Paw Nebula (NGC 6334)", ly:5500, dir:[-0.4, 0.7], siteKind:'nebula',
  galAng:3.7, galFrac:0.62, habitable:"Cat's Paw Emission Cloud",
  tagline:"A giant stellar nursery with hundreds of newborn protostars",
  desc:"A vast star-forming region about 5,500 light-years away in Scorpius, nicknamed the Cat's Paw for its glowing, paw-shaped clouds. It contains hundreds of young protostars and some of the most massive stars known, still buried in their dusty birth clouds.",
  stars:[
    {name:"NGC 6334 Cluster", type:"Young massive cluster · nebula core", color:'#dfeaff', glow:'#8fb8ff', size:30, dia:"≈ 10 ly across", temp:"≈ 30,000 °C (hottest members)", orbitR:0, psec:0, phase:0,
     desc:"A cluster of young massive stars forming inside the Cat's Paw Nebula."}
  ],
  planets:[
    {name:"Cat's Paw Emission Cloud", type:"Red-pink star-forming cloud", color:'#ff8aa8', dark:'#7a2e4a', feature:'venus', orbit:235, r:16, au:20, yrs:1.0, spin:0.5, tilt:0.35,
     dia:"≈ 60 ly across", period:"—", day:"—", moons:"—", temp:"Ionised hydrogen",
     desc:"A huge red-pink cloud of hydrogen, glowing where massive young stars have formed."},
    {name:"Cat's Paw Protostars", type:"Hundreds of newborn stars", color:'#ffb36b', dark:'#8a4a2e', feature:'ice', orbit:365, r:13, au:25, yrs:1.4, spin:0.4, tilt:0.5,
     dia:"Embedded protostars", period:"—", day:"—", moons:"—", temp:"Warm dust",
     desc:"A swarm of protostars still buried in their dust clouds, heating the gas around them."},
    {name:"Cat's Paw Dark Filaments", type:"Dense dust lanes", color:'#5a4a4a', dark:'#221a1a', feature:'rocky', orbit:505, r:11, au:18, yrs:1.2, spin:0.4, tilt:0.68,
     dia:"Filaments across the paw", period:"—", day:"—", moons:"—", temp:"Cold dense dust",
     desc:"Dark filaments of dust that sculpt the nebula into its paw-like shape."}
  ]
}
];

/* ---------- derived data (mirrors data.js conventions) ---------- */
SITES.forEach(sys=>{
  // Scale site-local orbits/radii from legacy "map units" into AU-ish local units for the real-scale engine.
  // Keeps internal proportions but makes them navigable (sites are artistic/scenic, not orbital ephemerides).
  const scale = 0.003; // 700 legacy -> 2.1 AU
  (sys.stars||[]).forEach(st=>{ if(st.orbitR) st.orbitR = st.orbitR*scale; st.rAU = Math.max(0.01, (st.size||30)*0.002); });
  (sys.planets||[]).forEach(pl=>{
    if(typeof pl.orbit==='number') { pl.orbitAU = pl.orbit*scale; pl.orbit = pl.orbitAU; pl.au = +(pl.orbitAU.toFixed(3)); }
    if(typeof pl.r==='number') { pl.rVis = Math.max(0.001, pl.r*0.0008); }
    pl.pxPerAu = 1;
  });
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
    let pal=palettes[sys.siteKind]||palettes.nebula;
    if(sys.id==='veil') pal=['90,230,210','255,110,140','120,190,255','255,150,170','80,210,200'];
    if(sys.id==='horsehead') pal=['255,120,90','150,100,90','255,170,110','90,80,100','230,100,110'];
    if(sys.id==='catseye') pal=['90,230,200','120,200,255','255,140,130','170,240,230'];
    if(sys.id==='dumbbell') pal=['255,130,170','110,220,240','255,160,140','130,200,255'];
    if(sys.id==='tycho') pal=['255,150,120','120,200,255','255,200,150','150,160,255'];
    if(sys.id==='butterfly') pal=['255,130,170','110,220,240','255,160,120','130,200,255'];
    if(sys.id==='eskimo') pal=['110,230,210','255,170,110','120,200,255','255,200,150'];
    if(sys.id==='boomerang') pal=['110,190,255','230,240,255','255,170,120','140,210,255'];
    if(sys.id==='california') pal=['255,120,90','255,160,140','255,90,120','200,100,120'];
    if(sys.id==='bubble') pal=['90,220,230','120,190,255','255,140,130','255,180,120'];
    if(sys.id==='cocoon') pal=['255,120,160','110,170,255','255,160,120','200,120,220'];
    if(sys.id==='pacman') pal=['255,110,100','255,170,120','120,170,240','220,80,100'];
    if(sys.id==='monkeyhead') pal=['255,140,110','255,180,130','150,120,220','220,100,80'];
    if(sys.id==='seagull') pal=['255,120,140','255,180,150','110,170,240','230,110,140'];
    if(sys.id==='thor') pal=['90,230,210','120,190,255','255,170,120','180,240,220'];
    if(sys.id==='runchicken') pal=['255,110,150','255,160,130','120,170,240','230,90,130'];
    if(sys.id==='m78') pal=['120,170,255','180,220,255','90,130,220','230,240,255'];
    if(sys.id==='catspaw') pal=['255,110,150','255,150,120','180,110,220','230,90,110'];
    if(sys.id==='trifid') pal=['255,120,170','110,180,255','255,160,120','180,120,255'];
    if(sys.id==='swanneb') pal=['255,140,90','255,180,120','110,200,230','220,110,80'];
    if(sys.id==='flame') pal=['255,140,60','255,100,50','200,80,40','255,180,110'];
    if(sys.id==='iris') pal=['120,180,255','180,220,255','90,140,220','230,240,255'];
    if(sys.id==='pelican') pal=['255,100,110','255,150,120','110,170,240','220,90,120'];
    if(sys.id==='wizard') pal=['80,220,210','255,130,180','120,170,255','255,190,120'];
    sys.gasClouds=[];
    for(let i=0;i<30;i++){
      const th=R()*TAU, rad=70+Math.pow(R(),0.7)*(sys.siteKind==='pulsar'?380:500);
      sys.gasClouds.push({
        x:Math.cos(th)*rad, z:Math.sin(th)*rad, y:(R()-0.5)*rad*0.75,
        r:60+R()*160, col:pal[(R()*pal.length)|0], a:0.05+R()*0.09
      });
    }
  }
  if(sys.siteKind==='planetary'){
    const palettes={
      ring:['120,210,255','90,170,255','255,120,110','170,230,255','130,120,255'],
      helix:['90,210,230','255,140,90','120,180,255','255,180,120','80,230,210'],
      catseye:['90,230,200','120,200,255','255,140,130','170,240,230','140,140,255'],
      dumbbell:['255,130,170','110,220,240','255,160,140','130,200,255','230,120,150'],
      butterfly:['255,130,170','110,220,240','255,160,120','130,200,255','240,110,140'],
      eskimo:['110,230,210','255,170,110','120,200,255','255,200,150','90,220,200'],
      southernring:['90,220,210','255,150,120','120,190,255','255,190,150','150,140,255'],
      ghostjupiter:['110,230,240','255,150,120','120,200,255','255,190,150','100,220,230'],
      littledumbbell:['120,220,240','255,140,170','255,180,120','140,190,255','230,120,150']
    };
    const pal=palettes[sys.id]||palettes.helix;
    sys.gasClouds=[];
    const tilt=0.62;
    for(let i=0;i<38;i++){
      const th=R()*TAU, rad=145+Math.pow(R(),0.8)*135;
      sys.gasClouds.push({
        x:Math.cos(th)*rad, z:Math.sin(th)*rad*Math.cos(tilt), y:Math.sin(th)*rad*Math.sin(tilt)+(R()-0.5)*22,
        r:42+R()*72, col:pal[(R()*pal.length)|0], a:0.07+R()*0.11
      });
    }
  }
  if(sys.siteKind==='galaxy'){
    // spiral galaxy field: tilted disk of stars, blue young arms, warm core,
    // pink star-forming knots — a whole galaxy in miniature
    // (elliptical galaxies get a smooth golden ellipsoid swarm; ring galaxies
    //  get an old core, a wide young-star ring and — for the Cartwheel — spokes)
    const arms = ['andromeda','whirlpool','triangulum','sombra','pinwheel','bodes','blackeye','m83','m94','m74','ngc1300'].includes(sys.id) ? 2 : 1;
    const diskTilt = 0.62;
    sys.galaxyParticles=[];
    if(sys.ringGalaxy){
      for(let i=0;i<1500;i++){
        const kind=R();
        let x,y,z,tint;
        if(kind<0.28){ // old golden core
          const u=R()*2-1, th=R()*TAU, sq=Math.sqrt(1-u*u);
          const rad=72*Math.pow(R(),1.5);
          x=sq*Math.cos(th)*rad;
          const dz=sq*Math.sin(th)*rad;
          const dy=u*rad*0.55;
          y=dz*Math.sin(diskTilt)+dy*Math.cos(diskTilt);
          z=dz*Math.cos(diskTilt)-dy*Math.sin(diskTilt);
          tint=R()<0.7?'#ffe3ae':'#fff3dc';
        } else if(kind<0.92){ // bright young ring
          const th=R()*TAU;
          const ringR=sys.ringGalaxy==='hoag'?370:335;
          const rad=ringR+(R()-0.5)*(sys.ringGalaxy==='hoag'?46:64);
          const dx=Math.cos(th)*rad;
          const dz=Math.sin(th)*rad;
          const dy=(R()-0.5)*(10+rad*0.04);
          y=dz*Math.sin(diskTilt)+dy*Math.cos(diskTilt);
          z=dz*Math.cos(diskTilt)-dy*Math.sin(diskTilt);
          x=dx;
          const r2=R();
          tint=r2<0.10?'#ff9ec4':(r2<0.56?'#bcd4ff':(r2<0.86?'#e6f0ff':'#ffe0a8'));
        } else { // faint halo / gap stars
          const th=R()*TAU;
          const rad=120+R()*420;
          x=Math.cos(th)*rad;
          const dz=Math.sin(th)*rad;
          const dy=(R()-0.5)*22;
          y=dz*Math.sin(diskTilt)+dy*Math.cos(diskTilt);
          z=dz*Math.cos(diskTilt)-dy*Math.sin(diskTilt);
          tint='#8fa8c8';
        }
        sys.galaxyParticles.push({x,y,z,r:0.8+R()*1.8,a:0.30+R()*0.55,tw:R()*TAU,tint});
      }
      if(sys.ringGalaxy==='cartwheel'){
        for(let i=0;i<220;i++){ // radial spokes of dust & newborn stars
          const spoke=(i%10)/10*TAU+(R()-0.5)*0.14;
          const rad=70+R()*260;
          const dx=Math.cos(spoke)*rad;
          const dz=Math.sin(spoke)*rad;
          const dy=(R()-0.5)*8;
          sys.galaxyParticles.push({
            x:dx,
            y:dz*Math.sin(diskTilt)+dy*Math.cos(diskTilt),
            z:dz*Math.cos(diskTilt)-dy*Math.sin(diskTilt),
            r:0.8+R()*1.6,a:0.25+R()*0.5,tw:R()*TAU,
            tint:R()<0.55?'#ffb36b':'#ffd9a0'
          });
        }
      }
    } else if(sys.elliptical){
      for(let i=0;i<1500;i++){
        const u=R()*2-1, th=R()*TAU, sq=Math.sqrt(1-u*u);
        const rad=560*Math.pow(R(),1.42);
        const x=sq*Math.cos(th)*rad*1.12;
        const y=u*rad*0.64;
        const z=sq*Math.sin(th)*rad*0.86;
        const r2=R();
        const tint = r2<0.70?'#ffe3ae':(r2<0.88?'#fff3dc':(r2<0.95?'#ffcf8a':'#bcd4ff'));
        sys.galaxyParticles.push({
          x,y,z, r:0.8+R()*1.8, a:0.30+R()*0.55, tw:R()*TAU, tint
        });
      }
    } else {
      for(let i=0;i<1500;i++){
        const isCore=R()<0.28;
        let x,y,z,tint;
        if(isCore){
          const u=R()*2-1, th=R()*TAU, sq=Math.sqrt(1-u*u);
          const rad=90*Math.pow(R(),1.6);
          x=sq*Math.cos(th)*rad; z=sq*Math.sin(th)*rad; y=u*rad*0.55;
          tint=R()<0.75?'#ffe3ae':'#fff3dc';
        } else {
          const arm=Math.floor(R()*arms);
          const t=Math.pow(R(),0.62);
          const scatter=(R()-0.5)*(0.55*(1-t*0.45)+0.08);
          const ang=arm*TAU/arms + t*4.8 + scatter;
          const rad=22+t*440;
          let dx=Math.cos(ang)*rad, dz=Math.sin(ang)*rad;
          const dy=(R()-0.5)*(8+rad*0.09);
          y=dz*Math.sin(diskTilt)+dy*Math.cos(diskTilt);
          z=dz*Math.cos(diskTilt)-dy*Math.sin(diskTilt);
          x=dx;
          const r2=R();
          tint = r2<0.08?'#ff9ec4':(r2<0.42?'#bcd4ff':(r2<0.75?'#e6f0ff':'#ffe0a8'));
        }
        sys.galaxyParticles.push({
          x,y,z, r:0.8+R()*1.9, a:0.35+R()*0.6, tw:R()*TAU, tint
        });
      }
    }
  }
  if(sys.dustLane){
    // dark, tilted band of dust across the galaxy — drawn as silhouetted specks
    sys.dustParticles=[];
    for(let i=0;i<320;i++){
      const t=R()*2-1;
      const dx=t*470;
      const dz=(R()-0.5)*(52*(1-Math.abs(t)*0.35));
      const dy=(R()-0.5)*10;
      sys.dustParticles.push({
        x:dx,
        y:dz*Math.sin(0.62)+dy*Math.cos(0.62),
        z:dz*Math.cos(0.62)-dy*Math.sin(0.62),
        r:1.1+R()*3.2,a:0.18+R()*0.36
      });
    }
  }
  if(sys.siteKind==='cluster'){
    const dense = sys.id==='omega' || sys.id==='tucanae' || sys.id==='m13' || sys.id==='m22' || sys.id==='m4' || sys.id==='m15';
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
  if(sys.siteKind==='blackhole' || sys.stars.some(st=>st.blackHole)){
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

// REAL galaxy position for sites (continuous 3D universe, AU units) — matches data.js
SITES.forEach(sys=>{
  const LY_AU = 63241.07708426628;
  const rp = (typeof REAL_STAR_POS!=='undefined' && REAL_STAR_POS[sys.id]) ? REAL_STAR_POS[sys.id] : null;
  if(rp){
    sys.galaxyPos = { x: rp.x*LY_AU, y: rp.z*LY_AU, z: rp.y*LY_AU };
  } else {
    const eff = (sys.ly||0)*LY_AU;
    const dmag = Math.hypot(sys.dir[0], sys.dir[1]) || 1;
    sys.galaxyPos = { x: sys.dir[0]/dmag*eff, y: 0, z: sys.dir[1]/dmag*eff };
  }
  sys.galaxyPosLy = { x: sys.galaxyPos.x/LY_AU, y: sys.galaxyPos.y/LY_AU, z: sys.galaxyPos.z/LY_AU };
});
