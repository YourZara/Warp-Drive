# ✦ Stellar Voyage 3D — Warp-Drive Universe Simulator

A flyable **3D** universe: **100 star systems** (232 worlds) plus **40 major
galactic sites** (117 features) — **349 worlds/features total**: nebulae,
planetary nebulae, star clusters, pulsars, **three black holes** (Sagittarius
A\*, a rogue stellar-mass hole and M87\*) and **ten spiral/dwarf/interacting
galaxies** — all
in a 3D browser game piloting the warp-drive starship **SSV Aurora**. Built as
a proper multi-file project — plain HTML/CSS/JS, no build step, no
dependencies, works offline by just opening `index.html` (classic scripts +
stylesheet, so `file://` works).

```
Warp-Drive/
├── index.html        ← page shell + panels + galaxy-map / help / settings / hangar modals
├── css/
│   └── style.css     ← all styling (HUD, galaxy views, travel bar…)
└── js/
    ├── data.js       ← catalogue: 100 star systems, stars & planets (real data)
    ├── state.js      ← game state, 3D maths, body positions, persistence,
    │                   save export/import, charting helpers
    ├── sites.js      ← 40 major sites: Sgr A*, Rogue Black Hole, Orion, Eagle,
    │                   Carina, Lagoon, Ring, Helix, Cat's Eye, Dumbbell, Veil,
    │                   Butterfly, Eskimo, Southern Ring, Ghost of Jupiter,
    │                   Little Dumbbell, Boomerang, California, Bubble, North
    │                   America, Horsehead, Rosette, Tycho's Supernova Remnant,
    │                   Pleiades, Hyades, Omega Centauri, 47 Tucanae, Crab, Vela &
    │                   Cassiopeia A pulsars, Andromeda, Triangulum, Whirlpool,
    │                   Sombrero, Pinwheel, LMC, SMC, Cigar, Antennae, M87
    ├── ships.js      ← 6 playable low-poly ship hulls (hangar / L to cycle)
    ├── audio.js      ← procedural warp hum + discovery chimes (optional)
    ├── render3d.js   ← perspective 3D engine: lit planets, rings, ship mesh,
    │                   accretion disk, nebula gas, cluster fields, pulsar beams,
    │                   galaxy fields, planetary nebulae, lava worlds
    ├── input.js      ← keyboard flight, orbital camera, click-select
    ├── ui.js         ← HUD, inspector, mission log, galaxy maps, minimap,
    │                   discovery logbook, achievements
    └── main.js       ← game loop, flight physics, autopilot, interstellar warp
```

> Classic scripts share one global scope, so **load order matters** (it matches
> the order above): `sites.js` uses `TAU` from `state.js` and the seeded helpers
> `_hashSeed` / `_rand` / `DEG` from `data.js`. `ships.js` must load before
> `render3d.js`, `ui.js`, and `main.js`.

## ▶ Open it

Double-click `index.html`, or from a terminal in this folder:

```bash
xdg-open index.html
```

## 🌌 The 100 star systems

| System | Distance | Highlights |
|---|---|---|
| **Sol** (Solar System) | home | 8 planets, asteroid belt, Earth's Moon |
| **Proxima Centauri** | 4.25 ly | Closest star; Proxima b in the habitable zone, Alpha suns far away |
| **Alpha Centauri** | 4.37 ly | Binary suns A+B with Proxima as distant companion; candidate temperate Ab |
| **Barnard's Star** | 5.96 ly | One of the oldest stars; tiny rocky Barnard b |
| **Wolf 359** | 7.9 ly | Faint red dwarf with candidate planets |
| **Lalande 21185** | 8.3 ly | Two confirmed super-Earths |
| **Sirius** | 8.6 ly | Brightest star + white-dwarf companion; debris belt charted |
| **Epsilon Eridani** | 10.5 ly | Young Sun-like star, candidate giant + dusty debris disk |
| **Lacaille 9352** | 10.7 ly | Nearest red dwarf with four rocky super-Earths incl. habitable-zone d |
| **Ross 128** | 11.0 ly | Quiet red dwarf; temperate rocky super-Earth Ross 128 b |
| **Epsilon Indi** | 11.9 ly | Nearby orange dwarf with brown-dwarf pair & directly imaged super-Jupiter ε Indi Ab |
| **Tau Ceti** | 11.9 ly | Sun-like neighbour; temperate super-Earths e & f |
| **Luyten's Star** | 12.4 ly | Nearby red dwarf; habitable-zone super-Earth Luyten b & hot Earth Luyten c |
| **Teegarden's Star** | 12.5 ly | Ultra-cool dwarf with three Earth-size worlds incl. 2024 discovery d |
| **Kapteyn's Star** | 12.8 ly | Ancient halo subdwarf; disputed habitable-zone candidates b & c |
| **Wolf 1061** | 13.8 ly | Red dwarf with three super-Earths; outer d near habitable zone |
| **Gliese 876** | 15.2 ly | Four planets incl. two gas giants locked in a 2:1 resonance |
| **LTT 1445** | 22.4 ly | Triple red dwarf with two nearby rocky super-Earths |
| **Gliese 581** | 20.5 ly | Famous disputed habitable-zone candidate Gliese 581 g |
| **HD 219134** | 21.3 ly | Compact family of four super-Earths incl. a lava world |
| **Gliese 667** | 23.6 ly | Triple star system; habitable-zone super-Earth candidate Cc |
| **61 Virginis** | 27.8 ly | Sun-like neighbour with a hot super-Earth and two Neptunes |
| **Gliese 436** | 31.9 ly | Red dwarf with the first hot Neptune, trailing a hydrogen tail |
| **Vega** | 25.0 ly | Archetypal debris disk around a blazing blue-white standard star |
| **Fomalhaut** | 25.1 ly | Young star with a razor-sharp debris ring + disputed dust-cloud “planet” |
| **GJ 357** | 31 ly | Red dwarf with two hot super-Earths and habitable-zone candidate d |
| **Pollux** | 33.8 ly | Orange giant hosting the giant planet Thestias (Pollux b) |
| **L 98-59** | 34.6 ly | Four small planets incl. a possible water-world candidate d |
| **Gliese 12** | 40 ly | Quiet red dwarf with temperate Earth-size world Gliese 12 b |
| **GJ 9827** | 97 ly | Three packed sub-Neptunes incl. possible water-world d |
| **Gamma Cephei** | 45 ly | Binary star with eccentric giant Tadmor (γ Cephei Ab) |
| **Gliese 687** | 14.8 ly | Nearby red dwarf with close-in Neptune-mass world |
| **Gliese 832** | 16.2 ly | Red dwarf with cold giant b & habitable-zone candidate c |
| **Tau Boötis** | 51 ly | Bright star hosting the hot Jupiter Tau Boötis b |
| **Rho Coronae Borealis** | 56.3 ly | Sun-like star with a temperate 40-day gas giant |
| **16 Cygni** | 69 ly | Solar-twin binary with wildly eccentric planet 16 Cygni Bb |
| **Gliese 674** | 14.8 ly | Red dwarf with a warm Neptune-mass world in a 4.7-day orbit |
| **LHS 3844** | 48.6 ly | Ultra-short-period lava world racing around its star in 11 hours |
| **TRAPPIST-1** | 39.5 ly | 7 Earth-size planets, 3 in the habitable zone |
| **LHS 475** | 40.7 ly | Red dwarf hosting LHS 475 b, JWST’s first rocky exoplanet |
| **55 Cancri** | 41 ly | Binary system with five planets incl. lava super-Earth 55 Cnc e |
| **HD 40307** | 42 ly | Six super-Earths in a compact chain; HD 40307 g at habitable zone edge |
| **Upsilon Andromedae** | 44 ly | First known multi-planet system around a Sun-like star |
| **GJ 1214** | 48 ly | Steamy “water-world” sub-Neptune GJ 1214 b |
| **GJ 1132** | 41 ly | Earth-size Venus-like world GJ 1132 b around a tiny red dwarf |
| **LHS 1140** | 49 ly | Heavyweight habitable-zone super-Earth b |
| **51 Pegasi** | 50.9 ly | 51 Pegasi b — the original hot Jupiter that launched exoplanet science |
| **Beta Pictoris** | 63.4 ly | Young star with edge-on debris disk and two imaged/wobble giants |
| **HD 189733** | 64.5 ly | Blue hot Jupiter with 8,700 km/h winds and possible glass rain |
| **51 Eridani** | 96 ly | Young Sun-like star with directly imaged giant 51 Eri b & debris disk |
| **TOI 700** | 101 ly | Quiet dwarf, 4 planets incl. temperate TOI 700 d |
| **HD 110067** | 105 ly | Six sub-Neptunes locked in an unbroken resonant chain |
| **Kepler-444** | 116 ly | 11-billion-year-old star with five tiny sub-Earth rocky planets |
| **K2-18** | 124 ly | Sub-Neptune with water vapour — possible ocean world |
| **HR 8799** | 129 ly | Four directly-imaged young giant planets |
| **HD 209458** | 157 ly | Osiris — first transiting exoplanet, with a comet-like escaping tail |
| **HD 80606** | 190 ly | Giant planet on a wildly eccentric orbit — 1,000 °C temperature swings |
| **WASP-107** | 212 ly | Cotton-candy super-puff with methane & CO₂ skies + outer giant |
| **HD 149026** | 249 ly | Hot Saturn Smertrios with a colossal heavy-element core |
| **HD 17156** | 255 ly | Eccentric hot Jupiter with extreme seasonal swings |
| **WASP-43** | 283 ly | Closest hot Jupiter Astrolábos with supersonic winds |
| **KELT-11** | 323 ly | Ultra-puffy giant KELT-11 b — less dense than cork |
| **K2-229** | 335 ly | Iron-rich Mercury-like world b & warm super-Earth c |
| **Kepler-37** | 210 ly | Kepler-37b, the Moon-sized smallest known exoplanet, plus c & d |
| **Kepler-138** | 218 ly | Vibrant red dwarf with a possible water-world pair c & d |
| **Kepler-16** | 245 ly | Binary stars + circumbinary planet — the real Tatooine 🌅🌅 |
| **Kepler-1649** | 301 ly | Earth-sized habitable-zone world Kepler-1649c rediscovered in old data |
| **PDS 70** | 370 ly | Baby star with two still-forming protoplanets carving a disk |
| **Kepler-78** | 406 ly | Lava world Kepler-78 b racing around its star in 8.5 hours |
| **CoRoT-7** | 489 ly | First rocky exoplanet found by CoRoT — a blazing lava world |
| **Kepler-10** | 560 ly | Ancient solar twin; first confirmed Kepler rocky planet Kepler-10b |
| **Kepler-186** | 582 ly | Kepler-186f, first Earth-size habitable-zone world |
| **Kepler-22** | 640 ly | First confirmed habitable-zone planet around a Sun-like star |
| **KELT-9** | 670 ly | Hottest known exoplanet KELT-9 b, a 4,000 °C metal-cloud inferno |
| **WASP-76** | 634 ly | Iron-rain inferno WASP-76 b with molten metal falling from the sky |
| **TrES-2** | 702 ly | Darkest known exoplanet, reflecting less than 1% of starlight |
| **Kepler-438** | 640 ly | Earth-size habitable-zone world orbiting a superflaring red dwarf |
| **WASP-121** | 858 ly | Ultra-hot Jupiter Tylos with iron rain and vaporised metal clouds |
| **Kepler-20** | 950 ly | Sun-like star with five planets incl. first Earth-sized exoplanets |
| **Kepler-62** | 1,200 ly | Five planets with two habitable-zone ocean-world candidates e & f |
| **TOI-1338** | 1,301 ly | TESS circumbinary pair: super-puff b & Saturn-mass c around two suns |
| **WASP-17** | 1,324 ly | Retrograde super-puff gas giant orbiting the wrong way |
| **Kepler-453** | 1,444 ly | Habitable-zone Neptune-size planet circling two suns |
| **Kepler-442** | 1,206 ly | One of the most Earth-like habitable-zone super-Earths known |
| **WASP-12** | 1,400 ly | Ultra-hot Jupiter being torn apart by its star |
| **Kepler-36** | 1,530 ly | Rocky super-Earth and puffy mini-Neptune on neighbouring orbits |
| **Kepler-452** | 1,790 ly | Sol's twin star; rocky "Earth's cousin" Kepler-452b |
| **Kepler-1520** | 1,983 ly | Disintegrating planet trailing a comet-like dust tail |
| **Kepler-11** | 2,150 ly | Six planets packed inside Venus's orbit |
| **Kepler-9** | 2,049 ly | First confirmed multi-transiting system: two giants & super-Earth d |
| **PSR B1257+12** | 2,300 ly | Millisecond pulsar Lich with Draugr, Poltergeist & Phobetor — the first exoplanets ever found |
| **Kepler-69** | 2,390 ly | Sun-like star with warm sub-Neptune & habitable-zone candidate c |
| **PSR B1620-26** | 12,400 ly | Globular cluster M4 pulsar + white dwarf hosting ancient Methuselah |
| **OGLE-2005-BLG-390L** | 21,500 ly | Microlensed cold super-Earth near the galactic bulge |
| **Kepler-90** | 2,790 ly | Eight planets — an exoplanet mirror of our Solar System |
| **Kepler-47** | 3,340 ly | Two suns with three circumbinary planets |
| **Kepler-1647** | 3,700 ly | Binary suns + habitable-zone circumbinary gas giant |
| **Kepler-413** | 2,764 ly | Wobbling circumbinary Neptune whose transits come and go |
| **Kepler-8** | 3,333 ly | Bloated hot Jupiter from Kepler's first discovery wave |
| **PSR J1719-1438** | 3,914 ly | Millisecond pulsar with a diamond planet in a 2.17-hour orbit |

## ★ Major galactic sites

| Site | Distance | What you'll find |
|---|---|---|
| **Rogue Black Hole** | 152 ly | Unbound stellar-mass hole drifting in the dark, feeding on stray gas |
| **Hyades Cluster** | 153 ly | Nearest open cluster — the Bull's face, with giant planet host Ain |
| **California Nebula** (NGC 1499) | 1,000 ly | Red glowing hydrogen cloud in Perseus lit by blue giant Xi Persei |
| **Pleiades** (M45) | 444 ly | Open cluster of blue giants wrapped in reflection nebulae |
| **Helix Nebula** | 655 ly | The “Eye of God” planetary nebula with cometary knots |
| **Vela Pulsar** | 800 ly | Young pulsar spinning 11×/sec inside its supernova remnant |
| **Orion Nebula** (M42) | 1,344 ly | Trapezium stars, glowing gas, a protoplanetary disk being born |
| **Southern Ring Nebula** (NGC 3132) | 2,000 ly | JWST-layered petal shells around a white dwarf & companion |
| **Little Dumbbell Nebula** (M76) | 2,500 ly | Bipolar lobes & bright central ring in Perseus |
| **Dumbbell Nebula** (M27) | 1,360 ly | First planetary nebula discovered — hourglass lobes & turquoise outer halo |
| **Horsehead Nebula** | 1,375 ly | Barnard 33 dark cloud silhouetted against glowing IC 434, with Flame Nebula |
| **North America Nebula** | 2,200 ly | Glowing continent of ionised hydrogen, Cygnus Wall & Pelican Nebula |
| **Veil Nebula** | 2,400 ly | Cygnus Loop supernova shockwave: Eastern & Western Veil, Pickering's Triangle |
| **Ring Nebula** (M57) | 2,570 ly | Dying sun's smoke ring around a blistering white dwarf |
| **Ghost of Jupiter** (NGC 3242) | 4,800 ly | The Eye Nebula: bluish bubble, red halo & fast polar jets |
| **Boomerang Nebula** | 5,000 ly | Coldest known natural place (~1 K) — bipolar cosmic boomerang |
| **Eskimo Nebula** (NGC 2392) | 2,870 ly | A cosmic face with cometary knots enclosed by an orange hood |
| **Cat's Eye Nebula** (NGC 6543) | 3,300 ly | Hypnotic concentric shells, inner bubble & bipolar jets from a dying sun |
| **Butterfly Nebula** (NGC 6302) | 3,800 ly | Fiery bipolar wings and dark dust waist around a scorching white dwarf |
| **Lagoon Nebula** (M8) | 4,100 ly | Giant star-forming lagoon split by a dark dust lane |
| **Rosette Nebula** | 5,000 ly | Circular cosmic rose hollowed out by the young NGC 2244 cluster |
| **Crab Nebula** (M1) | 6,500 ly | A pulsar spinning 30×/sec, beaming light through supernova filaments |
| **Eagle Nebula** (M16) | 7,000 ly | The Pillars of Creation — towers of gas birthing stars |
| **Carina Nebula** | 8,500 ly | Massive stellar nursery with Eta Carinae & the Homunculus Nebula |
| **Tycho's Supernova Remnant** | 8,000 ly | Shock shell & forged ejecta knots from the supernova Tycho saw in 1572 |
| **Bubble Nebula** (NGC 7635) | 11,000 ly | Stellar-wind bubble blown by massive star BD+60 2522 |
| **Cassiopeia A** | 11,000 ly | Youngest known Milky Way supernova remnant with ejecta jets & neutron star |
| **47 Tucanae** | 14,700 ly | Dense globular cluster with ancient stars & blue stragglers |
| **Omega Centauri** | 17,400 ly | Globular cluster: ~10 million ancient stars in a golden swarm |
| **Sagittarius A*** | 26,000 ly | The Milky Way's supermassive black hole, accretion disk & orbiting S-stars |
| **Large Magellanic Cloud** | 163,000 ly | Dwarf satellite galaxy with the Tarantula Nebula & N44 superbubble |
| **Small Magellanic Cloud** | 200,000 ly | Irregular dwarf companion with the SMC Bar, Wing & NGC 346 nursery |
| **Cigar Galaxy** (M82) | 12M ly | Edge-on starburst galaxy with a colossal bipolar superwind & M81 companion |
| **Antennae Galaxies** | 45M ly | Two colliding spirals with tidal tails and blazing starburst knots |
| **Andromeda Galaxy** (M31) | 2.5M ly | Nearest giant spiral galaxy with M32 & M110 satellites |
| **Triangulum Galaxy** (M33) | 2.7M ly | Flocculent spiral with giant star-forming complex NGC 604 |
| **Pinwheel Galaxy** (M101) | 21M ly | Face-on grand-design spiral with starburst knots & NGC 5474 companion |
| **Whirlpool Galaxy** (M51) | 23M ly | Grand-design spiral arms interlocked with NGC 5195 |
| **Sombrero Galaxy** (M104) | 29M ly | Edge-on spiral with brilliant bulge, dark dust ring & huge globular halo |
| **M87 (Virgo A)** | 53M ly | Giant elliptical galaxy with first imaged black hole & relativistic jet |

## 🗺 Two galaxy-map views (press **M**)

- **⌖ Local systems** — every destination plotted by true distance (log
  scale) around you; ★ diamonds are major sites.
- **🌀 Galaxy structure** — the Milky Way itself: spiral arms (Sagittarius,
  Perseus, Scutum–Centaurus, Norma), central bulge, Sol's position in the
  Orion Spur, major sites at their galactic locations, and a magnified inset
  of the local systems around the Sun.

Pick any marker and **warp there** through the interstellar tunnel — or fly
there yourself, for real: every other destination is a tiny point of light
in its main star's colour in your sky (with a small edge tick when it's
behind you). **No teleporting** — line up your warp drive with a coloured
point, hold **SHIFT**, and keep heading at it: travel time is set by the
destination's distance and your actual speed, the point swells into a
corona-bright star as the gap closes, and you drop out of warp at arrival
behind a flash. Marker **names are off by default** to keep the sky
uncluttered — toggle them in ⚙ Settings (the
destination you're warping toward is always labelled). 349 worlds/features
in total to fly to, scan and discover — progress is saved in your browser
automatically, and your last visited destination is restored when you return. Releasing **SHIFT** during manual warp **holds** your progress
(remaining distance never increases); only actively flying away from the
target slowly bleeds it.

Open the **🗂 Discovery Logbook (B)** for a searchable codex of all 349
worlds, with progress stats, discovered/undiscovered/charted filters,
one-click warp/inspect actions and **25 achievements**. Progress, ship
customisation and settings can be backed up or moved to another browser with
**Export/Import save** in ⚙ Settings. The galaxy map also has a **🎲 Surprise
me** random-destination button, and fully charted systems get a green ring on
both map views.

> ♾ **Max warp is yours to set** — in ⚙ **Settings** (top-left HUD) pick
> **WF 10 / 100 / 1,000 / 10,000** or type any custom maximum up to 100,000.
> The drive spools to exactly that cap (linear up to 9.9, exponential above,
> with a log-scale gauge); speed, acceleration, FOV stretch and star-streaks
> all scale with it, and distant manual-warp journeys genuinely take less
> time at higher warp. Default remains the classic 9.9.

## 🚀 Flying in 3D

| Control | Action |
|---|---|
| **Drag mouse** | Orbit the 3D camera around your ship / selected body |
| **Mouse wheel** | Zoom camera |
| **W / S** | Fly forward (where you look) / reverse |
| **A / D** | Strafe left / right |
| **E / Q** | Climb / dive out of the orbital plane |
| **Hold SHIFT** | 🌀 Warp drive → spools to your max warp (default 9.9; change in ⚙ Settings) (FOV stretches, stars streak, warp bubble) |
| **SPACE** | Brake |
| **F** | Autopilot to the selected planet (hold SHIFT to warp there) |
| **C** / **V** / **O** | Camera: ship ↔ body · cycle views · system overview |
| **M** | Galaxy map / interstellar warp |
| **B** | Discovery Logbook / Galactic Codex |
| **L** | Quick-cycle ship hulls (customise in the 🚀 Hangar) |
| Click a star or planet | Inspect it — real data + live distance from your ship |

Touch: drag to orbit the camera, use the on-screen **WARP** button, and the
panel buttons.

## ✨ What's real 3D here

- Perspective-projected 3D world: planets orbit in inclined orbital planes,
  binary stars genuinely orbit their barycentre, Saturn's/Uranus's rings are
  true 3D circle bands with front/back occlusion, and your ship is a low-poly
  3D mesh lit by its nearest star — pick from a **fleet of 6 detailed hulls**
  in the 🚀 **Hangar** (BC-304 Odyssey, SSV Pathfinder, a Gou'ld Ha'tak, a
  Federation cruiser, an Orville-type crescent ship, and the silver
  Replicator warship) — each with glowing strips, lit windows, blinking nav
  lights and RCS thruster puffs when you manoeuvre. In the hangar you can
  also repaint the hull, change the engine-glow colour, rename your ship
  (it shows in the inspector), and toggle lights/trail — all persisted.
  Press **L** in flight to quick-cycle hulls.
- Debris belts (Sol, Epsilon Eridani, Vega, Fomalhaut, Beta Pictoris,
  51 Eridani) render as hundreds of drifting rocky/icy shards.
- Planets are shaded spheres lit from their own star, with rotating surface
  features (Earth continents/clouds, Jupiter's bands & Great Red Spot,
  cratered Mercury/Mars, Venusian swirls, Neptune's dark spot…).
- Major sites get custom 3D scenery: additive nebula gas clouds, 950-star
  globular cluster fields, rotating pulsar lighthouse beams (also on the
  PSR B1257+12, PSR B1620-26 and PSR J1719-1438 pulsar systems), 1,500-particle
  tilted spiral galaxies (Andromeda, Triangulum, Whirlpool, Pinwheel,
  Sombrero, LMC, SMC, Cigar, Antennae), a smooth golden elliptical swarm for
  M87 (with black-hole disk & jets), and ring-shaped planetary-nebula shells
  (Ring, Helix, Cat's Eye, Dumbbell, Butterfly, Eskimo, Southern Ring,
  Ghost of Jupiter, Little Dumbbell).
- Lava worlds (55 Cnc e, WASP-12b, Kepler-90i and others) have glowing magma
  pools and shadowed crust plates; gas giants show bands and storms, ice
  giants get subtle storms, and terrestrial worlds have cratered/rocky
  surfaces.
- **Black holes** (Sagittarius A\*, the rogue hole and M87\*) are modelled with real
  relativistic flavour: an 850-particle accretion disk with an ISCO inner
  edge, temperature colours, Doppler beaming (the approaching side burns
  blue-white, the receding side dims red), lensed far-side halo arcs over
  the shadow, polar jets, gravitational lensing that bends the background
  starfield (plus an Einstein ring), ship gravity, capture/spaghettification
  inside the horizon, and gravitational time dilation that slows orbital
  motion (and your mission clock) as you approach.
- 2,200-star sky shell with a Milky Way band, warp star-streaks in-system,
  and a star-tunnel sequence for interstellar jumps.
- Orbital time controls (pause / 1× / 6× / 20×), live minimap, optional
  procedural engine audio, and PNG screenshots.
- **Resource-friendly by design**: an adaptive quality governor watches your
  frame rate and thins scenery particles/glows (and caps pixel ratio) when a
  device struggles, recovering full quality when it can; audio pauses when
  the tab is hidden. On phones/tablets you'll get a friendly "best on a
  laptop" warning first — the game is built for keyboard & mouse.
- **Uncluttered by design**: the HUD shows only essentials. Everything else —
  max warp, destination labels, sound, quality mode, data reset — lives in
  the ⚙ **Settings** menu. Details are one click away, never in your face.

*Sizes/distances inside each system are compressed so every destination is a
playable stage; interstellar distances are true (log scale), directions
schematic. Planet facts are real; candidates are labelled.*

## ✅ Validation

Run the zero-dependency checks locally:

```bash
for f in js/*.js; do node --check "$f"; done
node --test
```

`tests/validate.test.mjs` checks catalogue integrity (100 systems / 232
worlds + 40 sites / 117 features, unique world keys, habitable worlds, planet
fields, site scenery generation), ship mesh indices, HTML/JS ID consistency,
paused binary stars, manual-warp remaining-distance math, system charting
helpers, save validation/clamping round-trip, local loader sanitisation,
unknown-system fallback, resume and visited-destination persistence.
