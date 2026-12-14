/* ============================================================
   data.js — Stellar catalogue: 18 star systems, their stars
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
  id:'alpha', name:'Alpha Centauri', ly:4.37, dir:[0.6,0.8], habitable:'Proxima b',
  tagline:'Triple star · nearest neighbours · 4 worlds',
  desc:'Our nearest stellar neighbours: two Sun-like stars (A & B) orbiting each other, plus little red Proxima far away — which has a real habitable-zone planet.',
  stars:[
    {name:'Alpha Centauri A', type:'G2 V · Sun-like', color:'#ffd27a', glow:'#ffbe55', size:42, dia:'1.22 million km', temp:'5,790 °C', orbitR:38, psec:75, phase:0.4,
     desc:'A near-twin of our Sun, slightly larger and brighter, in a centuries-long dance with its sister star.'},
    {name:'Alpha Centauri B', type:'K1 V · orange dwarf', color:'#ffab5e', glow:'#ff8c3b', size:34, dia:'1.02 million km', temp:'5,260 °C', orbitR:38, psec:75, phase:0.4+Math.PI,
     desc:'The smaller, warmer-orange sister star. From its planets you would see a brilliant twin sun.'},
    {name:'Proxima Centauri', type:'M5.5 V · red dwarf', color:'#ff6a4d', glow:'#e63f22', size:20, dia:'196,000 km', temp:'3,042 °C', orbitR:660, psec:950, phase:2.2,
     desc:'The closest star to the Sun (4.25 ly) — a flare-star red dwarf with at least three planets, including one in the habitable zone.'}
  ],
  planets:[
    {name:'Proxima d', type:'Rocky exoplanet · around Proxima', parent:2, color:'#c9a189', dark:'#7a5a48', feature:'rocky', orbit:95, r:4, au:0.029, yrs:0.014, spin:1.6, tilt:0.3,
     dia:'≈ 8,700 km (est.)', period:'5.1 days', day:'Unknown', moons:'Unknown', temp:'≈ −173 °C eq.',
     desc:'One of the smallest exoplanets ever found — a pebble-world whipping around its red dwarf every five days.'},
    {name:'Proxima b', type:'Rocky exoplanet · habitable zone', parent:2, color:'#7fb069', dark:'#3c5a37', feature:'earthlike', orbit:152, r:6, au:0.0485, yrs:0.0308, spin:1.4, tilt:0.35,
     dia:'≥ 12,100 km (est.)', period:'11.2 days', day:'Unknown (maybe tidally locked)', moons:'Unknown', temp:'≈ −18 °C eq.',
     desc:'⭐ A real potentially-habitable Earth-mass planet in the temperate zone of our closest stellar neighbour. Breakthrough Starshot aims probes here!'},
    {name:'Proxima c', type:'Candidate exoplanet · around Proxima', parent:2, color:'#9db8d9', dark:'#4c6a8f', feature:'ice', orbit:235, r:6.5, au:1.48, yrs:5.5, spin:1.2, tilt:0.5,
     dia:'≈ 2.5× Earth mass (min.)', period:'5.5 years', day:'Unknown', moons:'Unknown', temp:'≈ −234 °C eq.',
     desc:'A candidate super-Earth reported in 2020 — still debated. A cold Neptune-like world on a wide orbit around the red dwarf.'},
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
  desc:'A Sun-like star 1,400+ ly away with a rocky planet just 5% farther from its sun than Earth is from ours.',
  stars:[
    {name:'Kepler-452', type:'G2 V · Sun-like', color:'#ffd27a', glow:'#ffbe55', size:44, dia:'≈ 1,540,000 km', temp:'5,757 °C', orbitR:0, psec:0, phase:0,
     desc:'An older, slightly larger twin of the Sun (6 billion years old) — our star’s future, seen in a mirror.'}
  ],
  planets:[
    {name:'Kepler-452b', type:'Rocky exoplanet · “Earth’s cousin”', color:'#85b8a0', dark:'#426654', feature:'earthlike', orbit:360, r:9, au:1.046, yrs:1.05, spin:1.4, tilt:0.4,
     dia:'≈ 20,700 km (est., ~60% wider)', period:'385 days', day:'Unknown', moons:'Unknown', temp:'≈ −8 °C eq.',
     desc:'⭐ Nicknamed Earth’s cousin: a rocky world in the temperate zone of a near-twin sun, where a year is 385 days. 1,400+ ly away — the longest warp jump on the chart!'},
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
