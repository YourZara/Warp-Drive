/* ============================================================
   data.js — Stellar catalogue: 79 star systems, their stars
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
  id:'gliese667', name:'Gliese 667', ly:23.6, dir:[-0.95,-0.2], habitable:'Gliese 667 Cc',
  tagline:'Triple red dwarfs · habitable super-Earth',
  desc:'Three red dwarfs in one system. The dimmest sun, Gliese 667 C, hosts a super-Earth right in its habitable zone.',
  stars:[
    {name:'Gliese 667 C', type:'M1.5 V · red dwarf (habitable host)', color:'#ff7a52', glow:'#e64f26', size:24, dia:'≈ 270,000 km', temp:'3,700 °C', orbitR:0, psec:0, phase:0,
     desc:'The red dwarf that hosts the famous super-Earth Gliese 667 Cc — its two sister stars shine in its sky.'},
    {name:'Gliese 667 A', type:'K dwarf (companion)', color:'#ffb36b', glow:'#ff9a3d', size:34, dia:'≈ 720,000 km', temp:'5,700 °C', orbitR:640, psec:850, phase:1.2,
     desc:'A distant orange companion star, thousands of AU away — a bright jewel in Gliese 667 C’s sky.'},
    {name:'Gliese 667 B', type:'K dwarf (companion)', color:'#ffab5e', glow:'#ff8c3b', size:36, dia:'≈ 760,000 km', temp:'5,800 °C', orbitR:710, psec:1000, phase:1.2+Math.PI,
     desc:'The second orange companion — the three stars take centuries to orbit one another properly.'}
  ],
  planets:[
    {name:'Gliese 667 Cb', type:'Super-Earth exoplanet', parent:0, color:'#b59a80', dark:'#6e5847', feature:'rocky', orbit:175, r:6, au:0.05, yrs:0.019, spin:1.5, tilt:0.3,
     dia:'≈ 15,000 km (est.)', period:'7 days', day:'Tidally locked?', moons:'Unknown', temp:'Hot (est.)',
     desc:'A hot super-Earth close to the red dwarf C.'},
    {name:'Gliese 667 Cc', type:'Super-Earth exoplanet · habitable zone', parent:0, color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:245, r:8, au:0.12, yrs:0.075, spin:1.4, tilt:0.35,
     dia:'≈ 16,500 km (est.)', period:'28 days', day:'Unknown', moons:'Unknown', temp:'≈ −27 °C eq.',
     desc:'⭐ One of the first strong habitable-zone super-Earth candidates — a rocky world 22 ly away under a red sun, with two more suns in its sky.'},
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
  id:'ross128', name:'Ross 128', ly:11.0, dir:[0.65,0.5], habitable:'Ross 128 b',
  tagline:'Quiet red dwarf · nearby temperate super-Earth',
  desc:'One of the closest quiet red dwarfs — and home to Ross 128 b, a temperate rocky world only 11 light-years from Earth. Its calm behaviour makes it a prime target in the search for atmospheres.',
  stars:[
    {name:'Ross 128', type:'M4 V · red dwarf', color:'#ff7555', glow:'#e64522', size:20, dia:'≈ 280,000 km', temp:'3,190 °C', orbitR:0, psec:0, phase:0,
     desc:'A low-activity red dwarf without the violent flares of Proxima — a calm ember 11 ly away.'}
  ],
  planets:[
    {name:'Ross 128 b', type:'Rocky super-Earth · habitable zone', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:265, r:6, au:0.05, yrs:0.027, spin:1.4, tilt:0.35,
     dia:'≥ 13,400 km (est.)', period:'9.9 days', day:'Tidally locked?', moons:'Unknown', temp:'≈ −21 °C eq.',
     desc:'⭐ A temperate rocky super-Earth orbiting a quiet red dwarf — one of the best nearby candidates for future atmospheric studies.'},
  ]
},
{
  id:'teegarden', name:"Teegarden's Star", ly:12.5, dir:[-0.45,0.9], habitable:'Teegarden b',
  tagline:'Ultra-cool dwarf · two temperate candidates',
  desc:'A dim, ancient red dwarf just 12.5 ly away with two Earth-mass planets — both candidates for the habitable zone, found by the CARMENES survey in 2019.',
  stars:[
    {name:"Teegarden's Star", type:'M7 V · ultra-cool dwarf', color:'#ff8560', glow:'#e85a2e', size:18, dia:'≈ 190,000 km', temp:'2,650 °C', orbitR:0, psec:0, phase:0,
     desc:'Barely wider than Jupiter — a cool, stable dwarf that has been burning quietly for billions of years.'}
  ],
  planets:[
    {name:'Teegarden b', type:'Rocky exoplanet · habitable-zone candidate', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:235, r:6, au:0.025, yrs:0.011, spin:1.5, tilt:0.3,
     dia:'≈ Earth-size (est.)', period:'4.9 days', day:'Tidally locked?', moons:'Unknown', temp:'≈ 137 °C? — model-dependent',
     desc:'A tiny signal corresponding to an Earth-mass world in the inner edge of the habitable zone; its true temperature depends on clouds and atmosphere.'},
    {name:'Teegarden c', type:'Rocky exoplanet · habitable-zone candidate', color:'#8fb8c9', dark:'#476b7a', feature:'ice', orbit:355, r:6, au:0.044, yrs:0.020, spin:1.4, tilt:0.35,
     dia:'≈ Earth-size (est.)', period:'11.4 days', day:'Unknown', moons:'Unknown', temp:'Cold (est.)',
     desc:'The outer of the pair — closer to the snow line and a promising target for transit searches.'},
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
  id:'luyten', name:"Luyten's Star", ly:12.4, dir:[0.45,0.72], habitable:'Luyten b',
  tagline:'Nearby red dwarf · super-Earth in the habitable zone',
  desc:'One of the Sun’s closest neighbours at 12.4 ly, orbited by the temperate super-Earth Luyten b and a cooler outer planet — a prime target for nearby-life searches.',
  stars:[
    {name:"Luyten's Star", type:'M3.5 V · red dwarf', color:'#ff7a52', glow:'#e64f26', size:20, dia:'≈ 290,000 km', temp:'3,150 °C', orbitR:0, psec:0, phase:0,
     desc:'A quiet, metal-rich red dwarf in Canis Minor, just 12.4 ly away and known to host at least two planets.'}
  ],
  planets:[
    {name:'Luyten b', type:'Super-Earth · habitable zone', color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:260, r:6.5, au:0.091, yrs:0.053, spin:1.4, tilt:0.35,
     dia:'≥ 2.9× Earth (est.)', period:'18.6 days', day:'Unknown', moons:'Unknown', temp:'≈ −48 °C eq. (warmer with air)',
     desc:'⭐ One of the closest temperate super-Earths known — a rocky world receiving about 1.1 times Earth’s sunlight, with a good chance of liquid water.'},
    {name:'Luyten c', type:'Super-Earth · cold outer world', color:'#8fb8c9', dark:'#476b7a', feature:'ice', orbit:390, r:7, au:0.71, yrs:1.7, spin:1.2, tilt:0.4,
     dia:'≥ 2.3× Earth (est.)', period:'≈ 1.7 years', day:'Unknown', moons:'Unknown', temp:'≈ −150 °C eq.',
     desc:'A cold giant super-Earth on a wide orbit — likely frozen, but a useful anchor for the system’s architecture.'},
    {name:'Luyten d', type:'Candidate super-Earth', color:'#a8b89a', dark:'#5f7052', feature:'rocky', orbit:200, r:5, au:0.04, yrs:0.013, spin:1.6, tilt:0.25,
     dia:'Candidate signal', period:'≈ 5 days (candidate)', day:'Tidally locked?', moons:'Unknown', temp:'Hot (est.)',
     desc:'A tentative inner signal that may be a small rocky planet or stellar noise.'},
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
  id:'gliese876', name:'Gliese 876', ly:15.3, dir:[0.2,-0.42], habitable:'Gliese 876 d',
  tagline:'Red dwarf · four planets locked in resonance',
  desc:'A nearby red dwarf orbited by four planets — two giants and two rocky worlds — whose orbits are locked in a delicate gravitational resonance described as a “Gandalf’s garden” of worlds.',
  stars:[
    {name:'Gliese 876', type:'M4 V · red dwarf', color:'#ff7555', glow:'#e64522', size:20, dia:'≈ 290,000 km', temp:'3,160 °C', orbitR:0, psec:0, phase:0,
     desc:'A low-mass red dwarf 15 light-years away, small enough that even close-in planets are easy to detect by wobble.'}
  ],
  planets:[
    {name:'Gliese 876 d', type:'Rocky super-Earth', color:'#c9a189', dark:'#7a5a48', feature:'lava', orbit:175, r:6, au:0.021, yrs:0.0053, spin:1.8, tilt:0.15,
     dia:'≈ 2.2× Earth (est.)', period:'1.94 days', day:'Tidally locked', moons:'Unknown', temp:'≈ 200 °C (est.)',
     desc:'A hot rocky super-Earth — the innermost of the four, seething under its star’s red glare.'},
    {name:'Gliese 876 c', type:'Gas giant · resonant giant', color:'#d8b48a', dark:'#8a6a45', feature:'jupiter', orbit:260, r:17, au:0.13, yrs:0.083, spin:2.2, tilt:0.12, bands:true,
     dia:'≈ 0.7× Jupiter', period:'30.1 days', day:'Unknown', moons:'Possible', temp:'Warm',
     desc:'A giant locked in a 2:1 resonance with outer giant b — the two swap gravitational energy like dancers.'},
    {name:'Gliese 876 b', type:'Gas giant', color:'#c9a189', dark:'#7a5a48', feature:'jupiter', orbit:410, r:19, au:0.21, yrs:0.167, spin:2.0, tilt:0.15, bands:true,
     dia:'≈ 2.3× Jupiter', period:'61.1 days', day:'Unknown', moons:'Many possible', temp:'Cool',
     desc:'The first planet found in this system (1998) and the most massive — a warm Jupiter shepherding the inner worlds.'},
    {name:'Gliese 876 e', type:'Gas giant · outer resonant giant', color:'#a8c8dd', dark:'#5d7088', feature:'jupiter', orbit:560, r:16, au:0.33, yrs:0.34, spin:2.0, tilt:0.2, bands:true,
     dia:'≈ 1.2× Jupiter', period:'124 days', day:'Unknown', moons:'Possible', temp:'Cold',
     desc:'The outermost giant, locked in a 4:2:1 resonance with c and b — a clockwork planetary system.'},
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
}
,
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
}

,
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
  });

  sys.planets.forEach((p,i)=>{
    p.kind='planet'; p.systemId=sys.id; p.index=i;
    if(p.parent===undefined) p.parent = 0;
    p.periodSec = Math.min(1600, Math.max(8, 9 + 36*Math.pow(p.yrs,0.62)));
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
    // pixels-per-AU scale for reporting ship distances in AU
    p.pxPerAu = p.orbit/Math.max(p.au,0.001);
  });

  if(sys.belt){
    sys.asteroids=[];
    const holder={s:_hashSeed(sys.id+'belt')};
    for(let i=0;i<sys.belt[2];i++){
      const r = sys.belt[0] + _rand(holder)*(sys.belt[1]-sys.belt[0]);
      sys.asteroids.push({r, a:_rand(holder)*Math.PI*2, s:0.7+_rand(holder)*1.9,
        y:(_rand(holder)-0.5)*8, shade:0.45+_rand(holder)*0.55});
    }
  }
});
