/* ============================================================
   data.js — Stellar catalogue: 162 star systems, their stars
   and planets. Real systems / real exoplanets where known
   (candidates are labelled as candidates).
   Sizes & orbital distances are compressed for flyability —
   in this 3D universe each system is a playable "stage".
   ============================================================ */
const SYSTEMS = [
{
  id:'sol', name:'Sol — Solar System', ly:0, dir:[0,0], habitable:'Earth',
  tagline:'Our home system · 8 planets',
  desc:'The Sun and its eight planets — from swift Mercury to the windy giant Neptune. You start your career here.',
  stars:[
    {name:'Sun', type:'G-type main-sequence star', color:'#ffb340', glow:'#ff9a2e', size:46,
     dia:'1.39 million km', temp:'5,505 °C surface', orbitR:0, psec:0, phase:0,
     desc:'99.86% of all mass in the Solar System. Fuses 600 million tonnes of hydrogen every second.'}
  ],
  planets:[
    {name:'Mercury', type:'Terrestrial planet', color:'#b8a89a', dark:'#6e6259', feature:'mercury', orbit:180, r:5, au:0.387, yrs:0.241, spin:0.15, tilt:0.1,
     dia:'4,879 km', period:'88 days', day:'59 Earth days', moons:'0', temp:'167 °C avg',
     desc:'Smallest planet, closest to the Sun. A cratered iron world swinging between −180 °C nights and 430 °C days, yet water ice hides in polar shadow.'},
    {name:'Venus', type:'Terrestrial planet', color:'#e8c88a', dark:'#9a7a45', feature:'venus', orbit:262, r:9, au:0.723, yrs:0.615, spin:-0.08, tilt:0.4,
     dia:'12,104 km', period:'225 days', day:'243 days · retrograde', moons:'0', temp:'464 °C',
     desc:'A runaway greenhouse under sulphuric-acid clouds — the hottest planet, spinning backwards beneath a golden veil.'},
    {name:'Earth', type:'Terrestrial planet', color:'#3b82f6', dark:'#1e3a6e', feature:'earth', orbit:365, r:10, au:1, yrs:1, spin:1.4, tilt:0.41, moon:true,
     dia:'12,742 km', period:'365.25 days', day:'23.9 hours', moons:'1 (the Moon)', temp:'15 °C avg',
     desc:'Our home — the only known world with liquid-water oceans and life. A pale blue dot suspended in a sunbeam.'},
    {name:'Mars', type:'Terrestrial planet', color:'#d96a3b', dark:'#7a3418', feature:'mars', orbit:462, r:7, au:1.524, yrs:1.881, spin:1.3, tilt:0.44,
     dia:'6,779 km', period:'687 days', day:'24.6 hours', moons:'2', temp:'−65 °C avg',
     desc:'A cold rust-red desert with the tallest volcano and deepest canyon in the Solar System — and riverbeds that whisper of lost water.'},
    {name:'Jupiter', type:'Gas giant', color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:700, r:30, au:5.2, yrs:11.86, spin:3.2, tilt:0.05, bands:true,
     dia:'139,820 km', period:'11.9 years', day:'9.9 hours', moons:'95', temp:'−110 °C',
     desc:'More massive than all other planets combined. The Great Red Spot is a storm wider than Earth, raging for centuries.'},
    {name:'Saturn', type:'Gas giant — ringed', color:'#e3cfa3', dark:'#9a855e', feature:'saturn', orbit:925, r:25, au:9.54, yrs:29.45, spin:3.0, tilt:0.47, bands:true, rings:true,
     dia:'116,460 km', period:'29.4 years', day:'10.7 hours', moons:'146', temp:'−140 °C',
     desc:'Its rings span 280,000 km yet are only ~10 metres thick. Saturn is so light it would float in a big enough ocean.'},
    {name:'Uranus', type:'Ice giant', color:'#8fd8dd', dark:'#3f7d88', feature:'uranus', orbit:1125, r:17, au:19.2, yrs:84, spin:2.0, tilt:1.71, rings:true, ringColor:'rgba(170,230,235,.75)',
     dia:'50,724 km', period:'84 years', day:'17.2 hours', moons:'28', temp:'−195 °C',
     desc:'Knocked onto its side long ago — it rolls around the Sun tilted at 98°, poles taking turns facing the Sun for 21 years.'},
    {name:'Neptune', type:'Ice giant', color:'#4169e1', dark:'#1d2f6e', feature:'neptune', orbit:1300, r:16, au:30.1, yrs:164.8, spin:1.8, tilt:0.49,
     dia:'49,244 km', period:'164.8 years', day:'16.1 hours', moons:'16', temp:'−200 °C',
     desc:'The most distant planet, with the fastest winds in the Solar System (2,100 km/h). Found by mathematics before telescopes.'},
  ],
  belt:[535,655,340]
},
{
  id:'alpha', name:'Alpha Centauri', ly:4.37, dir:[0.6,0.8], habitable:'Alpha Centauri Ab',
  tagline:'Triple star · nearest neighbours · 1 candidate world',
  desc:'Our nearest stellar neighbours: two Sun-like stars (A & B) orbiting each other, plus little red Proxima far away. Proxima hosts its own planetary system, charted as a separate destination.',
  stars:[
    {name:'Alpha Centauri A', type:'G2 V · Sun-like', color:'#ffd27a', glow:'#ffbe55', size:42, dia:'1.22 million km', temp:'5,790 °C', orbitR:38, psec:75, phase:0.4,
     desc:'A near-twin of our Sun, slightly larger and brighter, in a centuries-long dance with its sister star.'},
    {name:'Alpha Centauri B', type:'K1 V · orange dwarf', color:'#ffab5e', glow:'#ff8c3b', size:34, dia:'1.02 million km', temp:'5,260 °C', orbitR:38, psec:75, phase:0.4+Math.PI,
     desc:'The smaller, warmer-orange sister star. From its planets you would see a brilliant twin sun.'},
    {name:'Proxima Centauri', type:'M5.5 V · red dwarf', color:'#ff6a4d', glow:'#e63f22', size:20, dia:'196,000 km', temp:'3,042 °C', orbitR:660, psec:950, phase:2.2,
     desc:'The closest star to the Sun (4.25 ly) — a flare-star red dwarf with at least three planets, including one in the habitable zone.'}
  ],
  planets:[
    {name:'Alpha Centauri Ab', type:'Candidate exoplanet · around A', parent:-1, color:'#8fc7a8', dark:'#3f6b52', feature:'earthlike', orbit:315, r:5.5, au:1.1, yrs:1.15, spin:1.4, tilt:0.3,
     dia:'≈ Earth-size (candidate)', period:'≈ 1.1 years', day:'Unknown', moons:'Unknown', temp:'Temperate (est.)',
     desc:'A candidate Earth-sized planet reported in 2025 orbiting the Sun-like star A — if confirmed, a temperate world with two suns in its sky.'},
  ]
},
{
  id:'barnard', name:"Barnard's Star", ly:5.96, dir:[-0.8,0.6], habitable:'Barnard b',
  tagline:'Ancient red dwarf · 2 worlds',
  desc:'A 10-billion-year-old red dwarf — one of the oldest, closest stars. Its planet Barnard b is among the smallest rocky worlds known.',
  stars:[
    {name:"Barnard's Star", type:'M4 V · red dwarf', color:'#ff7a52', glow:'#e64f26', size:24, dia:'≈ 240,000 km', temp:'3,134 °C', orbitR:0, psec:0, phase:0,
     desc:'The fastest-moving star in our sky (it drifts 10 arc-seconds a year) and possibly the oldest nearby star.'}
  ],
  planets:[
    {name:'Barnard b', type:'Rocky exoplanet', color:'#b59a80', dark:'#6e5847', feature:'rocky', orbit:210, r:5, au:0.029, yrs:0.0086, spin:1.5, tilt:0.3,
     dia:'≈ 3,900 km (est.)', period:'3.15 days', day:'Tidally locked?', moons:'Unknown', temp:'≈ 125 °C eq.',
     desc:'A sub-Earth rocky planet (about 70% of Earth’s mass) found in 2024 — a scorched pebble racing around its red dwarf every 3.15 days.'},
    {name:'Barnard candidate c', type:'Candidate exoplanet', color:'#8fa8c9', dark:'#4d6484', feature:'ice', orbit:330, r:5, au:0.32, yrs:0.64, spin:1.2, tilt:0.5,
     dia:'Candidate signal', period:'≈ 233 days (candidate)', day:'Unknown', moons:'Unknown', temp:'Cold (est.)',
     desc:'A candidate planet signal reported in 2024, still being checked against starspots. Future telescopes should confirm or deny it.'},
  ]
},
{
  id:'trappist', name:'TRAPPIST-1', ly:39.5, dir:[0.2,-1], habitable:'TRAPPIST-1e',
  tagline:'Ultra-cool dwarf · 7 Earth-size planets',
  desc:'A dim red dwarf with seven Earth-sized planets packed tighter than Mercury’s orbit — three in the habitable zone. A famous system in real life!',
  stars:[
    {name:'TRAPPIST-1', type:'M8 V · ultra-cool dwarf', color:'#ff8a5c', glow:'#e05e2e', size:20, dia:'≈ 164,000 km', temp:'2,566 °C', orbitR:0, psec:0, phase:0,
     desc:'Barely a star at all — Jupiter-sized, glowing dull red, orbited by a whole chain of Earth-sized worlds.'}
  ],
  planets:[
    {name:'TRAPPIST-1b', type:'Rocky exoplanet', color:'#b08568', dark:'#6b4c36', feature:'rocky', orbit:185, r:6, au:0.0115, yrs:0.0041, spin:1.6, tilt:0.2,
     dia:'≈ 13,900 km', period:'1.51 days', day:'Tidally locked', moons:'None seen', temp:'≈ 127 °C eq.',
     desc:'The innermost world — an airless, blistering rock where a year lasts 36 hours.'},
    {name:'TRAPPIST-1c', type:'Rocky exoplanet', color:'#c2a284', dark:'#77604a', feature:'rocky', orbit:222, r:6, au:0.0158, yrs:0.0066, spin:1.6, tilt:0.2,
     dia:'≈ 13,700 km', period:'2.42 days', day:'Tidally locked', moons:'None seen', temp:'≈ 69 °C eq.',
     desc:'Earth’s near-twin in size, but a baking bare rock — Webb telescope data hints it may have lost any atmosphere to its star.'},
    {name:'TRAPPIST-1d', type:'Rocky exoplanet', color:'#a8b89a', dark:'#5f7052', feature:'rocky', orbit:262, r:5.5, au:0.0214, yrs:0.011, spin:1.5, tilt:0.25,
     dia:'≈ 12,400 km', period:'4.05 days', day:'Tidally locked?', moons:'None seen', temp:'≈ 15 °C eq.',
     desc:'At the hot edge of the habitable zone — could be a steamy water world, or a bone-dry rock.'},
    {name:'TRAPPIST-1e', type:'Rocky exoplanet · habitable zone', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:302, r:6, au:0.028, yrs:0.0168, spin:1.5, tilt:0.3,
     dia:'≈ 13,000 km', period:'6.10 days', day:'Unknown', moons:'None seen', temp:'≈ −22 °C eq.',
     desc:'⭐ The most likely of the seven to host oceans — density measurements suggest a rocky core with possible water and atmosphere.'},
    {name:'TRAPPIST-1f', type:'Rocky exoplanet · habitable zone', color:'#8fb8c9', dark:'#476b7a', feature:'earthlike', orbit:345, r:6, au:0.037, yrs:0.0252, spin:1.4, tilt:0.3,
     dia:'≈ 13,200 km', period:'9.21 days', day:'Unknown', moons:'None seen', temp:'≈ −54 °C eq.',
     desc:'A slightly cold Earth-sized world at the outer habitable zone — thick ice caps possible, oceans beneath.'},
    {name:'TRAPPIST-1g', type:'Rocky exoplanet · habitable zone', color:'#93b5a8', dark:'#4d6b60', feature:'earthlike', orbit:390, r:6.5, au:0.045, yrs:0.0338, spin:1.4, tilt:0.35,
     dia:'≈ 14,200 km', period:'12.35 days', day:'Unknown', moons:'None seen', temp:'≈ −74 °C eq.',
     desc:'The largest of the seven, on the chilly outer edge of the temperate zone.'},
    {name:'TRAPPIST-1h', type:'Rocky exoplanet', color:'#a9b8cc', dark:'#5d6f88', feature:'ice', orbit:435, r:5, au:0.06, yrs:0.0515, spin:1.3, tilt:0.4,
     dia:'≈ 12,100 km', period:'18.77 days', day:'Unknown', moons:'None seen', temp:'≈ −104 °C eq.',
     desc:'The outermost, coldest world of the chain — a frozen Earth-like rock in the red twilight.'},
  ]
},
{
  id:'tauceti', name:'Tau Ceti', ly:11.9, dir:[-0.3,-0.95], habitable:'Tau Ceti e',
  tagline:'Sun-like neighbour · 2 temperate worlds',
  desc:'One of the closest Sun-like stars — so Earth-like it needs no translation. Its planets e and f sit in the habitable zone.',
  stars:[
    {name:'Tau Ceti', type:'G8 V · Sun-like', color:'#ffe3ae', glow:'#ffc266', size:40, dia:'≈ 1,180,000 km', temp:'5,344 °C', orbitR:0, psec:0, phase:0,
     desc:'A calm, ancient star only 12 ly away — a favourite destination in real science-fiction, with a debris disc like a young Solar System.'}
  ],
  planets:[
    {name:'Tau Ceti e', type:'Super-Earth exoplanet · habitable zone', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:270, r:6, au:0.54, yrs:0.54, spin:1.4, tilt:0.3,
     dia:'≈ 14,600 km (est.)', period:'168 days', day:'Unknown', moons:'Unknown', temp:'≈ −18 °C eq.',
     desc:'⭐ A super-Earth in the temperate zone of a Sun-like star — with a bit of greenhouse gas, it could be shirt-sleeve weather.'},
    {name:'Tau Ceti f', type:'Super-Earth exoplanet · outer habitable zone', color:'#8fa8c9', dark:'#4d6484', feature:'earthlike', orbit:420, r:7, au:1.34, yrs:1.63, spin:1.3, tilt:0.4,
     dia:'≈ 17,000 km (est.)', period:'≈ 636 days', day:'Unknown', moons:'Unknown', temp:'≈ −60 °C eq.',
     desc:'A larger, colder super-Earth at the outer edge of the habitable zone — an icy ocean world candidate.'},
  ]
},
{
  id:'kepler16', name:'Kepler-16', ly:245, dir:[-0.55,0.85], habitable:'Kepler-16b',
  tagline:'Binary stars · the real Tatooine',
  desc:'Two suns — an orange dwarf and a red dwarf — orbited by a Saturn-sized planet. Sunsets here come in pairs: the real-life Tatooine!',
  stars:[
    {name:'Kepler-16 A', type:'K dwarf', color:'#ffb36b', glow:'#ff9a3d', size:32, dia:'≈ 620,000 km', temp:'4,450 °C', orbitR:27, psec:20, phase:0,
     desc:'The bright orange primary. Together with its little companion it lights the circumbinary planet.'},
    {name:'Kepler-16 B', type:'M dwarf · red dwarf', color:'#ff6a4d', glow:'#e63f22', size:16, dia:'≈ 160,000 km', temp:'3,300 °C', orbitR:27, psec:20, phase:Math.PI,
     desc:'A small red dwarf whirling around the orange star every 41 days — causing double shadows and double sunsets.'}
  ],
  planets:[
    {name:'Kepler-16b', type:'Gas giant · circumbinary', parent:-1, color:'#cbb59a', dark:'#7d6750', feature:'jupiter', orbit:360, r:19, au:0.705, yrs:0.63, spin:2.2, tilt:0.15, bands:true,
     dia:'≈ 84,000 km (Saturn-size)', period:'228 days', day:'Unknown', moons:'Unknown', temp:'−56 to −100 °C',
     desc:'🪐 The first confirmed circumbinary planet — a Saturn-mass giant orbiting BOTH suns. Standing on its moons (if any), you’d watch two sunsets a day.'},
  ]
},
{
  id:'kepler186', name:'Kepler-186', ly:582, dir:[0.95,-0.35], habitable:'Kepler-186f',
  tagline:'Orange dwarf · first Earth-size habitable world',
  desc:'Home of Kepler-186f — the first Earth-sized planet ever found in another star’s habitable zone.',
  stars:[
    {name:'Kepler-186', type:'M1 V · red dwarf', color:'#ff9a66', glow:'#e8762e', size:28, dia:'≈ 650,000 km', temp:'3,788 °C', orbitR:0, psec:0, phase:0,
     desc:'A red dwarf half the Sun’s width — dimmer, but its habitable zone is close and cosy.'}
  ],
  planets:[
    {name:'Kepler-186b', type:'Rocky exoplanet', color:'#b59a80', dark:'#6e5847', feature:'rocky', orbit:165, r:4.5, au:0.039, yrs:0.021, spin:1.6, tilt:0.25,
     dia:'≈ 11,900 km', period:'3.9 days', day:'Tidally locked', moons:'None seen', temp:'Hot (est.)', desc:'A Mercury-sized scorched rock.'},
    {name:'Kepler-186c', type:'Rocky exoplanet', color:'#a8978a', dark:'#65584c', feature:'rocky', orbit:205, r:4.8, au:0.078, yrs:0.045, spin:1.5, tilt:0.25,
     dia:'≈ 12,200 km', period:'7.3 days', day:'Tidally locked?', moons:'None seen', temp:'Warm (est.)', desc:'Earth’s size, but a hot, airless rock close to its dwarf star.'},
    {name:'Kepler-186d', type:'Rocky exoplanet', color:'#9db2a0', dark:'#57685c', feature:'rocky', orbit:248, r:5, au:0.121, yrs:0.079, spin:1.5, tilt:0.3,
     dia:'≈ 12,600 km', period:'13.3 days', day:'Unknown', moons:'None seen', temp:'Cool (est.)', desc:'A cool Earth-sized world still too close to be temperate.'},
    {name:'Kepler-186e', type:'Rocky exoplanet', color:'#8fb8a8', dark:'#4a6b5e', feature:'earthlike', orbit:295, r:5.3, au:0.182, yrs:0.145, spin:1.4, tilt:0.3,
     dia:'≈ 12,900 km', period:'22.4 days', day:'Unknown', moons:'None seen', temp:'Cold (est.)', desc:'Earth-sized and getting chilly — nearer the temperate edge.'},
    {name:'Kepler-186f', type:'Earth-size exoplanet · habitable zone', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:350, r:6.5, au:0.356, yrs:0.532, spin:1.4, tilt:0.35,
     dia:'≈ 13,500 km', period:'129.9 days', day:'Unknown', moons:'None seen', temp:'≈ −65 °C eq.',
     desc:'⭐ The first Earth-size planet found in another system’s habitable zone (2014). At noon it would look like Earth’s sunset — a dim red sun, forever summer-evening.'},
  ]
},
{
  id:'kepler452', name:'Kepler-452', ly:1790, dir:[0.75,0.65], habitable:'Kepler-452b',
  tagline:'Sun-like star · Earth’s older cousin',
  desc:'A Sun-like star 1,790 ly away with a rocky planet just 5% farther from its sun than Earth is from ours.',
  stars:[
    {name:'Kepler-452', type:'G2 V · Sun-like', color:'#ffd27a', glow:'#ffbe55', size:44, dia:'≈ 1,540,000 km', temp:'5,757 °C', orbitR:0, psec:0, phase:0,
     desc:'An older, slightly larger twin of the Sun (6 billion years old) — our star’s future, seen in a mirror.'}
  ],
  planets:[
    {name:'Kepler-452b', type:'Rocky exoplanet · “Earth’s cousin”', color:'#85b8a0', dark:'#426654', feature:'earthlike', orbit:360, r:9, au:1.046, yrs:1.05, spin:1.4, tilt:0.4,
     dia:'≈ 20,700 km (est., ~60% wider)', period:'385 days', day:'Unknown', moons:'Unknown', temp:'≈ −8 °C eq.',
     desc:'⭐ Nicknamed Earth’s cousin: a rocky world in the temperate zone of a near-twin sun, where a year is 385 days. 1,790 ly away — the longest warp jump on the chart!'},
  ]
},
{
  id:'proxima', name:'Proxima Centauri', ly:4.246, dir:[0.55,0.83], habitable:'Proxima b',
  tagline:'Closest star to the Sun · our nearest exoplanets',
  desc:'A close-up visit to our nearest stellar neighbour — a flare-spitting red dwarf with at least three planets. Look far across the system and you will spot the bright twin suns of Alpha Centauri A & B, 4.25 ly away in reality.',
  stars:[
    {name:'Proxima Centauri', type:'M5.5 V · red dwarf', color:'#ff6a4d', glow:'#e63f22', size:21, dia:'≈ 196,000 km', temp:'3,042 °C', orbitR:0, psec:0, phase:0,
     desc:'The closest star to our Sun — famously restless, throwing superflares that would strip the atmospheres of its planets.'},
    {name:'Alpha Centauri A (distant)', type:'G2 V · Sun-like · 4.25 ly away in reality', color:'#ffd27a', glow:'#ffbe55', size:40, dia:'1.22 million km', temp:'5,790 °C', orbitR:1500, psec:4200, phase:0.8,
     desc:'Our Sun’s nearest neighbour system, seen from Proxima: two bright suns bound to Proxima’s family.'},
    {name:'Alpha Centauri B (distant)', type:'K1 V · orange dwarf', color:'#ffab5e', glow:'#ff8c3b', size:32, dia:'1.02 million km', temp:'5,260 °C', orbitR:1500, psec:4200, phase:0.8+Math.PI,
     desc:'The orange sister to Alpha A — from Proxima, the pair shines as a brilliant double star.'}
  ],
  planets:[
    {name:'Proxima d', type:'Rocky exoplanet', color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:95, r:4, au:0.029, yrs:0.014, spin:1.6, tilt:0.3,
     dia:'≈ 8,700 km (est.)', period:'5.1 days', day:'Tidally locked?', moons:'Unknown', temp:'≈ −173 °C eq.',
     desc:'One of the smallest exoplanets ever found, racing around its red dwarf every five days.'},
    {name:'Proxima b', type:'Rocky exoplanet · habitable zone', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:152, r:6, au:0.0485, yrs:0.0308, spin:1.4, tilt:0.35,
     dia:'≥ 12,100 km (est.)', period:'11.2 days', day:'Maybe tidally locked', moons:'Unknown', temp:'≈ −18 °C eq.',
     desc:'⭐ Earth-mass, temperate, and around our closest star — the most famous exoplanet of all. The Breakthrough Starshot probes aim right here.'},
    {name:'Proxima c', type:'Candidate exoplanet', color:'#9db8d9', dark:'#4c6a8f', feature:'ice', orbit:235, r:6.5, au:1.48, yrs:5.5, spin:1.2, tilt:0.5,
     dia:'Candidate super-Earth', period:'≈ 5.5 years (candidate)', day:'Unknown', moons:'Unknown', temp:'≈ −234 °C eq.',
     desc:'A candidate cold super-Earth on a wide orbit — it may one day be imaged directly, a speck of light beside its flare star.'},
  ]
},
{
  id:'sirius', name:'Sirius', ly:8.6, dir:[0.9,0.45], habitable:'Sirius debris belt',
  tagline:'Binary · brightest star + white dwarf',
  desc:'The brightest star in Earth’s sky, paired with a white-dwarf ember — the collapsed core of a once-bigger star. No confirmed planets yet, so we chart its dusty debris and comet reservoir.',
  stars:[
    {name:'Sirius A', type:'A1 V · blue-white star', color:'#e6efff', glow:'#9fc4ff', size:48, dia:'≈ 1.71 million km', temp:'9,940 °C', orbitR:140, psec:170, phase:0,
     desc:'Twice the Sun’s mass, blazing blue-white — the Dog Star. Its brilliant light dances in Earth’s winter sky.'},
    {name:'Sirius B', type:'White dwarf · stellar ember', color:'#dfeaff', glow:'#aecbff', size:11, dia:'≈ 11,300 km (Earth-size!)', temp:'≈ 25,000 °C surface', orbitR:140, psec:170, phase:Math.PI,
     desc:'A Earth-sized ball of degenerate matter weighing as much as the Sun — the first white dwarf ever found.'}
  ],
  planets:[
    {name:'Sirius debris belt', type:'Debris feature · no confirmed planets', color:'#a8978a', dark:'#65584c', feature:'rocky', orbit:420, r:7, au:1.5, yrs:1.84, spin:1.0, tilt:0.4,
     dia:'Dust & rubble field', period:'≈ 1.8 years (zone)', day:'—', moons:'—', temp:'Cold (est.)',
     desc:'Infrared telescopes see a dusty ring of colliding rubble around Sirius — a planetary system still sweeping up, or one already swept clean by the binary.'},
    {name:'Sirius comet reservoir', type:'Cometary feature (charted)', color:'#9fc4e8', dark:'#4d6b8c', feature:'ice', orbit:690, r:8, au:6, yrs:14.7, spin:1.1, tilt:0.6,
     dia:'Comet swarm', period:'≈ 15 years (zone)', day:'—', moons:'—', temp:'Frozen (est.)',
     desc:'A scattered cloud of icy bodies feeding short-period comets toward the twin suns.'},
  ]
},
{
  id:'eridani', name:'Epsilon Eridani', ly:10.5, dir:[-0.2,0.98], habitable:'Epsilon Eridani b',
  tagline:'Young Sun-like star · ringed debris disk',
  desc:'A youthful, restless K-dwarf only 10 ly away, ringed by a dusty debris disk like a baby Solar System — and a long-debated giant planet.',
  belt:[570,640,200],
  stars:[
    {name:'Epsilon Eridani', type:'K2 V · orange dwarf', color:'#ffbf80', glow:'#ff9e4d', size:38, dia:'≈ 1,014,000 km', temp:'5,084 °C', orbitR:0, psec:0, phase:0,
     desc:'A Sun-like youngster (800 million years old) with stellar tantrums — its flares would make Earth’s aurora look tame.'}
  ],
  planets:[
    {name:'Epsilon Eridani b', type:'Candidate gas giant', color:'#cbb59a', dark:'#7d6750', feature:'jupiter', orbit:520, r:17, au:3.53, yrs:6.6, spin:2.4, tilt:0.2, bands:true,
     dia:'≈ 1.2× Jupiter (est.)', period:'≈ 7 years', day:'Unknown', moons:'Unknown', temp:'≈ −90 °C (est.)',
     desc:'A Jupiter-like giant reported since 2000 and debated ever since — JWST imaging hints it may be real, shepherding the outer dust rings.'},
    {name:'Eri debris disk', type:'Debris disk feature', color:'#b59a80', dark:'#6e5847', feature:'rocky', orbit:660, r:13, au:20, yrs:89, spin:0.9, tilt:0.35, rings:true,
     dia:'Dust belts to 110 AU', period:'—', day:'—', moons:'—', temp:'Frozen (est.)',
     desc:'Two icy dust belts encircle this young system — the raw material of planets, caught in the act of building.'},
  ]
},
{
  id:'wolf359', name:'Wolf 359', ly:7.86, dir:[-0.85,-0.5], habitable:'Wolf 359 c',
  tagline:'Faint red dwarf · candidate temperate world',
  desc:'One of the nearest and faintest stars — a dim red ember hosting candidate planets, one grazing the habitable zone.',
  stars:[
    {name:'Wolf 359', type:'M6 V · red dwarf', color:'#ff6a4d', glow:'#e63f22', size:17, dia:'≈ 118,000 km', temp:'2,804 °C', orbitR:0, psec:0, phase:0,
     desc:'So dim it needs a telescope from Earth, yet only 7.9 ly away — and prone to sudden flares.'}
  ],
  planets:[
    {name:'Wolf 359 b', type:'Candidate exoplanet', color:'#a8978a', dark:'#65584c', feature:'rocky', orbit:230, r:5.5, au:1.1, yrs:2.7, spin:1.4, tilt:0.4,
     dia:'Candidate (unconfirmed)', period:'≈ 2.7 years (candidate)', day:'Unknown', moons:'Unknown', temp:'Cold (est.)',
     desc:'A candidate planet reported in 2019 — still awaiting confirmation against the star’s own magnetic tantrums.'},
    {name:'Wolf 359 c', type:'Candidate exoplanet · habitable-zone edge', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:320, r:5.5, au:0.21, yrs:0.27, spin:1.4, tilt:0.4,
     dia:'Candidate super-Earth', period:'≈ 100 days (candidate)', day:'Unknown', moons:'Unknown', temp:'Temperate edge (est.)',
     desc:'A candidate temperate super-Earth reported in 2021 — if real, a nearby world to scrutinise with future telescopes.'},
  ]
},
{
  id:'lalande', name:'Lalande 21185', ly:8.3, dir:[0.1,-1], habitable:'Lalande 21185 b',
  tagline:'Nearest red dwarf of its kind · 2 super-Earths',
  desc:'The fourth-closest star system — a quiet red dwarf with two confirmed super-Earths, one in the temperate zone.',
  stars:[
    {name:'Lalande 21185', type:'M2 V · red dwarf', color:'#ff7a52', glow:'#e64f26', size:21, dia:'≈ 270,000 km', temp:'3,800 °C', orbitR:0, psec:0, phase:0,
     desc:'Calm for a red dwarf and bright enough for amateur telescopes — a favourite target for planet hunters.'}
  ],
  planets:[
    {name:'Lalande 21185 b', type:'Super-Earth exoplanet · temperate', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:195, r:6, au:0.078, yrs:0.035, spin:1.5, tilt:0.35,
     dia:'≥ 13,000 km (est.)', period:'12.95 days', day:'Unknown', moons:'Unknown', temp:'≈ −16 °C eq.',
     desc:'⭐ A temperate super-Earth just 8.3 ly away — confirmed in 2024 after decades of hints.'},
    {name:'Lalande 21185 c', type:'Super-Earth exoplanet', color:'#8fa8c9', dark:'#4d6484', feature:'ice', orbit:365, r:7, au:1.08, yrs:1.64, spin:1.3, tilt:0.45,
     dia:'≥ 16,000 km (est.)', period:'≈ 1.6 years', day:'Unknown', moons:'Unknown', temp:'≈ −155 °C eq.',
     desc:'A colder, larger super-Earth on a wide orbit — a mini-Neptune’s rocky cousin.'},
  ]
},
{
  id:'toi700', name:'TOI 700', ly:101, dir:[0.65,-0.75], habitable:'TOI 700 d',
  tagline:'TESS discovery · 4 planets, 1 temperate',
  desc:'A quiet red dwarf 101 ly away with four planets — including a temperate Earth-size world TESS found in 2020.',
  stars:[
    {name:'TOI 700', type:'M dwarf', color:'#ff7a52', glow:'#e64f26', size:22, dia:'≈ 290,000 km', temp:'3,480 °C', orbitR:0, psec:0, phase:0,
     desc:'Unusually calm for a red dwarf — no flares seen in years, which makes its planets promising places to look for air.'}
  ],
  planets:[
    {name:'TOI 700 b', type:'Rocky exoplanet', color:'#b59a80', dark:'#6e5847', feature:'rocky', orbit:180, r:5, au:0.032, yrs:0.027, spin:1.6, tilt:0.3,
     dia:'≈ 11,300 km', period:'9.98 days', day:'Tidally locked?', moons:'None seen', temp:'Hot (est.)', desc:'The innermost, scorched rocky world of the four.'},
    {name:'TOI 700 c', type:'Rocky exoplanet', color:'#a8978a', dark:'#65584c', feature:'rocky', orbit:222, r:5.5, au:0.065, yrs:0.044, spin:1.5, tilt:0.3,
     dia:'≈ 12,400 km', period:'16.05 days', day:'Unknown', moons:'None seen', temp:'Warm (est.)', desc:'Earth-sized and warm — likely another bare rock.'},
    {name:'TOI 700 e', type:'Rocky exoplanet', color:'#8fb8a8', dark:'#4a6b5e', feature:'earthlike', orbit:268, r:5, au:0.093, yrs:0.077, spin:1.5, tilt:0.35,
     dia:'≈ 11,700 km', period:'27.8 days', day:'Unknown', moons:'None seen', temp:'Cool (est.)', desc:'A newer addition found in 2023, wedged between c and d.'},
    {name:'TOI 700 d', type:'Rocky exoplanet · habitable zone', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:315, r:6, au:0.103, yrs:0.102, spin:1.4, tilt:0.35,
     dia:'≈ 12,800 km', period:'37.4 days', day:'Unknown', moons:'None seen', temp:'≈ −4 °C eq.',
     desc:'⭐ Earth-size and temperate around a quiet star — a prime target for the James Webb telescope to sniff for an atmosphere.'},
  ]
},
{
  id:'lhs1140', name:'LHS 1140', ly:49, dir:[-0.5,0.85], habitable:'LHS 1140 b',
  tagline:'Super-Earth in the habitable zone',
  desc:'A red dwarf 49 ly away whose planet b is one of the best rocky habitable-zone worlds known — and possibly a water world.',
  stars:[
    {name:'LHS 1140', type:'M4.5 V · red dwarf', color:'#ff7a52', glow:'#e64f26', size:23, dia:'≈ 240,000 km', temp:'3,100 °C', orbitR:0, psec:0, phase:0,
     desc:'A quiet red dwarf whose temperate super-Earth may be a snowball world with a gigantic ocean.'}
  ],
  planets:[
    {name:'LHS 1140 c', type:'Rocky exoplanet', color:'#b59a80', dark:'#6e5847', feature:'rocky', orbit:185, r:5, au:0.026, yrs:0.011, spin:1.6, tilt:0.3,
     dia:'≈ 9,700 km', period:'3.8 days', day:'Tidally locked', moons:'None seen', temp:'Hot (est.)', desc:'A hot Earth-size rock close to the dwarf star.'},
    {name:'LHS 1140 b', type:'Rocky super-Earth · habitable zone', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:305, r:9, au:0.087, yrs:0.068, spin:1.4, tilt:0.4,
     dia:'≈ 18,400 km (mass 6.5× Earth)', period:'24.7 days', day:'Unknown', moons:'None seen', temp:'≈ −43 °C eq. (warmer with air)',
     desc:'⭐ A heavyweight super-Earth in the habitable zone — recent Webb data hints it could be an icy “eyeball” ocean world.'},
  ]
},
{
  id:'k218', name:'K2-18', ly:124, dir:[0.3,0.95], habitable:'K2-18b',
  tagline:'Sub-Neptune with a possible ocean',
  desc:'A red dwarf whose sub-Neptune K2-18b shows water vapour — and a whiff of a gas made by Earth plankton. The claim is debated, the fascination is real.',
  stars:[
    {name:'K2-18', type:'M2.5 V · red dwarf', color:'#ff7a52', glow:'#e64f26', size:22, dia:'≈ 260,000 km', temp:'3,500 °C', orbitR:0, psec:0, phase:0,
     desc:'A cool red dwarf 124 ly away, host to two of the most talked-about exoplanets in astronomy.'}
  ],
  planets:[
    {name:'K2-18c', type:'Rocky exoplanet', color:'#a8978a', dark:'#65584c', feature:'rocky', orbit:190, r:6, au:0.06, yrs:0.025, spin:1.5, tilt:0.3,
     dia:'≈ 13,000 km (est.)', period:'9.2 days', day:'Tidally locked?', moons:'Unknown', temp:'Warm (est.)', desc:'The inner rocky companion — a super-Earth skimming its dwarf star.'},
    {name:'K2-18b', type:'Sub-Neptune · possible ocean world', color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:290, r:11, au:0.142, yrs:0.09, spin:1.6, tilt:0.4,
     dia:'≈ 29,300 km', period:'32.9 days', day:'Unknown', moons:'Unknown', temp:'≈ −2 °C eq.',
     desc:'⭐ A “Hycean” candidate: hydrogen sky over a global ocean. Webb found methane, CO₂ and water vapour — and a controversial hint of dimethyl sulphide, which on Earth only life makes.'},
  ]
},
{
  id:'hr8799', name:'HR 8799', ly:129, dir:[-0.9,0.35], habitable:'HR 8799 e',
  tagline:'Young star · 4 imaged giant planets',
  desc:'A young, bright star only 30 million years old, with four giant planets photographed directly — the family portrait that reshaped exoplanet science.',
  stars:[
    {name:'HR 8799', type:'A5 V · young bright star', color:'#eef2ff', glow:'#b9ccff', size:48, dia:'≈ 1,940,000 km', temp:'7,430 °C', orbitR:0, psec:0, phase:0,
     desc:'Young, hot and blazing — in 30 million years its planets are still glowing with the heat of formation.'}
  ],
  planets:[
    {name:'HR 8799 e', type:'Gas giant · directly imaged', color:'#d9a08a', dark:'#8a5f4a', feature:'jupiter', orbit:300, r:16, au:15, yrs:45, spin:2.6, tilt:0.15, bands:true,
     dia:'≈ 105,000 km (est.)', period:'≈ 45 years', day:'Fast spinner', moons:'Unknown', temp:'≈ 600 °C (young heat)', desc:'The innermost of the famous quartet — a still-glowing giant, younger than Earth’s dinosaurs are ancient.'},
    {name:'HR 8799 d', type:'Gas giant · directly imaged', color:'#c9a189', dark:'#7a5a48', feature:'jupiter', orbit:430, r:18, au:24, yrs:100, spin:2.4, tilt:0.15, bands:true,
     dia:'≈ 112,000 km (est.)', period:'≈ 100 years', day:'Fast spinner', moons:'Unknown', temp:'≈ 500 °C (young heat)', desc:'A pinkish-brown giant seen directly by telescopes — clouds of silicate dust in its atmosphere.'},
    {name:'HR 8799 c', type:'Gas giant · directly imaged', color:'#b59a80', dark:'#6e5847', feature:'jupiter', orbit:560, r:19, au:38, yrs:190, spin:2.2, tilt:0.15, bands:true,
     dia:'≈ 118,000 km (est.)', period:'≈ 190 years', day:'Fast spinner', moons:'Unknown', temp:'≈ 450 °C (young heat)', desc:'Its atmosphere shows water, carbon monoxide and hints of photochemical haze — alien weather in a family portrait.'},
    {name:'HR 8799 b', type:'Gas giant · directly imaged', color:'#a8b8cc', dark:'#5d6f88', feature:'jupiter', orbit:700, r:20, au:68, yrs:460, spin:2.0, tilt:0.15, bands:true,
     dia:'≈ 125,000 km (est.)', period:'≈ 460 years', day:'Fast spinner', moons:'Unknown', temp:'≈ 400 °C (young heat)', desc:'The outermost giant — the first exoplanet ever directly photographed, in 2008. A whole orbit takes longer than the USA has existed.'},
  ]
},
{
  id:'gliese581', name:'Gliese 581', ly:20.5, dir:[-0.98,0.1], habitable:'Gliese 581 g',
  tagline:'Red dwarf · famous candidate-zone system',
  desc:'A red dwarf 20.5 ly away that made headlines in 2010 for a possible habitable-zone planet. Some of its planets are still debated — which makes it a fascinating world of scientific detective work.',
  stars:[
    {name:'Gliese 581', type:'M3 V · red dwarf', color:'#ff7a52', glow:'#e64f26', size:22, dia:'≈ 450,000 km', temp:'3,300 °C', orbitR:0, psec:0, phase:0,
     desc:'A restless red dwarf with a dusty debris disk and at least three confirmed planets.'}
  ],
  planets:[
    {name:'Gliese 581 e', type:'Rocky exoplanet', color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:170, r:5, au:0.03, yrs:0.012, spin:1.6, tilt:0.3,
     dia:'≈ 7,700 km (est.)', period:'3.1 days', day:'Tidally locked', moons:'Unknown', temp:'Scorching',
     desc:'One of the smallest exoplanets ever found — a rocky world whipping around its dwarf every three days.'},
    {name:'Gliese 581 b', type:'Hot super-Earth', color:'#d9b48a', dark:'#8a6a45', feature:'venus', orbit:215, r:7.5, au:0.041, yrs:0.015, spin:1.6, tilt:0.25,
     dia:'≈ 2× Earth', period:'5.4 days', day:'Tidally locked?', moons:'Unknown', temp:'Hot (est.)',
     desc:'A confirmed hot super-Earth discovered in 2005 — a rocky world with a thick, scorching atmosphere.'},
    {name:'Gliese 581 c', type:'Super-Earth · candidate zone', color:'#8fb8a8', dark:'#4a6b5e', feature:'earthlike', orbit:280, r:6.5, au:0.073, yrs:0.03, spin:1.4, tilt:0.35,
     dia:'≈ 1.5× Earth', period:'12.9 days', day:'Unknown', moons:'Unknown', temp:'Warm (est.)',
     desc:'The first planet announced in 2007 — initially hailed as habitable, later models suggest a runaway greenhouse world.'},
    {name:'Gliese 581 d', type:'Candidate super-Earth', color:'#9db8d9', dark:'#4c6a8f', feature:'ice', orbit:335, r:6.5, au:0.11, yrs:0.045, spin:1.3, tilt:0.4,
     dia:'≈ 2× Earth (candidate)', period:'66.6 days', day:'Unknown', moons:'Unknown', temp:'Cold (est.)',
     desc:'A candidate world whose existence has been debated for years — if real, it may be a cold ocean planet.'},
    {name:'Gliese 581 g', type:'Candidate super-Earth · habitable zone', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:400, r:7, au:0.146, yrs:0.068, spin:1.3, tilt:0.4,
     dia:'≈ 1.4× Earth (candidate)', period:'37 days (candidate)', day:'Tidally locked?', moons:'Unknown', temp:'Temperate (est.)',
     desc:'⭐ The famous disputed habitable-zone candidate announced in 2010 — observations remain inconclusive, so treat it as a tantalising maybe.'},
  ]
},
{
  id:'51peg', name:'51 Pegasi', ly:50.9, dir:[0.85,-0.35], habitable:'51 Pegasi b',
  tagline:'History-maker · first exoplanet around a Sun-like star',
  desc:'In 1995 astronomers found a giant planet orbiting this Sun-like star every four days — the first exoplanet ever found around a main-sequence star. It launched the whole field of exoplanet science.',
  stars:[
    {name:'51 Pegasi', type:'G2 IV · Sun-like subgiant', color:'#ffe0a0', glow:'#ffc266', size:42, dia:'≈ 1.9 million km', temp:'5,557 °C', orbitR:0, psec:0, phase:0,
     desc:'Helvetios — a star beginning to leave the main sequence, slightly larger and brighter than the Sun.'}
  ],
  planets:[
    {name:'51 Pegasi b', type:'Gas giant · hot Jupiter', color:'#e0a87a', dark:'#8a5f3a', feature:'jupiter', orbit:255, r:21, au:0.052, yrs:0.011, spin:2.8, tilt:0.08, bands:true,
     dia:'≈ 1.9× Jupiter', period:'4.23 days', day:'Tidally locked', moons:'Unknown', temp:'≈ 1,200 °C',
     desc:'Dimidium — the original “hot Jupiter”: a giant world skimming its star, blowing the doors open on planetary science in 1995.'},
  ]
},
{
  id:'55cancri', name:'55 Cancri', ly:41, dir:[-0.2,-0.95], habitable:'55 Cancri f',
  tagline:'Binary system · five planets including a lava super-Earth',
  desc:'A Sun-like star 41 ly away with a distant red-dwarf companion and five known planets — including a scorching “lava world” and a giant orbiting in the habitable zone.',
  stars:[
    {name:'55 Cancri A', type:'G8 V · Sun-like star', color:'#ffd98c', glow:'#ffbf55', size:41, dia:'≈ 1.15 million km', temp:'5,200 °C', orbitR:0, psec:0, phase:0,
     desc:'Copernicus — a slightly older, cooler cousin of the Sun with a remarkable five-planet family.'},
    {name:'55 Cancri B', type:'M4 V · red dwarf companion', color:'#ff7a52', glow:'#e64f26', size:18, dia:'≈ 270,000 km', temp:'3,200 °C', orbitR:560, psec:900, phase:1.1,
     desc:'A faint red dwarf bound to 55 Cancri A, separated by more than a thousand AU.'}
  ],
  planets:[
    {name:'55 Cancri e', type:'Super-Earth · lava world', color:'#d95f43', dark:'#6b2414', feature:'lava', orbit:175, r:7, au:0.015, yrs:0.004, spin:1.8, tilt:0.1,
     dia:'≈ 2× Earth', period:'18 hours', day:'Tidally locked', moons:'None expected', temp:'≈ 2,400 °C',
     desc:'A nightmarish super-Earth so close to its star its surface may be molten rock — year-round lava oceans under a glowing sky.'},
    {name:'55 Cancri b', type:'Gas giant · hot Jupiter', color:'#d9a07a', dark:'#87583a', feature:'jupiter', orbit:250, r:19, au:0.11, yrs:0.04, spin:2.5, tilt:0.1, bands:true,
     dia:'≈ 0.8× Jupiter', period:'14.7 days', day:'Tidally locked', moons:'Unknown', temp:'Hot',
     desc:'The first planet discovered around 55 Cancri (1996) — a warm giant with wild weather.'},
    {name:'55 Cancri c', type:'Gas giant', color:'#c9a189', dark:'#7a5a48', feature:'jupiter', orbit:400, r:18, au:0.24, yrs:0.12, spin:2.2, tilt:0.2, bands:true,
     dia:'≈ 0.5× Jupiter', period:'44 days', day:'Unknown', moons:'Unknown', temp:'Warm',
     desc:'A Saturn-mass giant on a slightly eccentric orbit, shepherding the space between the inner and outer giants.'},
    {name:'55 Cancri d', type:'Gas giant', color:'#b8c8dd', dark:'#5d7088', feature:'jupiter', orbit:620, r:20, au:5.7, yrs:14.2, spin:2.0, tilt:0.15, bands:true,
     dia:'≈ 4× Jupiter', period:'14 years', day:'Unknown', moons:'Unknown', temp:'≈ −120 °C',
     desc:'A massive outer giant — one of the most distant planets known when it was discovered in 2002.'},
    {name:'55 Cancri f', type:'Gas giant · habitable-zone candidate', color:'#85b8a0', dark:'#426654', feature:'jupiter', orbit:850, r:16, au:0.78, yrs:0.7, spin:1.8, tilt:0.2, bands:true,
     dia:'≈ 0.14× Jupiter', period:'260 days', day:'Unknown', moons:'Many possible', temp:'Temperate (est.)',
     desc:'⭐ A gas giant in the habitable zone where liquid water could exist on a large moon — a genuinely exotic place to imagine life.'},
  ]
},
{
  id:'upsilon', name:'Upsilon Andromedae', ly:44, dir:[0.55,0.82], habitable:'Upsilon Andromedae d',
  tagline:'Binary star · first known multi-planet system around a Sun-like star',
  desc:'In 1999 this star became the first Sun-like star known to host multiple planets. Three giants orbit here, while a faint red dwarf companion circles far outside.',
  stars:[
    {name:'Upsilon Andromedae A', type:'F8 V · yellow-white star', color:'#fff0c0', glow:'#ffd27a', size:43, dia:'≈ 1.6 million km', temp:'6,200 °C', orbitR:0, psec:0, phase:0,
     desc:'Titawin — a bright, young star about 1.3 billion years old, visible to the naked eye in Andromeda.'},
    {name:'Upsilon Andromedae B', type:'M4.5 V · red dwarf companion', color:'#ff7555', glow:'#e64522', size:17, dia:'≈ 240,000 km', temp:'3,100 °C', orbitR:620, psec:950, phase:2.4,
     desc:'A red dwarf companion orbiting thousands of AU away — barely a speck beside its brilliant sibling.'}
  ],
  planets:[
    {name:'Upsilon Andromedae b', type:'Gas giant · hot Jupiter', color:'#e0a87a', dark:'#8a5f3a', feature:'jupiter', orbit:250, r:19, au:0.06, yrs:0.013, spin:2.8, tilt:0.1, bands:true,
     dia:'≈ 1.4× Jupiter', period:'4.6 days', day:'Tidally locked', moons:'Unknown', temp:'≈ 1,400 °C',
     desc:'A scorching giant so close to its star its atmosphere is being inflated like a hot-air balloon.'},
    {name:'Upsilon Andromedae c', type:'Gas giant', color:'#c9a189', dark:'#7a5a48', feature:'jupiter', orbit:420, r:18, au:0.83, yrs:0.67, spin:2.2, tilt:0.15, bands:true,
     dia:'≈ 2× Jupiter', period:'241 days', day:'Unknown', moons:'Unknown', temp:'Warm',
     desc:'A giant on a slightly tilted orbit, locked in a gravitational dance with its outer sibling.'},
    {name:'Upsilon Andromedae d', type:'Gas giant · habitable-zone candidate', color:'#85b8a0', dark:'#426654', feature:'jupiter', orbit:760, r:20, au:2.5, yrs:3.5, spin:1.8, tilt:0.2, bands:true,
     dia:'≈ 3× Jupiter', period:'3.5 years', day:'Unknown', moons:'Many possible', temp:'Cool → temperate on moons (est.)',
     desc:'⭐ A cold giant at the edge of the habitable zone — any large moon could harbour lakes or oceans beneath its temperate skies.'},
  ]
},
{
  id:'hd40307', name:'HD 40307', ly:42, dir:[-0.95,-0.25], habitable:'HD 40307 g',
  tagline:'Orange dwarf · six super-Earths in a compact chain',
  desc:'A K-type dwarf 42 ly away with a remarkable family of six super-Earths packed inside 1 AU — a miniature planetary system waiting to be explored.',
  stars:[
    {name:'HD 40307', type:'K2.5 V · orange dwarf', color:'#ffc080', glow:'#ff9e4d', size:37, dia:'≈ 1 million km', temp:'4,850 °C', orbitR:0, psec:0, phase:0,
     desc:'A calm, steady orange dwarf with six known super-Earths — a compact preview of what a red-dwarf system may hold.'}
  ],
  planets:[
    {name:'HD 40307 b', type:'Super-Earth', color:'#b59a80', dark:'#6e5847', feature:'rocky', orbit:160, r:5.5, au:0.047, yrs:0.012, spin:1.6, tilt:0.25,
     dia:'≈ 1.2× Earth', period:'4.3 days', day:'Tidally locked', moons:'None seen', temp:'Hot', desc:'The innermost of six super-Earths — a hot rocky world racing around its star.'},
    {name:'HD 40307 c', type:'Super-Earth', color:'#c2a284', dark:'#77604a', feature:'rocky', orbit:195, r:5.5, au:0.081, yrs:0.025, spin:1.5, tilt:0.25,
     dia:'≈ 1.5× Earth', period:'9.6 days', day:'Tidally locked', moons:'None seen', temp:'Hot', desc:'A warm super-Earth on a two-week orbit.'},
    {name:'HD 40307 d', type:'Super-Earth', color:'#a8b89a', dark:'#5f7052', feature:'rocky', orbit:235, r:6, au:0.132, yrs:0.045, spin:1.5, tilt:0.3,
     dia:'≈ 1.7× Earth', period:'20.5 days', day:'Unknown', moons:'None seen', temp:'Warm', desc:'A larger super-Earth, still far too hot for liquid water.'},
    {name:'HD 40307 e', type:'Super-Earth', color:'#9db2a0', dark:'#57685c', feature:'rocky', orbit:280, r:6, au:0.19, yrs:0.075, spin:1.5, tilt:0.3,
     dia:'≈ 1.3× Earth', period:'34.6 days', day:'Unknown', moons:'None seen', temp:'Cool (est.)', desc:'A cooler super-Earth discovered in 2012 brewing just outside the trio first found.'},
    {name:'HD 40307 f', type:'Super-Earth', color:'#8fb8a8', dark:'#4a6b5e', feature:'earthlike', orbit:330, r:6.5, au:0.25, yrs:0.11, spin:1.4, tilt:0.35,
     dia:'≈ 1.5× Earth', period:'51 days', day:'Unknown', moons:'None seen', temp:'≈ −10 °C eq. (est.)',
     desc:'A super-Earth near the temperate zone — a promising rocky world with a potential atmosphere.'},
    {name:'HD 40307 g', type:'Super-Earth · habitable zone', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:435, r:7.5, au:0.6, yrs:0.42, spin:1.3, tilt:0.4,
     dia:'≈ 7× Earth (est.)', period:'≈ 198 days', day:'Unknown', moons:'Possible', temp:'≈ −30 °C eq. (warmer with air)',
     desc:'⭐ The outermost and most intriguing of the six — a heavyweight super-Earth that may have kept a thick atmosphere and temperate conditions.'},
  ]
},
{
  id:'fomalhaut', name:'Fomalhaut', ly:25.1, dir:[0.25,-0.95], habitable:'Fomalhaut debris belt',
  tagline:'Young blue star · dramatic debris ring',
  desc:'The “Lonely Star of Autumn” — a young, bright blue-white star encircled by a sharp ring of icy debris. A supposed planet imaged inside the ring turned out to be an expanding dust cloud.',
  belt:[290,360,180],
  stars:[
    {name:'Fomalhaut', type:'A3 V · blue-white star', color:'#e8f0ff', glow:'#a8c8ff', size:46, dia:'≈ 2.1 million km', temp:'8,590 °C', orbitR:0, psec:0, phase:0,
     desc:'Only 440 million years old — a stellar youngster blazing 17 times brighter than the Sun.'}
  ],
  planets:[
    {name:'Fomalhaut debris belt', type:'Debris ring · narrow & sharp', color:'#b8c8e0', dark:'#5d7088', feature:'ice', orbit:385, r:15, au:140, yrs:800, spin:0.7, tilt:0.2, rings:true,
     dia:'Ring to ~150 AU', period:'—', day:'—', moons:'—', temp:'≈ −250 °C',
     desc:'A razor-sharp ring of icy dust sculpted by unseen planets — edge-on from Earth, it looks like a glowing eye in Hubble images.'},
    {name:'Fomalhaut b (dust cloud)', type:'Disputed planet · dust cloud', color:'#d9c8a8', dark:'#8a7a5e', feature:'venus', orbit:520, r:12, au:200, yrs:1500, spin:0.5, tilt:0.3,
     dia:'Dust cloud ≈ 1 AU', period:'—', day:'—', moons:'—', temp:'Cold',
     desc:'Once celebrated as the first directly imaged exoplanet, then shown to be a spreading cloud of impact debris — a cautionary cosmic tale.'},
    {name:'Fomalhaut inner belt', type:'Warm inner debris belt', color:'#e0c8a8', dark:'#8f7a5a', feature:'rocky', orbit:265, r:9, au:0.8, yrs:0.6, spin:0.8, tilt:0.35,
     dia:'Dust belt', period:'—', day:'—', moons:'—', temp:'Warm dust',
     desc:'A warmer dust belt closer to the star, possibly stirred up by unseen rocky planets.'},
  ]
},
{
  id:'vega', name:'Vega', ly:25.0, dir:[-0.6,-0.75], habitable:'Vega debris disk',
  tagline:'Blazing standard star · archetypal debris disk',
  desc:'The fifth-brightest star in the night sky and the standard of astronomical brightness. Its spinning debris disk was the first ever detected around another star — a young system still forming planets.',
  belt:[285,365,180],
  stars:[
    {name:'Vega', type:'A0 V · blue-white star', color:'#dfe9ff', glow:'#9fc4ff', size:50, dia:'≈ 2.8 million km', temp:'9,600 °C', orbitR:0, psec:0, phase:0,
     desc:'A rapid spinner seen nearly pole-on, only 450 million years old and 40 times brighter than the Sun.'}
  ],
  planets:[
    {name:'Vega debris disk', type:'Debris disk · ring of dust & ice', color:'#a8c8e8', dark:'#55708f', feature:'ice', orbit:400, r:16, au:100, yrs:700, spin:0.6, tilt:0.25, rings:true,
     dia:'Disk to ~120 AU', period:'—', day:'—', moons:'—', temp:'Frozen dust',
     desc:'A broad smooth ring of icy debris found by IRAS in 1983 — the first circumstellar disk ever discovered around another star.'},
    {name:'Vega inner debris belt', type:'Inner asteroid belt', color:'#c8b8a0', dark:'#7a6a55', feature:'rocky', orbit:255, r:9, au:2.5, yrs:2.5, spin:0.8, tilt:0.4,
     dia:'Warm dust belt', period:'—', day:'—', moons:'—', temp:'Warm dust',
     desc:'A belt of warm dust between the star and the cold outer ring, hinting at planets sweeping up the gaps.'},
    {name:'Vega cometary halo', type:'Icy outer halo', color:'#9fc4e8', dark:'#4d6b8c', feature:'ice', orbit:610, r:12, au:160, yrs:1300, spin:0.5, tilt:0.5,
     dia:'Scattered outer ice', period:'—', day:'—', moons:'—', temp:'Frozen',
     desc:'Scattered comets and icy planetesimals in the system’s far reaches — leftover building blocks of planets.'},
  ]
},
{
  id:'gj1214', name:'GJ 1214', ly:48, dir:[0.95,0.15], habitable:'GJ 1214 b',
  tagline:'Red dwarf · a steamy “water world”',
  desc:'A red dwarf 48 ly away with one of the most intriguing exoplanets known: GJ 1214 b, a warm sub-Neptune wrapped in thick clouds or steam.',
  stars:[
    {name:'GJ 1214', type:'M4.5 V · red dwarf', color:'#ff7555', glow:'#e64522', size:21, dia:'≈ 300,000 km', temp:'3,000 °C', orbitR:0, psec:0, phase:0,
     desc:'A small, calm red dwarf — dim enough that its planet is easier to study than most.'}
  ],
  planets:[
    {name:'GJ 1214 b', type:'Sub-Neptune · water-world candidate', color:'#5f9fd9', dark:'#2c5282', feature:'neptune', orbit:255, r:11, au:0.014, yrs:0.0045, spin:1.5, tilt:0.3,
     dia:'≈ 2.7× Earth', period:'1.58 days', day:'Tidally locked', moons:'Unknown', temp:'≈ 230 °C (with clouds)',
     desc:'A warm sub-Neptune whose flat spectrum hints at thick clouds or a steamy atmosphere — perhaps a world of exotic ice and water under high pressure.'},
  ]
},
{
  id:'kepler22', name:'Kepler-22', ly:640, dir:[-0.8,0.55], habitable:'Kepler-22b',
  tagline:'Sun-like star · first Kepler habitable-zone planet',
  desc:'A Sun-like star 640 ly away whose planet Kepler-22b was the first confirmed world in the habitable zone of a star like our Sun, announced in 2011.',
  stars:[
    {name:'Kepler-22', type:'G5 V · Sun-like star', color:'#ffe0a0', glow:'#ffc266', size:41, dia:'≈ 1.1 million km', temp:'5,518 °C', orbitR:0, psec:0, phase:0,
     desc:'A near-twin of the Sun, slightly smaller and cooler — a quiet star 640 ly away in Cygnus.'}
  ],
  planets:[
    {name:'Kepler-22b', type:'Super-Earth · habitable zone', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:360, r:9, au:0.85, yrs:0.79, spin:1.4, tilt:0.35,
     dia:'≈ 2.4× Earth', period:'290 days', day:'Unknown', moons:'Unknown', temp:'≈ −11 °C eq.',
     desc:'⭐ The first confirmed planet in the habitable zone of a Sun-like star — a super-Earth or mini-Neptune that could be a warm, hazy ocean world.'},
  ]
},
{
  id:'kepler62', name:'Kepler-62', ly:1200, dir:[0.5,-0.85], habitable:'Kepler-62e',
  tagline:'Five planets · two habitable-zone super-Earths',
  desc:'A cool orange dwarf 1,200 ly away with five planets — two of them, e and f, sit in the habitable zone and may be ocean worlds wrapped in water clouds.',
  stars:[
    {name:'Kepler-62', type:'K2 V · orange dwarf', color:'#ffbf80', glow:'#ff9e4d', size:35, dia:'≈ 1.1 million km', temp:'4,925 °C', orbitR:0, psec:0, phase:0,
     desc:'A cool orange dwarf roughly a third less massive than the Sun, with a compact five-planet system.'}
  ],
  planets:[
    {name:'Kepler-62b', type:'Super-Earth · scorched', color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:165, r:5, au:0.039, yrs:0.014, spin:1.7, tilt:0.2,
     dia:'≈ 1.3× Earth', period:'5.7 days', day:'Tidally locked', moons:'None seen', temp:'Very hot', desc:'The innermost planet — a scorching rocky world, the smallest of the five.'},
    {name:'Kepler-62c', type:'Rocky planet', color:'#b59a80', dark:'#6e5847', feature:'rocky', orbit:195, r:4.5, au:0.061, yrs:0.035, spin:1.6, tilt:0.2,
     dia:'≈ 0.7× Earth', period:'12.4 days', day:'Tidally locked', moons:'None seen', temp:'Hot', desc:'A Mars-size world on a tight orbit — small, dry and blazing.'},
    {name:'Kepler-62d', type:'Super-Earth', color:'#cbb59a', dark:'#7d6750', feature:'venus', orbit:235, r:6.5, au:0.12, yrs:0.1, spin:1.5, tilt:0.25,
     dia:'≈ 1.9× Earth', period:'18.2 days', day:'Unknown', moons:'None seen', temp:'Hot', desc:'The largest of the five — a thick-atmosphere super-Earth orbiting too close to be comfortable.'},
    {name:'Kepler-62e', type:'Super-Earth · habitable zone', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:315, r:7, au:0.43, yrs:0.34, spin:1.4, tilt:0.35,
     dia:'≈ 1.6× Earth', period:'122 days', day:'Unknown', moons:'Unknown', temp:'≈ −27 °C eq. (warmer with air)',
     desc:'⭐ A warm super-Earth in the habitable zone — models suggest a water-rich world with soft, slow-moving clouds.'},
    {name:'Kepler-62f', type:'Super-Earth · habitable zone', color:'#8fb8c9', dark:'#476b7a', feature:'earthlike', orbit:400, r:7, au:0.72, yrs:0.73, spin:1.3, tilt:0.4,
     dia:'≈ 1.4× Earth', period:'267 days', day:'Unknown', moons:'Unknown', temp:'≈ −60 °C eq. (warmer with greenhouse)',
     desc:'⭐ The outer habitable-zone world — likely cold, but a thicker carbon atmosphere could keep its oceans liquid.'},
  ]
},
{
  id:'kepler442', name:'Kepler-442', ly:1206, dir:[0.85,-0.55], habitable:'Kepler-442b',
  tagline:'Orange dwarf · one of the most Earth-like worlds known',
  desc:'A cool K-dwarf 1,206 ly away hosting Kepler-442b, a rocky super-Earth often ranked among the most Earth-like planets discovered.',
  stars:[
    {name:'Kepler-442', type:'K5 V · orange dwarf', color:'#ffbf80', glow:'#ff9e4d', size:33, dia:'≈ 850,000 km', temp:'4,400 °C', orbitR:0, psec:0, phase:0,
     desc:'A quiet orange dwarf smaller and cooler than the Sun, with an unusually calm history.'}
  ],
  planets:[
    {name:'Kepler-442b', type:'Super-Earth · habitable zone', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:350, r:8, au:0.41, yrs:0.31, spin:1.4, tilt:0.35,
     dia:'≈ 1.3× Earth', period:'112 days', day:'Unknown', moons:'Unknown', temp:'≈ −30 °C eq. (temperate with greenhouse)',
     desc:'⭐ A rocky world receiving about two-thirds of Earth’s sunlight — if it has a decent atmosphere, it could be one of the most hospitable planets we know.'},
  ]
},
{
  id:'kepler1649', name:'Kepler-1649', ly:301, dir:[0.75,-0.15], habitable:'Kepler-1649c',
  tagline:'Red dwarf · Earth-size twin in the habitable zone',
  desc:'A red dwarf 301 ly away with two known planets — including Kepler-1649c, an Earth-sized world in the habitable zone re-discovered in old Kepler data in 2020.',
  stars:[
    {name:'Kepler-1649', type:'M5 V · red dwarf', color:'#ff7a52', glow:'#e64f26', size:20, dia:'≈ 230,000 km', temp:'3,250 °C', orbitR:0, psec:0, phase:0,
     desc:'A small, cool red dwarf whose habitable zone lies very close in — making its years just a few weeks long.'}
  ],
  planets:[
    {name:'Kepler-1649b', type:'Rocky exoplanet', color:'#b59a80', dark:'#6e5847', feature:'rocky', orbit:205, r:5.5, au:0.05, yrs:0.023, spin:1.6, tilt:0.25,
     dia:'≈ 1.0× Earth', period:'8.7 days', day:'Tidally locked', moons:'None seen', temp:'Hot', desc:'A Venus-size rocky world orbiting just inside the habitable zone.'},
    {name:'Kepler-1649c', type:'Rocky exoplanet · habitable zone', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:310, r:6, au:0.083, yrs:0.052, spin:1.5, tilt:0.3,
     dia:'≈ 1.06× Earth', period:'19.5 days', day:'Tidally locked?', moons:'Unknown', temp:'≈ −39 °C eq. (warmer with air)',
     desc:'⭐ Nearly Earth-size and receiving about 75% of Earth’s sunlight — found hiding in old Kepler data, it is one of the most Earth-like worlds known.'},
  ]
},
{
  id:'kepler90', name:'Kepler-90', ly:2790, dir:[-0.75,0.65], habitable:'Kepler-90f',
  tagline:'Eight planets · an exoplanet mirror of our Solar System',
  desc:'A Sun-like star 2,790 ly away with eight planets — the first alien system found with as many planets as our own. All eight are packed closer to their star than Earth is to the Sun.',
  stars:[
    {name:'Kepler-90', type:'G0 V · Sun-like star', color:'#ffe3ae', glow:'#ffc266', size:42, dia:'≈ 1.2 million km', temp:'5,800 °C', orbitR:0, psec:0, phase:0,
     desc:'A slightly hotter, larger twin of the Sun about 2 billion years old.'}
  ],
  planets:[
    {name:'Kepler-90b', type:'Rocky exoplanet', color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:155, r:5, au:0.074, yrs:0.02, spin:1.7, tilt:0.2,
     dia:'≈ 1.3× Earth', period:'7.0 days', day:'Tidally locked', moons:'None seen', temp:'Scorching', desc:'The innermost planet — a hot super-Earth racing around its star.'},
    {name:'Kepler-90c', type:'Rocky exoplanet', color:'#b59a80', dark:'#6e5847', feature:'rocky', orbit:185, r:5, au:0.089, yrs:0.024, spin:1.6, tilt:0.2,
     dia:'≈ 1.2× Earth', period:'8.7 days', day:'Tidally locked', moons:'None seen', temp:'Scorching', desc:'A near-twin of planet b on a slightly wider orbit.'},
    {name:'Kepler-90d', type:'Mini-Neptune', color:'#8fa8c9', dark:'#4d6484', feature:'neptune', orbit:220, r:7, au:0.32, yrs:0.164, spin:1.4, tilt:0.25,
     dia:'≈ 2.9× Earth', period:'60 days', day:'Unknown', moons:'Unknown', temp:'Hot', desc:'One of three outer giants in the system, a warm mini-Neptune.'},
    {name:'Kepler-90e', type:'Mini-Neptune', color:'#8fb8c9', dark:'#476b7a', feature:'neptune', orbit:275, r:7.5, au:0.42, yrs:0.25, spin:1.4, tilt:0.3,
     dia:'≈ 2.7× Earth', period:'91.9 days', day:'Unknown', moons:'Unknown', temp:'Warm', desc:'A cooler mini-Neptune in the outer chain of the eight planets.'},
    {name:'Kepler-90f', type:'Super-Earth · habitable-zone edge', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:330, r:7.5, au:0.48, yrs:0.34, spin:1.4, tilt:0.35,
     dia:'≈ 2.9× Earth', period:'125 days', day:'Unknown', moons:'Unknown', temp:'≈ −20 °C eq. (candidate zone)',
     desc:'⭐ A warm super-Earth near the system’s habitable zone — one of the three larger outer worlds that echo Neptune and Uranus.'},
    {name:'Kepler-90g', type:'Gas giant', color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:450, r:15, au:0.71, yrs:0.58, spin:2.2, tilt:0.15, bands:true,
     dia:'≈ 8× Earth', period:'211 days', day:'Fast spinner', moons:'Possible', temp:'Cool', desc:'The first giant in the outer half of the system, a bloated gas world with a puffy atmosphere.'},
    {name:'Kepler-90h', type:'Gas giant', color:'#cbb59a', dark:'#7d6750', feature:'jupiter', orbit:570, r:16, au:1.01, yrs:0.9, spin:2.0, tilt:0.15, bands:true,
     dia:'≈ 9× Earth', period:'331 days', day:'Unknown', moons:'Possible', temp:'Cold', desc:'A giant orbiting at almost exactly Earth’s distance from its star — but a very different world from home.'},
    {name:'Kepler-90i', type:'Rocky super-Earth', color:'#d9a08a', dark:'#8a5f4a', feature:'lava', orbit:400, r:5.5, au:0.107, yrs:0.04, spin:1.7, tilt:0.2,
     dia:'≈ 1.3× Earth', period:'14.4 days', day:'Tidally locked', moons:'None seen', temp:'Hot', desc:'The eighth planet, found by a neural network scanning Kepler data in 2017 — a fiery world hiding between c and d.'},
  ]
},
{
  id:'kepler11', name:'Kepler-11', ly:2150, dir:[-0.35,0.95], habitable:'Kepler-11f',
  tagline:'Six planets packed inside Venus’s orbit',
  desc:'A Sun-like star 2,150 ly away with six low-density planets huddled closer than Venus orbits the Sun — a remarkable tightly packed family discovered by Kepler in 2011.',
  stars:[
    {name:'Kepler-11', type:'G6 V · Sun-like star', color:'#ffe0a0', glow:'#ffc266', size:40, dia:'≈ 1.1 million km', temp:'5,400 °C', orbitR:0, psec:0, phase:0,
     desc:'A slightly smaller, older cousin of the Sun in Cygnus.'}
  ],
  planets:[
    {name:'Kepler-11b', type:'Super-Earth', color:'#b59a80', dark:'#6e5847', feature:'rocky', orbit:160, r:5, au:0.091, yrs:0.028, spin:1.6, tilt:0.2,
     dia:'≈ 1.8× Earth', period:'10.3 days', day:'Tidally locked', moons:'None seen', temp:'Hot', desc:'The innermost planet — a rocky super-Earth, denser than its siblings.'},
    {name:'Kepler-11c', type:'Mini-Neptune · water-world candidate', color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:195, r:7, au:0.106, yrs:0.036, spin:1.5, tilt:0.25,
     dia:'≈ 2.9× Earth', period:'13.0 days', day:'Unknown', moons:'Unknown', temp:'Warm', desc:'A low-density world that may be rich in water or wrapped in a hydrogen envelope.'},
    {name:'Kepler-11d', type:'Mini-Neptune', color:'#8fa8c9', dark:'#4d6484', feature:'neptune', orbit:235, r:7.5, au:0.154, yrs:0.061, spin:1.4, tilt:0.25,
     dia:'≈ 3.2× Earth', period:'22.7 days', day:'Unknown', moons:'Unknown', temp:'Warm', desc:'A puffy mini-Neptune with a substantial gas envelope.'},
    {name:'Kepler-11e', type:'Sub-Neptune', color:'#8fb8c9', dark:'#476b7a', feature:'neptune', orbit:280, r:8.5, au:0.195, yrs:0.087, spin:1.4, tilt:0.3,
     dia:'≈ 4.5× Earth', period:'32.0 days', day:'Unknown', moons:'Unknown', temp:'Cool', desc:'One of the largest and puffiest of the six — a low-density ice giant.'},
    {name:'Kepler-11f', type:'Sub-Neptune · outer temperate edge', color:'#85b8a0', dark:'#426654', feature:'earthlike', orbit:335, r:8, au:0.25, yrs:0.124, spin:1.3, tilt:0.3,
     dia:'≈ 2.6× Earth', period:'46.7 days', day:'Unknown', moons:'Unknown', temp:'≈ −80 °C eq. (with thick air warmer)',
     desc:'⭐ The outermost of the compact six — a low-density world with a thick atmosphere and a faintly temperate outer edge.'},
    {name:'Kepler-11g', type:'Gas giant', color:'#cbb59a', dark:'#7d6750', feature:'jupiter', orbit:470, r:14, au:0.46, yrs:0.32, spin:2.0, tilt:0.15, bands:true,
     dia:'≈ 3.3× Earth', period:'118 days', day:'Unknown', moons:'Unknown', temp:'Cold', desc:'A giant orbiting well beyond the compact five — the clear outer boundary of the system.'},
  ]
},
{
  id:'hd189733', name:'HD 189733', ly:64.5, dir:[0.62,-0.78], habitable:'HD 189733 b',
  tagline:'Blue glass-rain giant · classic transiting hot Jupiter',
  desc:'A close orange dwarf 64.5 ly away with a hot Jupiter so close that its atmosphere streams away into space. Its dayside glows and its winds may rain molten glass sideways.',
  stars:[
    {name:'HD 189733', type:'K1–K2 V · orange dwarf', color:'#ffbf80', glow:'#ff9e4d', size:38, dia:'≈ 1.1 million km', temp:'4,800 °C', orbitR:0, psec:0, phase:0,
     desc:'A bright orange dwarf in Vulpecula, one of the best-studied planet hosts in the sky.'}
  ],
  planets:[
    {name:'HD 189733 b', type:'Gas giant · hot Jupiter', color:'#3f6fb5', dark:'#1b315e', feature:'neptune', orbit:270, r:20, au:0.031, yrs:0.0058, spin:2.6, tilt:0.1, bands:true,
     dia:'≈ 1.1× Jupiter', period:'2.2 days', day:'Tidally locked', moons:'Unknown', temp:'≈ 930 °C dayside',
     desc:'A deep-blue giant whipped by 8,700 km/h winds — atmospheric spectra even hint at glass particles condensing and raining sideways.'},
  ]
},
{
  id:'wasp12', name:'WASP-12', ly:1400, dir:[0.3,-0.6], habitable:'WASP-12b',
  tagline:'Ultra-hot Jupiter being eaten by its star',
  desc:'A star 1,400 ly away whose planet WASP-12b is one of the hottest and most bloated exoplanets known — so close that the star’s gravity is literally stripping its atmosphere away.',
  stars:[
    {name:'WASP-12', type:'F/G · yellow-white star', color:'#fff0c0', glow:'#ffd27a', size:43, dia:'≈ 1.6 million km', temp:'6,300 °C', orbitR:0, psec:0, phase:0,
     desc:'A rapidly ageing star 1.4 billion years old, warping its planet into an egg shape with tidal forces.'}
  ],
  planets:[
    {name:'WASP-12b', type:'Gas giant · ultra-hot Jupiter', color:'#e08a4a', dark:'#7a3e18', feature:'lava', orbit:245, r:22, au:0.023, yrs:0.003, spin:2.8, tilt:0.08, bands:true,
     dia:'≈ 1.9× Jupiter', period:'26 hours', day:'Tidally locked', moons:'None expected', temp:'≈ 2,600 °C',
     desc:'A glowing orange giant stretched like a rugby ball by its star — its atmosphere is boiling off and feeding the star.'},
  ]
},
{
  id:'kepler438', name:'Kepler-438', ly:640, dir:[-0.55,-0.85], habitable:'Kepler-438b',
  tagline:'Red dwarf · Earth-size habitable-zone world · flaring star',
  desc:'A red dwarf 640 ly away with Kepler-438b, an Earth-sized planet in the habitable zone — but its star hurls superflares far more violent than anything the Sun produces.',
  stars:[
    {name:'Kepler-438', type:'M1 V · red dwarf', color:'#ff7a52', glow:'#e64f26', size:24, dia:'≈ 550,000 km', temp:'3,700 °C', orbitR:0, psec:0, phase:0,
     desc:'A feisty red dwarf releasing superflares every few hundred days that could strip a nearby planet’s atmosphere.'}
  ],
  planets:[
    {name:'Kepler-438b', type:'Rocky super-Earth · habitable zone', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:320, r:6.5, au:0.166, yrs:0.097, spin:1.4, tilt:0.3,
     dia:'≈ 1.12× Earth', period:'35.2 days', day:'Tidally locked?', moons:'Unknown', temp:'≈ −35 °C eq. (depends on atmosphere)',
     desc:'⭐ An Earth-sized world in the habitable zone that gets bathed in powerful stellar flares — a test of whether life can survive red-dwarf tantrums.'},
  ]
},
{
  id:'wolf1061', name:'Wolf 1061', ly:13.8, dir:[-0.3,0.62], habitable:'Wolf 1061 d',
  tagline:'Nearby red dwarf · three super-Earths',
  desc:'A quiet red dwarf only 13.8 light-years away with three known super-Earths. The outermost, Wolf 1061 d, orbits near the outer edge of the habitable zone and is a prime target for atmospheric studies.',
  stars:[
    {name:'Wolf 1061', type:'M3 V · red dwarf', color:'#ff7a52', glow:'#e64f26', size:21, dia:'≈ 310,000 km', temp:'3,340 °C', orbitR:0, psec:0, phase:0,
     desc:'A calm, low-mass red dwarf in Ophiuchus — one of the nearest stars with a multiplanet system.'}
  ],
  planets:[
    {name:'Wolf 1061 b', type:'Rocky super-Earth', color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:180, r:5.5, au:0.037, yrs:0.013, spin:1.6, tilt:0.2,
     dia:'≈ 1.4× Earth (est.)', period:'4.9 days', day:'Tidally locked', moons:'Unknown', temp:'≈ 230 °C',
     desc:'The innermost and hottest of the three — a scorched super-Earth whipping around its star twice a week.'},
    {name:'Wolf 1061 c', type:'Super-Earth · warm', color:'#d9a08a', dark:'#8a5f4a', feature:'venus', orbit:265, r:6, au:0.089, yrs:0.048, spin:1.5, tilt:0.25,
     dia:'≈ 1.7× Earth (est.)', period:'17.9 days', day:'Unknown', moons:'Unknown', temp:'≈ 60 °C (est.)',
     desc:'A warm super-Earth near the inner edge of the habitable zone — potentially a runaway-greenhouse world.'},
    {name:'Wolf 1061 d', type:'Super-Earth · habitable-zone edge', color:'#85b8a0', dark:'#426654', feature:'earthlike', orbit:380, r:6.5, au:0.47, yrs:0.46, spin:1.2, tilt:0.4,
     dia:'≈ 2.2× Earth (est.)', period:'≈ 217 days', day:'Unknown', moons:'Unknown', temp:'≈ −60 °C eq. (warmer with atmosphere)',
     desc:'⭐ The outer world of the trio, sitting near the habitable zone’s outer edge — cold, but an atmosphere could keep it temperate.'},
  ]
},
{
  id:'hd219134', name:'HD 219134', ly:21.3, dir:[-0.4,-0.52], habitable:'HD 219134 f',
  tagline:'Orange dwarf · compact family of super-Earths',
  desc:'A bright K-type star 21 light-years away with a close-packed family of super-Earths and one cold outer giant — a nearby laboratory for comparing rocky worlds.',
  stars:[
    {name:'HD 219134', type:'K3 V · orange dwarf', color:'#ffc080', glow:'#ff9e4d', size:36, dia:'≈ 880,000 km', temp:'4,690 °C', orbitR:0, psec:0, phase:0,
     desc:'The brightest star in the constellation Cassiopeia’s vicinity, visible to the naked eye from Earth.'}
  ],
  planets:[
    {name:'HD 219134 b', type:'Rocky super-Earth · lava world', color:'#d95f43', dark:'#6b2414', feature:'lava', orbit:170, r:6, au:0.038, yrs:0.009, spin:1.8, tilt:0.15,
     dia:'≈ 1.6× Earth', period:'3.09 days', day:'Tidally locked', moons:'Unknown', temp:'≈ 700 °C',
     desc:'One of the nearest transiting rocky exoplanets — its dayside may be a glowing sea of molten rock.'},
    {name:'HD 219134 c', type:'Rocky super-Earth', color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:225, r:6, au:0.062, yrs:0.02, spin:1.6, tilt:0.2,
     dia:'≈ 1.5× Earth', period:'6.76 days', day:'Tidally locked', moons:'Unknown', temp:'≈ 450 °C',
     desc:'A warm rocky world orbiting just outside its scorched sibling.'},
    {name:'HD 219134 d', type:'Super-Earth', color:'#d9b48a', dark:'#8a6a45', feature:'venus', orbit:300, r:7, au:0.11, yrs:0.048, spin:1.4, tilt:0.25,
     dia:'≈ 2.0× Earth', period:'17.4 days', day:'Unknown', moons:'Unknown', temp:'Hot (est.)',
     desc:'A thick-atmosphere super-Earth, likely a hot Venus-like world.'},
    {name:'HD 219134 f', type:'Super-Earth · cooler outer world', color:'#85b8a0', dark:'#426654', feature:'earthlike', orbit:420, r:7, au:0.22, yrs:0.123, spin:1.3, tilt:0.35,
     dia:'≈ 1.7× Earth', period:'45 days', day:'Unknown', moons:'Unknown', temp:'Warm/cool (est.)',
     desc:'The outer rocky world of the compact chain — cooler than its siblings and a useful target for atmosphere studies.'},
  ]
},
{
  id:'betapic', name:'Beta Pictoris', ly:63.4, dir:[0.42,-0.6], habitable:'Beta Pictoris debris disk',
  tagline:'Young star · planet-forming debris disk',
  desc:'A young, bright star 63 light-years away surrounded by a famous edge-on debris disk — and at least two giant planets carving gaps in the dust. One of the best places to see planetary systems in the making.',
  belt:[335,405,180],
  stars:[
    {name:'Beta Pictoris', type:'A6 V · young blue-white star', color:'#e8f0ff', glow:'#a8c8ff', size:44, dia:'≈ 1.7 million km', temp:'8,050 °C', orbitR:0, psec:0, phase:0,
     desc:'Only about 20 million years old — a stellar infant still surrounded by the leftover building blocks of planets.'}
  ],
  planets:[
    {name:'Beta Pictoris b', type:'Gas giant · directly imaged', color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:300, r:22, au:9.9, yrs:23, spin:2.6, tilt:0.1, bands:true,
     dia:'≈ 1.4× Jupiter', period:'≈ 23 years', day:'≈ 8 hours', moons:'Possible', temp:'≈ 1,000 °C (young)',
     desc:'A young giant directly photographed in 2008 — still glowing with the heat of its formation.'},
    {name:'Beta Pictoris c', type:'Gas giant · inner companion', color:'#c9a189', dark:'#7a5a48', feature:'jupiter', orbit:220, r:17, au:2.7, yrs:3.3, spin:2.4, tilt:0.12, bands:true,
     dia:'≈ 1.1× Jupiter', period:'≈ 3.3 years', day:'Unknown', moons:'Possible', temp:'Warm',
     desc:'An inner giant detected through its star’s wobble in 2019, hidden in the glare of the debris disk.'},
    {name:'Beta Pictoris debris disk', type:'Edge-on debris disk · planet-forming', color:'#b8c8e0', dark:'#5d7088', feature:'ice', orbit:420, r:15, au:100, yrs:500, spin:0.6, tilt:0.15, rings:true,
     dia:'Disk to ~200 AU', period:'—', day:'—', moons:'—', temp:'≈ −200 °C dust',
     desc:'A vast edge-on disk of dust and gas stretching across the sky — warped by the planets hiding inside it.'},
  ]
},
{
  id:'pds70', name:'PDS 70', ly:370, dir:[-0.58,-0.8], habitable:'PDS 70 protoplanetary disk',
  tagline:'Baby star · protoplanets sculpting a disk',
  desc:'A very young star still building its planets. Two giant protoplanets, PDS 70 b and c, have been photographed carving lanes through the surrounding protoplanetary disk — and one may even have its own moon-forming disk.',
  stars:[
    {name:'PDS 70', type:'K7 · young pre-main-sequence star', color:'#ffbf80', glow:'#ff9e4d', size:34, dia:'≈ 1.1 million km', temp:'4,000 °C', orbitR:0, psec:0, phase:0,
     desc:'A stellar toddler only about 5 million years old, still fed by gas falling in from its surrounding disk.'}
  ],
  planets:[
    {name:'PDS 70 b', type:'Protoplanet · gas giant forming', color:'#e0a87a', dark:'#8a5f3a', feature:'jupiter', orbit:260, r:20, au:20, yrs:160, spin:2.2, tilt:0.12, bands:true,
     dia:'≈ 3× Jupiter (young)', period:'≈ 160 years', day:'Unknown', moons:'Still forming', temp:'Very hot (accreting)',
     desc:'A baby gas giant photographed in 2018 — still accreting gas and glowing hot as it grows.'},
    {name:'PDS 70 c', type:'Protoplanet · circumplanetary disk host', color:'#d9a07a', dark:'#87583a', feature:'jupiter', orbit:390, r:18, au:34, yrs:350, spin:2.0, tilt:0.15, bands:true,
     dia:'≈ 3× Jupiter (young)', period:'≈ 350 years', day:'Unknown', moons:'Moon-forming disk seen', temp:'Hot (accreting)',
     desc:'A second forming giant with a dusty circumplanetary disk around it — a moon being born in real time.'},
    {name:'PDS 70 protoplanetary disk', type:'Protoplanetary disk · planet-forming', color:'#ffb36b', dark:'#8a5a2e', feature:'venus', orbit:480, r:16, au:60, yrs:600, spin:0.5, tilt:0.35, rings:true,
     dia:'≈ 2× Solar System', period:'—', day:'—', moons:'—', temp:'Warm dust & gas',
     desc:'A huge ringed nursery of gas and dust with clear gaps carved by the growing planets inside.'},
  ]
},
{
  id:'kepler47', name:'Kepler-47', ly:3340, dir:[0.5,0.28], habitable:'Kepler-47 c',
  tagline:'Two suns · three circumbinary planets',
  desc:'A binary star 3,340 light-years away whose three known planets all orbit both suns together. Any habitable moon or world here would see a dazzling pair of stars in its sky.',
  stars:[
    {name:'Kepler-47 A', type:'G6 V · Sun-like star', color:'#ffe0a0', glow:'#ffc266', size:40, dia:'≈ 1.0 million km', temp:'5,400 °C', orbitR:55, psec:120, phase:0.2,
     desc:'The primary yellow star of the pair, close to the mass of the Sun.'},
    {name:'Kepler-47 B', type:'M4 V · red dwarf companion', color:'#ff7a52', glow:'#e64f26', size:19, dia:'≈ 260,000 km', temp:'3,300 °C', orbitR:55, psec:120, phase:0.2+Math.PI,
     desc:'A red dwarf bound tightly to star A — both stars whirl around their shared centre of mass every 7.4 days.'}
  ],
  planets:[
    {name:'Kepler-47 b', type:'Circumbinary rocky planet', color:'#d9b48a', dark:'#8a6a45', feature:'lava', orbit:230, r:6, au:0.29, yrs:0.135, spin:1.7, tilt:0.15, parent:-1,
     dia:'≈ 3× Earth', period:'49.5 days', day:'Tidally locked?', moons:'Unknown', temp:'≈ 170 °C',
     desc:'The innermost planet orbiting both suns — a hot, possibly rocky world discovered in 2012.'},
    {name:'Kepler-47 c', type:'Gas giant · circumbinary habitable-zone candidate', color:'#85b8a0', dark:'#426654', feature:'jupiter', orbit:430, r:19, au:0.96, yrs:0.83, spin:2.0, tilt:0.15, bands:true, parent:-1,
     dia:'≈ 4.6× Earth', period:'303 days', day:'Unknown', moons:'Many possible', temp:'Temperate (est.)',
     desc:'⭐ A giant orbiting in the system’s habitable zone around both suns — a Saturn-like world whose large moon could be temperate.'},
    {name:'Kepler-47 d', type:'Gas giant · outer circumbinary', color:'#cbb59a', dark:'#7d6750', feature:'jupiter', orbit:610, r:17, au:1.6, yrs:1.98, spin:1.8, tilt:0.18, bands:true, parent:-1,
     dia:'≈ 7× Earth', period:'≈ 2 years', day:'Unknown', moons:'Possible', temp:'Cold',
     desc:'The third planet, found later in the Kepler data — another giant circling the binary pair.'},
  ]
},
{
  id:'kapteyn', name:"Kapteyn's Star", ly:12.8, dir:[0.9,-0.52], habitable:'Kapteyn b',
  tagline:'Ancient halo star · disputed temperate worlds',
  desc:'A halo star racing through the galaxy’s outskirts just 12.8 light-years away — the closest known halo star. Two planet signals were announced in 2014, though both remain debated.',
  stars:[
    {name:"Kapteyn's Star", type:'M1 V · ancient red subdwarf', color:'#ff8560', glow:'#e85a2e', size:22, dia:'≈ 400,000 km', temp:'3,500 °C', orbitR:0, psec:0, phase:0,
     desc:'A metal-poor relic from the Milky Way’s earliest days, moving at more than 290 km/s relative to the Sun.'}
  ],
  planets:[
    {name:'Kapteyn b', type:'Super-Earth · habitable-zone candidate', color:'#85b8a0', dark:'#426654', feature:'earthlike', orbit:260, r:6, au:0.168, yrs:0.131, spin:1.3, tilt:0.35,
     dia:'≥ 4.8× Earth (candidate)', period:'48 days (candidate)', day:'Unknown', moons:'Unknown', temp:'≈ −20 °C eq. (candidate)',
     desc:'A super-Earth candidate announced in the habitable zone of an ancient halo star — if real, it is one of the oldest planets known.'},
    {name:'Kapteyn c', type:'Super-Earth · cold outer candidate', color:'#8fb8c9', dark:'#476b7a', feature:'ice', orbit:410, r:6.5, au:0.31, yrs:0.34, spin:1.2, tilt:0.4,
     dia:'≥ 7× Earth (candidate)', period:'121 days (candidate)', day:'Unknown', moons:'Unknown', temp:'Cold (candidate)',
     desc:'A colder outer candidate whose signal is still being scrutinised — a reminder that exoplanet science is a work in progress.'},
  ]
},
{
  id:'lhs475', name:'LHS 475', ly:40.7, dir:[-0.9,0.3], habitable:'LHS 475 b',
  tagline:'Red dwarf · JWST-rocky world',
  desc:'A faint red dwarf 41 light-years away whose planet LHS 475 b became the first rocky exoplanet confirmed by the James Webb Space Telescope in 2023.',
  stars:[
    {name:'LHS 475', type:'M3.5 V · red dwarf', color:'#ff7a52', glow:'#e64f26', size:20, dia:'≈ 280,000 km', temp:'3,250 °C', orbitR:0, psec:0, phase:0,
     desc:'A dim red dwarf in Octans — small, cool, and close enough for JWST to study its planet’s atmosphere.'}
  ],
  planets:[
    {name:'LHS 475 b', type:'Rocky planet · Earth-size', color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:240, r:6, au:0.02, yrs:0.0055, spin:1.6, tilt:0.2,
     dia:'≈ 0.99× Earth', period:'2.03 days', day:'Tidally locked', moons:'Unknown', temp:'≈ 300 °C (est.)',
     desc:'An Earth-sized rocky world confirmed by JWST in 2023 — a hot, airless-or-thick-atmosphere puzzle piece.'},
  ]
},
{
  id:'kepler20', name:'Kepler-20', ly:950, dir:[-0.2,0.85], habitable:'Kepler-20 f',
  tagline:'Sun-like star · five planets incl. Earth-sized worlds',
  desc:'A Sun-like star 950 light-years away whose five-planet family included the first Earth-sized exoplanets ever confirmed, announced in 2011.',
  stars:[
    {name:'Kepler-20', type:'G8 V · Sun-like star', color:'#ffe0a0', glow:'#ffc266', size:40, dia:'≈ 1.0 million km', temp:'5,500 °C', orbitR:0, psec:0, phase:0,
     desc:'A slightly smaller, cooler twin of the Sun in the constellation Lyra.'}
  ],
  planets:[
    {name:'Kepler-20 b', type:'Super-Earth · hot', color:'#d9a08a', dark:'#8a5f4a', feature:'lava', orbit:160, r:5.5, au:0.046, yrs:0.011, spin:1.7, tilt:0.15,
     dia:'≈ 1.9× Earth', period:'3.7 days', day:'Tidally locked', moons:'None seen', temp:'Scorching',
     desc:'The innermost planet — a rocky super-Earth baking close to its star.'},
    {name:'Kepler-20 c', type:'Super-Earth', color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:195, r:5.5, au:0.094, yrs:0.03, spin:1.5, tilt:0.2,
     dia:'≈ 3× Earth', period:'10.9 days', day:'Unknown', moons:'None seen', temp:'Hot',
     desc:'A thicker, hot super-Earth on a 10-day orbit.'},
    {name:'Kepler-20 d', type:'Mini-Neptune', color:'#8fa8c9', dark:'#4d6484', feature:'neptune', orbit:245, r:7, au:0.35, yrs:0.18, spin:1.4, tilt:0.25,
     dia:'≈ 2.8× Earth', period:'77 days', day:'Unknown', moons:'Unknown', temp:'Warm',
     desc:'A low-density mini-Neptune, bigger than the inner rocky worlds but too warm for comfort.'},
    {name:'Kepler-20 e', type:'Rocky planet · Earth-sized', color:'#d9b48a', dark:'#8a6a45', feature:'venus', orbit:285, r:5, au:0.05, yrs:0.016, spin:1.6, tilt:0.2,
     dia:'≈ 0.87× Earth (est.)', period:'6.1 days', day:'Tidally locked', moons:'None seen', temp:'≈ 400 °C',
     desc:'One of the first Earth-sized exoplanets ever confirmed — a scorched, Venus-like world.'},
    {name:'Kepler-20 f', type:'Rocky super-Earth · cool outer world', color:'#85b8a0', dark:'#426654', feature:'earthlike', orbit:370, r:6, au:0.11, yrs:0.045, spin:1.4, tilt:0.3,
     dia:'≈ 1.1× Earth', period:'19.6 days', day:'Unknown', moons:'Unknown', temp:'Warm (est.)',
     desc:'An Earth-sized world just beyond the inner scorched planets — still warm, but a milestone in exoplanet discovery.'},
  ]
},
{
  id:'l9859', name:'L 98-59', ly:34.6, dir:[-0.62,0.55], habitable:'L 98-59 d',
  tagline:'Red dwarf · four small planets & a possible ocean',
  desc:'A nearby red dwarf with a quartet of small planets. The third, L 98-59 d, may be a water-rich world, while a possible fourth lies near the habitable zone.',
  stars:[
    {name:'L 98-59', type:'M3 V · red dwarf', color:'#ff7555', glow:'#e64522', size:20, dia:'≈ 300,000 km', temp:'3,300 °C', orbitR:0, psec:0, phase:0,
     desc:'A calm red dwarf in the constellation Volans, 34.6 light-years away.'}
  ],
  planets:[
    {name:'L 98-59 b', type:'Rocky planet · small', color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:175, r:4.5, au:0.028, yrs:0.008, spin:1.6, tilt:0.2,
     dia:'≈ 0.8× Earth', period:'2.25 days', day:'Tidally locked', moons:'Unknown', temp:'Hot',
     desc:'One of the smallest exoplanets found by the transit method — a Mars-sized world on a two-day orbit.'},
    {name:'L 98-59 c', type:'Rocky super-Earth', color:'#d9b48a', dark:'#8a6a45', feature:'venus', orbit:225, r:5.5, au:0.04, yrs:0.015, spin:1.5, tilt:0.2,
     dia:'≈ 1.4× Earth', period:'3.7 days', day:'Tidally locked', moons:'Unknown', temp:'Very hot',
     desc:'A warm rocky super-Earth wrapped in a thick, hazy atmosphere.'},
    {name:'L 98-59 d', type:'Water-world candidate', color:'#5f9fd9', dark:'#2c5282', feature:'neptune', orbit:285, r:6.5, au:0.07, yrs:0.03, spin:1.4, tilt:0.25,
     dia:'≈ 1.6× Earth', period:'7.5 days', day:'Unknown', moons:'Unknown', temp:'Warm (possible ocean)',
     desc:'A dense small world whose composition hints at a deep global ocean or water-rich interior.'},
    {name:'L 98-59 e', type:'Candidate super-Earth', color:'#8fb8c9', dark:'#476b7a', feature:'ice', orbit:410, r:6, au:0.17, yrs:0.13, spin:1.2, tilt:0.4,
     dia:'Candidate signal', period:'≈ 44 days (candidate)', day:'Unknown', moons:'Unknown', temp:'Cool (est.)',
     desc:'A possible fourth planet near the habitable zone, still waiting for confirmation.'},
  ]
},
{
  id:'kepler138', name:'Kepler-138', ly:218, dir:[-0.7,-0.15], habitable:'Kepler-138 d',
  tagline:'Red dwarf · water-world pair',
  desc:'A low-mass red dwarf 218 light-years away whose three small planets include two “water worlds” — worlds with thick, steamy envelopes and surprisingly low densities.',
  stars:[
    {name:'Kepler-138', type:'M1 V · red dwarf', color:'#ff7a52', glow:'#e64f26', size:22, dia:'≈ 460,000 km', temp:'3,700 °C', orbitR:0, psec:0, phase:0,
     desc:'A small cool star in Lyra with a compact trio of planets, two of which appear shrouded in water-rich atmospheres.'}
  ],
  planets:[
    {name:'Kepler-138 b', type:'Rocky exoplanet · Mars-size', color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:175, r:4.5, au:0.047, yrs:0.013, spin:1.6, tilt:0.2,
     dia:'≈ 0.5× Earth', period:'10.3 days', day:'Tidally locked', moons:'Unknown', temp:'Hot',
     desc:'A Mars-sized rocky world — one of the smallest exoplanets ever measured.'},
    {name:'Kepler-138 c', type:'Water-world candidate', color:'#5f9fd9', dark:'#2c5282', feature:'neptune', orbit:260, r:6.5, au:0.091, yrs:0.037, spin:1.4, tilt:0.25,
     dia:'≈ 1.5× Earth', period:'13.8 days', day:'Unknown', moons:'Unknown', temp:'Warm (steamy)',
     desc:'A dense-ish world whose mass and radius suggest a deep global ocean or a thick steam atmosphere.'},
    {name:'Kepler-138 d', type:'Water-world candidate', color:'#8fb8c9', dark:'#476b7a', feature:'neptune', orbit:400, r:6.5, au:0.128, yrs:0.06, spin:1.3, tilt:0.3,
     dia:'≈ 1.5× Earth', period:'23.1 days', day:'Unknown', moons:'Unknown', temp:'Cool (steamy)',
     desc:'A near-twin of its sibling c — both appear far less dense than rock, hinting at thick volatile-rich envelopes.'},
  ]
},
{
  id:'kepler36', name:'Kepler-36', ly:1530, dir:[0.82,0.15], habitable:'Kepler-36 b',
  tagline:'Odd couple · rocky super-Earth beside a puffy Neptune',
  desc:'A Sun-like star 1,530 light-years away with the most dramatic planetary odd couple known: a rocky super-Earth and a puffy Neptune-like world orbiting closer together than Mercury and Venus, yet differing wildly in density.',
  stars:[
    {name:'Kepler-36', type:'G1 V · Sun-like star', color:'#ffe0a0', glow:'#ffc266', size:40, dia:'≈ 1.1 million km', temp:'5,600 °C', orbitR:0, psec:0, phase:0,
     desc:'An older cousin of the Sun, slightly hotter and more metal-rich than average.'}
  ],
  planets:[
    {name:'Kepler-36 b', type:'Rocky super-Earth', color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:190, r:5.5, au:0.115, yrs:0.04, spin:1.6, tilt:0.15,
     dia:'≈ 1.5× Earth', period:'13.9 days', day:'Tidally locked?', moons:'Unknown', temp:'Hot',
     desc:'A dense rocky super-Earth — possibly stripped of its outer layers, leaving a bare iron-rich core.'},
    {name:'Kepler-36 c', type:'Puffy mini-Neptune', color:'#8fa8c9', dark:'#4d6484', feature:'neptune', orbit:280, r:7.5, au:0.128, yrs:0.045, spin:1.4, tilt:0.2,
     dia:'≈ 3.7× Earth', period:'16.2 days', day:'Unknown', moons:'Unknown', temp:'Warm',
     desc:'A low-density gaseous world skimming just outside its rocky neighbour — their orbits bring them within 1.9 million km of each other.'},
  ]
},
{
  id:'kepler10', name:'Kepler-10', ly:560, dir:[-0.5,0.85], habitable:'Kepler-10 c',
  tagline:'Ancient star · first confirmed rocky exoplanet',
  desc:'One of the oldest known Sun-like stars, 560 light-years away — home to Kepler-10b, the first rocky planet confirmed by Kepler, and a larger outer super-Earth c.',
  stars:[
    {name:'Kepler-10', type:'G1 V · ancient Sun-like star', color:'#ffe0a0', glow:'#ffc266', size:40, dia:'≈ 1.1 million km', temp:'5,600 °C', orbitR:0, psec:0, phase:0,
     desc:'Roughly 10–12 billion years old — a elderly solar twin that has seen most of the galaxy’s history.'}
  ],
  planets:[
    {name:'Kepler-10 b', type:'Rocky lava world · first Kepler rocky planet', color:'#d95f43', dark:'#6b2414', feature:'lava', orbit:170, r:5.5, au:0.016, yrs:0.004, spin:1.8, tilt:0.12,
     dia:'≈ 1.47× Earth', period:'0.84 days', day:'Tidally locked', moons:'None', temp:'≈ 1,300 °C',
     desc:'The first rocky planet discovered by Kepler — a scorched lava world racing around its star in under a day.'},
    {name:'Kepler-10 c', type:'Super-Earth · mega-Earth', color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:300, r:7, au:0.24, yrs:0.125, spin:1.4, tilt:0.25,
     dia:'≈ 2.35× Earth', period:'45.3 days', day:'Unknown', moons:'Unknown', temp:'Warm',
     desc:'A heavyweight rocky super-Earth, once called a “mega-Earth” because it packs many Earth masses into a solid world.'},
  ]
},
{
  id:'corot7', name:'CoRoT-7', ly:489, dir:[0.1,-0.72], habitable:'CoRoT-7 b',
  tagline:'Active orange dwarf · first rocky exoplanet (CoRoT)',
  desc:'An active star 489 light-years away hosting CoRoT-7b — the first rocky planet found by the CoRoT space telescope, a lava world so close it may rain molten rock.',
  stars:[
    {name:'CoRoT-7', type:'K0 V · active orange dwarf', color:'#ffc080', glow:'#ff9e4d', size:37, dia:'≈ 1.0 million km', temp:'5,200 °C', orbitR:0, psec:0, phase:0,
     desc:'A magnetically active orange dwarf whose starspots make measuring its planet’s mass especially challenging.'}
  ],
  planets:[
    {name:'CoRoT-7 b', type:'Rocky lava world', color:'#d95f43', dark:'#6b2414', feature:'lava', orbit:165, r:5.5, au:0.017, yrs:0.0042, spin:1.8, tilt:0.1,
     dia:'≈ 1.6× Earth', period:'0.85 days', day:'Tidally locked', moons:'None expected', temp:'≈ 2,000 °C dayside',
     desc:'A molten rocky world with a permanent dayside ocean of lava — possible rocky rain on the nightside.'},
    {name:'CoRoT-7 c', type:'Rocky super-Earth', color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:265, r:6, au:0.046, yrs:0.024, spin:1.5, tilt:0.2,
     dia:'≈ 1.5× Earth', period:'3.7 days', day:'Tidally locked?', moons:'Unknown', temp:'Very hot',
     desc:'A second hot rocky world in the system, discovered later through follow-up observations.'},
  ]
},
{
  id:'51eri', name:'51 Eridani', ly:96, dir:[0.62,0.5], habitable:'51 Eridani debris disk',
  tagline:'Young Sun-like star · directly imaged cool giant',
  desc:'A young Sun-like star 96 light-years away — only about 20 million years old — with a directly imaged giant planet 51 Eri b and a warm debris disk, a glimpse of what our Solar System looked like in its infancy.',
  belt:[345,410,160],
  stars:[
    {name:'51 Eridani', type:'F8 V · young Sun-like star', color:'#fff0c0', glow:'#ffd27a', size:42, dia:'≈ 1.4 million km', temp:'6,200 °C', orbitR:0, psec:0, phase:0,
     desc:'A bright, youthful star in Eridanus still surrounded by leftover planet-building material.'}
  ],
  planets:[
    {name:'51 Eridani b', type:'Gas giant · directly imaged', color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:310, r:21, au:13, yrs:40, spin:2.4, tilt:0.12, bands:true,
     dia:'≈ 2× Jupiter', period:'≈ 40 years', day:'Unknown', moons:'Possible', temp:'≈ 400–700 °C (young)',
     desc:'A young giant planet discovered in 2014 with the Gemini Planet Imager — its atmosphere is still warm and contains methane and water vapour.'},
    {name:'51 Eridani debris disk', type:'Debris disk · young planetary system', color:'#b8c8e0', dark:'#5d7088', feature:'ice', orbit:430, r:14, au:60, yrs:300, spin:0.5, tilt:0.25, rings:true,
     dia:'Disk to ~100 AU', period:'—', day:'—', moons:'—', temp:'Cool dust',
     desc:'A dusty belt of leftover planetesimals around the young star, shaped by unseen planets.'},
  ]
},
{
  id:'gj1132', name:'GJ 1132', ly:41, dir:[-0.75,0.62], habitable:'GJ 1132 b',
  tagline:'Tiny red dwarf · Earth-size Venus-like world',
  desc:'A very small red dwarf 41 light-years away with a rocky, Earth-sized planet GJ 1132 b — likely a scorching Venus-like world, but one of the best nearby Earth-size planets for atmospheric study.',
  stars:[
    {name:'GJ 1132', type:'M3.5 V · tiny red dwarf', color:'#ff7555', glow:'#e64522', size:18, dia:'≈ 210,000 km', temp:'3,100 °C', orbitR:0, psec:0, phase:0,
     desc:'Barely bigger than Jupiter and very faint — a cool ember with a close-in rocky planet.'}
  ],
  planets:[
    {name:'GJ 1132 b', type:'Rocky planet · Earth-size', color:'#d9a08a', dark:'#8a5f4a', feature:'venus', orbit:230, r:6, au:0.016, yrs:0.0046, spin:1.6, tilt:0.2,
     dia:'≈ 1.2× Earth', period:'1.6 days', day:'Tidally locked', moons:'Unknown', temp:'≈ 230 °C',
     desc:'An Earth-size rocky world scorched by its star, with hints of a hazy atmosphere or thin cloud layer.'},
  ]
},
{
  id:'kepler37', name:'Kepler-37', ly:210, dir:[0.35,0.92], habitable:'Kepler-37 c',
  tagline:'Sun-like star · smallest known exoplanet (Moon-sized)',
  desc:'A Sun-like star 210 light-years away whose innermost planet, Kepler-37b, is smaller than Mercury and roughly the size of our Moon — the smallest exoplanet known when it was found in 2013.',
  stars:[
    {name:'Kepler-37', type:'G8 V · Sun-like star', color:'#ffe0a0', glow:'#ffc266', size:39, dia:'≈ 1.0 million km', temp:'5,500 °C', orbitR:0, psec:0, phase:0,
     desc:'A quiet solar-type star in Lyra, slightly smaller and cooler than the Sun.'}
  ],
  planets:[
    {name:'Kepler-37 b', type:'Rocky planet · Moon-sized', color:'#b8a89a', dark:'#6e6259', feature:'mercury', orbit:160, r:4, au:0.01, yrs:0.005, spin:1.7, tilt:0.15,
     dia:'≈ 0.39× Earth', period:'13.4 days', day:'Tidally locked', moons:'None', temp:'≈ 430 °C',
     desc:'Smaller than Mercury and about as wide as the Moon — a tiny roasted rock orbiting just 13 days from its star.'},
    {name:'Kepler-37 c', type:'Rocky super-Earth', color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:235, r:5.5, au:0.037, yrs:0.018, spin:1.6, tilt:0.2,
     dia:'≈ 0.74× Earth', period:'21.3 days', day:'Tidally locked', moons:'Unknown', temp:'Hot',
     desc:'A Venus-sized rocky world — larger than its tiny sibling b but still baked by the star.'},
    {name:'Kepler-37 d', type:'Rocky super-Earth', color:'#9db8d9', dark:'#4c6a8f', feature:'ice', orbit:330, r:6, au:0.207, yrs:0.11, spin:1.4, tilt:0.3,
     dia:'≈ 2× Earth', period:'39.8 days', day:'Unknown', moons:'Unknown', temp:'Warm/cool (est.)',
     desc:'The outermost known planet in the system — a larger super-Earth in a cooler orbit.'},
  ]
},
{
  id:'hd80606', name:'HD 80606', ly:190, dir:[0.9,0.45], habitable:'HD 80606 b',
  tagline:'Eccentric giant · wildest weather in the galaxy',
  desc:'A Sun-like star 190 light-years away whose giant planet HD 80606 b follows one of the most eccentric orbits known — plunging from a temperate distance to a scorching stellar skim every 111 days, whipping up supersonic storms.',
  stars:[
    {name:'HD 80606', type:'G5 V · Sun-like star', color:'#ffe0a0', glow:'#ffc266', size:40, dia:'≈ 1.1 million km', temp:'5,600 °C', orbitR:0, psec:0, phase:0,
     desc:'Part of a wide binary pair in Ursa Major, this Sun-like star is orbited by a giant planet on a wildly stretched path.'}
  ],
  planets:[
    {name:'HD 80606 b', type:'Gas giant · eccentric hot Jupiter', color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:320, r:21, au:0.45, yrs:0.30, spin:2.6, tilt:0.1, bands:true,
     dia:'≈ 1.1× Jupiter', period:'111 days', day:'Tidally varying', moons:'Unknown', temp:'−100 °C to 1,400 °C',
     desc:'A giant planet whose temperature swings by over 1,000 °C in hours as it whips past its star — triggering violent shockwaves and storms.'},
  ]
},
{
  id:'hd209458', name:'HD 209458', ly:157, dir:[0.55,-0.82], habitable:'HD 209458 b',
  tagline:'Osiris · the first transiting exoplanet',
  desc:'A Sun-like star 157 light-years away whose giant planet HD 209458 b — nicknamed Osiris — was the first exoplanet ever seen crossing the face of its star, and the first found to be evaporating into space.',
  stars:[
    {name:'HD 209458', type:'G0 V · Sun-like star', color:'#ffe2a6', glow:'#ffc266', size:41, dia:'≈ 1.2 million km', temp:'≈ 6,000 °C', orbitR:0, psec:0, phase:0,
     desc:'A bright solar-type star in Pegasus, barely larger and hotter than the Sun.'}
  ],
  planets:[
    {name:'HD 209458 b', type:'Hot Jupiter · evaporating atmosphere', color:'#d9b48a', dark:'#8a6a45', feature:'jupiter', orbit:250, r:21, au:0.047, yrs:0.0096, spin:2.6, tilt:0.08, bands:true,
     dia:'≈ 1.38× Jupiter', period:'3.52 days', day:'Tidally locked', moons:'None', temp:'≈ 1,000 °C',
     desc:'Nicknamed Osiris, this swollen gas giant trails a vast comet-like tail of escaping hydrogen as its atmosphere boils away into space.'},
  ]
},
{
  id:'pollux', name:'Pollux', ly:33.8, dir:[-0.45,0.89], habitable:'Pollux b',
  tagline:'Thestias · a giant planet around a giant star',
  desc:'The brightest star in Gemini, an orange giant 33.8 light-years away that has swollen as it ages — and hosts a confirmed giant planet, Thestias, circling it every 590 days.',
  stars:[
    {name:'Pollux', type:'K0 III · orange giant', color:'#ffb36b', glow:'#ff9a3d', size:56, dia:'≈ 12 million km', temp:'≈ 4,500 °C', orbitR:0, psec:0, phase:0,
     desc:'A cool, luminous orange giant — the nearest giant star to the Sun — suspected of hosting a magnetic cycle and a faint stellar companion.'}
  ],
  planets:[
    {name:'Pollux b', type:'Gas giant · Thestias', color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:350, r:21, au:1.64, yrs:1.61, spin:2.4, tilt:0.12, bands:true,
     dia:'≈ 1.1× Jupiter', period:'589.6 days', day:'Unknown', moons:'Unknown', temp:'≈ 130 °C',
     desc:'Also known as Thestias, this giant world was discovered by precise radial-velocity measurements of its star’s gentle wobble.'},
  ]
},
{
  id:'epsindi', name:'Epsilon Indi', ly:11.87, dir:[0.35,0.94], habitable:'ε Indi Ab',
  tagline:'Nearby orange dwarf · directly imaged super-Jupiter',
  desc:'One of the Sun’s closest stellar neighbours, an orange dwarf 11.9 light-years away accompanied by a pair of brown dwarfs and a cold, directly imaged super-Jupiter, ε Indi Ab.',
  stars:[
    {name:'ε Indi A', type:'K4.5 V · orange dwarf', color:'#ffb47a', glow:'#ff8f3d', size:34, dia:'≈ 1.0 million km', temp:'≈ 4,600 °C', orbitR:0, psec:0, phase:0,
     desc:'A high-velocity orange dwarf racing through the solar neighbourhood, accompanied on a vast orbit by two cool brown dwarfs.'}
  ],
  planets:[
    {name:'ε Indi Ab', type:'Gas giant · directly imaged', color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:340, r:22, au:11.6, yrs:45, spin:2.2, tilt:0.15, bands:true,
     dia:'≈ 3.2× Jupiter', period:'≈ 45 years', day:'Unknown', moons:'Possible', temp:'≈ −150 °C',
     desc:'A cold super-Jupiter photographed directly in 2019 — one of the closest known gas giants to the Solar System.'},
  ]
},
{
  id:'gliese12', name:'Gliese 12', ly:40, dir:[-0.72,-0.58], habitable:'Gliese 12 b',
  tagline:'Red dwarf · temperate Earth-size world',
  desc:'A quiet red dwarf 40 light-years away hosting Gliese 12 b — an Earth-sized world with a temperate orbit, discovered in 2024 and one of the best nearby targets in the search for potentially habitable planets.',
  stars:[
    {name:'Gliese 12', type:'M4 V · red dwarf', color:'#ff7a52', glow:'#e64f26', size:21, dia:'≈ 330,000 km', temp:'≈ 3,300 °C', orbitR:0, psec:0, phase:0,
     desc:'A small, calm red dwarf in Pisces, far less active than most stars of its kind.'}
  ],
  planets:[
    {name:'Gliese 12 b', type:'Temperate rocky planet · Earth-size', color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:180, r:6, au:0.066, yrs:0.035, spin:1.6, tilt:0.2,
     dia:'≈ 0.96× Earth', period:'12.8 days', day:'Tidally locked?', moons:'Unknown', temp:'≈ 42 °C (equilibrium)',
     desc:'A Venus-sized rocky world receiving only about 1.6 times Earth’s starlight — cool enough that liquid water could survive on its surface if it has an atmosphere.'},
  ]
},
{
  id:'gj357', name:'GJ 357', ly:31, dir:[-0.72,-0.55], habitable:'GJ 357 d',
  tagline:'Red dwarf · three temperate-to-hot super-Earths',
  desc:'A cool red dwarf 31 light-years away with a trio of planets: two scorching super-Earths and an outer candidate world, GJ 357 d, that may sit in the habitable zone.',
  stars:[
    {name:'GJ 357', type:'M2.5 V · red dwarf', color:'#ff8560', glow:'#e6552a', size:27, dia:'≈ 470,000 km', temp:'≈ 3,500 °C', orbitR:0, psec:0, phase:0,
     desc:'A dim, stable red dwarf in Hydra — its small size makes the tug of its orbiting planets easier to detect.'}
  ],
  planets:[
    {name:'GJ 357 b', type:'Hot super-Earth', color:'#c98a6a', dark:'#7a4c2c', feature:'rocky', orbit:160, r:6, au:0.035, yrs:0.0108, spin:1.6, tilt:0.15,
     dia:'≈ 1.2× Earth', period:'3.93 days', day:'Tidally locked', moons:'None', temp:'≈ 260 °C',
     desc:'A blazing rocky super-Earth racing around its star every four days — among the hottest nearby Earth-size worlds.'},
    {name:'GJ 357 c', type:'Warm super-Earth', color:'#b89a86', dark:'#705a48', feature:'mars', orbit:255, r:6.5, au:0.061, yrs:0.025, spin:1.5, tilt:0.2,
     dia:'≈ 1.3× Earth', period:'9.12 days', day:'Tidally locked', moons:'Unknown', temp:'≈ 130 °C',
     desc:'A warm rocky world just outside its sibling b’s orbit — too hot for liquid water, but a useful comparison for studying rocky atmospheres.'},
    {name:'GJ 357 d', type:'Habitable-zone super-Earth · candidate', color:'#8fb8c9', dark:'#476b7a', feature:'ice', orbit:390, r:7, au:0.204, yrs:0.152, spin:1.3, tilt:0.25,
     dia:'Candidate · ≥ 6× Earth mass', period:'55.7 days', day:'Unknown', moons:'Unknown', temp:'≈ −53 °C (equilibrium, candidate)',
     desc:'A candidate super-Earth in the outer habitable zone — if it has a thick atmosphere, it could be warm enough to hold liquid water.'},
  ]
},
{
  id:'kepler69', name:'Kepler-69', ly:2390, dir:[0.62,0.62], habitable:'Kepler-69 c',
  tagline:'Sun-like star · habitable-zone super-Earth candidate',
  desc:'A Sun-like star 2,390 light-years away with two planets: a warm sub-Neptune and Kepler-69 c, a super-Earth-sized world orbiting in the habitable zone.',
  stars:[
    {name:'Kepler-69', type:'G4 V · Sun-like star', color:'#ffe0a0', glow:'#ffc266', size:39, dia:'≈ 1.0 million km', temp:'≈ 5,600 °C', orbitR:0, psec:0, phase:0,
     desc:'A yellow main-sequence star slightly cooler than the Sun, in the constellation Cygnus.'}
  ],
  planets:[
    {name:'Kepler-69 b', type:'Warm sub-Neptune', color:'#8fa8c9', dark:'#4d6484', feature:'neptune', orbit:185, r:7, au:0.094, yrs:0.0375, spin:1.4, tilt:0.2,
     dia:'≈ 2.2× Earth', period:'13.7 days', day:'Unknown', moons:'Unknown', temp:'Hot',
     desc:'A gaseous sub-Neptune skimming close to its star, likely shrouded in a thick hydrogen-helium envelope.'},
    {name:'Kepler-69 c', type:'Habitable-zone super-Earth · candidate', color:'#6ba8d9', dark:'#2f5680', feature:'earthlike', orbit:340, r:8.5, au:0.64, yrs:0.66, spin:1.3, tilt:0.25,
     dia:'≈ 1.7× Earth', period:'242 days', day:'Unknown', moons:'Unknown', temp:'≈ −10 °C (est.)',
     desc:'A super-Earth-sized world in the habitable zone — astronomers initially hoped it was an Earth twin, though it may be a Venus-like or water-rich world.'},
  ]
},
{
  id:'kepler444', name:'Kepler-444', ly:116, dir:[0.12,0.99], habitable:'Kepler-444 f',
  tagline:'11-billion-year-old star · five tiny rocky planets',
  desc:'An ancient Sun-like star 116 light-years away, nearly three times the age of the Solar System, whose five rocky planets are all smaller than Earth and huddle closer to their star than Mercury does to the Sun.',
  stars:[
    {name:'Kepler-444', type:'K0 V · ancient star', color:'#ffcf8f', glow:'#ffa94d', size:34, dia:'≈ 0.8 million km', temp:'≈ 4,900 °C', orbitR:0, psec:0, phase:0,
     desc:'One of the oldest known planet-hosting stars — its planetary system formed over 11 billion years ago, when the universe was young.'}
  ],
  planets:[
    {name:'Kepler-444 b', type:'Rocky sub-Earth', color:'#c9a189', dark:'#7a5a48', feature:'mercury', orbit:150, r:4.5, au:0.042, yrs:0.0099, spin:1.7, tilt:0.1,
     dia:'≈ 0.40× Earth', period:'3.60 days', day:'Tidally locked', moons:'None', temp:'Hot',
     desc:'The innermost of five tiny scorched worlds — barely larger than Mercury and far too hot for life.'},
    {name:'Kepler-444 c', type:'Rocky sub-Earth', color:'#b8a89a', dark:'#6e6259', feature:'rocky', orbit:190, r:5, au:0.049, yrs:0.0125, spin:1.6, tilt:0.2,
     dia:'≈ 0.50× Earth', period:'4.55 days', day:'Tidally locked', moons:'None', temp:'Hot',
     desc:'A small rocky planet locked in a tight orbital dance with its four siblings.'},
    {name:'Kepler-444 d', type:'Rocky sub-Earth', color:'#d9a08a', dark:'#8a5f4a', feature:'mars', orbit:235, r:5.2, au:0.060, yrs:0.017, spin:1.5, tilt:0.15,
     dia:'≈ 0.53× Earth', period:'6.19 days', day:'Tidally locked', moons:'None', temp:'Very hot',
     desc:'A little larger than Mars but far hotter, orbiting inside the habitable zone’s inner edge.'},
    {name:'Kepler-444 e', type:'Rocky sub-Earth', color:'#c98a6a', dark:'#7a4c2c', feature:'rocky', orbit:280, r:5.3, au:0.070, yrs:0.0212, spin:1.5, tilt:0.25,
     dia:'≈ 0.55× Earth', period:'7.74 days', day:'Tidally locked', moons:'None', temp:'Very hot',
     desc:'A rocky world only slightly bigger than Venus, baked by a star that has shone for over 11 billion years.'},
    {name:'Kepler-444 f', type:'Rocky sub-Earth', color:'#a8b8c9', dark:'#58697a', feature:'ice', orbit:330, r:5.8, au:0.081, yrs:0.0267, spin:1.4, tilt:0.3,
     dia:'≈ 0.74× Earth', period:'9.74 days', day:'Tidally locked', moons:'None', temp:'Hot',
     desc:'The outermost of the five — still searingly hot, but the largest of this remarkable ancient family of rocky worlds.'},
  ]
},
{
  id:'kepler1647', name:'Kepler-1647', ly:3700, dir:[0.78,-0.5], habitable:'Kepler-1647 b',
  tagline:'Two suns · circumbinary gas giant in the habitable zone',
  desc:'A binary star 3,700 light-years away whose two suns whirl around each other every 11 days while a giant planet — Kepler-1647 b — circles both of them in a 3-year orbit.',
  stars:[
    {name:'Kepler-1647 A', type:'F7 V · yellow-white star', color:'#fff0c0', glow:'#ffd27a', size:43, dia:'≈ 1.3 million km', temp:'≈ 6,200 °C', orbitR:0, psec:0, phase:0,
     desc:'The larger and hotter of the pair, slightly more massive than the Sun.'},
    {name:'Kepler-1647 B', type:'K-type orange dwarf', color:'#ffc080', glow:'#ff9e4d', size:34, dia:'≈ 0.9 million km', temp:'≈ 4,900 °C', orbitR:64, psec:210, phase:1.2,
     desc:'The cooler companion sun, closely bound to A in an 11-day stellar waltz.'}
  ],
  planets:[
    {name:'Kepler-1647 b', type:'Circumbinary gas giant · habitable zone', color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:420, r:22, au:2.72, yrs:3.03, spin:2.2, tilt:0.12, bands:true, parent:-1,
     dia:'≈ 1.5× Jupiter', period:'1,107 days', day:'Unknown', moons:'Possible exomoons', temp:'≈ −70 °C (est.)',
     desc:'A Jupiter-sized world orbiting two suns at once — the largest circumbinary planet known and one of the few found in its system’s habitable zone.'},
  ]
},
{
  id:'wasp107', name:'WASP-107', ly:212, dir:[-0.58,-0.72], habitable:'WASP-107 b',
  tagline:'Cotton-candy planet · a super-puff with methane skies',
  desc:'An orange dwarf 212 light-years away with one of the strangest worlds known: WASP-107 b, a giant planet so low in density it is nicknamed the “cotton-candy planet”, with methane, carbon dioxide and water vapour in its skies.',
  stars:[
    {name:'WASP-107', type:'K6 V · orange dwarf', color:'#ffb080', glow:'#ff8c4d', size:30, dia:'≈ 0.8 million km', temp:'≈ 4,400 °C', orbitR:0, psec:0, phase:0,
     desc:'A cool, diminutive star in Virgo — small enough that the planet’s transits leave a deep, easily measured shadow.'}
  ],
  planets:[
    {name:'WASP-107 b', type:'Super-puff gas giant · cotton-candy world', color:'#e8c8a8', dark:'#9a7a5a', feature:'jupiter', orbit:205, r:19, au:0.055, yrs:0.0157, spin:2.8, tilt:0.1, bands:true,
     dia:'≈ 0.94× Jupiter', period:'5.72 days', day:'Tidally locked', moons:'None', temp:'≈ 500 °C',
     desc:'A puffed-up world with less than a tenth of Jupiter’s mass yet nearly the same size — recent observations found methane, carbon dioxide, water and sulphur dioxide in its fluffy atmosphere.'},
    {name:'WASP-107 c', type:'Outer gas giant', color:'#c8b8a8', dark:'#7a6c5e', feature:'jupiter', orbit:380, r:20, au:1.8, yrs:3.0, spin:2.0, tilt:0.25, bands:true,
     dia:'≈ 1.0× Jupiter', period:'≈ 1,100 days', day:'Unknown', moons:'Unknown', temp:'≈ −80 °C',
     desc:'A far-out giant on a stretched, eccentric orbit, hinting that the inner super-puff may have been nudged inward by a planetary sibling.'},
  ]
},
{
  id:'hd110067', name:'HD 110067', ly:105, dir:[0.30,0.72], habitable:'HD 110067 e',
  tagline:'Six sub-Neptunes in a perfect resonant chain',
  desc:'A quiet orange dwarf 105 light-years away with six sub-Neptune planets locked in a rare, unbroken chain of orbital resonances — a pristine fossil from the birth of a planetary system.',
  stars:[
    {name:'HD 110067', type:'K0 V · orange dwarf', color:'#ffd9a0', glow:'#ffb85c', size:36, dia:'≈ 1.0 million km', temp:'≈ 5,100 °C', orbitR:0, psec:0, phase:0,
     desc:'A bright, well-behaved star in Coma Berenices whose planets have stayed in lockstep since the system formed billions of years ago.'}
  ],
  planets:[
    {name:'HD 110067 b', type:'Sub-Neptune · resonant chain', color:'#7fb8c9', dark:'#3f6878', feature:'neptune', orbit:155, r:6.5, au:0.059, yrs:0.0155, spin:1.5, tilt:0.2,
     dia:'≈ 2.4× Earth', period:'≈ 5.6 days', day:'Unknown', moons:'Unknown', temp:'Warm',
     desc:'The innermost of six sub-Neptunes, each orbiting in a precise rhythm with its neighbours — every three orbits of one pair match two of the next.'},
    {name:'HD 110067 c', type:'Sub-Neptune · resonant chain', color:'#8fc8d9', dark:'#476b7a', feature:'neptune', orbit:205, r:6.8, au:0.079, yrs:0.0232, spin:1.5, tilt:0.25,
     dia:'≈ 2.6× Earth', period:'≈ 8.5 days', day:'Unknown', moons:'Unknown', temp:'Warm',
     desc:'A slightly larger sub-Neptune whose clockwork orbit keeps time with its five siblings.'},
    {name:'HD 110067 d', type:'Sub-Neptune · resonant chain', color:'#9db8d9', dark:'#4c6a8f', feature:'neptune', orbit:255, r:6.7, au:0.105, yrs:0.0348, spin:1.4, tilt:0.3,
     dia:'≈ 2.5× Earth', period:'≈ 12.7 days', day:'Unknown', moons:'Unknown', temp:'Warm',
     desc:'A puffy sub-Neptune likely wrapped in a thick hydrogen-rich envelope, its orbit locked to its neighbours by gravity.'},
    {name:'HD 110067 e', type:'Sub-Neptune · resonant chain', color:'#b8a8d9', dark:'#5d4c80', feature:'neptune', orbit:310, r:6.6, au:0.141, yrs:0.052, spin:1.4, tilt:0.25,
     dia:'≈ 2.5× Earth', period:'≈ 19 days', day:'Unknown', moons:'Unknown', temp:'Cooler',
     desc:'A cool sub-Neptune in the middle of the chain — a natural laboratory for comparing the family’s sizes and atmospheres.'},
    {name:'HD 110067 f', type:'Sub-Neptune · resonant chain', color:'#8fb8c9', dark:'#476b7a', feature:'neptune', orbit:365, r:6.5, au:0.188, yrs:0.078, spin:1.3, tilt:0.3,
     dia:'≈ 2.5× Earth', period:'≈ 29 days', day:'Unknown', moons:'Unknown', temp:'Cool',
     desc:'The second-outermost sub-Neptune, locked in a 3:2 resonance with the inner worlds.'},
    {name:'HD 110067 g', type:'Sub-Neptune · resonant chain', color:'#7fa8c9', dark:'#3f5c7a', feature:'ice', orbit:420, r:6.4, au:0.251, yrs:0.117, spin:1.2, tilt:0.35,
     dia:'≈ 2.4× Earth', period:'≈ 43 days', day:'Unknown', moons:'Unknown', temp:'Cool',
     desc:'The outermost of the six — a cool sub-Neptune completing one of the longest resonant chains ever discovered.'},
  ]
},
{
  id:'wasp121', name:'WASP-121', ly:858, dir:[-0.38,0.93], habitable:'WASP-121 b',
  tagline:'Ultra-hot Jupiter · metal clouds and iron rain',
  desc:'A yellow-white star 858 light-years away whose planet WASP-121 b is one of the most extreme worlds known: an ultra-hot Jupiter with day-side clouds of vaporised iron and titanium, glittering rains of molten metal and supersonic winds.',
  stars:[
    {name:'WASP-121', type:'F6 V · yellow-white star', color:'#fff4d0', glow:'#ffe2a0', size:44, dia:'≈ 1.5 million km', temp:'≈ 6,400 °C', orbitR:0, psec:0, phase:0,
     desc:'A hot, bright star in Puppis, just hot enough to bake its giant planet’s atmosphere into a glowing furnace.'}
  ],
  planets:[
    {name:'WASP-121 b', type:'Ultra-hot Jupiter · Tylos', color:'#d9a06a', dark:'#8a5a2e', feature:'jupiter', orbit:220, r:23, au:0.025, yrs:0.0035, spin:2.9, tilt:0.08, bands:true,
     dia:'≈ 1.75× Jupiter', period:'1.27 days', day:'Tidally locked', moons:'None', temp:'≈ 3,000 °C dayside',
     desc:'Also known as Tylos, this planet hugs its star 40 times closer than Mercury orbits the Sun — its nightside is cool enough for clouds of iron and titanium to condense and rain down.'},
  ]
},
{
  id:'kelt9', name:'KELT-9', ly:670, dir:[0.48,0.8], habitable:'KELT-9 b',
  tagline:'Hottest known exoplanet · an inferno around a blue star',
  desc:'A massive blue-white star 670 light-years away whose planet KELT-9 b is the hottest exoplanet ever found — a gas giant heated to nearly 4,000 °C, so scorched that its atmosphere is evaporating and metals vaporise into clouds.',
  stars:[
    {name:'KELT-9', type:'A-type blue-white star', color:'#e6efff', glow:'#a8c8ff', size:52, dia:'≈ 3.5 million km', temp:'≈ 10,000 °C', orbitR:0, psec:0, phase:0,
     desc:'A hot, luminous star more than twice the Sun’s mass — its intense blue-white light makes nearby planets glow like embers.'}
  ],
  planets:[
    {name:'KELT-9 b', type:'Ultra-hot Jupiter · hottest known exoplanet', color:'#e8a07a', dark:'#8a4c2c', feature:'jupiter', orbit:230, r:23, au:0.035, yrs:0.004, spin:2.8, tilt:0.1, bands:true,
     dia:'≈ 1.9× Jupiter', period:'1.48 days', day:'Tidally locked', moons:'None', temp:'≈ 4,000 °C dayside',
     desc:'Hotter than many stars: its dayside is warm enough to vaporise iron and titanium, creating glowing metal-vapour clouds and a comet-like wake of escaping gas.'},
  ]
},
{
  id:'psr1257', name:'PSR B1257+12', ly:2300, dir:[-0.55,0.62], habitable:'Draugr',
  tagline:'Lich · the first exoplanets ever discovered',
  desc:'A millisecond pulsar 2,300 light-years away spinning 161 times a second. In 1992 astronomers found three planets orbiting its clockwork pulses — the first exoplanets ever detected, and the first worlds found around a stellar corpse.',
  stars:[
    {name:'PSR B1257+12', type:'Millisecond pulsar · 161 spins/sec · named Lich', color:'#cfe8ff', glow:'#8fc4ff', size:15, dia:'≈ 20 km', temp:'≈ 1 million °C', orbitR:0, psec:0, phase:0, pulsar:true,
     desc:'The city-sized collapsed core of a dead star, spinning 161 times a second and sweeping lighthouse beams of radio waves across space.'}
  ],
  planets:[
    {name:'Draugr', type:'Pulsar planet · first exoplanet ever found', color:'#b8a89a', dark:'#6e6259', feature:'mercury', orbit:150, r:4.5, au:0.19, yrs:0.069, spin:1.7, tilt:0.15,
     dia:'≈ 0.4× Earth (est.)', period:'25.3 days', day:'Tidally locked', moons:'None', temp:'Irradiated',
     desc:'Also known as PSR B1257+12 b — a scorched, likely rocky world with a mass smaller than the Moon’s, announced in 1992 as the first planet beyond the Solar System.'},
    {name:'Poltergeist', type:'Pulsar planet · super-Earth', color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:270, r:7, au:0.36, yrs:0.182, spin:1.5, tilt:0.2,
     dia:'≈ 1.6× Earth (est.)', period:'66.5 days', day:'Unknown', moons:'Unknown', temp:'Cold',
     desc:'Also known as PSR B1257+12 c — a rocky super-Earth several times more massive than Earth, orbiting a pulsar’s silent, pulsing ember.'},
    {name:'Phobetor', type:'Pulsar planet · super-Earth', color:'#9db8d9', dark:'#4c6a8f', feature:'ice', orbit:390, r:7, au:0.46, yrs:0.269, spin:1.4, tilt:0.25,
     dia:'≈ 1.5× Earth (est.)', period:'98.2 days', day:'Unknown', moons:'Unknown', temp:'Cold',
     desc:'Also known as PSR B1257+12 d — the outermost of the pulsar’s three known planets, discovered in 1994.'},
  ]
},
{
  id:'gammacep', name:'Gamma Cephei', ly:45, dir:[-0.15,0.99], habitable:'Tadmor',
  tagline:'Binary star · eccentric giant Tadmor',
  desc:'A nearby binary star 45 light-years away in Cepheus. Its primary, an orange subgiant, hosts Tadmor — a giant planet on a stretched orbit, one of the earliest exoplanet discoveries around a star like the Sun.',
  stars:[
    {name:'γ Cephei A', type:'K1 III-IV · orange subgiant', color:'#ffb36b', glow:'#ff9a3d', size:46, dia:'≈ 6.5 million km', temp:'≈ 4,800 °C', orbitR:0, psec:0, phase:0,
     desc:'A bloated orange star beginning to exhaust the hydrogen in its core, slowly swelling toward its giant phase.'},
    {name:'γ Cephei B', type:'M4 V · red dwarf', color:'#ff7555', glow:'#e64522', size:20, dia:'≈ 350,000 km', temp:'≈ 3,200 °C', orbitR:70, psec:1100, phase:1.4,
     desc:'A faint red dwarf companion circling the subgiant on a wide, slow orbit.'}
  ],
  planets:[
    {name:'Tadmor', type:'Eccentric gas giant', color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:330, r:20, au:2.04, yrs:2.47, spin:2.3, tilt:0.15, bands:true,
     dia:'≈ 1.6× Jupiter', period:'903 days', day:'Unknown', moons:'Possible', temp:'≈ 100 °C (est.)',
     desc:'Also known as Gamma Cephei Ab — an early exoplanet discovery that swings between 1.4 and 2.8 AU on a distinctly eccentric path.'},
  ]
},
{
  id:'gliese687', name:'Gliese 687', ly:14.8, dir:[-0.9,-0.42], habitable:'Gliese 687 b',
  tagline:'Nearby red dwarf · Neptune-mass world',
  desc:'A quiet red dwarf only 14.8 light-years away, orbited by a Neptune-mass planet that whips around it in just 38 days — one of the closest known Neptune-like exoplanets.',
  stars:[
    {name:'Gliese 687', type:'M3 V · red dwarf', color:'#ff7555', glow:'#e64522', size:23, dia:'≈ 400,000 km', temp:'≈ 3,400 °C', orbitR:0, psec:0, phase:0,
     desc:'A faint nearby red dwarf in Draco, calm and stable — a good place to look for a close-in Neptune.'}
  ],
  planets:[
    {name:'Gliese 687 b', type:'Neptune-mass exoplanet', color:'#5f9fd9', dark:'#2c5282', feature:'neptune', orbit:230, r:9, au:0.163, yrs:0.104, spin:1.4, tilt:0.25,
     dia:'≈ 4× Earth (est.)', period:'38.1 days', day:'Unknown', moons:'Unknown', temp:'Cool',
     desc:'A close-in Neptune-mass world discovered through its star’s wobble — likely a small gas giant with a deep, cold atmosphere.'},
  ]
},
{
  id:'gliese832', name:'Gliese 832', ly:16.2, dir:[0.5,-0.6], habitable:'Gliese 832 c',
  tagline:'Red dwarf · cold outer giant & habitable-zone candidate',
  desc:'A red dwarf 16.2 light-years away with a distant Saturn-sized giant, Gliese 832 b, and an intriguing super-Earth candidate, Gliese 832 c, near the inner edge of the habitable zone.',
  stars:[
    {name:'Gliese 832', type:'M1.5 V · red dwarf', color:'#ff8060', glow:'#e6502a', size:28, dia:'≈ 500,000 km', temp:'≈ 3,550 °C', orbitR:0, psec:0, phase:0,
     desc:'A bright red dwarf in Grus, just far enough from the Sun to be a tempting target for future interstellar probes.'}
  ],
  planets:[
    {name:'Gliese 832 b', type:'Cold gas giant', color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:450, r:18, au:3.5, yrs:9.4, spin:2.2, tilt:0.15, bands:true,
     dia:'≈ 0.7× Jupiter', period:'≈ 9.4 years', day:'Unknown', moons:'Possible', temp:'≈ −130 °C',
     desc:'A Saturn-sized giant on a wide, slow orbit — like a cooler, smaller cousin of Jupiter.'},
    {name:'Gliese 832 c', type:'Habitable-zone super-Earth · candidate', color:'#8fb8c9', dark:'#476b7a', feature:'ice', orbit:205, r:6.5, au:0.162, yrs:0.098, spin:1.5, tilt:0.2,
     dia:'≈ 1.8× Earth (est.)', period:'35.7 days (candidate)', day:'Unknown', moons:'Unknown', temp:'≈ 5 °C (est.)',
     desc:'A super-Earth candidate receiving roughly Earth-like starlight — promising, though its eccentric orbit and thick atmosphere could swing temperatures wildly.'},
  ]
},
{
  id:'taubootis', name:'Tau Boötis', ly:51, dir:[0.7,-0.3], habitable:'Tau Boötis b',
  tagline:'Hot Jupiter around a bright yellow-white star',
  desc:'A bright yellow-white star 51 light-years away with a massive hot Jupiter, Tau Boötis b, orbiting in just 3.3 days — one of the first exoplanets ever discovered and a laboratory for studying exoplanet winds.',
  stars:[
    {name:'Tau Boötis', type:'F7 V · yellow-white star', color:'#fff0c0', glow:'#ffd27a', size:41, dia:'≈ 1.4 million km', temp:'≈ 6,300 °C', orbitR:0, psec:0, phase:0,
     desc:'A bright, magnetically active star in Boötes whose magnetic field is known to flip over time.'}
  ],
  planets:[
    {name:'Tau Boötis b', type:'Hot Jupiter', color:'#e0b080', dark:'#8a5f3a', feature:'jupiter', orbit:240, r:21, au:0.049, yrs:0.0091, spin:2.7, tilt:0.1, bands:true,
     dia:'≈ 1.1× Jupiter', period:'3.31 days', day:'Tidally locked', moons:'None', temp:'≈ 1,500 °C',
     desc:'One of the first hot Jupiters ever found — a doomed giant skimming its star with a scorching, windswept atmosphere.'},
  ]
},
{
  id:'rhocrb', name:'Rho Coronae Borealis', ly:56.3, dir:[-0.3,-0.85], habitable:'Rho Coronae Borealis b',
  tagline:'Sun-like star · temperate gas giant',
  desc:'A Sun-like star 56 light-years away with a temperate gas giant, Rho Coronae Borealis b, circling in a 40-day orbit — one of the earliest known planets to occupy a relatively cool zone around a solar-type star.',
  stars:[
    {name:'Rho Coronae Borealis', type:'G0 V · Sun-like star', color:'#ffe0a0', glow:'#ffc266', size:39, dia:'≈ 1.1 million km', temp:'≈ 5,800 °C', orbitR:0, psec:0, phase:0,
     desc:'A bright solar-type star in the Northern Crown, slightly hotter and more luminous than the Sun.'}
  ],
  planets:[
    {name:'Rho Coronae Borealis b', type:'Temperate gas giant', color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:285, r:19, au:0.224, yrs:0.109, spin:2.4, tilt:0.12, bands:true,
     dia:'≈ 1.0× Jupiter', period:'39.8 days', day:'Unknown', moons:'Unknown', temp:'≈ 220 °C',
     desc:'A Jupiter-sized world discovered in 1997 — warm rather than blazing, a giant planet in the zone where rocky worlds might also form.'},
  ]
},
{
  id:'16cygni', name:'16 Cygni', ly:69, dir:[0.8,0.35], habitable:'16 Cygni Bb',
  tagline:'Solar-twin binary · eccentric planet around Cygni B',
  desc:'A pair of Sun-like stars 69 light-years away, each a near-twin of our Sun. Around the cooler star, 16 Cygni B, swings a giant planet on a wildly eccentric orbit, one of the first exoplanets found in a binary system.',
  stars:[
    {name:'16 Cygni A', type:'G1.5 V · solar twin', color:'#ffe0a0', glow:'#ffc266', size:39, dia:'≈ 1.1 million km', temp:'≈ 5,800 °C', orbitR:0, psec:0, phase:0,
     desc:'A near-perfect solar twin — one of the best studied Sun-like stars in the sky.'},
    {name:'16 Cygni B', type:'G2.5 V · solar twin', color:'#ffdca0', glow:'#ffbe66', size:37, dia:'≈ 1.0 million km', temp:'≈ 5,600 °C', orbitR:85, psec:900, phase:1.7,
     desc:'The slightly cooler twin, circled by a massive eccentric planet.'}
  ],
  planets:[
    {name:'16 Cygni Bb', type:'Eccentric gas giant', color:'#d8c0a0', dark:'#8a7455', feature:'jupiter', orbit:360, r:19, au:1.7, yrs:2.19, spin:2.2, tilt:0.15, bands:true, parent:1,
     dia:'≈ 1.7× Jupiter', period:'799 days', day:'Unknown', moons:'Unknown', temp:'≈ −40 °C (varies)',
     desc:'A giant planet whose orbit swings from 0.5 to nearly 3 AU — its seasons would be unimaginably extreme.'},
  ]
},
{
  id:'gliese674', name:'Gliese 674', ly:14.8, dir:[0.4,-0.9], habitable:'Gliese 674 b',
  tagline:'Red dwarf · close-in Neptune',
  desc:'A red dwarf 14.8 light-years away in Ara, hosting a warm Neptune-mass planet that completes an orbit in under five days.',
  stars:[
    {name:'Gliese 674', type:'M3 V · red dwarf', color:'#ff7050', glow:'#e64020', size:24, dia:'≈ 420,000 km', temp:'≈ 3,400 °C', orbitR:0, psec:0, phase:0,
     desc:'A cool, faint red dwarf in the southern constellation Ara — barely visible without a telescope.'}
  ],
  planets:[
    {name:'Gliese 674 b', type:'Warm Neptune-mass exoplanet', color:'#7fa8d9', dark:'#3f5882', feature:'neptune', orbit:205, r:7, au:0.039, yrs:0.0128, spin:1.4, tilt:0.2,
     dia:'≈ 3× Earth (est.)', period:'4.69 days', day:'Tidally locked?', moons:'Unknown', temp:'Warm',
     desc:'A Neptune-mass world detected by radial velocity in 2007 — hot enough to have a puffed-up, cloud-streaked atmosphere.'},
  ]
},
{
  id:'lhs3844', name:'LHS 3844', ly:48.6, dir:[-0.5,-0.35], habitable:'LHS 3844 b',
  tagline:'Ultra-short-period lava world · 11-hour year',
  desc:'A red dwarf 48.6 light-years away with one of the shortest planetary years ever measured: LHS 3844 b races around its star in just 11 hours, its dayside likely a scorched lava landscape.',
  stars:[
    {name:'LHS 3844', type:'M3.5 V · red dwarf', color:'#ff7555', glow:'#e64522', size:22, dia:'≈ 380,000 km', temp:'≈ 3,300 °C', orbitR:0, psec:0, phase:0,
     desc:'A small cool star in Indus, discovered to host a planet by TESS in 2019.'}
  ],
  planets:[
    {name:'LHS 3844 b', type:'Ultra-short-period rocky lava world', color:'#d95f43', dark:'#6b2414', feature:'lava', orbit:150, r:6, au:0.0062, yrs:0.00127, spin:1.8, tilt:0.1,
     dia:'≈ 1.3× Earth', period:'11.0 hours', day:'Tidally locked', moons:'None', temp:'≈ 540 °C dayside',
     desc:'A rocky world likely stripped of any thick atmosphere, glowing hot on the side that forever faces its star.'},
  ]
},
{
  id:'ogle390', name:'OGLE-2005-BLG-390L', ly:21500, dir:[-0.3,0.22], habitable:'OGLE-2005-BLG-390Lb',
  tagline:'Microlensed cold super-Earth · one of the farthest known',
  desc:'A faint red dwarf 21,500 light-years away near the galactic bulge, discovered when its gravity bent the light of a background star. The microlensing event revealed a cold super-Earth — one of the most distant exoplanets ever found.',
  stars:[
    {name:'OGLE-2005-BLG-390L', type:'M4 V · red dwarf', color:'#ff7555', glow:'#e64522', size:20, dia:'≈ 350,000 km', temp:'≈ 3,200 °C', orbitR:0, psec:0, phase:0,
     desc:'A dim red dwarf hiding deep in the Milky Way’s bulge, detectable only through the brief brightening it causes when it passes in front of a background star.'}
  ],
  planets:[
    {name:'OGLE-2005-BLG-390Lb', type:'Cold super-Earth · microlensing discovery', color:'#8fb8c9', dark:'#476b7a', feature:'ice', orbit:300, r:8, au:2.6, yrs:8.9, spin:1.2, tilt:0.4,
     dia:'≈ 2× Earth (est.)', period:'≈ 9 years (est.)', day:'Unknown', moons:'Unknown', temp:'≈ −220 °C',
     desc:'A frozen super-Earth several times Earth’s mass, orbiting far from its dim star — at the time of its 2005 discovery, the smallest and coldest exoplanet yet found.'},
  ]
},
{
  id:'psr1620', name:'PSR B1620-26', ly:12400, dir:[0.42,-0.78], habitable:'Methuselah',
  tagline:'Globular cluster M4 · oldest known planet',
  desc:'A pulsar and white-dwarf binary deep inside the globular cluster M4, 12,400 light-years away. Circling both is Methuselah — a giant planet roughly 12.7 billion years old, the oldest known planet in the universe.',
  stars:[
    {name:'PSR B1620-26', type:'Millisecond pulsar · 90 spins/sec', color:'#cfe8ff', glow:'#8fc4ff', size:13, dia:'≈ 20 km', temp:'≈ 1 million °C', orbitR:0, psec:0, phase:0, pulsar:true,
     desc:'A rapidly spinning neutron star, born in a stellar collision inside the crowded core of M4.'},
    {name:'WD B1620-26', type:'White dwarf · binary companion', color:'#dfeaff', glow:'#aecbff', size:12, dia:'≈ 10,000 km', temp:'≈ 20,000 °C', orbitR:55, psec:260, phase:1.2,
     desc:'The cooling ember of a Sun-like star, locked in orbit with the pulsar.'}
  ],
  planets:[
    {name:'Methuselah', type:'Ancient gas giant · circumbinary', color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:360, r:18, au:23, yrs:100, spin:2.0, tilt:0.2, bands:true, parent:-1,
     dia:'≈ 2.5× Jupiter', period:'≈ 100 years', day:'Unknown', moons:'Possible', temp:'≈ −240 °C',
     desc:'Also known as PSR B1620-26 b — a giant world orbiting a pulsar and a white dwarf inside a globular cluster, and at roughly 12.7 billion years, the oldest known planet.'},
  ]
},
{
  id:'teegarden', name:"Teegarden's Star", ly:12.5, dir:[0.82,0.14], habitable:"Teegarden's Star c",
  tagline:'Ultracool red dwarf · three temperate Earth-size worlds',
  desc:'A dim ultracool red dwarf only 12.5 light-years away, one of the smallest stars known to host planets. In 2019 astronomers found two Earth-size worlds, Teegarden b and c, and in 2024 a third, Teegarden d — all huddled close around their tiny sun.',
  stars:[
    {name:"Teegarden's Star", type:'M7 V · ultracool red dwarf', color:'#ff6b4a', glow:'#e03a1a', size:17, dia:'≈ 170,000 km', temp:'≈ 2,600 °C', orbitR:0, psec:0, phase:0,
     desc:'A barely-lit red dwarf just larger than Jupiter, discovered in 2003 in old asteroid-survey images — and now known to host three temperate rocky worlds.'}
  ],
  planets:[
    {name:"Teegarden's Star b", type:'Temperate rocky planet · Earth-size', color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:155, r:5.4, au:0.025, yrs:0.0134, spin:1.5, tilt:0.2,
     dia:'≈ 1.05× Earth', period:'4.91 days', day:'Tidally locked', moons:'None', temp:'≈ 4 °C (equilibrium)',
     desc:'The innermost of the three, orbiting at the warm inner edge of the habitable zone. It receives slightly more starlight than Earth.'},
    {name:"Teegarden's Star c", type:'Habitable-zone rocky planet · Earth-size', color:'#8fb8c9', dark:'#476b7a', feature:'rocky', orbit:235, r:5.3, au:0.044, yrs:0.0313, spin:1.4, tilt:0.25,
     dia:'≈ 1.02× Earth', period:'11.42 days', day:'Tidally locked', moons:'None', temp:'≈ −64 °C (equilibrium)',
     desc:'A cool Earth-size world squarely in the habitable zone. Its equilibrium temperature is below freezing, but a greenhouse atmosphere could allow liquid water.'},
    {name:"Teegarden's Star d", type:'Outer cold Earth-size planet · 2024 discovery', color:'#a8c8e8', dark:'#55708f', feature:'ice', orbit:315, r:5.1, au:0.078, yrs:0.0715, spin:1.3, tilt:0.3,
     dia:'≈ 0.95× Earth', period:'26.13 days', day:'Tidally locked', moons:'None', temp:'≈ −114 °C (equilibrium)',
     desc:'Announced in 2024, this outer Earth-size world is colder than Mars but still sits near the outer edge of its star’s habitable zone.'},
  ]
},
{
  id:'ross128', name:'Ross 128', ly:11.0, dir:[0.72,0.62], habitable:'Ross 128 b',
  tagline:'Quiet nearby red dwarf · temperate rocky super-Earth',
  desc:'One of the closest quiet red dwarfs to the Sun, 11 light-years away in Virgo. Its planet Ross 128 b is a temperate rocky super-Earth receiving only about 38% more starlight than Earth — one of the best nearby targets in the search for life.',
  stars:[
    {name:'Ross 128', type:'M4 V · red dwarf', color:'#ff7a52', glow:'#e6502a', size:20, dia:'≈ 280,000 km', temp:'≈ 2,900 °C', orbitR:0, psec:0, phase:0,
     desc:'A faint, old red dwarf in Virgo with a remarkably calm magnetic temperament compared with many of its neighbours.'}
  ],
  planets:[
    {name:'Ross 128 b', type:'Temperate rocky super-Earth', color:'#8fb8c9', dark:'#476b7a', feature:'rocky', orbit:220, r:6.2, au:0.049, yrs:0.027, spin:1.5, tilt:0.2,
     dia:'≈ 1.11× Earth', period:'9.87 days', day:'Tidally locked?', moons:'None', temp:'≈ 28 °C (equilibrium)',
     desc:'A rocky world at least 1.4 times Earth’s mass orbiting in the temperate zone of a quiet red dwarf — a prime target for future atmospheric studies.'},
  ]
},
{
  id:'luyten', name:"Luyten's Star", ly:12.4, dir:[-0.6,0.7], habitable:'Luyten b',
  tagline:'Nearby red dwarf · temperate super-Earth & hot Earth',
  desc:'A nearby red dwarf 12.4 light-years away in Canis Minor, hosting two confirmed planets: the temperate super-Earth Luyten b in the habitable zone and the scorching Earth-size Luyten c closer in.',
  stars:[
    {name:"Luyten's Star", type:'M3.5 V · red dwarf', color:'#ff8060', glow:'#e6502a', size:22, dia:'≈ 400,000 km', temp:'≈ 3,100 °C', orbitR:0, psec:0, phase:0,
     desc:'Also known as GJ 273, a calm red dwarf just 12.4 light-years from Earth — its gentle wobble revealed two small planets in 2017.'}
  ],
  planets:[
    {name:'Luyten c', type:'Hot rocky Earth-size world', color:'#d9a08a', dark:'#8a5f4a', feature:'venus', orbit:165, r:5.3, au:0.026, yrs:0.0129, spin:1.6, tilt:0.15,
     dia:'≈ 1.06× Earth', period:'4.72 days', day:'Tidally locked', moons:'None', temp:'≈ 189 °C (equilibrium)',
     desc:'An inner, likely rocky Earth-size planet racing around its star every 4.7 days — far too hot for liquid water.'},
    {name:'Luyten b', type:'Temperate super-Earth · habitable zone', color:'#8fb8c9', dark:'#476b7a', feature:'earthlike', orbit:280, r:6.5, au:0.073, yrs:0.051, spin:1.4, tilt:0.23,
     dia:'≈ 1.5× Earth', period:'18.65 days', day:'Tidally locked?', moons:'Unknown', temp:'≈ 19 °C (equilibrium)',
     desc:'A super-Earth roughly 2.9 times Earth’s mass orbiting in the habitable zone, receiving about 1.7 times Earth’s starlight — a promising temperate world.'},
  ]
},
{
  id:'lacaille9352', name:'Lacaille 9352', ly:10.7, dir:[-0.85,-0.3], habitable:'Lacaille 9352 d',
  tagline:'Nearest red dwarf · four rocky super-Earths',
  desc:'One of the ten closest star systems to the Sun, an old red dwarf 10.7 light-years away in Piscis Austrinus. Planet hunters have found four super-Earths around it — including Lacaille 9352 d, a newly discovered world in the habitable zone.',
  stars:[
    {name:'Lacaille 9352', type:'M0.5 V · red dwarf', color:'#ff8a60', glow:'#e6552a', size:26, dia:'≈ 480,000 km', temp:'≈ 3,350 °C', orbitR:0, psec:0, phase:0,
     desc:'Also catalogued as GJ 887, a bright, fast-moving red dwarf whose proximity makes it a favourite for radial-velocity planet searches.'}
  ],
  planets:[
    {name:'Lacaille 9352 e', type:'Hot rocky super-Earth · 2026 discovery', color:'#d9886a', dark:'#7a4028', feature:'rocky', orbit:150, r:5.3, au:0.040, yrs:0.0121, spin:1.6, tilt:0.15,
     dia:'≈ 1.12× Earth', period:'4.42 days', day:'Tidally locked', moons:'None', temp:'≈ 271 °C (equilibrium)',
     desc:'The innermost of the family: a newly announced hot rocky planet on a 4.4-day orbit.'},
    {name:'Lacaille 9352 b', type:'Warm super-Earth', color:'#c9986a', dark:'#7a522c', feature:'rocky', orbit:205, r:6.3, au:0.065, yrs:0.0254, spin:1.5, tilt:0.2,
     dia:'≈ 1.8× Earth', period:'9.26 days', day:'Tidally locked', moons:'None', temp:'≈ 153 °C (equilibrium)',
     desc:'A warm rocky super-Earth nearly four times Earth’s mass, glowing under a red sun.'},
    {name:'Lacaille 9352 c', type:'Warm super-Earth', color:'#b8a89a', dark:'#6e6259', feature:'venus', orbit:275, r:6.8, au:0.115, yrs:0.0596, spin:1.4, tilt:0.25,
     dia:'≈ 2.4× Earth', period:'21.78 days', day:'Tidally locked', moons:'None', temp:'≈ 47 °C (equilibrium)',
     desc:'A larger super-Earth orbiting near the inner edge of the habitable zone — warm enough that any oceans might evaporate.'},
    {name:'Lacaille 9352 d', type:'Habitable-zone super-Earth · 2026 discovery', color:'#8fb8c9', dark:'#476b7a', feature:'earthlike', orbit:355, r:7.1, au:0.203, yrs:0.139, spin:1.3, tilt:0.3,
     dia:'≈ 2.3× Earth', period:'50.77 days', day:'Unknown', moons:'Unknown', temp:'≈ −32 °C (equilibrium)',
     desc:'A newly discovered super-Earth orbiting in the habitable zone of Lacaille 9352 — one of the closest temperate worlds beyond the Solar System.'},
  ]
},
{
  id:'gliese667', name:'Gliese 667', ly:23.6, dir:[0.15,-0.82], habitable:'GJ 667 Cc',
  tagline:'Triple red dwarf system · habitable-zone super-Earth candidate',
  desc:'A nearby triple star system 23.6 light-years away in Scorpius: an orange dwarf paired with two red dwarfs. Around the smallest member, Gliese 667 C, orbit several super-Earths, including GJ 667 Cc in the habitable zone.',
  stars:[
    {name:'Gliese 667 C', type:'M1.5 V · red dwarf', color:'#ff7d55', glow:'#e6502a', size:26, dia:'≈ 450,000 km', temp:'≈ 3,400 °C', orbitR:0, psec:0, phase:0,
     desc:'The smallest of the three stars, hosting a compact family of super-Earths candidates.'},
    {name:'Gliese 667 A', type:'K3 V · orange dwarf', color:'#ffb878', glow:'#ff9a45', size:35, dia:'≈ 1.1 million km', temp:'≈ 4,700 °C', orbitR:155, psec:520, phase:0.9,
     desc:'The brightest member of the trio, an orange dwarf far out on a wide orbit around C.'},
    {name:'Gliese 667 B', type:'M2 V · red dwarf', color:'#ff8560', glow:'#e65a30', size:23, dia:'≈ 380,000 km', temp:'≈ 3,300 °C', orbitR:235, psec:880, phase:1.9,
     desc:'One of two red dwarfs in the system, circling far beyond the planet-hosting star.'}
  ],
  planets:[
    {name:'GJ 667 Cb', type:'Hot super-Earth', color:'#d9a08a', dark:'#8a5f4a', feature:'rocky', orbit:150, r:6.4, au:0.05, yrs:0.0197, spin:1.6, tilt:0.18,
     dia:'≈ 2.3× Earth', period:'7.20 days', day:'Tidally locked', moons:'None', temp:'Hot',
     desc:'A scorching super-Earth racing around its red dwarf in seven days — likely tidally locked and baked on its star-facing side.'},
    {name:'GJ 667 Cc', type:'Habitable-zone super-Earth candidate · disputed', color:'#8fb8c9', dark:'#476b7a', feature:'earthlike', orbit:265, r:6.3, au:0.125, yrs:0.077, spin:1.4, tilt:0.24,
     dia:'≈ 1.8× Earth', period:'28.14 days', day:'Unknown', moons:'Unknown', temp:'≈ 20 °C (est.)',
     desc:'A super-Earth candidate near the habitable zone. Its existence and habitability have been debated, as stellar activity can mimic planetary signals.'},
    {name:'GJ 667 Ce', type:'Outer super-Earth candidate', color:'#a8c8e8', dark:'#55708f', feature:'ice', orbit:365, r:5.8, au:0.213, yrs:0.170, spin:1.2, tilt:0.32,
     dia:'≈ 1.5× Earth (est.)', period:'62.24 days (candidate)', day:'Unknown', moons:'Unknown', temp:'≈ −50 °C (est.)',
     desc:'A cooler outer super-Earth candidate, likely frozen on the fringe of the habitable zone.'},
  ]
},
{
  id:'gliese876', name:'Gliese 876', ly:15.2, dir:[-0.7,-0.62], habitable:'GJ 876 e',
  tagline:'Resonant red dwarf system · four planets in a gravitational lockstep',
  desc:'A nearby red dwarf 15.2 light-years away in Aquarius with four known planets. The two big gas giants, Gliese 876 b and c, orbit in a 2:1 gravitational resonance — every time the inner planet circles twice, the outer one completes one orbit.',
  stars:[
    {name:'Gliese 876', type:'M4 V · red dwarf', color:'#ff7552', glow:'#e64522', size:25, dia:'≈ 430,000 km', temp:'≈ 3,100 °C', orbitR:0, psec:0, phase:0,
     desc:'A cool red dwarf in Aquarius, only 15 light-years away — its compact planetary system is a natural laboratory for gravitational resonances.'}
  ],
  planets:[
    {name:'GJ 876 d', type:'Ultra-short-period rocky super-Earth', color:'#d9886a', dark:'#7a4028', feature:'rocky', orbit:140, r:5.4, au:0.021, yrs:0.0053, spin:1.7, tilt:0.12,
     dia:'≈ 2.5× Earth', period:'1.94 days', day:'Tidally locked', moons:'None', temp:'≈ 330 °C (equilibrium)',
     desc:'The innermost planet, a hot super-Earth discovered in 2005 — the first rocky planet found around a red dwarf.'},
    {name:'GJ 876 c', type:'Gas giant · 2:1 resonance with b', color:'#e0b080', dark:'#8a5f3a', feature:'jupiter', orbit:230, r:14.5, au:0.130, yrs:0.0824, spin:2.4, tilt:0.1, bands:true,
     dia:'≈ 1.25× Jupiter', period:'30.09 days', day:'Unknown', moons:'Possible', temp:'≈ −30 °C',
     desc:'A gas giant roughly 0.7 times Jupiter’s mass, locked in a 2:1 orbital resonance with its larger sibling b.'},
    {name:'GJ 876 b', type:'Gas giant · resonant partner', color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:315, r:15.5, au:0.208, yrs:0.167, spin:2.3, tilt:0.12, bands:true,
     dia:'≈ 1.19× Jupiter', period:'61.12 days', day:'Unknown', moons:'Possible', temp:'≈ −70 °C',
     desc:'The largest planet in the system, more than twice Jupiter’s mass, discovered in 1998 by its star’s gravitational wobble.'},
    {name:'GJ 876 e', type:'Outer Neptune-mass world', color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:400, r:8, au:0.334, yrs:0.340, spin:1.5, tilt:0.2,
     dia:'≈ 3.9× Earth', period:'124.26 days', day:'Unknown', moons:'Unknown', temp:'≈ −120 °C',
     desc:'A cold Neptune-mass world discovered in 2010, completing the quartet on a 124-day orbit.'},
  ]
},
{
  id:'gliese436', name:'Gliese 436', ly:31.8, dir:[0.45,-0.75], habitable:'Gliese 436 b',
  tagline:'Hot Neptune with a comet-like hydrogen tail',
  desc:'A red dwarf 31.9 light-years away in Leo, also named Noquisi, orbited by Gliese 436 b — the first hot Neptune confirmed. The planet is so close to its star that its atmosphere is boiling away, creating a vast comet-like trail of hydrogen.',
  stars:[
    {name:'Gliese 436', type:'M3 V · red dwarf', color:'#ff7d55', glow:'#e6502a', size:25, dia:'≈ 450,000 km', temp:'≈ 3,300 °C', orbitR:0, psec:0, phase:0,
     desc:'A nearby red dwarf in Leo whose transiting planet helped astronomers understand the hot-Neptune population.'}
  ],
  planets:[
    {name:'Gliese 436 b', type:'Hot Neptune · evaporating atmosphere', color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:185, r:8.6, au:0.029, yrs:0.00724, spin:1.6, tilt:0.15,
     dia:'≈ 4.2× Earth', period:'2.64 days', day:'Tidally locked', moons:'None', temp:'≈ 413 °C',
     desc:'A Neptune-sized world — the first hot Neptune discovered — wrapped in an exotic atmosphere with a huge escaping tail of hydrogen trailing behind it.'},
  ]
},
{
  id:'61virginis', name:'61 Virginis', ly:27.8, dir:[0.62,-0.2], habitable:'61 Virginis d',
  tagline:'Sun-like neighbour · two warm Neptunes and a super-Earth',
  desc:'A G-type star 27.8 light-years away in Virgo, nearly a twin of the Sun in composition and temperature. Three planets circle it: a hot super-Earth and two increasingly distant Neptune-mass worlds.',
  stars:[
    {name:'61 Virginis', type:'G7 V · Sun-like star', color:'#ffe0a0', glow:'#ffc266', size:38, dia:'≈ 1.1 million km', temp:'≈ 5,550 °C', orbitR:0, psec:0, phase:0,
     desc:'A bright, stable solar-type star in Virgo, slightly cooler and less massive than the Sun.'}
  ],
  planets:[
    {name:'61 Virginis b', type:'Hot super-Earth', color:'#c9986a', dark:'#7a522c', feature:'rocky', orbit:145, r:5.8, au:0.0502, yrs:0.01154, spin:1.6, tilt:0.15,
     dia:'≈ 2.1× Earth', period:'4.22 days', day:'Tidally locked', moons:'None', temp:'≈ 900 °C',
     desc:'A rocky super-Earth at least five times Earth’s mass, orbiting close enough to be scorched bare.'},
    {name:'61 Virginis c', type:'Warm Neptune-mass planet', color:'#8fb8d9', dark:'#476b8a', feature:'neptune', orbit:250, r:7.4, au:0.2175, yrs:0.104, spin:1.5, tilt:0.22,
     dia:'≈ 4.5× Earth', period:'38.02 days', day:'Unknown', moons:'Unknown', temp:'≈ 290 °C',
     desc:'A warm Neptune-mass world discovered in 2009 — one of the first low-mass planets found around a Sun-like star.'},
    {name:'61 Virginis d', type:'Temperate outer Neptune', color:'#7fb8c9', dark:'#3f6878', feature:'neptune', orbit:350, r:8.1, au:0.476, yrs:0.337, spin:1.4, tilt:0.28,
     dia:'≈ 5.1× Earth', period:'123.01 days', day:'Unknown', moons:'Unknown', temp:'≈ 110 °C (equilibrium)',
     desc:'The outermost of the three, a Neptune-mass world on a 123-day orbit — warm, but far cooler than its inner siblings.'},
  ]
},
{
  id:'hd149026', name:'HD 149026', ly:249, dir:[-0.35,0.88], habitable:'Smertrios',
  tagline:'Ogma · hot Saturn with a colossal core',
  desc:'A yellow subgiant 249 light-years away in Hercules, also named Ogma. Its planet Smertrios (HD 149026 b) is a hot Saturn with an enormous heavy-element core — one of the most metal-rich planets known.',
  stars:[
    {name:'HD 149026', type:'G0 IV · yellow subgiant', color:'#fff0c0', glow:'#ffd27a', size:45, dia:'≈ 1.6 million km', temp:'≈ 5,900 °C', orbitR:0, psec:0, phase:0,
     desc:'Also named Ogma, a bright yellow subgiant that has begun to swell as it ages.'}
  ],
  planets:[
    {name:'Smertrios', type:'Hot Saturn · massive-core gas giant', color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:220, r:16, au:0.042, yrs:0.00787, spin:2.5, tilt:0.1, bands:true,
     dia:'≈ 0.74× Jupiter', period:'2.88 days', day:'Tidally locked', moons:'None', temp:'≈ 1,350 °C (1,626 K)',
     desc:'Also known as HD 149026 b, this dense hot Saturn hides a core dozens of times Earth’s mass — a fossil clue to how giant planets assemble.'},
  ]
},
{
  id:'tres2', name:'TrES-2', ly:702, dir:[-0.88,0.15], habitable:'TrES-2 b',
  tagline:'The darkest exoplanet known · a soot-black hot Jupiter',
  desc:'A Sun-like star 702 light-years away in Draco. Its planet TrES-2 b is the darkest exoplanet ever measured, reflecting less than 1% of the light falling on it — darker than charcoal or black acrylic paint.',
  stars:[
    {name:'TrES-2', type:'G0 V · Sun-like star', color:'#ffe2a6', glow:'#ffc266', size:39, dia:'≈ 1.1 million km', temp:'≈ 5,900 °C', orbitR:0, psec:0, phase:0,
     desc:'A solar-type star in Draco, also known as Kepler-1, observed by both the Trans-Atlantic Exoplanet Survey and Kepler.'}
  ],
  planets:[
    {name:'TrES-2 b', type:'Hot Jupiter · darkest known exoplanet', color:'#5a4a44', dark:'#1e1816', feature:'jupiter', orbit:205, r:19, au:0.0356, yrs:0.00676, spin:2.8, tilt:0.1, bands:true,
     dia:'≈ 1.36× Jupiter', period:'2.47 days', day:'Tidally locked', moons:'None', temp:'≈ 1,190 °C',
     desc:'This gas giant absorbs almost all the starlight that hits it, reflecting under 1% — making it the darkest planet yet discovered despite glowing faintly red on its star-facing side.'},
  ]
},
{
  id:'kelt11', name:'KELT-11', ly:323.4, dir:[0.68,0.4], habitable:'KELT-11 b',
  tagline:'Ultra-puffy giant · a planet less dense than cork',
  desc:'A swollen yellow subgiant 323 light-years away in Sextans. Its planet KELT-11 b is one of the least dense planets known — roughly a fifth of Jupiter’s mass but 35% larger in radius, so puffed up it would float in water.',
  stars:[
    {name:'KELT-11', type:'G8/K0 IV · yellow subgiant', color:'#ffe8b0', glow:'#ffc870', size:54, dia:'≈ 3.8 million km', temp:'≈ 5,100 °C', orbitR:0, psec:0, phase:0,
     desc:'A bloated, bright subgiant in Sextans, slowly exhausting the hydrogen fuel in its core.'}
  ],
  planets:[
    {name:'KELT-11 b', type:'Inflated super-puff gas giant', color:'#e8c8a8', dark:'#9a7a5a', feature:'jupiter', orbit:230, r:21, au:0.062, yrs:0.01297, spin:2.8, tilt:0.08, bands:true,
     dia:'≈ 1.35× Jupiter', period:'4.74 days', day:'Tidally locked', moons:'None', temp:'≈ 1,440 °C',
     desc:'One of the puffiest planets ever found, with a density around 0.09 g/cm³ — it would float in a bathtub. Its huge atmosphere is a natural laboratory for studying planet inflation.'},
  ]
},
{
  id:'kepler78', name:'Kepler-78', ly:405.7, dir:[0.48,-0.88], habitable:'Kepler-78 b',
  tagline:'Lava world with an 8.5-hour year',
  desc:'An orange dwarf 406 light-years away in Cygnus hosting Kepler-78 b — an Earth-size lava world that completes an orbit in just 8.5 hours, closer to its star than any planet then known.',
  stars:[
    {name:'Kepler-78', type:'K3 V · orange dwarf', color:'#ffc080', glow:'#ff9e4d', size:31, dia:'≈ 1.0 million km', temp:'≈ 4,800 °C', orbitR:0, psec:0, phase:0,
     desc:'A modest orange dwarf whose rapid stellar spin and planet’s searing orbit made Kepler-78 b a landmark discovery.'}
  ],
  planets:[
    {name:'Kepler-78 b', type:'Lava world · ultra-short-period', color:'#e0603a', dark:'#6b2414', feature:'lava', orbit:160, r:6, au:0.010, yrs:0.000972, spin:1.8, tilt:0.08,
     dia:'≈ 1.2× Earth', period:'8.5 hours', day:'Tidally locked', moons:'None', temp:'≈ 2,000 °C',
     desc:'A rocky world about 1.2 times Earth’s size orbiting roughly 40 times closer to its star than Mercury does to the Sun. Its dayside is a glowing sea of molten rock.'},
  ]
},
{
  id:'kepler1520', name:'Kepler-1520', ly:1982.8, dir:[0.8,0.55], habitable:'Kepler-1520 b',
  tagline:'A disintegrating planet trailing a comet-like dust tail',
  desc:'An orange dwarf 1,983 light-years away in Cygnus. Every 15.7 hours a rocky planet called Kepler-1520 b passes in front of it, evaporating so violently that it trails a huge, variable dust tail like a comet.',
  stars:[
    {name:'Kepler-1520', type:'K4 V · orange dwarf', color:'#ffb878', glow:'#ff9440', size:30, dia:'≈ 0.8 million km', temp:'≈ 4,400 °C', orbitR:0, psec:0, phase:0,
     desc:'Originally catalogued as KIC 12557548, this star’s strangely tilted, fluctuating transits led astronomers to the first known disintegrating planet.'}
  ],
  planets:[
    {name:'Kepler-1520 b', type:'Disintegrating rocky planet', color:'#c9a189', dark:'#7a5a48', feature:'mercury', orbit:170, r:5, au:0.014, yrs:0.00179, spin:1.9, tilt:0.1,
     dia:'Mercury-size core · vast dust cloud', period:'15.7 hours', day:'Tidally locked', moons:'None', temp:'≈ 1,500 °C',
     desc:'A tiny rocky world boiled away by its star. Its vaporised crust forms a dusty tail that blocks between 0.2% and 1.3% of the starlight — the cloud is far bigger than the planet itself.'},
  ]
},
{
  id:'toi1338', name:'TOI-1338', ly:1301.4, dir:[0.5,0.6], habitable:'TOI-1338 b',
  tagline:'TESS circumbinary system · two planets around two suns',
  desc:'A binary star 1,300 light-years away in Pictor, made of an F-type star and a red dwarf whirling around each other every 15 days. Two planets circle both stars: the super-puff TOI-1338 b and the Saturn-mass TOI-1338 c.',
  stars:[
    {name:'TOI-1338 A', type:'F8 V · yellow-white star', color:'#fff7dc', glow:'#ffe2a0', size:41, dia:'≈ 1.4 million km', temp:'≈ 6,100 °C', orbitR:0, psec:0, phase:0,
     desc:'The primary star of the eclipsing pair, brighter and hotter than the Sun.'},
    {name:'TOI-1338 B', type:'M-type red dwarf · binary companion', color:'#ff7a55', glow:'#e64522', size:20, dia:'≈ 320,000 km', temp:'≈ 3,200 °C', orbitR:72, psec:230, phase:1.1,
     desc:'A cool red dwarf locked in a 15-day dance with its larger partner, making the pair wink as they eclipse.'}
  ],
  planets:[
    {name:'TOI-1338 b', type:'Circumbinary super-puff · habitable-zone', color:'#d8c8a8', dark:'#8a7a5a', feature:'jupiter', orbit:340, r:14, au:0.43, yrs:0.261, spin:2.3, tilt:0.12, bands:true, parent:-1,
     dia:'≈ 7.7× Earth', period:'95.4 days', day:'Unknown', moons:'Unknown', temp:'≈ −18 °C (equilibrium)',
     desc:'A Saturn-size, low-density super-puff discovered by TESS in 2020 — the first circumbinary planet found by the mission, orbiting both suns every 95 days.'},
    {name:'TOI-1338 c', type:'Outer circumbinary gas giant · BEBOP-1 c', color:'#c8b8a0', dark:'#7a6c5a', feature:'jupiter', orbit:470, r:15, au:0.77, yrs:0.591, spin:2.1, tilt:0.18, bands:true, parent:-1,
     dia:'≈ 10.3× Earth', period:'215.8 days', day:'Unknown', moons:'Unknown', temp:'Cold gas giant',
     desc:'A Saturn-mass gas giant announced in 2023 by the BEBOP team, making TOI-1338 only the second known circumbinary system with more than one planet.'},
  ]
},
{
  id:'kepler413', name:'Kepler-413', ly:2764, dir:[-0.52,-0.55], habitable:'Kepler-413 b',
  tagline:'Wobbling circumbinary Neptune · transits that come and go',
  desc:'A K-dwarf and red-dwarf pair 2,764 light-years away, circling each other every 10.1 days. Their planet Kepler-413 b orbits both stars on a tilted, wobbling path — the planet’s transits appear and vanish over years as its orbit precesses.',
  stars:[
    {name:'Kepler-413 A', type:'K3 V · orange dwarf', color:'#ffc080', glow:'#ff9e4d', size:31, dia:'≈ 1.0 million km', temp:'≈ 4,700 °C', orbitR:0, psec:0, phase:0,
     desc:'The larger K-type star of the tight binary pair.'},
    {name:'Kepler-413 B', type:'M1 V · red dwarf', color:'#ff7a55', glow:'#e64522', size:19, dia:'≈ 320,000 km', temp:'≈ 3,200 °C', orbitR:64, psec:260, phase:1.2,
     desc:'A red dwarf that swings around its orange partner every 10 days, wobbling the whole binary.'}
  ],
  planets:[
    {name:'Kepler-413 b', type:'Circumbinary Neptune-mass planet · precessing orbit', color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:300, r:9, au:0.31, yrs:0.181, spin:1.5, tilt:0.4, parent:-1,
     dia:'≈ 4.3× Earth', period:'66.26 days', day:'Unknown', moons:'Unknown', temp:'≈ 60 °C (equilibrium)',
     desc:'A Neptune-mass world roughly 67 times Earth’s mass, circling two stars every 66 days. Its orbit tilts and wobbles like a spinning top, so it transits in episodes and then disappears for years.'},
  ]
},
{
  id:'psr1719', name:'PSR J1719-1438', ly:3913.9, dir:[-0.75,0.5], habitable:'PSR J1719-1438 b',
  tagline:'Millisecond pulsar · the diamond planet',
  desc:'A millisecond pulsar 3,900 light-years away in Serpens, spinning 173 times every second. In 2011 astronomers found a planet-sized companion in a 2.17-hour orbit, so dense that it is probably the crystallised diamond core of a stripped white dwarf.',
  stars:[
    {name:'PSR J1719-1438', type:'Millisecond pulsar · 173 spins/sec', color:'#cfe8ff', glow:'#8fc4ff', size:13, dia:'≈ 20 km', temp:'≈ 1 million °C', orbitR:0, psec:0, phase:0, pulsar:true,
     desc:'A city-sized neutron star spinning once every 5.79 milliseconds, sweeping twin lighthouse beams of radio waves across the galaxy.'}
  ],
  planets:[
    {name:'PSR J1719-1438 b', type:'Ultra-dense carbon planet · diamond world', color:'#d8e8ff', dark:'#7a8a9e', feature:'ice', orbit:240, r:9, au:0.0044, yrs:0.000248, spin:2.2, tilt:0.25,
     dia:'≤ 0.4× Jupiter (est.)', period:'2.17 hours', day:'Tidally locked', moons:'None', temp:'Irradiated',
     desc:'Likely the leftover core of a white dwarf whose outer layers were stripped away by the pulsar. It weighs about as much as Jupiter but is squeezed into a fraction of its volume, its carbon crystallised into diamond.'},
  ]
},
{
  id:'wasp43', name:'WASP-43', ly:282.9, dir:[-0.4,-0.9], habitable:'WASP-43 b',
  tagline:'Closest hot Jupiter · supersonic winds and steam clouds',
  desc:'A small orange-red dwarf 283 light-years away in Sextans, orbited by one of the closest hot Jupiters known. WASP-43 b, formally named Astrolábos, whips around its star in just 19.5 hours and roars with 2,000 km/h winds.',
  stars:[
    {name:'WASP-43', type:'K7 V · orange-red dwarf', color:'#ff9c6b', glow:'#e8602a', size:30, dia:'≈ 0.8 million km', temp:'≈ 4,100 °C', orbitR:0, psec:0, phase:0,
     desc:'A young, active red-orange dwarf in Sextans, small enough that its planet’s transit block is deep and easy to measure.'}
  ],
  planets:[
    {name:'WASP-43 b', type:'Hot Jupiter · tidal lock & iron winds', color:'#d9a06a', dark:'#8a5a2e', feature:'jupiter', orbit:165, r:20, au:0.0142, yrs:0.00223, spin:2.9, tilt:0.08, bands:true,
     dia:'≈ 0.93× Jupiter', period:'19.5 hours', day:'Tidally locked', moons:'None', temp:'≈ 1,150 °C',
     desc:'Formally named Astrolábos, this gas giant skims just 2 million kilometres above its star. Space telescopes have mapped water vapour and quartz clouds racing around it on fierce eastward winds.'},
  ]
},
{
  id:'wasp76', name:'WASP-76', ly:634.2, dir:[0.28,0.88], habitable:'WASP-76 b',
  tagline:'Iron-rain inferno · a planet where metal falls from the sky',
  desc:'A hot yellow-white star 634 light-years away in Pisces whose planet WASP-76 b is one of the most extreme worlds known. Its dayside vaporises iron; winds carry the vapour to a cooler region where it condenses into drops of molten iron that rain downward.',
  stars:[
    {name:'WASP-76', type:'F7 V · yellow-white star', color:'#fff2cc', glow:'#ffdc88', size:42, dia:'≈ 1.5 million km', temp:'≈ 6,300 °C', orbitR:0, psec:0, phase:0,
     desc:'A bright yellow-white star in Pisces, hotter and more massive than the Sun.'}
  ],
  planets:[
    {name:'WASP-76 b', type:'Ultra-hot Jupiter · iron rain', color:'#d9a06a', dark:'#8a5a2e', feature:'jupiter', orbit:205, r:22, au:0.033, yrs:0.00496, spin:2.9, tilt:0.08, bands:true,
     dia:'≈ 1.85× Jupiter', period:'1.81 days', day:'Tidally locked', moons:'None', temp:'≈ 1,950 °C dayside',
     desc:'An ultra-hot gas giant with a dayside hot enough to vaporise iron. On the nightside, iron clouds condense and fall as metallic rain.'},
  ]
},
{
  id:'wasp17', name:'WASP-17', ly:1323.9, dir:[-0.25,0.82], habitable:'WASP-17 b',
  tagline:'Backwards super-puff · a planet orbiting the wrong way',
  desc:'A bright yellow-white star 1,324 light-years away in Scorpius, orbited by WASP-17 b — one of the largest and puffiest planets known. It travels around its star in the opposite direction to the star’s own spin, a retrograde orbit that hints at a violent past.',
  stars:[
    {name:'WASP-17', type:'F6 V · yellow-white star', color:'#fff4d6', glow:'#ffe0a0', size:44, dia:'≈ 1.6 million km', temp:'≈ 6,500 °C', orbitR:0, psec:0, phase:0,
     desc:'A hot, bright star in Scorpius, more massive and luminous than the Sun.'}
  ],
  planets:[
    {name:'WASP-17 b', type:'Retrograde ultra-puff gas giant', color:'#e0b48a', dark:'#8a5f3a', feature:'jupiter', orbit:220, r:23, au:0.05, yrs:0.01023, spin:2.9, tilt:0.9, bands:true,
     dia:'≈ 1.87× Jupiter', period:'3.74 days', day:'Tidally locked', moons:'None', temp:'≈ 1,480 °C',
     desc:'One of the puffiest exoplanets ever found, with a density lower than cork. It orbits backwards compared with its star’s rotation — strong evidence that planets can be gravitationally scattered onto wild paths.'},
  ]
},
{
  id:'k2229', name:'K2-229', ly:334.5, dir:[-0.45,-0.75], habitable:'K2-229 c',
  tagline:'Iron-rich Mercury-like world & warm super-Earth',
  desc:'An active orange dwarf 335 light-years away in Virgo with two known planets: K2-229 b, an ultra-short-period world so dense it is likened to a giant Mercury, and K2-229 c, a warm super-Earth further out.',
  stars:[
    {name:'K2-229', type:'K0 V · orange dwarf', color:'#ffd090', glow:'#ffae55', size:33, dia:'≈ 0.9 million km', temp:'≈ 5,300 °C', orbitR:0, psec:0, phase:0,
     desc:'A magnetically active orange dwarf in Virgo, observed by the K2 mission of the Kepler space telescope.'}
  ],
  planets:[
    {name:'K2-229 b', type:'Iron-rich ultra-short-period super-Earth', color:'#c9a189', dark:'#7a5a48', feature:'mercury', orbit:140, r:5.2, au:0.012, yrs:0.00160, spin:1.8, tilt:0.1,
     dia:'≈ 1.0× Earth', period:'14.0 hours', day:'Tidally locked', moons:'None', temp:'≈ 1,545 °C',
     desc:'A Mercury-like world with an iron core making up most of its mass and a density far higher than Earth’s — its year lasts just 14 hours.'},
    {name:'K2-229 c', type:'Warm super-Earth', color:'#d9b48a', dark:'#8a6a45', feature:'venus', orbit:235, r:7, au:0.077, yrs:0.0228, spin:1.5, tilt:0.22,
     dia:'≈ 2.0× Earth', period:'8.33 days', day:'Unknown', moons:'Unknown', temp:'≈ 480 °C (equilibrium)',
     desc:'A warm super-Earth around seven times Earth’s mass — too hot for liquid water, but a useful comparison for very dense rocky worlds.'},
  ]
},
{
  id:'ltt1445', name:'LTT 1445', ly:22.4, dir:[0.9,-0.25], habitable:'LTT 1445 A b',
  tagline:'Triple red dwarf · two nearby rocky super-Earths',
  desc:'One of the nearest known triple star systems, 22.4 light-years away in Eridanus. Three red dwarfs orbit each other, and the brightest one — LTT 1445 A — hosts two rocky super-Earths, both discovered by transit surveys.',
  stars:[
    {name:'LTT 1445 A', type:'M2.5 V · red dwarf', color:'#ff7c55', glow:'#e64a25', size:24, dia:'≈ 420,000 km', temp:'≈ 3,300 °C', orbitR:0, psec:0, phase:0,
     desc:'The planet-hosting red dwarf, slightly larger and brighter than its two distant companions.'},
    {name:'LTT 1445 B', type:'M3 V · red dwarf', color:'#ff7550', glow:'#e04020', size:21, dia:'≈ 360,000 km', temp:'≈ 3,200 °C', orbitR:105, psec:900, phase:0.9,
     desc:'A faint red dwarf companion in a wide orbit.'},
    {name:'LTT 1445 C', type:'M3.5 V · red dwarf', color:'#ff7050', glow:'#dd3c1c', size:20, dia:'≈ 340,000 km', temp:'≈ 3,150 °C', orbitR:165, psec:1400, phase:2.0,
     desc:'The dimmest member of the trio, slowly circling the inner pair.'}
  ],
  planets:[
    {name:'LTT 1445 A c', type:'Hot rocky super-Earth', color:'#d9a08a', dark:'#8a5f4a', feature:'rocky', orbit:145, r:5.2, au:0.026, yrs:0.00855, spin:1.7, tilt:0.15, parent:0,
     dia:'≈ 1.15× Earth', period:'3.12 days', day:'Tidally locked', moons:'None', temp:'≈ 235 °C',
     desc:'The inner of the two rocky worlds, discovered in 2022; a warm, likely tidally locked super-Earth.'},
    {name:'LTT 1445 A b', type:'Warm rocky super-Earth', color:'#c9a189', dark:'#7a5a48', feature:'earthlike', orbit:205, r:5.8, au:0.038, yrs:0.01467, spin:1.5, tilt:0.22, parent:0,
     dia:'≈ 1.34× Earth', period:'5.36 days', day:'Tidally locked?', moons:'None', temp:'≈ 160 °C',
     desc:'One of the closest known rocky exoplanets, more than twice Earth’s mass, orbiting in a crowded triple red-dwarf system.'},
  ]
},
{
  id:'gj9827', name:'GJ 9827', ly:96.7, dir:[0.2,0.9], habitable:'GJ 9827 d',
  tagline:'Three sub-Neptunes · a possible steam-rich water world',
  desc:'An orange dwarf 97 light-years away in Pisces with three tightly packed planets. The outermost, GJ 9827 d, is a sub-Neptune barely twice Earth’s size and a leading candidate for a water-rich world with a steamy atmosphere.',
  stars:[
    {name:'GJ 9827', type:'K6 V · orange dwarf', color:'#ffb878', glow:'#ff9440', size:29, dia:'≈ 0.8 million km', temp:'≈ 4,300 °C', orbitR:0, psec:0, phase:0,
     desc:'A cool orange dwarf in Pisces whose three transiting planets were found by K2 in 2017.'}
  ],
  planets:[
    {name:'GJ 9827 b', type:'Hot rocky super-Earth', color:'#d97a5a', dark:'#7a3520', feature:'rocky', orbit:140, r:5.5, au:0.019, yrs:0.00331, spin:1.7, tilt:0.12,
     dia:'≈ 1.44× Earth', period:'1.21 days', day:'Tidally locked', moons:'None', temp:'≈ 760 °C',
     desc:'The innermost and densest of the trio — a scorching rocky super-Earth racing around its star in under 30 hours.'},
    {name:'GJ 9827 c', type:'Warm rocky planet', color:'#c9a189', dark:'#7a5a48', feature:'venus', orbit:210, r:5.2, au:0.040, yrs:0.00999, spin:1.5, tilt:0.2,
     dia:'≈ 1.13× Earth', period:'3.65 days', day:'Tidally locked', moons:'None', temp:'≈ 440 °C',
     desc:'A warm rocky world only slightly larger than Earth, with a surprisingly low density for its size.'},
    {name:'GJ 9827 d', type:'Sub-Neptune · possible water-world', color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:280, r:6.5, au:0.0565, yrs:0.01698, spin:1.4, tilt:0.25,
     dia:'≈ 2.0× Earth', period:'6.20 days', day:'Tidally locked?', moons:'Unknown', temp:'≈ 400 °C',
     desc:'A sub-Neptune about twice Earth’s size and the smallest world where water vapour has been reported. It may be a steamy water-world wrapped in a thick hydrogen-rich haze.'},
  ]
},
{
  id:'kepler9', name:'Kepler-9', ly:2049.1, dir:[0.38,-0.62], habitable:'Kepler-9 d',
  tagline:'First confirmed multi-transiting planetary system',
  desc:'A Sun-like star 2,049 light-years away in Lyra. In 2010 Kepler-9 became the first star found with more than one planet transiting it — two warm gas giants locked in a near 2:1 resonance and an inner super-Earth.',
  stars:[
    {name:'Kepler-9', type:'G2 V · Sun-like star', color:'#ffe2a6', glow:'#ffc266', size:40, dia:'≈ 1.1 million km', temp:'≈ 5,800 °C', orbitR:0, psec:0, phase:0,
     desc:'A solar-type star in Lyra whose planetary transits taught astronomers to measure gravitational interactions between worlds.'}
  ],
  planets:[
    {name:'Kepler-9 d', type:'Hot super-Earth', color:'#d96a4a', dark:'#7a2e1a', feature:'lava', orbit:145, r:5.8, au:0.027, yrs:0.00436, spin:1.7, tilt:0.12,
     dia:'≈ 1.64× Earth', period:'1.59 days', day:'Tidally locked', moons:'None', temp:'≈ 1,750 °C',
     desc:'A super-Earth-sized world orbiting inside its giant siblings’ paths, discovered in 2010 from the subtle timing shifts of their transits.'},
    {name:'Kepler-9 b', type:'Warm Saturn-mass gas giant', color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:250, r:15, au:0.14, yrs:0.0527, spin:2.4, tilt:0.1, bands:true,
     dia:'≈ 8.3× Earth', period:'19.24 days', day:'Unknown', moons:'Possible', temp:'≈ 390 °C',
     desc:'A warm gas giant about 43 times Earth’s mass, the larger of the resonant pair whose transit timing revealed their gravitational tug on each other.'},
    {name:'Kepler-9 c', type:'Warm gas giant · near 2:1 resonance', color:'#c8b8a8', dark:'#7a6c5e', feature:'jupiter', orbit:335, r:14.5, au:0.225, yrs:0.1067, spin:2.3, tilt:0.14, bands:true,
     dia:'≈ 8.1× Earth', period:'38.99 days', day:'Unknown', moons:'Possible', temp:'≈ 250 °C',
     desc:'The outer giant of the pair, completing almost exactly two orbits for every one orbit of Kepler-9 b — a near-perfect gravitational clock.'},
  ]
},
{
  id:'kepler453', name:'Kepler-453', ly:1444.4, dir:[0.82,-0.42], habitable:'Kepler-453 b',
  tagline:'Circumbinary Neptune in the habitable zone of two suns',
  desc:'A pair of stars 1,444 light-years away in Cygnus, orbiting each other every 27 days. Their Neptune-size planet Kepler-453 b circles both suns every 240 days, squarely inside the system’s habitable zone.',
  stars:[
    {name:'Kepler-453 A', type:'G-type main-sequence star', color:'#ffe3ae', glow:'#ffc266', size:37, dia:'≈ 1.1 million km', temp:'≈ 5,500 °C', orbitR:0, psec:0, phase:0,
     desc:'The larger, Sun-like star of the eclipsing binary pair.'},
    {name:'Kepler-453 B', type:'Orange dwarf companion', color:'#ffc080', glow:'#ff9e4d', size:27, dia:'≈ 0.8 million km', temp:'≈ 4,600 °C', orbitR:60, psec:280, phase:1.2,
     desc:'A smaller orange dwarf locked in a 27-day binary orbit with its larger partner.'}
  ],
  planets:[
    {name:'Kepler-453 b', type:'Circumbinary Neptune-size planet · habitable zone', color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:360, r:9, au:0.75, yrs:0.658, spin:1.5, tilt:0.18, parent:-1,
     dia:'≈ 6.2× Earth', period:'240.5 days', day:'Unknown', moons:'Unknown', temp:'≈ 1 °C (equilibrium)',
     desc:'A Neptune-size world orbiting two stars at once, discovered in 2015. It sits in the habitable zone, where any large moon could in principle be temperate.'},
  ]
},
{
  id:'kepler8', name:'Kepler-8', ly:3332.9, dir:[0.75,0.25], habitable:'Kepler-8 b',
  tagline:'Bloated hot Jupiter · an early Kepler discovery',
  desc:'A yellow-white star 3,333 light-years away in Lyra. In 2010 its planet Kepler-8 b was among the first exoplanets announced by NASA’s Kepler mission — a hot Jupiter whose atmosphere is puffed up by the heat of its close orbit.',
  stars:[
    {name:'Kepler-8', type:'F8 V · yellow-white star', color:'#fff0c0', glow:'#ffd27a', size:43, dia:'≈ 1.6 million km', temp:'≈ 6,200 °C', orbitR:0, psec:0, phase:0,
     desc:'A bright yellow-white star in Lyra, observed during Kepler’s early planet-hunting phase.'}
  ],
  planets:[
    {name:'Kepler-8 b', type:'Hot Jupiter · early Kepler discovery', color:'#e0b080', dark:'#8a5f3a', feature:'jupiter', orbit:200, r:22, au:0.048, yrs:0.00964, spin:2.8, tilt:0.1, bands:true,
     dia:'≈ 1.42× Jupiter', period:'3.52 days', day:'Tidally locked', moons:'None', temp:'≈ 1,410 °C',
     desc:'A scorching gas giant about 0.6 times Jupiter’s mass but 40% wider, inflated by its star’s heat and announced in Kepler’s first wave of discoveries.'},
  ]
},
{
  id:'hd17156', name:'HD 17156', ly:254.7, dir:[-0.55,0.2], habitable:'HD 17156 b',
  tagline:'Eccentric hot Jupiter with ferocious temperature swings',
  desc:'A Sun-like star 255 light-years away in Cassiopeia. Its giant planet HD 17156 b travels on a wildly stretched orbit, swinging from roasting heat to deep freeze and back every 21 days.',
  stars:[
    {name:'HD 17156', type:'G0 V · Sun-like star', color:'#ffe4a8', glow:'#ffc266', size:41, dia:'≈ 1.3 million km', temp:'≈ 5,950 °C', orbitR:0, psec:0, phase:0,
     desc:'A bright solar-type star in Cassiopeia, slightly larger and hotter than the Sun.'}
  ],
  planets:[
    {name:'HD 17156 b', type:'Eccentric hot Jupiter', color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:220, r:20, au:0.16, yrs:0.0581, spin:2.4, tilt:0.15, bands:true,
     dia:'≈ 1.09× Jupiter', period:'21.22 days', day:'Unknown', moons:'Unknown', temp:'≈ 615 °C (varies)',
     desc:'A giant planet weighing more than three Jupiters on an orbit with eccentricity 0.68 — it swings between 0.05 and 0.26 AU, driving enormous seasonal temperature swings.'},
  ]
}
,
{
  id:'gj1002', name:"GJ 1002", ly:15.8, dir:[-0.75, 0.62], habitable:"GJ 1002 b",
  tagline:"Nearest dim red dwarf · two Earth-size worlds",
  desc:"One of the nearest planetary systems to the Sun: a dim M5.5 red dwarf 15.8 light-years away in Cetus with two Earth-size rocky worlds discovered in 2022 by the CARMENES survey.",
  stars:[
    {name:"GJ 1002", type:"M5.5 V · dim red dwarf", color:'#ff6b4a', glow:'#e03a1a', size:15, dia:"\u2248 190,000 km", temp:"\u2248 2,750 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A tiny, cool red dwarf only 12% as massive as the Sun — one of the faintest stars known to host Earth-size planets."}
  ],
  planets:[
    {name:"GJ 1002 b", type:"Temperate rocky planet · Earth-size", color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:155, r:6, au:0.0457, yrs:0.0283, spin:1.0, tilt:0.12, dia:'≈ 1.03× Earth', period:'10.3 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ -42 °C (231 K)', desc:"An Earth-size rocky world discovered in 2022, cooler than Earth’s equilibrium temperature and likely airless or thin-aired."},
    {name:"GJ 1002 c", type:"Cold rocky planet · Earth-size", color:'#a8c8e8', dark:'#55708f', feature:'ice', orbit:550, r:6, au:0.0738, yrs:0.058, spin:1.17, tilt:0.23, dia:'≈ 1.10× Earth', period:'21.2 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ -91 °C (182 K)', desc:"The outer of the pair, discovered in 2022: a cold Earth-size world beyond the habitable zone."}
  ]
}
,
{
  id:'gj15a', name:"GJ 15 A", ly:11.6, dir:[0.55, 0.75], habitable:"GJ 15 A b",
  tagline:"Nearby red dwarf · warm super-Earth & distant giant",
  desc:"An M1 red dwarf 11.6 light-years away in Andromeda with two very different planets: a warm super-Earth on an 11-day orbit and a cold giant world taking more than two decades to circle its star.",
  stars:[
    {name:"GJ 15 A", type:"M1 V · red dwarf", color:'#ff7d55', glow:'#e6502a', size:22, dia:"\u2248 530,000 km", temp:"\u2248 3,330 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A moderately active red dwarf, also known as Ross 318, just 11.6 light-years from Earth."}
  ],
  planets:[
    {name:"GJ 15 A b", type:"Warm rocky super-Earth", color:'#d9a08a', dark:'#8a5f4a', feature:'venus', orbit:155, r:6, au:0.072, yrs:0.0313, spin:1.0, tilt:0.12, dia:'≈ 1.55× Earth', period:'11.4 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 277 °C (550 K)', desc:"A warm super-Earth more than three times Earth’s mass, discovered in 2014 on an 11.4-day orbit."},
    {name:"GJ 15 A c", type:"Cold giant planet · 21-year orbit", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:550, r:15, au:5.4, yrs:20.8077, spin:1.17, tilt:0.23, dia:'≈ 6.67× Earth', period:'20.8 years', day:'Unknown', moons:'Unknown', temp:'≈ -227 °C (46 K)', desc:"A distant, frigid world at least 36 times Earth’s mass on a 7,600-day orbit, discovered in 2018."}
  ]
}
,
{
  id:'hd20794', name:"HD 20794", ly:19.6, dir:[0.85, -0.35], habitable:"HD 20794 f",
  tagline:"82 Eridani · nearby Sun-like star with habitable-zone super-Earth",
  desc:"A Sun-like G6 dwarf only 19.6 light-years away in Eridanus, long a favourite target in the search for nearby habitable worlds. Four super-Earths are now known, including HD 20794 f — a 2025 discovery near the habitable zone.",
  stars:[
    {name:"HD 20794 (82 Eridani)", type:"G6 V · yellow dwarf", color:'#ffe0a0', glow:'#ffc266', size:37, dia:"\u2248 1.3 million km", temp:"\u2248 5,100 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"Also known as 82 Eridani, a bright, stable solar-type star slightly smaller and cooler than the Sun."}
  ],
  planets:[
    {name:"HD 20794 b", type:"Warm super-Earth", color:'#d9a08a', dark:'#8a5f4a', feature:'venus', orbit:155, r:6, au:0.1257, yrs:0.0501, spin:1.0, tilt:0.12, dia:'≈ 1.45× Earth', period:'18.3 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 387 °C (660 K)', desc:"A warm super-Earth about 2.7 times Earth’s mass on an 18-day orbit — hot enough that any surface would be scorched."},
    {name:"HD 20794 d", type:"Warm super-Earth", color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:331, r:8, au:0.3625, yrs:0.2455, spin:1.17, tilt:0.23, dia:'≈ 2.04× Earth', period:'89.7 days', day:'Unknown', moons:'Unknown', temp:'≈ 115 °C (388 K)', desc:"A super-Earth nearly five times Earth’s mass orbiting in 90 days; warm but cooler than its inner sibling."},
    {name:"HD 20794 e", type:"Temperate super-Earth", color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:387, r:8, au:0.509, yrs:0.4025, spin:1.34, tilt:0.34, dia:'≈ 2.03× Earth', period:'147 days', day:'Unknown', moons:'Unknown', temp:'≈ 79 °C (352 K)', desc:"A roughly 4.8-Earth-mass super-Earth on a 147-day orbit — a temperate world on the inner edge of the habitable zone."},
    {name:"HD 20794 f", type:"Habitable-zone super-Earth · 2025 discovery", color:'#8fb8c9', dark:'#476b7a', feature:'earthlike', orbit:550, r:8, au:1.3541, yrs:1.773, spin:1.51, tilt:0.45, dia:'≈ 2.28× Earth', period:'648 days', day:'Unknown', moons:'Unknown', temp:'≈ -59 °C (215 K)', desc:"Announced in 2025, this super-Earth orbits near the habitable zone of 82 Eridani. A thick atmosphere could keep it temperate despite its cool equilibrium temperature."}
  ]
}
,
{
  id:'hd192310', name:"HD 192310", ly:28.7, dir:[-0.2, -0.95], habitable:"HD 192310 b",
  tagline:"Orange dwarf · two Neptune-mass planets",
  desc:"A K3 orange dwarf 28.7 light-years away in Capricornus with two Neptune-mass planets discovered in 2011. The inner world is warm, while the outer one circles in the system’s cold reaches.",
  stars:[
    {name:"HD 192310", type:"K3 V · orange dwarf", color:'#ffc488', glow:'#fa9e4d', size:32, dia:"\u2248 1.2 million km", temp:"\u2248 4,890 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"Also known as 5 G. Capricorni, a quiet orange dwarf with a chemical makeup similar to the Sun’s."}
  ],
  planets:[
    {name:"HD 192310 b", type:"Warm Neptune-mass planet", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:155, r:10, au:0.32, yrs:0.2046, spin:1.0, tilt:0.12, dia:'≈ 4.27× Earth', period:'74.7 days', day:'Unknown', moons:'Unknown', temp:'≈ 82 °C (355 K)', desc:"A warm Neptune-mass world on a 75-day orbit, discovered in 2011 by the HARPS spectrograph."},
    {name:"HD 192310 c", type:"Cold outer Neptune", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:550, r:12, au:1.18, yrs:1.4396, spin:1.17, tilt:0.23, dia:'≈ 5.25× Earth', period:'526 days', day:'Unknown', moons:'Unknown', temp:'≈ -88 °C (185 K)', desc:"A larger, colder Neptune-mass world on a 526-day orbit — the outer half of this nearby two-planet system."}
  ]
}
,
{
  id:'gj3323', name:"GJ 3323", ly:17.5, dir:[0.35, 0.88], habitable:"GJ 3323 b",
  tagline:"Nearby red dwarf · two small super-Earths",
  desc:"A dim M4 red dwarf 17.5 light-years away in Monoceros. Two rocky super-Earths were announced in 2017: the inner one is temperate-warm, the outer a frozen world near the outer fringe of the habitable zone.",
  stars:[
    {name:"GJ 3323", type:"M4 V · red dwarf", color:'#ff6f4a', glow:'#e03a1a', size:16, dia:"\u2248 165,000 km", temp:"\u2248 2,890 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A small, low-mass red dwarf only 16% the mass of the Sun, about 17.5 light-years away."}
  ],
  planets:[
    {name:"GJ 3323 b", type:"Warm super-Earth", color:'#8fb8c9', dark:'#476b7a', feature:'earthlike', orbit:155, r:6, au:0.0328, yrs:0.0147, spin:1.0, tilt:0.12, dia:'≈ 1.23× Earth', period:'5.36 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 17 °C (290 K)', desc:"A rocky super-Earth about twice Earth’s mass on a 5.4-day orbit, discovered in 2017. Its equilibrium temperature is close to temperate, though it is probably tidally locked."},
    {name:"GJ 3323 c", type:"Cold outer super-Earth", color:'#a8c8e8', dark:'#55708f', feature:'ice', orbit:550, r:6, au:0.1264, yrs:0.111, spin:1.17, tilt:0.23, dia:'≈ 1.32× Earth', period:'40.5 days', day:'Unknown', moons:'Unknown', temp:'≈ -125 °C (148 K)', desc:"An outer rocky super-Earth on a 41-day orbit — cold, but near the outer edge of the habitable zone."}
  ]
}
,
{
  id:'gj3998', name:"GJ 3998", ly:59.2, dir:[-0.85, 0.42], habitable:"GJ 3998 d",
  tagline:"Three small planets around an M1 red dwarf",
  desc:"An M1 red dwarf 59 light-years away in Hercules with three small planets found by radial velocity. A 2025 update added GJ 3998 d, a sub-Neptune near the habitable zone.",
  stars:[
    {name:"GJ 3998", type:"M1 V · red dwarf", color:'#ff8258', glow:'#e8562e', size:24, dia:"\u2248 700,000 km", temp:"\u2248 3,450 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A quiet red dwarf about half the Sun’s mass, observed for years by the CARMENES planet-search survey."}
  ],
  planets:[
    {name:"GJ 3998 b", type:"Hot super-Earth", color:'#d9a08a', dark:'#8a5f4a', feature:'venus', orbit:155, r:6, au:0.03, yrs:0.0073, spin:1.0, tilt:0.12, dia:'≈ 1.39× Earth', period:'2.65 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 460 °C (734 K)', desc:"The innermost world: a scorching super-Earth 2.5 times Earth’s mass racing around its star every 2.65 days."},
    {name:"GJ 3998 c", type:"Warm sub-Neptune", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:391, r:9, au:0.09, yrs:0.0376, spin:1.17, tilt:0.23, dia:'≈ 2.50× Earth', period:'13.7 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 150 °C (423 K)', desc:"A warm sub-Neptune roughly seven times Earth’s mass and 2.5 times wider, discovered in 2016."},
    {name:"GJ 3998 d", type:"Temperate sub-Neptune · 2025 discovery", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:550, r:8, au:0.189, yrs:0.1144, spin:1.34, tilt:0.34, dia:'≈ 2.34× Earth', period:'41.8 days', day:'Unknown', moons:'Unknown', temp:'≈ 19 °C (292 K)', desc:"A sub-Neptune announced in 2025 on a 42-day orbit — a temperate candidate for future atmospheric studies."}
  ]
}
,
{
  id:'yzceti', name:"YZ Ceti", ly:12.1, dir:[-0.55, -0.72], habitable:"YZ Ceti d",
  tagline:"Ultra-close red dwarf · three Earth-size worlds in 5 days",
  desc:"One of the closest red dwarfs, just 12.1 light-years away in Cetus. In 2017 astronomers detected three Earth-size rocky planets huddled inside orbits shorter than five days — all likely scorched and tidally locked.",
  stars:[
    {name:"YZ Ceti", type:"M4.5 V · red dwarf", color:'#ff6746', glow:'#dd3618', size:16, dia:"\u2248 215,000 km", temp:"\u2248 2,880 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A very low-mass, slowly rotating red dwarf, among the Sun’s nearest stellar neighbours."}
  ],
  planets:[
    {name:"YZ Ceti b", type:"Hot rocky planet", color:'#d9a08a', dark:'#8a5f4a', feature:'venus', orbit:155, r:5, au:0.0163, yrs:0.0055, spin:1.0, tilt:0.12, dia:'≈ 0.91× Earth', period:'2.02 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 198 °C (471 K)', desc:"The innermost and lightest of the trio, an Earth-size world completing an orbit every 2.02 days."},
    {name:"YZ Ceti c", type:"Warm rocky planet", color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:352, r:6, au:0.0216, yrs:0.0084, spin:1.17, tilt:0.23, dia:'≈ 1.05× Earth', period:'3.06 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 137 °C (410 K)', desc:"A warm Earth-size planet circling in just over three days, likely tidally locked."},
    {name:"YZ Ceti d", type:"Warm rocky planet", color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:550, r:6, au:0.0285, yrs:0.0127, spin:1.34, tilt:0.34, dia:'≈ 1.03× Earth', period:'4.66 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 84 °C (357 K)', desc:"The outermost of the three, a rocky world with a 4.66-day year — still far too hot for surface water."}
  ]
}
,
{
  id:'ross508', name:"Ross 508", ly:36.6, dir:[0.92, 0.3], habitable:"Ross 508 b",
  tagline:"2022 Subaru discovery · super-Earth on the habitable-zone edge",
  desc:"A faint M4.5 red dwarf 36.6 light-years away in Boötes. In 2022 the Subaru Telescope’s radial-velocity survey found Ross 508 b — a super-Earth skimming the inner edge of its star’s habitable zone.",
  stars:[
    {name:"Ross 508", type:"M4.5 V · red dwarf", color:'#ff6f4a', glow:'#e03a1a', size:17, dia:"\u2248 295,000 km", temp:"\u2248 2,800 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A dim, low-mass red dwarf with strong starspots and flares, watched by the Subaru Telescope’s infrared spectrograph."}
  ],
  planets:[
    {name:"Ross 508 b", type:"Temperate super-Earth candidate · 2022 discovery", color:'#8fb8c9', dark:'#476b7a', feature:'earthlike', orbit:240, r:8, au:0.0537, yrs:0.0295, spin:1.0, tilt:0.12, dia:'≈ 1.83× Earth', period:'10.8 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 21 °C (294 K)', desc:"Found in 2022 by the Subaru Telescope, this super-Earth orbits at the inner edge of the habitable zone — one of the nearest temperate super-Earth candidates."}
  ]
}
,
{
  id:'hd260655', name:"HD 260655", ly:32.6, dir:[0.2, -0.9], habitable:"HD 260655 b",
  tagline:"Two scorching rocky planets around a nearby M dwarf",
  desc:"A pair of hot rocky planets orbits this M0 red dwarf 32.6 light-years away in Gemini. Discovered in 2022 by TESS and confirmed with ground-based spectrographs, both worlds are among the nearest known transiting rocky planets.",
  stars:[
    {name:"HD 260655", type:"M0 V · red dwarf", color:'#ff8258', glow:'#e8562e', size:26, dia:"\u2248 610,000 km", temp:"\u2248 3,530 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A small, cool red dwarf whose transiting planets make it a prime laboratory for studying rocky world compositions."}
  ],
  planets:[
    {name:"HD 260655 b", type:"Hot rocky super-Earth", color:'#d9a08a', dark:'#8a5f4a', feature:'venus', orbit:155, r:6, au:0.0293, yrs:0.0076, spin:1.0, tilt:0.12, dia:'≈ 1.24× Earth', period:'2.77 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 436 °C (709 K)', desc:"A scorching rocky world a little larger than Earth, discovered by TESS in 2022 on a 2.8-day orbit."},
    {name:"HD 260655 c", type:"Warm rocky super-Earth", color:'#d9a08a', dark:'#8a5f4a', feature:'venus', orbit:550, r:6, au:0.0475, yrs:0.0156, spin:1.17, tilt:0.23, dia:'≈ 1.53× Earth', period:'5.71 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 284 °C (557 K)', desc:"A larger, slightly cooler rocky planet on a 5.7-day orbit, also discovered by TESS in 2022."}
  ]
}
,
{
  id:'toi270', name:"TOI-270", ly:73.3, dir:[-0.4, -0.65], habitable:"TOI-270 d",
  tagline:"TESS’s compact trio · rocky super-Earth & temperate sub-Neptunes",
  desc:"A nearby M3 red dwarf 73 light-years away, observed by TESS. Three small planets form a tightly packed chain: a rocky super-Earth, a warm sub-Neptune, and TOI-270 d, a temperate sub-Neptune that may hold water vapour.",
  stars:[
    {name:"TOI-270", type:"M3 V · red dwarf", color:'#ff7a52', glow:'#e64f26', size:22, dia:"\u2248 530,000 km", temp:"\u2248 3,230 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A cool, quiet red dwarf with three transiting planets discovered by NASA’s TESS mission in 2019."}
  ],
  planets:[
    {name:"TOI-270 b", type:"Hot rocky super-Earth", color:'#d9a08a', dark:'#8a5f4a', feature:'venus', orbit:155, r:6, au:0.032, yrs:0.0092, spin:1.0, tilt:0.12, dia:'≈ 1.28× Earth', period:'3.36 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 327 °C (600 K)', desc:"The innermost planet: a small rocky super-Earth orbiting in 3.36 days, likely stripped of any thick atmosphere."},
    {name:"TOI-270 c", type:"Warm sub-Neptune", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:324, r:8, au:0.0453, yrs:0.0155, spin:1.17, tilt:0.23, dia:'≈ 2.33× Earth', period:'5.66 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 216 °C (489 K)', desc:"A warm sub-Neptune more than six times Earth’s mass, puffier and cooler than its inner neighbour."},
    {name:"TOI-270 d", type:"Temperate sub-Neptune · possible water world", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:550, r:8, au:0.0721, yrs:0.0312, spin:1.34, tilt:0.34, dia:'≈ 2.00× Earth', period:'11.4 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 110 °C (383 K)', desc:"A temperate sub-Neptune on an 11.4-day orbit. Its low density hints at a thick hydrogen envelope, with water vapour possibly lurking in its skies."}
  ]
}
,
{
  id:'gj514', name:"GJ 514", ly:24.8, dir:[-0.3, 0.92], habitable:"GJ 514 b",
  tagline:"Nearby M dwarf · temperate mini-Neptune on a 140-day orbit",
  desc:"A quiet M-dwarf 24.8 light-years away in Virgo. In 2022 astronomers announced GJ 514 b, a temperate mini-Neptune on a 140-day orbit — one of the nearest planets found around a red dwarf.",
  stars:[
    {name:"GJ 514", type:"M1 V · red dwarf", color:'#ff7a52', glow:'#e64f26', size:25, dia:"\u2248 700,000 km", temp:"\u2248 3,450 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A calm red dwarf about half the Sun’s mass, orbited by a single temperate sub-Neptune."}
  ],
  planets:[
    {name:"GJ 514 b", type:"Temperate mini-Neptune · 2022 discovery", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:240, r:8, au:0.422, yrs:0.3845, spin:1.0, tilt:0.12, dia:'≈ 2.13× Earth', period:'140 days', day:'Unknown', moons:'Unknown', temp:'≈ -71 °C (202 K)', desc:"Announced in 2022, this mini-Neptune takes 140 days to orbit its quiet red dwarf — a rare temperate world around a nearby M dwarf."}
  ]
}
,
{
  id:'gj625', name:"GJ 625", ly:21.1, dir:[0.7, -0.55], habitable:"GJ 625 b",
  tagline:"Nearby red dwarf · warm rocky super-Earth",
  desc:"A small M2 red dwarf 21.1 light-years away. Its only known planet, GJ 625 b, is a warm super-Earth discovered in 2017 — light enough that the star’s wobble was tiny.",
  stars:[
    {name:"GJ 625", type:"M2 V · red dwarf", color:'#ff8058', glow:'#e6502a', size:19, dia:"\u2248 430,000 km", temp:"\u2248 3,230 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A small, old red dwarf in the northern sky, about 30% the Sun’s mass."}
  ],
  planets:[
    {name:"GJ 625 b", type:"Warm rocky super-Earth", color:'#d9a08a', dark:'#8a5f4a', feature:'venus', orbit:240, r:6, au:0.0784, yrs:0.04, spin:1.0, tilt:0.12, dia:'≈ 1.49× Earth', period:'14.6 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 62 °C (336 K)', desc:"A warm super-Earth nearly three times Earth’s mass on a 15-day orbit, discovered in 2017."}
  ]
}
,
{
  id:'gj676a', name:"GJ 676 A", ly:52.3, dir:[-0.15, 0.95], habitable:"GJ 676 A e",
  tagline:"Two scorching worlds & two giant planets on decades-long orbits",
  desc:"A nearby M0 red dwarf 52 light-years away in Ara, circled by four very different planets: two scorching inner worlds and two enormous gas giants far beyond, one on a 38-year orbit near the brown-dwarf boundary.",
  stars:[
    {name:"GJ 676 A", type:"M0 V · red dwarf", color:'#ff855c', glow:'#e65a30', size:28, dia:"\u2248 960,000 km", temp:"\u2248 3,460 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A relatively bright red dwarf with four planets spanning an enormous range of orbits and masses."}
  ],
  planets:[
    {name:"GJ 676 A d", type:"Hot super-Earth", color:'#d9a08a', dark:'#8a5f4a', feature:'venus', orbit:155, r:6, au:0.039, yrs:0.0099, spin:1.0, tilt:0.12, dia:'≈ 1.78× Earth', period:'3.60 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 484 °C (757 K)', desc:"A scorching super-Earth orbiting in 3.6 days, discovered in 2012."},
    {name:"GJ 676 A e", type:"Warm sub-Neptune", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:265, r:9, au:0.181, yrs:0.0971, spin:1.17, tilt:0.23, dia:'≈ 2.47× Earth', period:'35.5 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 78 °C (352 K)', desc:"A warm sub-Neptune on a 35-day orbit — the most temperate of the inner worlds, though likely still too warm for life."},
    {name:"GJ 676 A b", type:"Massive gas giant", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:427, r:18, au:1.735, yrs:2.8787, spin:1.34, tilt:0.34, bands:true, dia:'≈ 1.14× Jupiter', period:'2.9 years', day:'Unknown', moons:'Unknown', temp:'≈ -160 °C (114 K)', desc:"A giant planet about six times Jupiter’s mass on a 2.9-year orbit, discovered in 2010."},
    {name:"GJ 676 A c", type:"Distant giant · brown-dwarf boundary", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:550, r:18, au:9.726, yrs:38.1148, spin:1.51, tilt:0.45, bands:true, dia:'≈ 1.10× Jupiter', period:'38.1 years', day:'Unknown', moons:'Unknown', temp:'≈ -225 °C (48 K)', desc:"A gigantic companion on a 38-year orbit. At roughly 13 Jupiter masses it sits right at the boundary between giant planets and brown dwarfs."}
  ]
}
,
{
  id:'k23', name:"K2-3", ly:143.7, dir:[0.45, 0.78], habitable:"K2-3 d",
  tagline:"Three small planets around a quiet M0 dwarf",
  desc:"A triple-planet system around an M0 red dwarf 144 light-years away in Virgo, discovered by Kepler’s K2 mission in 2015. The outer world, K2-3 d, is a super-Earth near the habitable zone — a key target for atmospheric study.",
  stars:[
    {name:"K2-3", type:"M0 V · red dwarf", color:'#ff8258', glow:'#e8562e', size:24, dia:"\u2248 760,000 km", temp:"\u2248 3,570 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A quiet red dwarf slightly larger than half the Sun, observed by K2 and studied as a benchmark for small-planet atmospheres."}
  ],
  planets:[
    {name:"K2-3 b", type:"Warm sub-Neptune", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:155, r:8, au:0.0747, yrs:0.0275, spin:1.0, tilt:0.12, dia:'≈ 2.08× Earth', period:'10.1 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 228 °C (501 K)', desc:"A warm sub-Neptune more than five times Earth’s mass on a 10-day orbit."},
    {name:"K2-3 c", type:"Warm super-Earth", color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:393, r:6, au:0.1357, yrs:0.0675, spin:1.17, tilt:0.23, dia:'≈ 1.58× Earth', period:'24.6 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 99 °C (372 K)', desc:"A super-Earth nearly three times Earth’s mass on a 25-day orbit, likely with a rocky or steam-rich composition."},
    {name:"K2-3 d", type:"Habitable-zone super-Earth candidate", color:'#8fb8c9', dark:'#476b7a', feature:'earthlike', orbit:550, r:6, au:0.2014, yrs:0.122, spin:1.34, tilt:0.34, dia:'≈ 1.46× Earth', period:'44.6 days', day:'Unknown', moons:'Unknown', temp:'≈ 32 °C (305 K)', desc:"A super-Earth on a 45-day orbit near the habitable zone — cool enough that a thick atmosphere could allow liquid water."}
  ]
}
,
{
  id:'gj3293', name:"GJ 3293", ly:65.9, dir:[-0.68, -0.5], habitable:"GJ 3293 d",
  tagline:"Four planets found by HARPS around an M2.5 dwarf",
  desc:"An M2.5 red dwarf 66 light-years away in Dorado with four planets found by the HARPS spectrograph. Two are Neptune-size worlds and two are super-Earths, including GJ 3293 d near the habitable zone.",
  stars:[
    {name:"GJ 3293", type:"M2.5 V · red dwarf", color:'#ff7c55', glow:'#e64f26', size:20, dia:"\u2248 560,000 km", temp:"\u2248 3,190 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A calm, low-mass red dwarf with a compact planetary system discovered by precision radial velocities."}
  ],
  planets:[
    {name:"GJ 3293 e", type:"Warm super-Earth", color:'#d9a08a', dark:'#8a5f4a', feature:'venus', orbit:155, r:6, au:0.0821, yrs:0.0363, spin:1.0, tilt:0.12, dia:'≈ 1.63× Earth', period:'13.3 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 98 °C (371 K)', desc:"A warm super-Earth on a 13-day orbit, discovered in 2017."},
    {name:"GJ 3293 b", type:"Neptune-mass planet", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:304, r:11, au:0.1434, yrs:0.0838, spin:1.17, tilt:0.23, dia:'≈ 5.19× Earth', period:'30.6 days', day:'Unknown', moons:'Unknown', temp:'≈ 7 °C (281 K)', desc:"A warm Neptune-mass world on a 31-day orbit, discovered in 2015."},
    {name:"GJ 3293 d", type:"Habitable-zone super-Neptune candidate", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:384, r:9, au:0.1939, yrs:0.1318, spin:1.34, tilt:0.34, dia:'≈ 2.67× Earth', period:'48.1 days', day:'Unknown', moons:'Unknown', temp:'≈ -32 °C (241 K)', desc:"A sub-Neptune on a 48-day orbit near the habitable zone, discovered in 2017."},
    {name:"GJ 3293 c", type:"Cold outer Neptune", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:550, r:11, au:0.3618, yrs:0.3357, spin:1.51, tilt:0.45, dia:'≈ 4.87× Earth', period:'123 days', day:'Unknown', moons:'Unknown', temp:'≈ -97 °C (177 K)', desc:"A large, cold Neptune-mass world on a 123-day orbit — the outermost of the four."}
  ]
}
,
{
  id:'hd69830', name:"HD 69830", ly:41.0, dir:[0.5, -0.7], habitable:"HD 69830 d",
  belt:[385, 470, 220],
  tagline:"Three Neptunes & the first Spitzer asteroid belt",
  desc:"An orange K0 dwarf 41 light-years away in Puppis with three Neptune-mass planets and a warm asteroid belt — the first debris belt of its kind found around a Sun-like star, spotted by the Spitzer Space Telescope in 2005.",
  stars:[
    {name:"HD 69830", type:"K0 V · orange dwarf", color:'#ffcf90', glow:'#ffae55', size:34, dia:"\u2248 1.2 million km", temp:"\u2248 5,110 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A bright orange dwarf in Puppis, slightly smaller than the Sun, hosting a remarkably complete miniature planetary system."}
  ],
  planets:[
    {name:"HD 69830 b", type:"Hot Neptune", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:155, r:9, au:0.0785, yrs:0.0237, spin:1.0, tilt:0.12, dia:'≈ 3.17× Earth', period:'8.67 days', day:'Unknown', moons:'Unknown', temp:'≈ 600 °C (873 K)', desc:"The innermost of three Neptunes, a scorching world about ten times Earth’s mass on an 8.7-day orbit."},
    {name:"HD 69830 c", type:"Warm Neptune", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:319, r:10, au:0.186, yrs:0.0864, spin:1.17, tilt:0.23, dia:'≈ 3.46× Earth', period:'31.6 days', day:'Unknown', moons:'Unknown', temp:'≈ 294 °C (567 K)', desc:"A warm Neptune-mass world on a 32-day orbit, part of the first system found with a debris belt."},
    {name:"HD 69830 d", type:"Temperate Neptune", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:550, r:11, au:0.63, yrs:0.5394, spin:1.34, tilt:0.34, dia:'≈ 4.45× Earth', period:'197 days', day:'Unknown', moons:'Unknown', temp:'≈ 35 °C (308 K)', desc:"An outer Neptune-mass world on a 197-day orbit. It orbits outside the system’s warm asteroid belt."}
  ]
}
,
{
  id:'47uma', name:"47 Ursae Majoris", ly:45.0, dir:[-0.9, 0.12], habitable:"47 UMa b",
  tagline:"Sun-like neighbour · three giant planets, one in the habitable zone",
  desc:"A Sun-like G0 star 45 light-years away in Ursa Major — one of the first stars found with a planetary system, in 1996. Three gas giants orbit it; 47 UMa b sits in the habitable zone, a Jupiter-like world where any large moon could be temperate.",
  stars:[
    {name:"47 Ursae Majoris", type:"G0 V · Sun-like star", color:'#ffe6b0', glow:'#ffc870', size:39, dia:"\u2248 1.7 million km", temp:"\u2248 5,600 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"Also known as Chalawan, a Sun-like star slightly larger and hotter than Sol with a decades-long planet-hunting history."}
  ],
  planets:[
    {name:"47 UMa b", type:"Habitable-zone gas giant", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:155, r:18, au:2.1, yrs:2.9514, spin:1.0, tilt:0.12, bands:true, dia:'≈ 1.18× Jupiter', period:'3.0 years', day:'Unknown', moons:'Unknown', temp:'≈ -58 °C (215 K)', desc:"A giant planet about 2.5 times Jupiter’s mass orbiting in the habitable zone. Any large moon around it could be temperate."},
    {name:"47 UMa c", type:"Saturn-mass gas giant", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:280, r:18, au:3.6, yrs:6.5462, spin:1.17, tilt:0.23, bands:true, dia:'≈ 1.27× Jupiter', period:'6.5 years', day:'Unknown', moons:'Unknown', temp:'≈ -109 °C (164 K)', desc:"A Saturn-mass gas giant roughly twice as far out as planet b, discovered in 2001."},
    {name:"47 UMa d", type:"Long-period gas giant", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:550, r:18, au:11.6, yrs:38.3354, spin:1.34, tilt:0.34, bands:true, dia:'≈ 1.20× Jupiter', period:'38.3 years', day:'Unknown', moons:'Unknown', temp:'≈ -182 °C (92 K)', desc:"A cold giant planet on a 38-year orbit, announced in 2009."}
  ]
}
,
{
  id:'14her', name:"14 Herculis", ly:58.5, dir:[0.82, -0.5], habitable:"14 Her b",
  tagline:"Giant planets on wide, decades-long orbits",
  desc:"A K0 orange dwarf 58.5 light-years away in Hercules. Its first planet, 14 Her b, was found in 2002 on a wide 4.8-year orbit; in 2021 astronomers confirmed a second giant, 14 Her c, circling at 20 AU on a 43-year path.",
  stars:[
    {name:"14 Herculis", type:"K0 V · orange dwarf", color:'#ffcd92', glow:'#ffa94d', size:35, dia:"\u2248 1.3 million km", temp:"\u2248 5,070 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A quiet orange dwarf in Hercules, slightly cooler than the Sun, orbited by two massive gas giants."}
  ],
  planets:[
    {name:"14 Her b", type:"Giant planet · eccentric orbit", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:155, r:18, au:2.839, yrs:4.8362, spin:1.0, tilt:0.12, bands:true, dia:'≈ 1.12× Jupiter', period:'4.8 years', day:'Unknown', moons:'Unknown', temp:'≈ -126 °C (147 K)', desc:"A massive gas giant discovered in 2002 on a wide, 4.8-year orbit."},
    {name:"14 Her c", type:"Cold outer giant · 2021 discovery", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:550, r:18, au:20.0, yrs:43.0731, spin:1.17, tilt:0.23, bands:true, dia:'≈ 1.12× Jupiter', period:'43.1 years', day:'Unknown', moons:'Unknown', temp:'≈ -218 °C (56 K)', desc:"A second giant planet confirmed in 2021 on a 43-year orbit at roughly 20 AU from its star."}
  ]
}
,
{
  id:'hd10180', name:"HD 10180", ly:127.1, dir:[-0.28, 0.85], habitable:"HD 10180 g",
  tagline:"Six-planet system around a Sun-like star",
  desc:"A G1 yellow dwarf 127 light-years away in Hydrus with one of the richest planetary systems known. Six planets are confirmed around it: Neptune-size worlds and several massive giant planets on widely spaced orbits.",
  stars:[
    {name:"HD 10180", type:"G1 V · yellow dwarf", color:'#ffe2a6', glow:'#ffc266', size:37, dia:"\u2248 1.6 million km", temp:"\u2248 5,640 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A solar-type star in Hydrus whose six-planet system makes it one of the most populated known beyond the Solar System."}
  ],
  planets:[
    {name:"HD 10180 c", type:"Massive close-in giant · radius estimated", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:155, r:17, au:0.0641, yrs:0.0158, spin:1.0, tilt:0.12, bands:true, dia:'≈ 1.03× Jupiter (est.)', period:'5.76 days', day:'Unknown', moons:'Unknown', temp:'≈ 912 °C (1,185 K)', desc:"A massive giant planet candidate with an archive mass around 8.6 Jupiters, orbiting in under six days. Its radius has not been directly measured."},
    {name:"HD 10180 d", type:"Massive warm giant · radius estimated", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:224, r:17, au:0.1286, yrs:0.0448, spin:1.17, tilt:0.23, bands:true, dia:'≈ 1.03× Jupiter (est.)', period:'16.4 days', day:'Unknown', moons:'Unknown', temp:'≈ 564 °C (837 K)', desc:"A giant planet about 10 Jupiters in mass on a 16-day orbit; its radius is estimated from models."},
    {name:"HD 10180 e", type:"Warm Neptune-mass planet", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:298, r:12, au:0.2699, yrs:0.1362, spin:1.34, tilt:0.34, dia:'≈ 5.39× Earth', period:'49.7 days', day:'Unknown', moons:'Unknown', temp:'≈ 305 °C (578 K)', desc:"A warm Neptune-mass planet about 25 times Earth’s mass on a 50-day orbit."},
    {name:"HD 10180 f", type:"Temperate Neptune-mass planet", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:358, r:12, au:0.4929, yrs:0.3361, spin:1.51, tilt:0.45, dia:'≈ 5.24× Earth', period:'123 days', day:'Unknown', moons:'Unknown', temp:'≈ 154 °C (428 K)', desc:"A Neptune-mass world on a 123-day orbit — cool and likely deep blue."},
    {name:"HD 10180 g", type:"Outer giant planet candidate · radius estimated", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:464, r:17, au:1.427, yrs:1.6555, spin:1.68, tilt:0.16, bands:true, dia:'≈ 1.03× Jupiter (est.)', period:'605 days', day:'Unknown', moons:'Unknown', temp:'≈ -22 °C (251 K)', desc:"A massive companion around 10 Jupiter masses on a 605-day orbit, orbiting near the habitable zone. Its radius is not directly measured."},
    {name:"HD 10180 h", type:"Cold giant planet", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:550, r:16, au:3.381, yrs:6.037, spin:1.85, tilt:0.27, dia:'≈ 9.40× Earth', period:'6.0 years', day:'Unknown', moons:'Unknown', temp:'≈ -110 °C (163 K)', desc:"The outermost known planet: a Saturn-sized world on a six-year orbit, discovered in 2010."}
  ]
}
,
{
  id:'kepler223', name:"Kepler-223", ly:6066, dir:[0.62, 0.62], habitable:"Kepler-223 e",
  tagline:"Four planets in a resonant clockwork chain",
  desc:"A Sun-like star about 6,070 light-years away in Cygnus, famous for a chain of four planets locked in a near-perfect orbital resonance: for every orbit of the outer planet, the inner worlds complete simple whole-number ratios, like a cosmic clock.",
  stars:[
    {name:"Kepler-223", type:"G-type star · slightly evolved", color:'#ffe4a8', glow:'#ffc266', size:42, dia:"\u2248 2.4 million km", temp:"\u2248 5,530 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A slightly evolved Sun-like star in Cygnus whose four transiting planets form a rare resonant chain."}
  ],
  planets:[
    {name:"Kepler-223 b", type:"Ultra-short-period sub-Neptune · resonant chain", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:155, r:9, au:0.0752, yrs:0.0202, spin:1.0, tilt:0.12, dia:'≈ 2.99× Earth', period:'7.38 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 769 °C (1,042 K)', desc:"The innermost planet of the resonant chain, racing around its star every 7.4 days."},
    {name:"Kepler-223 c", type:"Warm sub-Neptune · resonant chain", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:271, r:10, au:0.0912, yrs:0.027, spin:1.17, tilt:0.23, dia:'≈ 3.44× Earth', period:'9.85 days', day:'Unknown', moons:'Unknown', temp:'≈ 674 °C (947 K)', desc:"The second planet, locked in a 4:3 period ratio with planet b."},
    {name:"Kepler-223 d", type:"Warm sub-Neptune · resonant chain", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:434, r:12, au:0.1196, yrs:0.0405, spin:1.34, tilt:0.34, dia:'≈ 5.24× Earth', period:'14.8 days', day:'Unknown', moons:'Unknown', temp:'≈ 554 °C (827 K)', desc:"A puffy sub-Neptune locked in a 3:2 resonance with planet c."},
    {name:"Kepler-223 e", type:"Outer sub-Neptune · resonant chain", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:550, r:11, au:0.1448, yrs:0.054, spin:1.51, tilt:0.45, dia:'≈ 4.60× Earth', period:'19.7 days', day:'Unknown', moons:'Unknown', temp:'≈ 478 °C (751 K)', desc:"The outermost of the four, completing three orbits for every two of planet d — a clockwork planetary system."}
  ]
}
,
{
  id:'kepler296', name:"Kepler-296", ly:544.7, dir:[0.72, -0.3], habitable:"Kepler-296 e",
  tagline:"Five planets around a red dwarf · two habitable-zone candidates",
  desc:"A red dwarf about 545 light-years away in Lyra with five planets packed closer than Mercury’s orbit. Two of them, Kepler-296 e and f, orbit in the habitable zone and are considered promising candidates for temperate worlds.",
  stars:[
    {name:"Kepler-296", type:"M2 V · red dwarf", color:'#ff7d55', glow:'#e6502a', size:24, dia:"\u2248 670,000 km", temp:"\u2248 3,470 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A cool red dwarf in Lyra whose five tightly packed transiting planets were confirmed by Kepler in 2014."}
  ],
  planets:[
    {name:"Kepler-296 c", type:"Hot sub-Neptune", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:155, r:8, au:0.0521, yrs:0.016, spin:1.0, tilt:0.12, dia:'≈ 2.00× Earth', period:'5.84 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 333 °C (606 K)', desc:"A hot sub-Neptune on a 5.8-day orbit around a red dwarf."},
    {name:"Kepler-296 b", type:"Warm super-Earth/sub-Neptune", color:'#d9a08a', dark:'#8a5f4a', feature:'venus', orbit:259, r:6, au:0.079, yrs:0.0297, spin:1.17, tilt:0.23, dia:'≈ 1.61× Earth', period:'10.9 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 222 °C (495 K)', desc:"A warm small planet on a 10.9-day orbit."},
    {name:"Kepler-296 d", type:"Warm sub-Neptune", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:358, r:8, au:0.118, yrs:0.0543, spin:1.34, tilt:0.34, dia:'≈ 2.09× Earth', period:'19.9 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 130 °C (403 K)', desc:"A warm sub-Neptune on a 20-day orbit, the middle planet of the five."},
    {name:"Kepler-296 e", type:"Habitable-zone super-Earth candidate", color:'#8fb8c9', dark:'#476b7a', feature:'earthlike', orbit:448, r:6, au:0.169, yrs:0.0935, spin:1.51, tilt:0.45, dia:'≈ 1.53× Earth', period:'34.1 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 64 °C (337 K)', desc:"A super-Earth on a 34-day orbit inside the habitable zone — one of two temperate candidates in the system."},
    {name:"Kepler-296 f", type:"Habitable-zone sub-Neptune candidate", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:550, r:6, au:0.255, yrs:0.1734, spin:1.68, tilt:0.16, dia:'≈ 1.80× Earth', period:'63.3 days', day:'Unknown', moons:'Unknown', temp:'≈ 1 °C (274 K)', desc:"The outermost planet, a sub-Neptune on a 63-day orbit inside the habitable zone and a candidate temperate world."}
  ]
}
,
{
  id:'kepler1625', name:"Kepler-1625", ly:7535, dir:[-0.6, 0.68], habitable:"Kepler-1625 b",
  tagline:"Exomoon candidate around a temperate giant planet",
  desc:"A Sun-like star about 7,500 light-years away in Cygnus. Its planet Kepler-1625 b made headlines in 2017 when Hubble observations hinted at a Neptune-size exomoon — the first exomoon candidate ever spotted, though the signal remains debated.",
  stars:[
    {name:"Kepler-1625", type:"G-type main-sequence star", color:'#ffe0a0', glow:'#ffc266', size:37, dia:"\u2248 1.3 million km", temp:"\u2248 5,400 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A Sun-like star in Cygnus, slightly smaller than Sol, home to the first planet with a tentative exomoon detection."}
  ],
  planets:[
    {name:"Kepler-1625 b", type:"Temperate giant planet · exomoon candidate host", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:240, r:12, au:0.8776, yrs:0.7868, spin:1.0, tilt:0.12, dia:'≈ 6.06× Earth', period:'287 days', day:'Unknown', moons:'Unknown', temp:'≈ 77 °C (350 K)', desc:"A temperate Neptune-to-Saturn-size giant on a 287-day orbit. Hubble data hinted at a Neptune-size exomoon circling it, though the detection remains debated."}
  ]
}
,
{
  id:'hd191939', name:"HD 191939", ly:174.8, dir:[0.18, 0.74], habitable:"HD 191939 g",
  tagline:"Six planets · a compact sub-Neptune trio & three outer giants",
  desc:"A Sun-like G9 dwarf 175 light-years away in Draco with six known planets — a rare compact trio of warm sub-Neptunes and super-Earths followed by three colder giants farther out.",
  stars:[
    {name:"HD 191939", type:"G9 V · yellow dwarf", color:'#ffe2a6', glow:'#ffc266', size:35, dia:"\u2248 1.3 million km", temp:"\u2248 5,075 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A solar-type star in Draco, slightly smaller than the Sun, observed by TESS and ground-based radial-velocity surveys."}
  ],
  planets:[
    {name:"HD 191939 b", type:"Hot sub-Neptune", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:155, r:10, au:0.0804, yrs:0.0243, spin:1.0, tilt:0.12, dia:'≈ 3.41× Earth', period:'8.88 days', day:'Unknown', moons:'Unknown', temp:'≈ 607 °C (880 K)', desc:"The innermost of a compact trio, a warm sub-Neptune about ten times Earth’s mass on an 8.9-day orbit."},
    {name:"HD 191939 c", type:"Warm sub-Neptune", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:235, r:9, au:0.1752, yrs:0.0782, spin:1.17, tilt:0.23, dia:'≈ 3.19× Earth', period:'28.6 days', day:'Unknown', moons:'Unknown', temp:'≈ 327 °C (600 K)', desc:"A warm sub-Neptune on a 28.6-day orbit, slightly less massive than its inner sibling."},
    {name:"HD 191939 d", type:"Warm sub-Neptune", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:256, r:9, au:0.2132, yrs:0.105, spin:1.34, tilt:0.34, dia:'≈ 3.00× Earth', period:'38.4 days', day:'Tidally locked (likely)', moons:'Unknown', temp:'≈ 267 °C (540 K)', desc:"A lower-density sub-Neptune on a 38-day orbit, completing the compact inner trio."},
    {name:"HD 191939 e", type:"Warm Saturn-mass giant", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:322, r:18, au:0.407, yrs:0.2769, spin:1.51, tilt:0.45, bands:true, dia:'≈ 1.16× Jupiter', period:'101 days', day:'Unknown', moons:'Unknown', temp:'≈ 117 °C (390 K)', desc:"A Saturn-mass gas giant on a 101-day orbit — the first of the outer giants."},
    {name:"HD 191939 g", type:"Habitable-zone sub-Neptune candidate", color:'#7fb8d9', dark:'#3f6888', feature:'neptune', orbit:393, r:10, au:0.812, yrs:0.7775, spin:1.68, tilt:0.16, dia:'≈ 3.74× Earth', period:'284 days', day:'Unknown', moons:'Unknown', temp:'≈ 5 °C (278 K)', desc:"A sub-Neptune on a 284-day orbit near the habitable zone, one of the most intriguing outer worlds in the system."},
    {name:"HD 191939 f", type:"Cold outer giant · 2022 discovery", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:550, r:18, au:3.71, yrs:7.9343, spin:1.85, tilt:0.27, bands:true, dia:'≈ 1.18× Jupiter', period:'7.9 years', day:'Unknown', moons:'Unknown', temp:'≈ -148 °C (125 K)', desc:"A cold giant planet nearly three times Jupiter’s mass on a 7.9-year orbit, announced in 2022."}
  ]
}
,
{
  id:'wasp189', name:"WASP-189", ly:325.3, dir:[0.65, 0.15], habitable:"WASP-189 b",
  tagline:"Ultra-hot Jupiter around a blazing A-type star",
  desc:"A hot, bright A-type star about 325 light-years away in Libra. Its planet WASP-189 b is one of the hottest exoplanets known, skimming the surface of a star hotter than 7,700 °C, with an equilibrium temperature around 3,350 K.",
  stars:[
    {name:"WASP-189", type:"A-type star · blue-white", color:'#e8f0ff', glow:'#a8c8ff', size:48, dia:"\u2248 3.3 million km", temp:"\u2248 7,700 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A hot, rapidly rotating A-type star in Libra, far larger and brighter than the Sun."}
  ],
  planets:[
    {name:"WASP-189 b", type:"Ultra-hot Jupiter · extreme temperature", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:240, r:20, au:0.0505, yrs:0.0075, spin:1.0, tilt:0.12, bands:true, dia:'≈ 1.62× Jupiter', period:'2.72 days', day:'Unknown', moons:'Unknown', temp:'≈ 3,080 °C (3,353 K)', desc:"A gas giant nearly twice Jupiter’s mass and 1.6 times its radius, orbiting so close to its hot star that its dayside reaches thousands of degrees."}
  ]
}
,
{
  id:'hatp7', name:"HAT-P-7", ly:1112, dir:[-0.42, 0.8], habitable:"HAT-P-7 b",
  tagline:"Kepler-2 · ultra-hot Jupiter with a glowing dayside",
  desc:"A yellow-white F6 star about 1,110 light-years away in Cygnus, also known as Kepler-2. Its ultra-hot Jupiter HAT-P-7 b orbits in 2.2 days and was one of the first planets whose dayside glow was detected from space.",
  stars:[
    {name:"HAT-P-7", type:"F6 IV-V · yellow-white star", color:'#fff2cc', glow:'#ffdc88', size:46, dia:"\u2248 2.8 million km", temp:"\u2248 6,120 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A bright, slightly evolved yellow-white star in Cygnus, observed by both the HATNet survey and Kepler."}
  ],
  planets:[
    {name:"HAT-P-7 b", type:"Ultra-hot Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:240, r:20, au:0.0381, yrs:0.006, spin:1.0, tilt:0.12, bands:true, dia:'≈ 1.51× Jupiter', period:'2.20 days', day:'Unknown', moons:'Unknown', temp:'≈ 2,460 °C (2,733 K)', desc:"A scorching gas giant on a 2.2-day orbit whose glowing dayside was one of the first detected from space by Kepler."}
  ]
}
,
{
  id:'wasp18', name:"WASP-18", ly:402.7, dir:[-0.55, -0.82], habitable:"WASP-18 b",
  tagline:"Monster hot Jupiter on a 22-hour orbit",
  desc:"An F6 star about 400 light-years away in Phoenix with a monster planet on a less-than-one-day orbit. WASP-18 b is about ten times Jupiter’s mass and orbits so close that tides are slowly dragging it toward its star.",
  stars:[
    {name:"WASP-18", type:"F6 IV-V · yellow-white star", color:'#fff0c8', glow:'#ffd680', size:44, dia:"\u2248 1.8 million km", temp:"\u2248 6,160 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A yellow-white star in Phoenix, slightly hotter and more massive than the Sun, orbited by a record-heavy hot Jupiter."}
  ],
  planets:[
    {name:"WASP-18 b", type:"Ultra-hot massive Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:240, r:18, au:0.0202, yrs:0.0026, spin:1.0, tilt:0.12, bands:true, dia:'≈ 1.24× Jupiter', period:'22.6 hours', day:'Unknown', moons:'Unknown', temp:'≈ 2,156 °C (2,429 K)', desc:"One of the most massive hot Jupiters known: about ten times Jupiter’s mass on a 22.6-hour orbit, spiralling slowly inward under tidal forces."}
  ]
}
,
{
  id:'hatp70', name:"HAT-P-70", ly:1079, dir:[0.4, 0.45], habitable:"HAT-P-70 b",
  tagline:"Ultra-hot inflated Jupiter around a hot A-type star",
  desc:"A hot A-type star about 1,080 light-years away in Taurus. Its planet HAT-P-70 b is a deeply inflated ultra-hot Jupiter, nearly twice Jupiter’s width and heated to roughly 2,560 K.",
  stars:[
    {name:"HAT-P-70", type:"A-type star · hot blue-white", color:'#dbe8ff', glow:'#9fc4ff', size:44, dia:"\u2248 2.6 million km", temp:"\u2248 8,180 \u00b0C", orbitR:0, psec:0, phase:0,
     desc:"A hot, massive A-type star in Taurus, far hotter and brighter than the Sun."}
  ],
  planets:[
    {name:"HAT-P-70 b", type:"Ultra-hot inflated Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:240, r:21, au:0.0474, yrs:0.0075, spin:1.0, tilt:0.12, bands:true, dia:'≈ 1.87× Jupiter', period:'2.74 days', day:'Unknown', moons:'Unknown', temp:'≈ 2,289 °C (2,562 K)', desc:"A deeply inflated gas giant nearly twice Jupiter’s width on a 2.7-day orbit around a hot A-type star."}
  ]
}
,
{
  id:'gj887', name:"GJ 887", ly:10.7, dir:[0.989, 0.149], habitable:"GJ 887 c",
  tagline:"Four planets around one of the Sun's nearest neighbours",
  desc:"A nearby red dwarf in Piscis Austrinus with a compact system of four planets discovered by radial velocity. Two of them are super-Earths, and the outermost may sit near the habitable zone.",
  stars:[
    {name:"GJ 887", type:"M1 V · red dwarf", color:'#ff7a52', glow:'#e64f26', size:24, dia:"≈ 0.47 million km", temp:"≈ 3,415 °C", orbitR:0, psec:0, phase:0,
     desc:"A bright, quiet red dwarf just 10.7 light-years away in Piscis Austrinus, one of the closest stars with a known planetary system."}
  ],
  planets:[
    {name:"GJ 887 e", type:"Warm rocky world · 1.5× Earth", color:'#b8a894', dark:'#6b5c4a', feature:'rocky', orbit:200, r:5.9, au:0.0417, yrs:0.01211, spin:1.4, tilt:0.35,
     dia:"≈ 14,271 km", period:"4.4 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 271 °C (544 K)",
     desc:"A scorched super-Earth skimming just above the star's chromosphere in under five days."},
    {name:"GJ 887 b", type:"Warm Neptune · 3.9× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:252, r:9.3, au:0.0683, yrs:0.02536, spin:1.4, tilt:0.35,
     dia:"≈ 22,936 km", period:"9.3 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 153 °C (426 K)",
     desc:"A rocky super-Earth on a nine-day orbit — one of the nearest known planets of its kind."},
    {name:"GJ 887 c", type:"Temperate sub-Neptune · 6.5× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:304, r:10.2, au:0.121, yrs:0.05964, spin:1.4, tilt:0.35,
     dia:"≈ 30,963 km", period:"21.8 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 47 °C (320 K)",
     desc:"A warm super-Earth near the inner edge of the habitable zone."},
    {name:"GJ 887 d", type:"Temperate sub-Neptune · 6.1× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:356, r:10.0, au:0.212, yrs:0.139, spin:1.4, tilt:0.35,
     dia:"≈ 29,816 km", period:"50.8 days", day:"Unknown", moons:'Unknown', temp:"≈ -32 °C (241 K)",
     desc:"A 50-day super-Earth near the habitable zone of one of the Sun's nearest neighbours."}
  ]
},
{
  id:'gj1061', name:"GJ 1061", ly:12.0, dir:[0.887, 0.462], habitable:"GJ 1061 c",
  tagline:"Three rocky planets around a dim red dwarf",
  desc:"One of the closest planetary systems to the Sun: a tiny M5.5 red dwarf in Horologium with three rocky super-Earths, one of which lies in the optimistic habitable zone.",
  stars:[
    {name:"GJ 1061", type:"M5.5 V · dim red dwarf", color:'#ff7555', glow:'#e64522', size:19, dia:"≈ 0.28 million km", temp:"≈ 2,680 °C", orbitR:0, psec:0, phase:0,
     desc:"A faint, very cool red dwarf 12 light-years away in Horologium, only about a quarter of the Sun's mass."}
  ],
  planets:[
    {name:"GJ 1061 b", type:"Warm rocky world · 1.1× Earth", color:'#b8a894', dark:'#6b5c4a', feature:'rocky', orbit:200, r:5.8, au:0.021, yrs:0.00878, spin:1.4, tilt:0.35,
     dia:"≈ 13,252 km", period:"3.2 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 115 °C (388 K)",
     desc:"A hot rocky world orbiting its dim red dwarf every 3.2 days."},
    {name:"GJ 1061 c", type:"Temperate rocky world · 1.8× Earth", color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:252, r:6.0, au:0.0342, yrs:0.01829, spin:1.4, tilt:0.35,
     dia:"≈ 15,163 km", period:"6.7 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 31 °C (304 K)",
     desc:"A warm rocky super-Earth in the star's optimistic habitable zone."},
    {name:"GJ 1061 d", type:"Temperate rocky world · 1.7× Earth", color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:304, r:5.9, au:0.054, yrs:0.03577, spin:1.4, tilt:0.35,
     dia:"≈ 14,781 km", period:"13.1 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ -31 °C (242 K)",
     desc:"A cold super-Earth on a 13-day orbit near the habitable-zone edge."}
  ]
},
{
  id:'gj367', name:"GJ 367", ly:30.7, dir:[0.675, 0.738], habitable:"GJ 367 c",
  tagline:"An iron world with a 7.7-hour year",
  desc:"A compact red-dwarf system in Vela. GJ 367 b whips around its star in just 7.7 hours and is so dense that it is probably an iron-rich remnant stripped of its mantle; two further planets were found in 2023.",
  stars:[
    {name:"GJ 367", type:"M1.0 V · red dwarf", color:'#ff7555', glow:'#e64522', size:21, dia:"≈ 0.36 million km", temp:"≈ 3,250 °C", orbitR:0, psec:0, phase:0,
     desc:"A red dwarf in Vela, 30.7 light-years away, whose innermost planet is one of the densest small worlds known."}
  ],
  planets:[
    {name:"GJ 367 b", type:"Lava world · 0.5× Earth", color:'#ff8a5a', dark:'#8a3e2e', feature:'lava', orbit:200, r:5.3, au:0.0071, yrs:0.00088, spin:1.4, tilt:0.35,
     dia:"≈ 9,378 km", period:"7.7 hours", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 1,056 °C (1,329 K)",
     desc:"An iron-rich ultra-short-period world — a year lasts just 7.7 hours."},
    {name:"GJ 367 c", type:"Cold sub-Neptune · 4.1× Earth", color:'#8fb8c9', dark:'#476b7a', feature:'ice', orbit:252, r:9.4, au:0.0764, yrs:0.03157, spin:1.4, tilt:0.35,
     dia:"≈ 23,700 km", period:"11.5 days", day:"Likely tidally locked", moons:'Unknown', temp:"Unknown",
     desc:"A warm super-Earth on an 11.5-day orbit (semi-major axis estimated)."},
    {name:"GJ 367 d", type:"Cold sub-Neptune · 6× Earth", color:'#8fb8c9', dark:'#476b7a', feature:'ice', orbit:304, r:10.0, au:0.159, yrs:0.0941, spin:1.4, tilt:0.35,
     dia:"≈ 29,689 km", period:"34.4 days", day:"Likely tidally locked", moons:'Unknown', temp:"Unknown",
     desc:"A larger super-Earth further out on a 34-day orbit (semi-major axis estimated)."}
  ]
},
{
  id:'gj486', name:"GJ 486", ly:26.3, dir:[0.362, 0.932], habitable:"GJ 486 b",
  tagline:"A hot rocky super-Earth with an atmosphere",
  desc:"A red dwarf in Virgo whose planet GJ 486 b is a hot, rocky super-Earth. JWST observations hint at water vapour in its atmosphere — surprising for a world that should have been stripped bare by its star.",
  stars:[
    {name:"GJ 486", type:"M3.5 V · red dwarf", color:'#ff7555', glow:'#e64522', size:20, dia:"≈ 0.33 million km", temp:"≈ 3,040 °C", orbitR:0, psec:0, phase:0,
     desc:"A cool red dwarf in Virgo, 26 light-years away, hosting a hot rocky planet with a detected atmosphere."}
  ],
  planets:[
    {name:"GJ 486 b", type:"Hot rocky world · 2.8× Earth", color:'#e8c88a', dark:'#9a7a45', feature:'venus', orbit:200, r:6.1, au:0.01714, yrs:0.00402, spin:1.4, tilt:0.35,
     dia:"≈ 16,424 km", period:"1.5 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 423 °C (696 K)",
     desc:"A hot rocky super-Earth wrapped in a thin, possibly steam-rich atmosphere."}
  ]
},
{
  id:'gj414', name:"GJ 414 A", ly:38.8, dir:[0.021, 1.0], habitable:"GJ 414 A b",
  tagline:"A sub-Neptune and a giant around an orange dwarf",
  desc:"An orange dwarf in Draco with a wide-separation white dwarf companion. Its two planets span a sub-Neptune on a 51-day orbit and a giant planet that takes more than two years to circle the star.",
  stars:[
    {name:"GJ 414 A", type:"K7 V · orange dwarf", color:'#ffb36b', glow:'#ff9a3d', size:30, dia:"≈ 0.72 million km", temp:"≈ 3,850 °C", orbitR:0, psec:0, phase:0,
     desc:"A quiet orange dwarf in Draco, 38.8 light-years away, with a nearby white-dwarf companion."},
    {name:"GJ 414 B", type:"DA white dwarf companion", color:'#dfeaff', glow:'#9fc4ff', size:10, dia:"≈ 12,000 km", temp:"≈ 12,000 °C", orbitR:620, psec:4200, phase:2.1,
     desc:"The burnt-out core of a star that once outshone the orange dwarf, now a dense white-dwarf ember."}
  ],
  planets:[
    {name:"GJ 414 A b", type:"Temperate sub-Neptune · 7.6× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:200, r:10.4, au:0.2324, yrs:0.13908, spin:1.4, tilt:0.35,
     dia:"≈ 33,511 km", period:"50.8 days", day:"Unknown", moons:'Unknown', temp:"≈ 35 °C (309 K)",
     desc:"A warm sub-Neptune on a 51-day eccentric orbit."},
    {name:"GJ 414 A c", type:"Cold gas giant · 0.17× Jupiter", color:'#cbb59a', dark:'#7d6750', feature:'jupiter', orbit:252, r:22.0, au:1.4, yrs:2.05292, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 0.75× Jupiter", period:"749.8 days (2.1 years)", day:"Unknown", moons:'Unknown', temp:"≈ -148 °C (125 K)",
     desc:"A giant planet on a two-year orbit around a quiet orange dwarf."}
  ]
},
{
  id:'toi178', name:"TOI-178", ly:204.5, dir:[-0.323, 0.946], habitable:"TOI-178 g",
  tagline:"Six planets ticking in near-perfect resonance",
  desc:"A K-type star 205 light-years away in Sculptor. All six planets are locked in a chain of Laplace resonances, their orbital periods related by simple whole-number ratios — a cosmic clockwork that has survived for billions of years.",
  stars:[
    {name:"TOI-178", type:"K-type · orange dwarf", color:'#ffc98a', glow:'#ffab52', size:34, dia:"≈ 0.86 million km", temp:"≈ 4,040 °C", orbitR:0, psec:0, phase:0,
     desc:"A quiet orange dwarf in Sculptor whose six planets form one of the most perfect resonant chains known."}
  ],
  planets:[
    {name:"TOI-178 b", type:"Hot rocky world · 1× Earth", color:'#e8c88a', dark:'#9a7a45', feature:'venus', orbit:200, r:6.0, au:0.02607, yrs:0.00524, spin:1.4, tilt:0.35,
     dia:"≈ 15,290 km", period:"1.9 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 767 °C (1,040 K)",
     desc:"The innermost link in a six-planet chain locked in near-perfect resonance."},
    {name:"TOI-178 c", type:"Warm Neptune · 4.6× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:252, r:9.3, au:0.037, yrs:0.00887, spin:1.4, tilt:0.35,
     dia:"≈ 22,349 km", period:"3.2 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 600 °C (873 K)",
     desc:"Part of the 3:2:4:6 resonant chain that makes TOI-178 a cosmic clockwork."},
    {name:"TOI-178 d", type:"Warm Neptune · 5.2× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:304, r:10.5, au:0.0592, yrs:0.01795, spin:1.4, tilt:0.35,
     dia:"≈ 34,340 km", period:"6.6 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 417 °C (690 K)",
     desc:"A warm sub-Neptune keeping perfect time with its resonant neighbours."},
    {name:"TOI-178 e", type:"Warm Neptune · 3.5× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:356, r:10.0, au:0.0783, yrs:0.02728, spin:1.4, tilt:0.35,
     dia:"≈ 29,319 km", period:"10 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 327 °C (600 K)",
     desc:"A low-density sub-Neptune in the resonant chain, slightly out of step in size but not in rhythm."},
    {name:"TOI-178 f", type:"Warm Neptune · 5.6× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:408, r:10.1, au:0.1039, yrs:0.04171, spin:1.4, tilt:0.35,
     dia:"≈ 30,797 km", period:"15.2 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 248 °C (521 K)",
     desc:"A warm sub-Neptune whose orbit is locked to its siblings by gravity."},
    {name:"TOI-178 g", type:"Warm Neptune · 4.4× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:460, r:10.8, au:0.1275, yrs:0.05672, spin:1.4, tilt:0.35,
     dia:"≈ 37,449 km", period:"20.7 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 197 °C (470 K)",
     desc:"The outermost planet in the resonant chain — a slightly larger sub-Neptune."}
  ]
},
{
  id:'toi1452', name:"TOI-1452", ly:99.5, dir:[-0.628, 0.778], habitable:"TOI-1452 b",
  tagline:"A super-Earth that may be a global ocean",
  desc:"A red dwarf in Draco with a temperate super-Earth whose density suggests it could be a genuine ocean world: a rocky core beneath a deep global sea of water, wrapped in a hydrogen-rich atmosphere.",
  stars:[
    {name:"TOI-1452", type:"M4 V · red dwarf", color:'#ff7555', glow:'#e64522', size:20, dia:"≈ 0.30 million km", temp:"≈ 2,910 °C", orbitR:0, psec:0, phase:0,
     desc:"A red dwarf in Draco, about 100 light-years away, in a wide binary with a second red dwarf."}
  ],
  planets:[
    {name:"TOI-1452 b", type:"Temperate rocky world · 4.8× Earth", color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:200, r:6.7, au:0.061, yrs:0.03029, spin:1.4, tilt:0.35,
     dia:"≈ 21,305 km", period:"11.1 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 53 °C (326 K)",
     desc:"A temperate super-Earth thought to be a genuine ocean world, possibly 30% water by mass."}
  ]
},
{
  id:'k272', name:"K2-72", ly:216.7, dir:[-0.857, 0.516], habitable:"K2-72 e",
  tagline:"Four small planets, one in the habitable zone",
  desc:"A red dwarf in Aquarius with four small planets packed inside a fraction of Mercury's orbit. Two sit near the habitable zone, making this one of the more promising small-planet systems found by K2.",
  stars:[
    {name:"K2-72", type:"M-type · red dwarf", color:'#ff7555', glow:'#e64522', size:20, dia:"≈ 0.30 million km", temp:"≈ 3,090 °C", orbitR:0, psec:0, phase:0,
     desc:"A cool red dwarf in Aquarius whose four small planets were found in K2 mission data."}
  ],
  planets:[
    {name:"K2-72 b", type:"Warm rocky world · 1.3× Earth", color:'#b8a894', dark:'#6b5c4a', feature:'rocky', orbit:200, r:5.8, au:0.04, yrs:0.01527, spin:1.4, tilt:0.35,
     dia:"≈ 13,761 km", period:"5.6 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 193 °C (466 K)",
     desc:"A warm rocky world on a 5.6-day orbit."},
    {name:"K2-72 d", type:"Warm rocky world · 1× Earth", color:'#b8a894', dark:'#6b5c4a', feature:'rocky', orbit:252, r:5.7, au:0.05, yrs:0.02125, spin:1.4, tilt:0.35,
     dia:"≈ 12,869 km", period:"7.8 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 144 °C (417 K)",
     desc:"An Earth-size planet on a 7.8-day orbit."},
    {name:"K2-72 c", type:"Temperate rocky world · 1.6× Earth", color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:304, r:5.9, au:0.078, yrs:0.04159, spin:1.4, tilt:0.35,
     dia:"≈ 14,781 km", period:"15.2 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 61 °C (334 K)",
     desc:"A warm super-Earth at the inner edge of the habitable zone."},
    {name:"K2-72 e", type:"Temperate rocky world · 2.2× Earth", color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:356, r:6.1, au:0.106, yrs:0.06614, spin:1.4, tilt:0.35,
     dia:"≈ 16,437 km", period:"24.2 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 13 °C (286 K)",
     desc:"The most temperate of the family — a super-Earth near the middle of the habitable zone."}
  ]
},
{
  id:'k2155', name:"K2-155", ly:237.4, dir:[-0.982, 0.19], habitable:"K2-155 d",
  tagline:"Three Neptunes, one in the temperate zone",
  desc:"An orange dwarf in Taurus with three Neptune-class planets on 6-, 14- and 41-day orbits. The outermost, K2-155 d, receives only a little more heat than Earth and is a promising temperate Neptune.",
  stars:[
    {name:"K2-155", type:"K7 V · orange dwarf", color:'#ffb36b', glow:'#ff9a3d', size:28, dia:"≈ 0.64 million km", temp:"≈ 3,980 °C", orbitR:0, psec:0, phase:0,
     desc:"An orange dwarf in Taurus with three Neptune-size planets, the outermost potentially temperate."}
  ],
  planets:[
    {name:"K2-155 b", type:"Warm Neptune · 3.9× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:200, r:9.3, au:0.0562, yrs:0.01736, spin:1.4, tilt:0.35,
     dia:"≈ 22,936 km", period:"6.3 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 435 °C (708 K)",
     desc:"A hot Neptune on a 6.3-day orbit."},
    {name:"K2-155 c", type:"Warm Neptune · 7.3× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:252, r:10.4, au:0.0946, yrs:0.03792, spin:1.4, tilt:0.35,
     dia:"≈ 33,129 km", period:"13.8 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 310 °C (583 K)",
     desc:"A warm Neptune with a puffy, hydrogen-rich envelope."},
    {name:"K2-155 d", type:"Temperate sub-Neptune · 4.3× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:304, r:9.5, au:0.1937, yrs:0.11148, spin:1.4, tilt:0.35,
     dia:"≈ 24,210 km", period:"40.7 days", day:"Unknown", moons:'Unknown', temp:"≈ 108 °C (381 K)",
     desc:"A temperate Neptune candidate on a 41-day orbit — the system's best hope for habitability."}
  ]
},
{
  id:'kepler51', name:"Kepler-51", ly:2556.5, dir:[-0.987, -0.158], habitable:"Kepler-51 d",
  tagline:"The super-puff planets with the density of styrofoam",
  desc:"A Sun-like star in Cygnus, 2,560 light-years away, orbited by three of the least dense planets known. Kepler-51 b, c and d are Jupiter-sized but weigh only a few Earth masses, so tenuous that they may be wrapped in enormous dusty hydrogen envelopes.",
  stars:[
    {name:"Kepler-51", type:"G-type · Sun-like star", color:'#ffe0a0', glow:'#ffc266', size:38, dia:"≈ 1.0 million km", temp:"≈ 5,400 °C", orbitR:0, psec:0, phase:0,
     desc:"A Sun-like star in Cygnus whose planets are the archetypal \"super-puffs\" — giant worlds with the density of styrofoam."}
  ],
  planets:[
    {name:"Kepler-51 b", type:"Warm gas giant · 0.01× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:200, r:20.7, au:0.2514, yrs:0.12362, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 0.63× Jupiter", period:"45.2 days", day:"Unknown", moons:'Unknown', temp:"≈ 270 °C (543 K)",
     desc:"A Jupiter-size world with only twice Earth's mass — a true super-puff."},
    {name:"Kepler-51 c", type:"Warm gas giant · 0.01× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:252, r:22, au:0.384, yrs:0.23357, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 0.8× Jupiter", period:"85.3 days", day:"Unknown", moons:'Unknown', temp:"≈ 166 °C (439 K)",
     desc:"A puffy giant so light it would float in a cosmic bathtub."},
    {name:"Kepler-51 d", type:"Warm gas giant · 0.02× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:304, r:22, au:0.509, yrs:0.35645, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 0.87× Jupiter", period:"130.2 days (0.4 years)", day:"Unknown", moons:'Unknown', temp:"≈ 108 °C (381 K)",
     desc:"The largest and puffiest of the three, with a density lower than styrofoam."},
    {name:"Kepler-51 e", type:"Cold sub-Neptune · 5.4× Earth", color:'#8fb8c9', dark:'#476b7a', feature:'ice', orbit:356, r:9.8, au:0.81, yrs:0.72357, spin:1.4, tilt:0.35,
     dia:"≈ 27,778 km", period:"264.3 days (0.7 years)", day:"Unknown", moons:'Unknown', temp:"Unknown",
     desc:"A newly confirmed fourth planet on a 264-day orbit (semi-major axis estimated)."}
  ]
},
{
  id:'kepler79', name:"Kepler-79", ly:3329.1, dir:[-0.874, -0.487], habitable:"Kepler-79 e",
  tagline:"A resonant quartet of sub-Neptunes",
  desc:"A yellow-white star in Cygnus, 3,330 light-years away, with four sub-Neptunes in a 3:2:3:4 resonant chain. Their sizes shrink and grow in step with the rhythm of their orbits.",
  stars:[
    {name:"Kepler-79", type:"F-type · yellow-white star", color:'#fff3d8', glow:'#ffd9a0', size:42, dia:"≈ 1.3 million km", temp:"≈ 6,120 °C", orbitR:0, psec:0, phase:0,
     desc:"A yellow-white star in Cygnus with four sub-Neptunes locked in a resonant chain."}
  ],
  planets:[
    {name:"Kepler-79 b", type:"Hot Neptune · 7.6× Earth", color:'#d9b48a', dark:'#8a6a45', feature:'venus', orbit:200, r:9.5, au:0.11929, yrs:0.03692, spin:1.4, tilt:0.35,
     dia:"≈ 44,724 km", period:"13.5 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 656 °C (929 K)",
     desc:"A hot sub-Neptune, first in the resonant quartet."},
    {name:"Kepler-79 c", type:"Warm Neptune · 4.6× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:252, r:11.9, au:0.19144, yrs:0.07502, spin:1.4, tilt:0.35,
     dia:"≈ 47,910 km", period:"27.4 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 461 °C (734 K)",
     desc:"A warm sub-Neptune keeping a 2:1 rhythm with its inner neighbour."},
    {name:"Kepler-79 d", type:"Warm gas giant · 0.02× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:304, r:20.8, au:0.2937, yrs:0.14261, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 0.64× Jupiter", period:"52.1 days", day:"Unknown", moons:'Unknown', temp:"≈ 319 °C (592 K)",
     desc:"The largest of the four — a low-density sub-Neptune with a thick envelope."},
    {name:"Kepler-79 e", type:"Warm Neptune · 3.8× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:356, r:11.6, au:0.39445, yrs:0.22195, spin:1.4, tilt:0.35,
     dia:"≈ 44,979 km", period:"81.1 days", day:"Unknown", moons:'Unknown', temp:"≈ 238 °C (511 K)",
     desc:"The outermost member of the resonant chain, on an 81-day orbit."}
  ]
},
{
  id:'kepler107', name:"Kepler-107", ly:1715.6, dir:[-0.615, -0.789], habitable:"Kepler-107 e",
  tagline:"A dense, scorched quartet",
  desc:"A Sun-like star in Cygnus with four planets packed inside 0.13 AU. Kepler-107 c is anomalously dense for its size — probably the stripped core of a once-larger world that lost its outer layers in a giant impact.",
  stars:[
    {name:"Kepler-107", type:"G2 V · Sun-like star", color:'#ffe0a0', glow:'#ffc266', size:37, dia:"≈ 1.0 million km", temp:"≈ 5,580 °C", orbitR:0, psec:0, phase:0,
     desc:"A Sun-like star in Cygnus with four tightly packed planets, including one of the densest super-Earths known."}
  ],
  planets:[
    {name:"Kepler-107 b", type:"Lava world · 3.8× Earth", color:'#ff8a5a', dark:'#8a3e2e', feature:'lava', orbit:200, r:6.5, au:0.04544, yrs:0.00871, spin:1.4, tilt:0.35,
     dia:"≈ 19,572 km", period:"3.2 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 1,319 °C (1,592 K)",
     desc:"A scorched super-Earth with a year of just 3.2 days."},
    {name:"Kepler-107 c", type:"Lava world · 10× Earth", color:'#ff8a5a', dark:'#8a3e2e', feature:'lava', orbit:252, r:6.6, au:0.06064, yrs:0.01342, spin:1.4, tilt:0.35,
     dia:"≈ 20,349 km", period:"4.9 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 1,105 °C (1,378 K)",
     desc:"An iron-rich super-Earth denser than Mercury, likely stripped by a giant impact."},
    {name:"Kepler-107 d", type:"Hot rocky world · 7.7× Earth", color:'#e8c88a', dark:'#9a7a45', feature:'venus', orbit:304, r:5.5, au:0.08377, yrs:0.02179, spin:1.4, tilt:0.35,
     dia:"≈ 10,958 km", period:"8 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 900 °C (1,173 K)",
     desc:"The smallest planet in the system — a Mars-size world with a surprisingly high mass."},
    {name:"Kepler-107 e", type:"Hot Neptune · 14.1× Earth", color:'#d9b48a', dark:'#8a6a45', feature:'venus', orbit:356, r:8.6, au:0.12638, yrs:0.04038, spin:1.4, tilt:0.35,
     dia:"≈ 36,990 km", period:"14.7 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 682 °C (955 K)",
     desc:"A hot sub-Neptune on a 15-day orbit, the outermost of the quartet."}
  ]
},
{
  id:'kepler1544', name:"Kepler-1544", ly:1092.9, dir:[-0.307, -0.952], habitable:"Kepler-1544 b",
  tagline:"A habitable-zone super-Earth",
  desc:"An orange dwarf in Cygnus, about 1,090 light-years away. Its single known planet, Kepler-1544 b, is a super-Earth orbiting in the habitable zone, receiving about two-thirds of the light Earth gets from the Sun.",
  stars:[
    {name:"Kepler-1544", type:"K-type · orange dwarf", color:'#ffc98a', glow:'#ffab52', size:33, dia:"≈ 0.84 million km", temp:"≈ 4,610 °C", orbitR:0, psec:0, phase:0,
     desc:"An orange dwarf in Cygnus with a super-Earth in the middle of its habitable zone."}
  ],
  planets:[
    {name:"Kepler-1544 b", type:"Temperate sub-Neptune · 3.8× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:200, r:9.3, au:0.54465, yrs:0.46218, spin:1.4, tilt:0.35,
     dia:"≈ 22,681 km", period:"168.8 days (0.5 years)", day:"Unknown", moons:'Unknown', temp:"≈ -4 °C (269 K)",
     desc:"A habitable-zone super-Earth with a 169-day year."}
  ]
},
{
  id:'hatp11', name:"HAT-P-11", ly:123.2, dir:[0.038, -0.999], habitable:"HAT-P-11 c",
  tagline:"A tilted hot Neptune and a distant giant",
  desc:"An orange dwarf in Cygnus with a hot Neptune on a tilted, eccentric orbit — evidence that a distant giant companion has been stirring the system. That companion, HAT-P-11 c, is a massive planet on a nine-year orbit.",
  stars:[
    {name:"HAT-P-11", type:"K4 V · orange dwarf", color:'#ffb36b', glow:'#ff9a3d', size:31, dia:"≈ 0.75 million km", temp:"≈ 4,380 °C", orbitR:0, psec:0, phase:0,
     desc:"An orange dwarf in Cygnus, 123 light-years away, with a misaligned hot Neptune and a distant giant companion."}
  ],
  planets:[
    {name:"HAT-P-11 b", type:"Hot Jupiter · 0.08× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:200, r:18.1, au:0.05258, yrs:0.01338, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 55,555 km", period:"4.9 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 565 °C (838 K)",
     desc:"A hot Neptune on a tilted, eccentric four-day orbit."},
    {name:"HAT-P-11 c", type:"Cold gas giant · 2.68× Jupiter", color:'#cbb59a', dark:'#7d6750', feature:'jupiter', orbit:252, r:22, au:4.1, yrs:9.20192, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.18× Jupiter", period:"3361 days (9.2 years)", day:"Unknown", moons:'Unknown', temp:"≈ -182 °C (92 K)",
     desc:"A massive giant planet on a nine-year orbit, the hidden architect of the system's tilt."}
  ]
},
{
  id:'wasp39', name:"WASP-39", ly:697.9, dir:[0.378, -0.926], habitable:"WASP-39 b",
  tagline:"A puffy hot Saturn with water and sulphur",
  desc:"A yellow dwarf in Virgo, 700 light-years away, orbited by one of the most studied exoplanets. JWST found water, carbon dioxide, carbon monoxide and sulphur dioxide in WASP-39 b's puffed-up atmosphere — the first clear detection of photochemistry on another world.",
  stars:[
    {name:"WASP-39", type:"G8 V · yellow dwarf", color:'#ffe0a0', glow:'#ffc266', size:36, dia:"≈ 0.95 million km", temp:"≈ 5,210 °C", orbitR:0, psec:0, phase:0,
     desc:"A yellow dwarf in Virgo whose inflated hot Saturn has one of the best-studied exoplanet atmospheres."}
  ],
  planets:[
    {name:"WASP-39 b", type:"Hot Jupiter · 0.28× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:200, r:22, au:0.04828, yrs:0.0111, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.28× Jupiter", period:"4.1 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 893 °C (1,166 K)",
     desc:"An inflated hot Saturn whose atmosphere is laced with water, CO₂ and photochemical sulphur dioxide."}
  ]
},
{
  id:'wasp69', name:"WASP-69", ly:162.9, dir:[0.673, -0.74], habitable:"WASP-69 b",
  tagline:"A hot Jupiter trailing a comet-like tail",
  desc:"An orange dwarf in Aquarius, 163 light-years away. Its hot Jupiter, WASP-69 b, is losing helium in a vast comet-like tail tens of times longer than the planet itself, caught in the act of evaporating.",
  stars:[
    {name:"WASP-69", type:"K-type · orange dwarf", color:'#ffc98a', glow:'#ffab52', size:32, dia:"≈ 0.80 million km", temp:"≈ 4,520 °C", orbitR:0, psec:0, phase:0,
     desc:"An orange dwarf in Aquarius with a hot Jupiter that is evaporating into space."}
  ],
  planets:[
    {name:"WASP-69 b", type:"Hot Jupiter · 0.26× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:200, r:22, au:0.0453, yrs:0.01059, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1× Jupiter", period:"3.9 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 698 °C (971 K)",
     desc:"A hot Jupiter streaming a comet-like helium tail millions of kilometres long."}
  ]
},
{
  id:'kelt20', name:"KELT-20", ly:445.0, dir:[0.886, -0.465], habitable:"KELT-20 b",
  tagline:"An ultra-hot Jupiter around a hot A-star",
  desc:"A hot, rapidly rotating A-type star in Cygnus, 445 light-years away. Its planet MASCARA-2 b / KELT-20 b is an ultra-hot Jupiter with a dayside near 2,260 K, where iron vapour glows in the atmosphere.",
  stars:[
    {name:"KELT-20", type:"A2 V · blue-white star", color:'#dbe8ff', glow:'#9fc4ff', size:46, dia:"≈ 2.4 million km", temp:"≈ 8,450 °C", orbitR:0, psec:0, phase:0,
     desc:"A hot A-type star in Cygnus whose ultra-hot Jupiter has a dayside hot enough to melt iron."}
  ],
  planets:[
    {name:"KELT-20 b", type:"Ultra-hot Jupiter · 3.38× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:200, r:22, au:0.0542, yrs:0.00951, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.74× Jupiter", period:"3.5 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 1,989 °C (2,262 K)",
     desc:"An ultra-hot Jupiter with a dayside near 2,260 K, hot enough to vaporise iron."}
  ]
},
{
  id:'lhs1678', name:"LHS 1678", ly:64.8, dir:[0.991, -0.133], habitable:"LHS 1678 d",
  tagline:"Three tiny planets — two of them Earth-size",
  desc:"A nearby red dwarf in Caelum with three small planets: a sub-Earth, a Venus-size world and an Earth-size world. All three orbit inside 0.04 AU, making the system a compact laboratory for small rocky planets.",
  stars:[
    {name:"LHS 1678", type:"M2.0 V · red dwarf", color:'#ff7a52', glow:'#e64f26', size:21, dia:"≈ 0.35 million km", temp:"≈ 3,220 °C", orbitR:0, psec:0, phase:0,
     desc:"A red dwarf in Caelum, 65 light-years away, with three of the smallest planets ever measured."}
  ],
  planets:[
    {name:"LHS 1678 b", type:"Hot rocky world · 0.3× Earth", color:'#e8c88a', dark:'#9a7a45', feature:'venus', orbit:200, r:5.2, au:0.01239, yrs:0.00236, spin:1.4, tilt:0.35,
     dia:"≈ 8,728 km", period:"20.6 hours", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 557 °C (830 K)",
     desc:"A tiny sub-Earth with a year of less than a day."},
    {name:"LHS 1678 c", type:"Warm rocky world · 1.4× Earth", color:'#b8a894', dark:'#6b5c4a', feature:'rocky', orbit:252, r:5.6, au:0.0327, yrs:0.01011, spin:1.4, tilt:0.35,
     dia:"≈ 11,990 km", period:"3.7 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 238 °C (511 K)",
     desc:"A Venus-size planet on a 3.7-day orbit."},
    {name:"LHS 1678 d", type:"Warm rocky world · 0.9× Earth", color:'#b8a894', dark:'#6b5c4a', feature:'rocky', orbit:304, r:5.7, au:0.04, yrs:0.01359, spin:1.4, tilt:0.35,
     dia:"≈ 12,500 km", period:"5 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 190 °C (463 K)",
     desc:"An Earth-size world on a five-day orbit."}
  ]
},
{
  id:'ltt3780', name:"LTT 3780", ly:71.7, dir:[0.977, 0.215], habitable:"LTT 3780 c",
  tagline:"A hot super-Earth and a warm sub-Neptune",
  desc:"A red dwarf in Hydra with two very different planets: a dense, hot super-Earth in a 0.77-day orbit and a warmer sub-Neptune taking 12 days. The pair spans the transition between rocky worlds and mini-Neptunes.",
  stars:[
    {name:"LTT 3780", type:"M3.5 V · red dwarf", color:'#ff7555', glow:'#e64522', size:20, dia:"≈ 0.33 million km", temp:"≈ 3,090 °C", orbitR:0, psec:0, phase:0,
     desc:"A red dwarf in Hydra, 72 light-years away, with a hot super-Earth and a warm sub-Neptune."}
  ],
  planets:[
    {name:"LTT 3780 b", type:"Hot rocky world · 2.5× Earth", color:'#e8c88a', dark:'#9a7a45', feature:'venus', orbit:200, r:6.2, au:0.01195, yrs:0.0021, spin:1.4, tilt:0.35,
     dia:"≈ 16,883 km", period:"18.4 hours", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 630 °C (903 K)",
     desc:"A hot super-Earth with an 18-hour year."},
    {name:"LTT 3780 c", type:"Temperate sub-Neptune · 8× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:252, r:10.1, au:0.0757, yrs:0.03354, spin:1.4, tilt:0.35,
     dia:"≈ 30,453 km", period:"12.3 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 86 °C (359 K)",
     desc:"A warm sub-Neptune just inside the habitable zone."}
  ]
}
,
{
  id:'pimen', name:"pi Mensae", ly:59.6, dir:[0.999, 0.05], habitable:"HD 39091 b",
  tagline:"A temperate super-Earth and an eccentric giant",
  desc:"A bright G0 star in Mensa, just 59.6 light-years away. In 2018 a transiting super-Earth was found close in, and further out a giant planet swings around on a highly eccentric 5.7-year orbit — a gravitational disruptor that shapes the whole system.",
  stars:[
    {name:"pi Mensae", type:"G0 V · yellow dwarf", color:'#fff3d8', glow:'#ffd9a0', size:38, dia:"≈ 1.15 million km", temp:"≈ 5,720 °C", orbitR:0, psec:0, phase:0,
     desc:"A bright, Sun-like star in Mensa, 59.6 light-years away, with a temperate super-Earth and a wildly eccentric giant."}
  ],
  planets:[
    {name:"pi Men c", type:"Hot Neptune · 3.5× Earth", color:'#d9b48a', dark:'#8a6a45', feature:'venus', orbit:200, r:7.4, au:0.069, yrs:0.01716, spin:1.4, tilt:0.35,
     dia:"≈ 26,847 km", period:"6.3 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 903 °C (1,176 K)",
     desc:"A hot super-Earth transiting its bright star every 6.3 days."},
    {name:"pi Men d", type:"Warm Neptune · 13.4× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:252, r:11.8, au:0.506, yrs:0.33703, spin:1.4, tilt:0.35,
     dia:"≈ 47,400 km", period:"123.1 days (0.3 years)", day:"Unknown", moons:'Unknown', temp:"≈ 170 °C (444 K)",
     desc:"A warm sub-Neptune on an eccentric 123-day orbit."},
    {name:"HD 39091 b", type:"Cold gas giant · 12.4× Jupiter", color:'#cbb59a', dark:'#7d6750', feature:'jupiter', orbit:304, r:22, au:3.1, yrs:5.71855, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.11× Jupiter", period:"2088.7 days (5.7 years)", day:"Unknown", moons:'Unknown', temp:"≈ -94 °C (179 K)",
     desc:"A 12-Jupiter-mass giant on a wildly eccentric 5.7-year orbit."}
  ]
},
{
  id:'vir70', name:"70 Virginis", ly:58.4, dir:[0.913, 0.408], habitable:"70 Vir b",
  tagline:"One of the first exoplanet giants ever found",
  desc:"A yellow dwarf in Virgo, 58 light-years away. Its planet, 70 Virginis b, was announced in 1996 among the first handful of known exoplanets — a giant on a 117-day orbit that at first seemed to lie in the habitable zone.",
  stars:[
    {name:"70 Virginis", type:"G5 V · yellow dwarf", color:'#ffe8b0', glow:'#ffcc70', size:36, dia:"≈ 1.05 million km", temp:"≈ 5,220 °C", orbitR:0, psec:0, phase:0,
     desc:"A Sun-like star in Virgo whose giant planet was one of the first ever discovered, announced in 1996."}
  ],
  planets:[
    {name:"70 Vir b", type:"Warm gas giant · 7.49× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:200, r:22, au:0.481, yrs:0.31947, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.12× Jupiter", period:"116.7 days (0.3 years)", day:"Unknown", moons:'Unknown', temp:"≈ 252 °C (525 K)",
     desc:"A 7.5-Jupiter-mass giant on an eccentric 117-day orbit, discovered in 1996."}
  ]
},
{
  id:'muara', name:"Mu Arae", ly:50.9, dir:[0.697, 0.717], habitable:"HD 160691 b",
  tagline:"Four planets around a quiet subgiant",
  desc:"A yellow subgiant in Ara, 51 light-years away, with four planets discovered over two decades. Its two middle giants sit close to a 2:1 period ratio, gently pushing and pulling each other in a gravitational dance.",
  stars:[
    {name:"Mu Arae", type:"G3 IV-V · yellow subgiant", color:'#ffe8b0', glow:'#ffcc70', size:38, dia:"≈ 1.4 million km", temp:"≈ 5,430 °C", orbitR:0, psec:0, phase:0,
     desc:"A yellow subgiant in Ara with four planets, including a famous pair of giants in a near 2:1 resonance."}
  ],
  planets:[
    {name:"HD 160691 d", type:"Warm Neptune · 10.5× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:200, r:11.2, au:0.0952, yrs:0.02639, spin:1.4, tilt:0.35,
     dia:"≈ 41,157 km", period:"9.6 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 627 °C (900 K)",
     desc:"A hot sub-Neptune on a 9.6-day orbit."},
    {name:"HD 160691 e", type:"Warm gas giant · 7× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:252, r:22, au:0.96, yrs:0.84298, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.07× Jupiter", period:"307.9 days (0.8 years)", day:"Unknown", moons:'Unknown', temp:"≈ 55 °C (328 K)",
     desc:"A giant planet in a near 2:1 resonance with its neighbour."},
    {name:"HD 160691 b", type:"Cold gas giant · 4.3× Jupiter", color:'#cbb59a', dark:'#7d6750', feature:'jupiter', orbit:304, r:22, au:1.5, yrs:1.76591, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.07× Jupiter", period:"645 days (1.8 years)", day:"Unknown", moons:'Unknown', temp:"≈ -11 °C (262 K)",
     desc:"A giant in the outer habitable zone, locked in resonance with HD 160691 e."},
    {name:"HD 160691 c", type:"Cold gas giant · 4.4× Jupiter", color:'#cbb59a', dark:'#7d6750', feature:'jupiter', orbit:356, r:22, au:4.17, yrs:10.8063, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.07× Jupiter", period:"3947 days (10.8 years)", day:"Unknown", moons:'Unknown', temp:"≈ -116 °C (157 K)",
     desc:"A cold giant on an 11-year orbit, the outermost of the four."}
  ]
},
{
  id:'hd217107', name:"HD 217107", ly:65.4, dir:[0.408, 0.913], habitable:"HD 217107 c",
  tagline:"A hot Jupiter and a distant eccentric giant",
  desc:"A yellow subgiant in Pisces, 65 light-years away. Its inner planet is a hot Jupiter in a 7.1-day orbit, while a second, more massive giant circles far out on a 14-year eccentric path.",
  stars:[
    {name:"HD 217107", type:"G7 IV · yellow subgiant", color:'#ffe0a0', glow:'#ffc266', size:36, dia:"≈ 1.1 million km", temp:"≈ 5,260 °C", orbitR:0, psec:0, phase:0,
     desc:"A yellow subgiant in Pisces with a hot Jupiter and a distant eccentric giant — a classic pair."}
  ],
  planets:[
    {name:"HD 217107 b", type:"Hot Jupiter · 1.45× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:200, r:22, au:0.07359, yrs:0.01951, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.21× Jupiter", period:"7.1 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 833 °C (1,106 K)",
     desc:"A hot Jupiter skimming its star every 7.1 days."},
    {name:"HD 217107 c", type:"Cold gas giant · 4.37× Jupiter", color:'#cbb59a', dark:'#7d6750', feature:'jupiter', orbit:252, r:22, au:5.922, yrs:14.06899, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.15× Jupiter", period:"5138.7 days (14.1 years)", day:"Unknown", moons:'Unknown', temp:"≈ -150 °C (123 K)",
     desc:"A distant eccentric giant on a 14-year orbit."}
  ]
},
{
  id:'hd28185', name:"HD 28185", ly:128.4, dir:[0.071, 0.997], habitable:"HD 28185 b",
  tagline:"A habitable-zone giant and its distant twin",
  desc:"A yellow dwarf in Eridanus, 128 light-years away. HD 28185 b is a giant planet on a nearly circular one-year orbit in the habitable zone — a scaled-up Jupiter in Earth's place — with a second giant much farther out.",
  stars:[
    {name:"HD 28185", type:"G5 V · yellow dwarf", color:'#ffe8b0', glow:'#ffcc70', size:36, dia:"≈ 1.05 million km", temp:"≈ 5,330 °C", orbitR:0, psec:0, phase:0,
     desc:"A Sun-like star in Eridanus with a giant planet in the habitable zone and a distant companion."}
  ],
  planets:[
    {name:"HD 28185 b", type:"Cold gas giant · 5.85× Jupiter", color:'#cbb59a', dark:'#7d6750', feature:'jupiter', orbit:200, r:22, au:1.034, yrs:1.05659, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.14× Jupiter", period:"385.9 days (1.1 years)", day:"Unknown", moons:'Unknown', temp:"≈ -1 °C (272 K)",
     desc:"A giant planet in the habitable zone on a 386-day orbit."},
    {name:"HD 28185 c", type:"Cold gas giant · 6× Jupiter", color:'#cbb59a', dark:'#7d6750', feature:'jupiter', orbit:252, r:22, au:8.5, yrs:24.88706, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.14× Jupiter", period:"9090 days (24.9 years)", day:"Unknown", moons:'Unknown', temp:"≈ -178 °C (95 K)",
     desc:"A cold giant on a 25-year orbit far beyond its sibling."}
  ]
},
{
  id:'aumic', name:"AU Microscopii", ly:31.7, dir:[-0.276, 0.961], belt:[320,430,240], habitable:"AU Mic c",
  tagline:"A young red dwarf with a debris disk and newborn planets",
  desc:"A young red dwarf in Microscopium, just 32 light-years away and only about 22 million years old. Its famous edge-on debris disk glows in scattered starlight, and at least four planets are still forming inside it — a live view of planet birth.",
  stars:[
    {name:"AU Mic", type:"M1 V · red dwarf", color:'#ff7a52', glow:'#e64f26', size:22, dia:"≈ 0.42 million km", temp:"≈ 3,410 °C", orbitR:0, psec:0, phase:0,
     desc:"A young red dwarf in Microscopium, only 32 light-years away, still ringed by a bright debris disk and newborn planets."}
  ],
  planets:[
    {name:"AU Mic d", type:"Frozen rocky world · 1.1× Earth", color:'#a9b8cc', dark:'#5d6f88', feature:'ice', orbit:200, r:8.3, au:0.0546, yrs:0.03487, spin:1.4, tilt:0.35,
     dia:"≈ 12,997 km", period:"12.7 days", day:"Likely tidally locked", moons:'Unknown', temp:"Unknown",
     desc:"A rocky newborn planet on a 12.7-day orbit (distance estimated)."},
    {name:"AU Mic b", type:"Warm gas giant · 9× Earth", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:252, r:18.6, au:0.07, yrs:0.02317, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 61,034 km", period:"8.5 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 282 °C (555 K)",
     desc:"A hot, puffy Neptune-size world orbiting in just 8.5 days."},
    {name:"AU Mic c", type:"Warm Neptune · 14.5× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:304, r:10.6, au:0.119, yrs:0.05163, spin:1.4, tilt:0.35,
     dia:"≈ 35,550 km", period:"18.9 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 152 °C (425 K)",
     desc:"A warm Neptune on an unusually eccentric 19-day orbit."},
    {name:"AU Mic e", type:"Cold gas giant · 21.1× Earth", color:'#cbb59a', dark:'#7d6750', feature:'jupiter', orbit:356, r:18.6, au:0.168, yrs:0.09065, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 62,054 km", period:"33.1 days", day:"Likely tidally locked", moons:'Unknown', temp:"Unknown",
     desc:"A Neptune-class world on a 33-day orbit (distance estimated)."}
  ]
},
{
  id:'k233', name:"K2-33", ly:454.2, dir:[-0.589, 0.808], habitable:"K2-33 b",
  tagline:"A planet still being born",
  desc:"A red dwarf in Scorpius, about 450 light-years away and a member of the Upper Scorpius association. Its transiting planet, K2-33 b, is only about 10 million years old — a newborn in astronomical terms, still swollen with heat and possibly shedding its primordial envelope.",
  stars:[
    {name:"K2-33", type:"M3.3 V · red dwarf", color:'#ff7555', glow:'#e64522', size:19, dia:"≈ 0.29 million km", temp:"≈ 3,270 °C", orbitR:0, psec:0, phase:0,
     desc:"A red dwarf in Scorpius whose planet is only about 10 million years old — one of the youngest ever found."}
  ],
  planets:[
    {name:"K2-33 b", type:"Young hot Neptune · mass unmeasured", color:'#d8b48a', dark:'#8a6a45', feature:'neptune', orbit:200, r:13.6, au:0.0409, yrs:0.01485, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 0.45× Jupiter", period:"5.4 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 577 °C (850 K)",
     desc:"A newborn Neptune-size planet still glowing with formation heat."}
  ]
},
{
  id:'k2138', name:"K2-138", ly:660.7, dir:[-0.83, 0.558], habitable:"K2-138 g",
  tagline:"A six-planet chain found by citizen scientists",
  desc:"A yellow dwarf in Aquarius, 660 light-years away, whose six sub-Neptunes lie in a near-resonant chain. The system was discovered in K2 data with help from citizen scientists, and the planets' sizes decrease smoothly inward like a staircase.",
  stars:[
    {name:"K2-138", type:"G8 V · yellow dwarf", color:'#ffe0a0', glow:'#ffc266', size:35, dia:"≈ 0.95 million km", temp:"≈ 5,360 °C", orbitR:0, psec:0, phase:0,
     desc:"A yellow dwarf in Aquarius with six sub-Neptunes in a nearly resonant chain — found with the help of citizen scientists."}
  ],
  planets:[
    {name:"K2-138 b", type:"Hot rocky world · 3.1× Earth", color:'#e8c88a', dark:'#9a7a45', feature:'venus', orbit:200, r:6.5, au:0.03385, yrs:0.00644, spin:1.4, tilt:0.35,
     dia:"≈ 19,240 km", period:"2.4 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 884 °C (1,157 K)",
     desc:"The innermost of the chain, a hot super-Earth on a 2.4-day orbit."},
    {name:"K2-138 c", type:"Hot Neptune · 6.3× Earth", color:'#d9b48a', dark:'#8a6a45', feature:'venus', orbit:252, r:7.6, au:0.04461, yrs:0.00975, spin:1.4, tilt:0.35,
     dia:"≈ 29,294 km", period:"3.6 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 739 °C (1,012 K)",
     desc:"A hot sub-Neptune keeping near-resonant time with its neighbours."},
    {name:"K2-138 d", type:"Warm Neptune · 7.9× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:304, r:10.1, au:0.05893, yrs:0.0148, spin:1.4, tilt:0.35,
     dia:"≈ 30,453 km", period:"5.4 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 615 °C (888 K)",
     desc:"A warm sub-Neptune in the near-resonant chain."},
    {name:"K2-138 e", type:"Warm Neptune · 13× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:356, r:11.4, au:0.0782, yrs:0.02262, spin:1.4, tilt:0.35,
     dia:"≈ 43,195 km", period:"8.3 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 484 °C (757 K)",
     desc:"A larger sub-Neptune with a low density."},
    {name:"K2-138 f", type:"Warm Neptune · 1.6× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:408, r:10.8, au:0.10447, yrs:0.03493, spin:1.4, tilt:0.35,
     dia:"≈ 37,003 km", period:"12.8 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 380 °C (653 K)",
     desc:"A low-mass sub-Neptune in the chain."},
    {name:"K2-138 g", type:"Warm Neptune · 4.3× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:460, r:10.9, au:0.23109, yrs:0.1149, spin:1.4, tilt:0.35,
     dia:"≈ 38,392 km", period:"42 days", day:"Unknown", moons:'Unknown', temp:"≈ 172 °C (445 K)",
     desc:"The outermost planet on a 42-day orbit — a temperate sub-Neptune."}
  ]
},
{
  id:'kep80', name:"Kepler-80", ly:1205.0, dir:[-0.971, 0.239], habitable:"Kepler-80 g",
  tagline:"Six planets in a three-body resonance chain",
  desc:"An orange dwarf in Cygnus, 1,205 light-years away. Its six planets form a chain of three-body resonances, with pairs and triples of planets repeatedly lining up — a gravitational arrangement that has persisted for billions of years.",
  stars:[
    {name:"Kepler-80", type:"K5 V · orange dwarf", color:'#ffb36b', glow:'#ff9a3d', size:30, dia:"≈ 0.72 million km", temp:"≈ 4,270 °C", orbitR:0, psec:0, phase:0,
     desc:"An orange dwarf in Cygnus with six planets in a remarkable chain of three-body resonances."}
  ],
  planets:[
    {name:"Kepler-80 f", type:"Hot rocky world · mass unmeasured", color:'#e8c88a', dark:'#9a7a45', feature:'venus', orbit:200, r:6.0, au:0.0175, yrs:0.0027, spin:1.4, tilt:0.35,
     dia:"≈ 15,418 km", period:"23.7 hours", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 781 °C (1,054 K)",
     desc:"A scorched planet with a year of just 23.7 hours."},
    {name:"Kepler-80 d", type:"Hot rocky world · 6.8× Earth", color:'#e8c88a', dark:'#9a7a45', feature:'venus', orbit:252, r:6.5, au:0.0372, yrs:0.00841, spin:1.4, tilt:0.35,
     dia:"≈ 19,495 km", period:"3.1 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 449 °C (722 K)",
     desc:"A hot super-Earth in the resonant chain."},
    {name:"Kepler-80 e", type:"Hot rocky world · 4.1× Earth", color:'#e8c88a', dark:'#9a7a45', feature:'venus', orbit:304, r:6.6, au:0.0491, yrs:0.01272, spin:1.4, tilt:0.35,
     dia:"≈ 20,387 km", period:"4.6 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 356 °C (629 K)",
     desc:"A warm super-Earth keeping resonant time."},
    {name:"Kepler-80 b", type:"Warm Neptune · 6.9× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:356, r:10.5, au:0.0648, yrs:0.01931, spin:1.4, tilt:0.35,
     dia:"≈ 34,021 km", period:"7.1 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 274 °C (547 K)",
     desc:"A sub-Neptune in the chain of three-body resonances."},
    {name:"Kepler-80 c", type:"Warm Neptune · 6.7× Earth", color:'#6a9fc9', dark:'#33587a', feature:'neptune', orbit:408, r:10.6, au:0.0792, yrs:0.02607, spin:1.4, tilt:0.35,
     dia:"≈ 34,913 km", period:"9.5 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 222 °C (495 K)",
     desc:"A sub-Neptune with a near-twin mass to its neighbour."},
    {name:"Kepler-80 g", type:"Warm rocky world · 0.1× Earth", color:'#b8a894', dark:'#6b5c4a', feature:'rocky', orbit:460, r:5.9, au:0.14, yrs:0.0401, spin:1.4, tilt:0.35,
     dia:"≈ 14,398 km", period:"14.6 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 145 °C (418 K)",
     desc:"A small, low-mass planet completing the resonant chain (orbit estimated)."}
  ]
}
,
{
  id:'wasp33', name:"WASP-33", ly:397.7, dir:[-0.967, -0.256], habitable:"WASP-33 b",
  tagline:"The hottest planetary dayside — and a backwards orbit",
  desc:"A pulsating A-type star in Andromeda, 398 light-years away. Its planet WASP-33 b has a dayside near 2,780 K — hot enough to detect titanium oxide — and orbits backwards, against the star's rotation, a sign of a violent past.",
  stars:[
    {name:"WASP-33", type:"A5 · pulsating white star", color:'#dbe8ff', glow:'#9fc4ff', size:44, dia:"≈ 2.3 million km", temp:"≈ 7,160 °C", orbitR:0, psec:0, phase:0,
     desc:"A pulsating A-type star whose ultra-hot Jupiter orbits in the opposite direction to the star's spin."}
  ],
  planets:[
    {name:"WASP-33 b", type:"Ultra-hot Jupiter · 2.09× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:200, r:22, au:0.0239, yrs:0.00334, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.59× Jupiter", period:"1.2 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 2,509 °C (2,782 K)",
     desc:"An ultra-hot Jupiter with a 29-hour year, orbiting backwards around a pulsating star."}
  ]
},
{
  id:'kelt1', name:"KELT-1", ly:875.5, dir:[-0.821, -0.572], habitable:"KELT-1 b",
  tagline:"A planet at the edge of being a brown dwarf",
  desc:"A hot F-type star in Andromeda, 875 light-years away, whose companion KELT-1 b weighs about 27 Jupiter masses — heavy enough to be a brown dwarf, yet still orbiting like a planet every 1.2 days.",
  stars:[
    {name:"KELT-1", type:"F5 V · yellow-white star", color:'#fff3d8', glow:'#ffd9a0', size:44, dia:"≈ 1.8 million km", temp:"≈ 6,240 °C", orbitR:0, psec:0, phase:0,
     desc:"A hot star with a companion so massive it blurs the line between planet and brown dwarf."}
  ],
  planets:[
    {name:"KELT-1 b", type:"Ultra-hot Jupiter · 27.23× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:200, r:22, au:0.02466, yrs:0.00333, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.11× Jupiter", period:"1.2 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 2,088 °C (2,361 K)",
     desc:"A 27-Jupiter-mass companion on a 29-hour orbit — a planet-like brown dwarf."}
  ]
},
{
  id:'tres4', name:"TrES-4", ly:1682.9, dir:[-0.575, -0.818], habitable:"TrES-4 b",
  tagline:"A planet less dense than cork",
  desc:"A yellow-white star in Hercules, 1,680 light-years away. Its planet TrES-4 b is nearly twice Jupiter's width but less than a Jupiter mass, giving it a density lower than cork — one of the most inflated worlds known.",
  stars:[
    {name:"TrES-4", type:"F8 V · yellow-white star", color:'#fff3d8', glow:'#ffd9a0', size:42, dia:"≈ 1.7 million km", temp:"≈ 5,930 °C", orbitR:0, psec:0, phase:0,
     desc:"A star hosting one of the puffiest planets ever found — a world less dense than cork."}
  ],
  planets:[
    {name:"TrES-4 b", type:"Ultra-hot Jupiter · 0.78× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:200, r:22, au:0.05084, yrs:0.00973, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.61× Jupiter", period:"3.6 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 1,505 °C (1,778 K)",
     desc:"An extraordinarily inflated hot Jupiter with a density lower than cork."}
  ]
},
{
  id:'corot2', name:"CoRoT-2", ly:695.6, dir:[-0.259, -0.966], habitable:"CoRoT-2 b",
  tagline:"A hot Jupiter under a stellar storm",
  desc:"An active G-type star in Aquila, 696 light-years away, bright in X-rays and covered in starspots. Its hot Jupiter, CoRoT-2 b, orbits in under two days and is pummelled by the star's flares and radiation.",
  stars:[
    {name:"CoRoT-2", type:"G7 V · active yellow dwarf", color:'#ffe0a0', glow:'#ffc266', size:38, dia:"≈ 1.0 million km", temp:"≈ 5,350 °C", orbitR:0, psec:0, phase:0,
     desc:"An X-ray-bright star whose hot Jupiter is blasted by intense stellar activity."}
  ],
  planets:[
    {name:"CoRoT-2 b", type:"Ultra-hot Jupiter · 3.47× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:200, r:22, au:0.02798, yrs:0.00477, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.47× Jupiter", period:"1.7 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 1,248 °C (1,521 K)",
     desc:"An inflated hot Jupiter orbiting an X-ray-bright, spotted star every 1.7 days."}
  ]
},
{
  id:'hatp1', name:"HAT-P-1", ly:518.5, dir:[0.087, -0.996], habitable:"HAT-P-1 b",
  tagline:"A wine-cork planet in a double-star system",
  desc:"A Sun-like star in Lacerta, 519 light-years away, with a distant stellar companion. Its planet HAT-P-1 b is one of the least dense hot Jupiters known — a gas giant puffed up to 1.3 times Jupiter's width but only half its mass.",
  stars:[
    {name:"HAT-P-1", type:"G0 V · yellow dwarf", color:'#fff3d8', glow:'#ffd9a0', size:38, dia:"≈ 1.15 million km", temp:"≈ 5,710 °C", orbitR:0, psec:0, phase:0,
     desc:"A Sun-like star in a wide binary whose inflated hot Jupiter has a density like a wine cork."}
  ],
  planets:[
    {name:"HAT-P-1 b", type:"Ultra-hot Jupiter · 0.53× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:200, r:22, au:0.05561, yrs:0.01223, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.32× Jupiter", period:"4.5 days", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 1,049 °C (1,322 K)",
     desc:"A very low-density hot Jupiter on a 4.5-day orbit."}
  ]
},
{
  id:'wasp19', name:"WASP-19", ly:875.2, dir:[0.424, -0.906], habitable:"WASP-19 b",
  tagline:"A planet with an 18.9-hour year",
  desc:"A yellow dwarf in Vela, 875 light-years away. Its planet WASP-19 b completes an orbit in only 18.9 hours, racing around the star so closely that tidal forces are heating and distorting it.",
  stars:[
    {name:"WASP-19", type:"G8 V · yellow dwarf", color:'#ffe0a0', glow:'#ffc266', size:37, dia:"≈ 1.0 million km", temp:"≈ 5,340 °C", orbitR:0, psec:0, phase:0,
     desc:"A Sun-like star with one of the shortest planetary years known — just 18.9 hours."}
  ],
  planets:[
    {name:"WASP-19 b", type:"Ultra-hot Jupiter · 1.15× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:200, r:22, au:0.01652, yrs:0.00216, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.41× Jupiter", period:"18.9 hours", day:"Likely tidally locked", moons:'Unknown', temp:"≈ 1,840 °C (2,113 K)",
     desc:"An ultra-hot Jupiter with an 18.9-hour year, being tidally distorted by its star."}
  ]
},
{
  id:'hd37124', name:"HD 37124", ly:103.3, dir:[0.709, -0.706], habitable:"HD 37124 b",
  tagline:"Three giants on nested orbits",
  desc:"A Sun-like star in Taurus, 103 light-years away, with three giant planets on 154-, 886- and 1,862-day orbits. Their nearly circular, well-spaced paths make HD 37124 a textbook example of a calm, mature planetary system.",
  stars:[
    {name:"HD 37124", type:"G4 V · yellow dwarf", color:'#ffe8b0', glow:'#ffcc70', size:36, dia:"≈ 1.05 million km", temp:"≈ 5,420 °C", orbitR:0, psec:0, phase:0,
     desc:"A nearby Sun-like star with three giant planets on widely spaced, nearly circular orbits."}
  ],
  planets:[
    {name:"HD 37124 b", type:"Warm gas giant · 0.68× Jupiter", color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:200, r:22, au:0.53364, yrs:0.42266, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.25× Jupiter", period:"154.4 days (0.4 years)", day:"Unknown", moons:'Unknown', temp:"≈ 93 °C (366 K)",
     desc:"A warm giant on a 154-day orbit."},
    {name:"HD 37124 c", type:"Cold gas giant · 0.65× Jupiter", color:'#cbb59a', dark:'#7d6750', feature:'jupiter', orbit:252, r:22, au:1.71, yrs:2.42437, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.26× Jupiter", period:"885.5 days (2.4 years)", day:"Unknown", moons:'Unknown', temp:"≈ -68 °C (205 K)",
     desc:"A giant on a 2.4-year orbit, just inside the habitable zone."},
    {name:"HD 37124 d", type:"Cold gas giant · 0.7× Jupiter", color:'#cbb59a', dark:'#7d6750', feature:'jupiter', orbit:304, r:22, au:2.807, yrs:5.09788, spin:1.4, tilt:0.35, bands:true,
     dia:"≈ 1.25× Jupiter", period:"1862 days (5.1 years)", day:"Unknown", moons:'Unknown', temp:"≈ -113 °C (160 K)",
     desc:"A cold giant on a five-year orbit, the outermost of three."}
  ]
}
];

/* ---------- derived data & helpers ---------- */
function _hashSeed(str){
  let h = 2166136261;
  for(let i=0;i<str.length;i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h>>>0;
}
function _rand(seedHolder){
  seedHolder.s = (Math.imul(seedHolder.s,1664525) + 1013904223)>>>0;
  return seedHolder.s/4294967296;
}
const DEG = Math.PI/180;

SYSTEMS.forEach(sys=>{
  // schematic galaxy-map position: true distance (log-scaled), schematic direction
  const mag = Math.hypot(sys.dir[0], sys.dir[1]) || 1;
  const gm = sys.ly===0 ? 0 : 15 + 34*Math.log10(1+sys.ly);
  sys.gx = sys.dir[0]/mag*gm;
  sys.gz = sys.dir[1]/mag*gm;

  sys.stars.forEach((s,i)=>{
    s.kind='star'; s.systemId=sys.id; s.index=i;
    s.angle = s.phase||0; s.x=0; s.y=0; s.z=0; s.px=0; s.py=0; s.pz=0;
    s.au = (i===0?0:1); s.orbit=0; s.r=s.size; s.yrs=Math.sqrt(Math.pow(Math.max(s.orbitR,1)/300,3));
    // visual radius in AU for rendering (not physical stellar radius; keeps stars visible)
    s.rAU = Math.max(0.003, (s.size||20) * 0.0015);
  });

  sys.planets.forEach((p,i)=>{
    p.kind='planet'; p.systemId=sys.id; p.index=i;
    if(p.parent===undefined) p.parent = 0;
    p.orbitAU = (typeof p.au==='number'?p.au: (p.orbit/300)); // real AU
    p.orbit = p.orbitAU; // 1 world unit = 1 AU
    // REAL orbital period (scaled for playability but physically proportional): T^2 ~ a^3 / M
    // 1 sim-year = 60 real seconds at timeScale=1 (tunable). We keep real ratios.
    p.periodSec = Math.max(20, (p.yrs||1) * 120); // 1 Earth year = 120s at 1x
    p.angle = (i*1.37 + _hashSeed(p.name)%100/22) % (Math.PI*2);
    p.x=p.y=p.z=0; p.px=p.py=p.pz=0; p.vx=p.vy=p.vz=0;
    p.incl = ((p.incl!==undefined)?p.incl:((_hashSeed(p.name+'i')%100/100)-0.5)*9) * DEG;
    p.node = (_hashSeed(p.name+'n')%100/100)*Math.PI*2;
    // orbital plane basis e1 (angle 0) and e2 (angle 90°) after incline + node rotation
    const rot=(v)=>{
      // incline about X axis (in y-z plane)
      const y1 = v[1]*Math.cos(p.incl) - v[2]*Math.sin(p.incl);
      const z1 = v[1]*Math.sin(p.incl) + v[2]*Math.cos(p.incl);
      // node rotation about Y axis
      const x2 = v[0]*Math.cos(p.node) + z1*Math.sin(p.node);
      const z2 = -v[0]*Math.sin(p.node) + z1*Math.cos(p.node);
      return [x2, y1, z2];
    };
    p.e1 = rot([1,0,0]); p.e2 = rot([0,0,1]);
    p.rot = (_hashSeed(p.name+'r')%100/16);
    // seeded surface spots: lon / lat(0..1) / size / tint
    const holder={s:_hashSeed(p.name+'spots')};
    p.spots=[];
    const nSpots = p.bands?5:9;
    for(let k=0;k<nSpots;k++){
      p.spots.push({lon:_rand(holder)*Math.PI*2, lat:(_rand(holder)-0.5)*1.25,
        size:0.10+_rand(holder)*0.20, dark:_rand(holder)<0.6});
    }
    // Real scale: 1 world unit = 1 AU. orbit field IS AU distance.
    p.pxPerAu = 1;
    // visual radius in AU (scaled up for visibility, but proportional to real diameter)
    const km = parseFloat(String(p.dia||'').replace(/[^0-9.]/g,'')) || (p.r*1000);
    p.realRadiusKm = km/2;
    // visible radius: log-scaled so Earth (~6371km) ~0.004 AU visible, Jupiter ~0.012
    p.rVis = Math.max(0.0008, Math.log10(Math.max(km,100))/900);
  });

  if(sys.belt){
    sys.asteroids=[];
    const holder={s:_hashSeed(sys.id+'belt')};
    // belt bounds in AU (real-ish): if Sol use 2.1-3.3 AU, else map proportionally to system scale
    const innerAU = sys.id==='sol' ? 2.1 : (sys.planets[2]? sys.planets[2].orbitAU*1.1 : 1.5);
    const outerAU = sys.id==='sol' ? 3.3 : innerAU*1.5;
    for(let i=0;i<sys.belt[2];i++){
      const r = innerAU + _rand(holder)*(outerAU-innerAU);
      sys.asteroids.push({r, a:_rand(holder)*Math.PI*2, s:0.7+_rand(holder)*1.9,
        y:(_rand(holder)-0.5)*0.03, shade:0.45+_rand(holder)*0.55});
    }
  }

  // REAL galaxy position (continuous 3D universe, units = AU).
  // 1 light-year = 63241.077 AU. Positions come from ICRS direction + real distance (catalog.js).
  // This means interstellar travel is physically continuous: no scene swap, no teleport.
  const LY_AU = 63241.07708426628;
  const rp = (typeof REAL_STAR_POS!=='undefined' && REAL_STAR_POS[sys.id]) ? REAL_STAR_POS[sys.id] : null;
  if(rp){
    sys.galaxyPos = { x: rp.x*LY_AU, y: rp.z*LY_AU, z: rp.y*LY_AU }; // map: eq x->x, eq z(dec)->y(up), eq y->z
  } else {
    const eff = sys.ly*LY_AU;
    const dmag = Math.hypot(sys.dir[0], sys.dir[1]) || 1;
    sys.galaxyPos = { x: sys.dir[0]/dmag*eff, y: 0, z: sys.dir[1]/dmag*eff };
  }
  sys.galaxyPosLy = { x: sys.galaxyPos.x/LY_AU, y: sys.galaxyPos.y/LY_AU, z: sys.galaxyPos.z/LY_AU };
});
