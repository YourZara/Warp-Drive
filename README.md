# ✦ Stellar Voyage 3D — Warp-Drive Universe Simulator

A flyable **3D** universe: **162 star systems** (391 worlds) plus **72 major
galactic sites** (213 features) — **604 worlds/features total**: nebulae,
planetary nebulae, star clusters, pulsars, **four black holes** (Sagittarius
A\*, a rogue stellar-mass hole, M87\* and Centaurus A\*) and **twenty-one
spiral, ring, dwarf and interacting galaxies** — all
in a 3D browser game piloting the warp-drive starship **SSV Aurora**. Built as
a proper multi-file project — plain HTML/CSS/JS, no build step, no
dependencies, works offline by just opening `index.html` (classic scripts +
stylesheet, so `file://` works).

```
Warp-Drive/
├── index.html        ← page shell + panels + galaxy-map / help / settings / hangar modals
├── css/
│   ├── style.css     ← responsive flight deck and design system
│   └── panels.css    ← dialog components
└── js/
    ├── catalog.js    ← astronomical positions (load before data.js)
    ├── data.js       ← catalogue: 162 star systems, stars & planets (real data)
    ├── state.js      ← game state, 3D maths, body positions, persistence,
    │                   save export/import, charting helpers
    ├── sites.js      ← 72 major sites: Sgr A*, Rogue Black Hole, Cen A*, Orion, Eagle,
    │                   Carina, Lagoon, Ring, Helix, Cat's Eye, Dumbbell, Veil,
    │                   Butterfly, Eskimo, Southern Ring, Ghost of Jupiter,
    │                   Little Dumbbell, Boomerang, California, Bubble, North
    │                   America, Horsehead, Rosette, Tycho's Supernova Remnant,
    │                   Pleiades, Hyades, Omega Centauri, 47 Tucanae, Crab, Vela &
    │                   Cassiopeia A pulsars, Andromeda, Triangulum, Whirlpool,
    │                   Sombrero, Pinwheel, LMC, SMC, Cigar, Antennae, M87,
    │                   Bode's, Sculptor, Black Eye, Hoag's, Cartwheel, Trifid,
    │                   Omega/Swan, Flame, Iris, Pelican, Wizard, M13, Double
    │                   Cluster, Geminga, Messier 22, PSR B1919+21,
    │                   Cocoon, Pacman, Monkey Head, Seagull, M83, M94,
    │                   Needle Galaxy, M74, Thor's Helmet, Running Chicken,
    │                   M78, Messier 4, Cat's Paw, M15, NGC 1300
    ├── ships.js      ← 12 playable 3D ship hulls (hangar / L to cycle)
    ├── audio.js      ← procedural warp hum + discovery chimes (optional)
    ├── visuals.js    ← seeded planet/star imaging, deep-sky entities and hangar previews
    ├── render3d.js   ← perspective 3D engine: lit planets, rings, ship mesh,
    │                   accretion disk, nebula gas, cluster fields, pulsar beams,
    │                   galaxy fields, planetary nebulae, lava worlds
    ├── input.js      ← keyboard flight, orbital camera, click-select
    ├── ui.js         ← HUD, inspector, mission log, galaxy maps, minimap,
    │                   discovery logbook, achievements
    ├── main.js       ← game loop, flight physics, autopilot, interstellar warp
    └── flightdeck.js ← panel controls, destination search, bookmarks, photo mode
```

> Classic scripts share one global scope, so **load order matters** (it matches
> the order above): `sites.js` uses `TAU` from `state.js` and the seeded helpers
> `_hashSeed` / `_rand` / `DEG` from `data.js`. `ships.js` must load before
> `visuals.js`, `render3d.js`, `ui.js`, and `main.js`.


## Final edition — flight deck

The `final` branch introduces a new responsive flight deck rather than replacing
the tested catalogue and physics from `main`. It runs offline with no external
dependencies, and retains the existing save keys.

- Responsive atlas, telemetry, target inspector and orbital radar; all four
  panels are accessible from the mobile dock.
- Search the galaxy map by destination, planet or object type. Filter systems,
  deep-sky sites, bookmarks and unvisited destinations. Bookmarks are stored
  locally in the browser.
- Press **P** (or choose **Photo**) to remove the interface, map markers,
  reticles and orbit lines. Save a clean PNG and return to flight.
- **Mobile cockpit:** a single compact header and a five-tab bottom dock.
  Joystick, Warp and Brake are the only permanent flight controls; tap Tools
  for ascend/descend, autopilot and camera. The warp selector stays in reach,
  including during plotted jumps. Touch Atlas, Target, Radar or Status to
  open a single scrollable bottom sheet; Flight closes it. Menu opens the
  hangar, codex, settings, photo mode and help. Fewer duplicate controls,
  safe-area spacing and a dedicated landscape layout preserve the view.
- True analog joystick with a deadzone, independent pointer ownership,
  brake priority, and reset on orientation change/blur/panel open.
  Pinch the scene for camera zoom or the radar for radar range; these gestures
  are independent. Mobile rendering skips the hidden radar and uses a lower
  pixel-density cap to save battery and improve responsiveness.
- Corrected astronomical-catalogue load order, AU-scaled ship, ring, moon,
  scan, radar and site visualization sizes, bounded warp arrival and actual
  origin-to-destination progress. Visual body/ship scales remain exaggerated
  for visibility, and deep-sky scenery is artistic.
- **Flight controls v2:** the cockpit factor selector (or **[ / ]**) sets
  WF 1.2 / 2 / 4 / 6 / 9.9 immediately, with custom factors in Settings.
  Local mode limits propulsion near stellar/planetary surfaces. Plot a route
  in the galaxy map for adaptive slipstream and an estimated arrival time;
  the default factor makes even distant galaxies reachable in roughly a
  minute. DEEP enables manual heading-based interstellar flight.
- Orbital radar's +/- buttons, slider and wheel change its range independently
  of the camera. At wide range it shows the system; zoom in to center on your
  ship. Click a contact to inspect it. Auto resets the range.
- Twelve hulls including six original detailed models: Horizon LX, Kestrel R-7,
  Atlas T-90, Peregrine S-4, Sanctuary H-12 and Nomad EX. Hangar cards preview
  the actual 3D mesh; metallic lighting, seams, engines and navigation lights
  enhance both existing and new hulls.
- Seeded procedural surface textures, directional terminators, atmospheric
  glow, gas-giant bands, stellar granulation/prominences, ring structure,
  lensed black-hole disks and distinct galaxy/nebula/cluster/disk entities.
  These are scientific-looking artistic interpretations, not photographic
  measurements (especially for exoplanets and deep-sky features).

### Validation

Run `node --test` and `for f in js/*.js; do node --check "$f"; done`.
The additional flight-deck suite boots every script in HTML load order, exercises
search/bookmarks and mobile/photo initialization, renders all 234 destinations
against a Canvas API test harness, and checks warp arrival, scale, local safety,
adaptive slipstream, independent radar zoom, ship meshes and cached surface generation.
The harness is not a visual browser test.

## ▶ Open it

Double-click `index.html`, or from a terminal in this folder:

```bash
xdg-open index.html
```

## 🌌 The 162 star systems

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
| **GJ 887** | 10.7 ly | Four planets, two super-Earths near the habitable zone |
| **Ross 128** | 11.0 ly | Quiet red dwarf; temperate rocky super-Earth Ross 128 b |
| **GJ 15 A** | 11.6 ly | Nearest M-dwarf with a cold super-Earth and a candidate second planet |
| **Epsilon Indi** | 11.9 ly | Nearby orange dwarf with brown-dwarf pair & directly imaged super-Jupiter ε Indi Ab |
| **Tau Ceti** | 11.9 ly | Sun-like neighbour; temperate super-Earths e & f |
| **GJ 1061** | 12 ly | Three rocky planets around a dim red dwarf |
| **YZ Ceti** | 12.1 ly | Flaring red dwarf with three tiny rocky planets |
| **Luyten's Star** | 12.4 ly | Nearby red dwarf; habitable-zone super-Earth Luyten b & hot Earth Luyten c |
| **Teegarden's Star** | 12.5 ly | Ultra-cool dwarf with three Earth-size worlds incl. 2024 discovery d |
| **Kapteyn's Star** | 12.8 ly | Ancient halo subdwarf; disputed habitable-zone candidates b & c |
| **Wolf 1061** | 13.8 ly | Red dwarf with three super-Earths; outer d near habitable zone |
| **Gliese 687** | 14.8 ly | Nearby red dwarf with close-in Neptune-mass world |
| **Gliese 674** | 14.8 ly | Red dwarf with a warm Neptune-mass world in a 4.7-day orbit |
| **Gliese 876** | 15.2 ly | Four planets incl. two gas giants locked in a 2:1 resonance |
| **GJ 1002** | 15.8 ly | Nearby red dwarf with two temperate rocky planets |
| **Gliese 832** | 16.2 ly | Red dwarf with cold giant b & habitable-zone candidate c |
| **GJ 3323** | 17.5 ly | Quiet red dwarf with two rocky planets |
| **HD 20794 (82 Eridani)** | 19.6 ly | Bright Sun-like star with three super-Earths, one temperate |
| **Gliese 581** | 20.5 ly | Famous disputed habitable-zone candidate Gliese 581 g |
| **GJ 625** | 21.1 ly | Red dwarf with a rocky super-Earth in the habitable zone |
| **HD 219134** | 21.3 ly | Compact family of four super-Earths incl. a lava world |
| **LTT 1445** | 22.4 ly | Triple red dwarf with two nearby rocky super-Earths |
| **Gliese 667** | 23.6 ly | Triple star system; habitable-zone super-Earth candidate Cc |
| **GJ 514** | 24.8 ly | Nearby red dwarf with a temperate super-Earth |
| **Vega** | 25.0 ly | Archetypal debris disk around a blazing blue-white standard star |
| **Fomalhaut** | 25.1 ly | Young star with a razor-sharp debris ring + disputed dust-cloud “planet” |
| **GJ 486** | 26.3 ly | Hot rocky super-Earth with a detected atmosphere |
| **61 Virginis** | 27.8 ly | Sun-like neighbour with a hot super-Earth and two Neptunes |
| **HD 192310** | 28.7 ly | Orange dwarf with two Neptune-mass planets |
| **GJ 367** | 30.7 ly | Iron-rich planet with a 7.7-hour year |
| **GJ 357** | 31 ly | Red dwarf with two hot super-Earths and habitable-zone candidate d |
| **AU Microscopii** | 31.7 ly | Young red dwarf with a debris disk and four newborn planets |
| **Gliese 436** | 31.9 ly | Red dwarf with the first hot Neptune, trailing a hydrogen tail |
| **HD 260655** | 32.6 ly | Two hot rocky super-Earths around a nearby M-dwarf |
| **Pollux** | 33.8 ly | Orange giant hosting the giant planet Thestias (Pollux b) |
| **L 98-59** | 34.6 ly | Four small planets incl. a possible water-world candidate d |
| **Ross 508** | 36.6 ly | Red dwarf with a habitable-zone super-Earth |
| **GJ 414 A** | 38.8 ly | Warm sub-Neptune and a giant on a two-year orbit |
| **TRAPPIST-1** | 39.5 ly | 7 Earth-size planets, 3 in the habitable zone |
| **Gliese 12** | 40 ly | Quiet red dwarf with temperate Earth-size world Gliese 12 b |
| **LHS 475** | 40.7 ly | Red dwarf hosting LHS 475 b, JWST’s first rocky exoplanet |
| **55 Cancri** | 41 ly | Binary system with five planets incl. lava super-Earth 55 Cnc e |
| **GJ 1132** | 41 ly | Earth-size Venus-like world GJ 1132 b around a tiny red dwarf |
| **HD 69830** | 41 ly | Debris-belt system with three Neptune-mass planets |
| **HD 40307** | 42 ly | Six super-Earths in a compact chain; HD 40307 g at habitable zone edge |
| **Upsilon Andromedae** | 44 ly | First known multi-planet system around a Sun-like star |
| **Gamma Cephei** | 45 ly | Binary star with eccentric giant Tadmor (γ Cephei Ab) |
| **47 Ursae Majoris** | 45 ly | Sun-like star with three long-period giant planets |
| **GJ 1214** | 48 ly | Steamy “water-world” sub-Neptune GJ 1214 b |
| **LHS 3844** | 48.6 ly | Ultra-short-period lava world racing around its star in 11 hours |
| **LHS 1140** | 49 ly | Heavyweight habitable-zone super-Earth b |
| **51 Pegasi** | 50.9 ly | 51 Pegasi b — the original hot Jupiter that launched exoplanet science |
| **Mu Arae** | 50.9 ly | Four planets, including two giants in a near 2:1 resonance |
| **Tau Boötis** | 51 ly | Bright star hosting the hot Jupiter Tau Boötis b |
| **GJ 676 A** | 52.3 ly | Red dwarf with four planets, including two giants |
| **Rho Coronae Borealis** | 56.3 ly | Sun-like star with a temperate 40-day gas giant |
| **70 Virginis** | 58.4 ly | One of the first exoplanet giants ever discovered (1996) |
| **14 Herculis** | 58.5 ly | Two giant planets on wide, decades-long orbits |
| **GJ 3998** | 59.2 ly | Red dwarf hosting three super-Earths |
| **pi Mensae** | 59.6 ly | Temperate super-Earth and a wildly eccentric giant |
| **Beta Pictoris** | 63.4 ly | Young star with edge-on debris disk and two imaged/wobble giants |
| **HD 189733** | 64.5 ly | Blue hot Jupiter with 8,700 km/h winds and possible glass rain |
| **LHS 1678** | 64.8 ly | Three tiny planets, two of them Earth-size |
| **HD 217107** | 65.4 ly | Hot Jupiter plus a distant eccentric giant |
| **GJ 3293** | 65.9 ly | Four planets around a quiet red dwarf |
| **16 Cygni** | 69 ly | Solar-twin binary with wildly eccentric planet 16 Cygni Bb |
| **LTT 3780** | 71.7 ly | Hot super-Earth and a warm sub-Neptune |
| **TOI-270** | 73.3 ly | Compact chain of two sub-Neptunes and a rocky world |
| **51 Eridani** | 96 ly | Young Sun-like star with directly imaged giant 51 Eri b & debris disk |
| **GJ 9827** | 97 ly | Three packed sub-Neptunes incl. possible water-world d |
| **TOI-1452** | 99.5 ly | Temperate super-Earth that may be a global ocean |
| **TOI 700** | 101 ly | Quiet dwarf, 4 planets incl. temperate TOI 700 d |
| **HD 37124** | 103.3 ly | Three giant planets on widely spaced, nearly circular orbits |
| **HD 110067** | 105 ly | Six sub-Neptunes locked in an unbroken resonant chain |
| **Kepler-444** | 116 ly | 11-billion-year-old star with five tiny sub-Earth rocky planets |
| **HAT-P-11** | 123.2 ly | Tilted hot Neptune and a distant massive giant |
| **K2-18** | 124 ly | Sub-Neptune with water vapour — possible ocean world |
| **HD 10180** | 127.1 ly | Six-planet system in a near-resonant chain |
| **HD 28185** | 128.4 ly | Giant planet in the habitable zone and a distant companion |
| **HR 8799** | 129 ly | Four directly-imaged young giant planets |
| **K2-3** | 143.7 ly | Three planets, two at the habitable-zone edge |
| **HD 209458** | 157 ly | Osiris — first transiting exoplanet, with a comet-like escaping tail |
| **WASP-69** | 162.9 ly | Hot Jupiter trailing a comet-like helium tail |
| **HD 191939** | 174.8 ly | Six planets including a resonant trio and two giants |
| **HD 80606** | 190 ly | Giant planet on a wildly eccentric orbit — 1,000 °C temperature swings |
| **TOI-178** | 204.5 ly | Six planets locked in a near-perfect resonant chain |
| **Kepler-37** | 210 ly | Kepler-37b, the Moon-sized smallest known exoplanet, plus c & d |
| **WASP-107** | 212 ly | Cotton-candy super-puff with methane & CO₂ skies + outer giant |
| **K2-72** | 216.7 ly | Four small planets, one in the habitable zone |
| **Kepler-138** | 218 ly | Vibrant red dwarf with a possible water-world pair c & d |
| **K2-155** | 237.4 ly | Three Neptunes, the outermost potentially temperate |
| **Kepler-16** | 245 ly | Binary stars + circumbinary planet — the real Tatooine 🌅🌅 |
| **HD 149026** | 249 ly | Hot Saturn Smertrios with a colossal heavy-element core |
| **HD 17156** | 255 ly | Eccentric hot Jupiter with extreme seasonal swings |
| **WASP-43** | 283 ly | Closest hot Jupiter Astrolábos with supersonic winds |
| **Kepler-1649** | 301 ly | Earth-sized habitable-zone world Kepler-1649c rediscovered in old data |
| **KELT-11** | 323 ly | Ultra-puffy giant KELT-11 b — less dense than cork |
| **WASP-189** | 325.3 ly | Ultra-hot Jupiter around a fast-spinning A-type star |
| **K2-229** | 335 ly | Iron-rich Mercury-like world b & warm super-Earth c |
| **PDS 70** | 370 ly | Baby star with two still-forming protoplanets carving a disk |
| **WASP-33** | 397.7 ly | Ultra-hot Jupiter orbiting backwards around a pulsating star |
| **WASP-18** | 402.7 ly | Hot Jupiter on a 0.94-day orbit, spiralling inward |
| **Kepler-78** | 406 ly | Lava world Kepler-78 b racing around its star in 8.5 hours |
| **KELT-20** | 445 ly | Ultra-hot Jupiter around a hot A-type star |
| **K2-33** | 454.2 ly | Newborn planet only about 10 million years old |
| **CoRoT-7** | 489 ly | First rocky exoplanet found by CoRoT — a blazing lava world |
| **HAT-P-1** | 518.5 ly | Wine-cork-density hot Jupiter in a double-star system |
| **Kepler-296** | 544.7 ly | Five planets around a binary, two in the habitable zone |
| **Kepler-10** | 560 ly | Ancient solar twin; first confirmed Kepler rocky planet Kepler-10b |
| **Kepler-186** | 582 ly | Kepler-186f, first Earth-size habitable-zone world |
| **WASP-76** | 634 ly | Iron-rain inferno WASP-76 b with molten metal falling from the sky |
| **Kepler-22** | 640 ly | First confirmed habitable-zone planet around a Sun-like star |
| **Kepler-438** | 640 ly | Earth-size habitable-zone world orbiting a superflaring red dwarf |
| **K2-138** | 660.7 ly | Six sub-Neptunes in a near-resonant chain |
| **KELT-9** | 670 ly | Hottest known exoplanet KELT-9 b, a 4,000 °C metal-cloud inferno |
| **CoRoT-2** | 695.6 ly | Hot Jupiter blasted by an X-ray-bright, spotted star |
| **WASP-39** | 697.9 ly | Inflated hot Saturn with water and photochemical sulphur |
| **TrES-2** | 702 ly | Darkest known exoplanet, reflecting less than 1% of starlight |
| **WASP-121** | 858 ly | Ultra-hot Jupiter Tylos with iron rain and vaporised metal clouds |
| **WASP-19** | 875.2 ly | Ultra-hot Jupiter with an 18.9-hour year |
| **KELT-1** | 875.5 ly | Planet-like brown dwarf 27 times Jupiter's mass |
| **Kepler-20** | 950 ly | Sun-like star with five planets incl. first Earth-sized exoplanets |
| **HAT-P-70** | 1,079 ly | Ultra-hot Jupiter around a rapidly rotating star |
| **Kepler-1544** | 1,092.9 ly | Habitable-zone super-Earth on a 169-day orbit |
| **HAT-P-7** | 1,112 ly | Retrograde hot Jupiter with a glowing iron dayside |
| **Kepler-62** | 1,200 ly | Five planets with two habitable-zone ocean-world candidates e & f |
| **Kepler-80** | 1,205 ly | Six planets in a three-body resonance chain |
| **Kepler-442** | 1,206 ly | One of the most Earth-like habitable-zone super-Earths known |
| **TOI-1338** | 1,301 ly | TESS circumbinary pair: super-puff b & Saturn-mass c around two suns |
| **WASP-17** | 1,324 ly | Retrograde super-puff gas giant orbiting the wrong way |
| **WASP-12** | 1,400 ly | Ultra-hot Jupiter being torn apart by its star |
| **Kepler-453** | 1,444 ly | Habitable-zone Neptune-size planet circling two suns |
| **Kepler-36** | 1,530 ly | Rocky super-Earth and puffy mini-Neptune on neighbouring orbits |
| **TrES-4** | 1,682.9 ly | One of the puffiest planets known — less dense than cork |
| **Kepler-107** | 1,715.6 ly | Four scorched planets, one denser than Mercury |
| **Kepler-452** | 1,790 ly | Sol's twin star; rocky "Earth's cousin" Kepler-452b |
| **Kepler-1520** | 1,983 ly | Disintegrating planet trailing a comet-like dust tail |
| **Kepler-9** | 2,049 ly | First confirmed multi-transiting system: two giants & super-Earth d |
| **Kepler-11** | 2,150 ly | Six planets packed inside Venus's orbit |
| **PSR B1257+12** | 2,300 ly | Millisecond pulsar Lich with Draugr, Poltergeist & Phobetor — the first exoplanets ever found |
| **Kepler-69** | 2,390 ly | Sun-like star with warm sub-Neptune & habitable-zone candidate c |
| **Kepler-51** | 2,556.5 ly | Three super-puffs with the density of styrofoam |
| **Kepler-413** | 2,764 ly | Wobbling circumbinary Neptune whose transits come and go |
| **Kepler-90** | 2,790 ly | Eight planets — an exoplanet mirror of our Solar System |
| **Kepler-79** | 3,329.1 ly | Four sub-Neptunes in a resonant chain |
| **Kepler-8** | 3,333 ly | Bloated hot Jupiter from Kepler's first discovery wave |
| **Kepler-47** | 3,340 ly | Two suns with three circumbinary planets |
| **Kepler-1647** | 3,700 ly | Binary suns + habitable-zone circumbinary gas giant |
| **PSR J1719-1438** | 3,914 ly | Millisecond pulsar with a diamond planet in a 2.17-hour orbit |
| **Kepler-223** | 6,066 ly | Four planets locked in a 3:2:4:6 orbital resonance |
| **Kepler-1625** | 7,535 ly | Gas giant with a famous candidate exomoon |
| **PSR B1620-26** | 12,400 ly | Globular cluster M4 pulsar + white dwarf hosting ancient Methuselah |
| **OGLE-2005-BLG-390L** | 21,500 ly | Microlensed cold super-Earth near the galactic bulge |

## ★ Major galactic sites

| Site | Distance | What you'll find |
|---|---|---|
| **Rogue Black Hole** | 152 ly | Unbound stellar-mass hole drifting in the dark, feeding on stray gas |
| **Hyades Cluster** | 153 ly | Nearest open cluster — the Bull's face, with giant planet host Ain |
| **Pleiades** (M45) | 444 ly | Open cluster of blue giants wrapped in reflection nebulae |
| **Helix Nebula** | 655 ly | The “Eye of God” planetary nebula with cometary knots |
| **Vela Pulsar** | 800 ly | Young pulsar spinning 11×/sec inside its supernova remnant |
| **Geminga Pulsar** | 815 ly | Nearby neutron star with a bow shock and gamma-ray trail |
| **California Nebula** (NGC 1499) | 1,000 ly | Red glowing hydrogen cloud in Perseus lit by blue giant Xi Persei |
| **Iris Nebula (NGC 7023)** | 1,300 ly | Blue reflection nebula lit from inside by a young star |
| **Orion Nebula** (M42) | 1,344 ly | Trapezium stars, glowing gas, a protoplanetary disk being born |
| **Dumbbell Nebula** (M27) | 1,360 ly | First planetary nebula discovered — hourglass lobes & turquoise outer halo |
| **Horsehead Nebula** | 1,375 ly | Barnard 33 dark cloud silhouetted against glowing IC 434, with Flame Nebula |
| **Flame Nebula (NGC 2024)** | 1,400 ly | Orange emission cloud beside the blue supergiant Alnitak |
| **Messier 78 (NGC 2068)** | 1,600 ly | Brightest reflection nebula — blue starlit dust in Orion |
| **Pelican Nebula (IC 5070)** | 1,800 ly | Pelican-shaped cloud beside the North America Nebula |
| **Southern Ring Nebula** (NGC 3132) | 2,000 ly | JWST-layered petal shells around a white dwarf & companion |
| **North America Nebula** | 2,200 ly | Glowing continent of ionised hydrogen, Cygnus Wall & Pelican Nebula |
| **PSR B1919+21** | 2,283 ly | The first pulsar ever discovered, pulsing every 1.34 s |
| **Veil Nebula** | 2,400 ly | Cygnus Loop supernova shockwave: Eastern & Western Veil, Pickering's Triangle |
| **Little Dumbbell Nebula** (M76) | 2,500 ly | Bipolar lobes & bright central ring in Perseus |
| **Ring Nebula** (M57) | 2,570 ly | Dying sun's smoke ring around a blistering white dwarf |
| **Eskimo Nebula** (NGC 2392) | 2,870 ly | A cosmic face with cometary knots enclosed by an orange hood |
| **Cat's Eye Nebula** (NGC 6543) | 3,300 ly | Hypnotic concentric shells, inner bubble & bipolar jets from a dying sun |
| **Seagull Nebula (IC 2177)** | 3,650 ly | Vast nebula shaped like a flying seagull |
| **Butterfly Nebula** (NGC 6302) | 3,800 ly | Fiery bipolar wings and dark dust waist around a scorching white dwarf |
| **Cocoon Nebula (IC 5146)** | 4,000 ly | Glowing cocoon around the newborn cluster Collinder 470 |
| **Lagoon Nebula** (M8) | 4,100 ly | Giant star-forming lagoon split by a dark dust lane |
| **Trifid Nebula (M20)** | 4,100 ly | Three-lobed nursery: emission, reflection and dark dust |
| **Ghost of Jupiter** (NGC 3242) | 4,800 ly | The Eye Nebula: bluish bubble, red halo & fast polar jets |
| **Boomerang Nebula** | 5,000 ly | Coldest known natural place (~1 K) — bipolar cosmic boomerang |
| **Rosette Nebula** | 5,000 ly | Circular cosmic rose hollowed out by the young NGC 2244 cluster |
| **Omega Nebula (M17)** | 5,500 ly | The Swan Nebula — a brilliant bar of star-forming gas |
| **Cat's Paw Nebula (NGC 6334)** | 5,500 ly | Giant nursery with hundreds of embedded protostars |
| **Monkey Head Nebula (NGC 2174)** | 6,400 ly | Monkey-faced cloud with pillars and proplyds |
| **Crab Nebula** (M1) | 6,500 ly | A pulsar spinning 30×/sec, beaming light through supernova filaments |
| **Running Chicken Nebula (IC 2944)** | 6,500 ly | Star-forming complex with Thackeray's dark globules |
| **Eagle Nebula** (M16) | 7,000 ly | The Pillars of Creation — towers of gas birthing stars |
| **Wizard Nebula (NGC 7380)** | 7,200 ly | Wizard-shaped cloud wrapped around young cluster NGC 7380 |
| **Messier 4** | 7,200 ly | Nearby globular with white dwarfs and a pulsar planet |
| **Double Cluster** | 7,500 ly | Twin young clusters h and χ Persei in Perseus |
| **Tycho's Supernova Remnant** | 8,000 ly | Shock shell & forged ejecta knots from the supernova Tycho saw in 1572 |
| **Carina Nebula** | 8,500 ly | Massive stellar nursery with Eta Carinae & the Homunculus Nebula |
| **Pacman Nebula (NGC 281)** | 9,200 ly | H II region carved into a Pac-Man silhouette |
| **Messier 22** | 10,600 ly | One of the nearest globulars: 80,000 ancient suns |
| **Bubble Nebula** (NGC 7635) | 11,000 ly | Stellar-wind bubble blown by massive star BD+60 2522 |
| **Cassiopeia A** | 11,000 ly | Youngest known Milky Way supernova remnant with ejecta jets & neutron star |
| **Thor's Helmet (NGC 2359)** | 12,000 ly | Wolf-Rayet bubble shaped like a Viking helmet |
| **47 Tucanae** | 14,700 ly | Dense globular cluster with ancient stars & blue stragglers |
| **Omega Centauri** | 17,400 ly | Globular cluster: ~10 million ancient stars in a golden swarm |
| **Hercules Cluster (M13)** | 22,200 ly | 300,000 ancient suns — the north's finest globular cluster |
| **Sagittarius A*** | 26,000 ly | The Milky Way's supermassive black hole, accretion disk & orbiting S-stars |
| **Messier 15** | 33,600 ly | Collapsed-core globular with the planetary nebula Pease 1 |
| **Large Magellanic Cloud** | 163,000 ly | Dwarf satellite galaxy with the Tarantula Nebula & N44 superbubble |
| **Small Magellanic Cloud** | 200,000 ly | Irregular dwarf companion with the SMC Bar, Wing & NGC 346 nursery |
| **Andromeda Galaxy** (M31) | 2.5M ly | Nearest giant spiral galaxy with M32 & M110 satellites |
| **Triangulum Galaxy** (M33) | 2.7M ly | Flocculent spiral with giant star-forming complex NGC 604 |
| **Sculptor Galaxy (NGC 253)** | 11M ly | Dusty starburst spiral forming stars at a furious rate |
| **Cigar Galaxy** (M82) | 12M ly | Edge-on starburst galaxy with a colossal bipolar superwind & M81 companion |
| **Bode's Galaxy (M81)** | 12M ly | Grand-design spiral, the brighter twin of the M81 group |
| **Centaurus A (NGC 5128)** | 13M ly | Nearest active galaxy: dust lane, black hole and jet |
| **Southern Pinwheel Galaxy (M83)** | 15M ly | Barred spiral with six recorded supernovae |
| **Crocodile Eye Galaxy (M94)** | 16M ly | Brilliant inner ring bursting with new stars |
| **Black Eye Galaxy (M64)** | 17M ly | Dark dust band over a core with counter-rotating disks |
| **Pinwheel Galaxy** (M101) | 21M ly | Face-on grand-design spiral with starburst knots & NGC 5474 companion |
| **Whirlpool Galaxy** (M51) | 23M ly | Grand-design spiral arms interlocked with NGC 5195 |
| **Sombrero Galaxy** (M104) | 29M ly | Edge-on spiral with brilliant bulge, dark dust ring & huge globular halo |
| **Phantom Galaxy (M74)** | 32M ly | Perfect face-on grand-design spiral |
| **Needle Galaxy (NGC 4565)** | 40M ly | Edge-on spiral split by a dark dust lane |
| **Antennae Galaxies** | 45M ly | Two colliding spirals with tidal tails and blazing starburst knots |
| **M87 (Virgo A)** | 53M ly | Giant elliptical galaxy with first imaged black hole & relativistic jet |
| **NGC 1300** | 61M ly | Majestic barred spiral with a spiral inside its bar |
| **Cartwheel Galaxy** | 500M ly | Bullseye ring forged by a head-on galactic collision |
| **Hoag's Object** | 600M ly | Near-perfect blue ring of young stars around an old core |

## 🗺 Two galaxy-map views (press **M**)

- **⌖ Local systems** — every destination plotted by true distance (log
  scale) around you; ★ diamonds are major sites.
- **🌀 Galaxy structure** — the Milky Way itself: spiral arms (Sagittarius,
  Perseus, Scutum–Centaurus, Norma), central bulge, Sol's position in the
  Orion Spur, major sites at their galactic locations, and a magnified inset
  of the local systems around the Sun.

Pick any marker and **warp there** through the interstellar tunnel — or fly
there yourself: switch LOCAL to DEEP and aim at a coloured destination
marker in the sky. Hold **SHIFT**, and keep heading at it: position is
integrated continuously along the route, using fictional adaptive slipstream
speed to keep even million-light-year journeys playable, the point swells into a
corona-bright star as the gap closes, and you drop out of warp at arrival
behind a flash. Marker **names are off by default** to keep the sky
uncluttered — toggle them in ⚙ Settings (the
destination you're warping toward is always labelled). 604 worlds/features
in total to fly to, scan and discover — progress is saved in your browser
automatically, and your last visited destination is restored when you return. Releasing **SHIFT** during manual warp **holds** your progress
(remaining distance never increases); steering away pauses the route.
LOCAL or Abort cancels the manual route.

Open the **🗂 Discovery Logbook (B)** for a searchable codex of all 604
worlds — nearest destination first — with progress stats,
discovered/undiscovered/charted filters, a **🎯 Nearest undiscovered** jump
button, one-click warp/inspect actions and **30 achievements**. Progress, ship
customisation and settings can be backed up or moved to another browser with
**Export/Import save** in ⚙ Settings. The galaxy map also has a **🎲 Surprise
me** random-destination button, and fully charted systems get a green ring on
both map views.

> ♾ **Max warp is yours to set** — in ⚙ **Settings** (top-left HUD) pick
> **WF 10 / 100 / 1,000 / 10,000** or type any custom maximum up to 100,000.
> The target factor controls the spool, while local flight has a proximity
> limiter and deep-space travel uses a route-dependent fictional slipstream
> speed. The flight deck selector gives fast access to five everyday factors.
> Default remains 9.9; custom values can shorten route transit further.

## 🚀 Flying in 3D

| Control | Action |
|---|---|
| **Drag mouse** | Orbit the 3D camera around your ship / selected body |
| **Mouse wheel** | Zoom camera |
| **W / S** | Fly forward (where you look) / reverse |
| **A / D** | Strafe left / right |
| **E / Q** | Climb / dive out of the orbital plane |
| **Hold SHIFT** | 🌀 Warp drive → spools to the selected factor, with local proximity limiter |
| **[ / ]** | Decrease / increase warp factor preset |
| Radar + / − / slider / scroll | Change orbital radar range independently of camera |
| **SPACE** | Brake |
| **F** | Autopilot to the selected planet (hold SHIFT to warp there) |
| **C** / **V** / **O** | Camera: ship ↔ body · cycle views · system overview |
| **M** | Galaxy map / interstellar warp |
| **B** | Discovery Logbook / Galactic Codex |
| **L** | Quick-cycle ship hulls (customise in the 🚀 Hangar) |
| Click a star or planet | Inspect it — real data + live distance from your ship |

Touch: drag to orbit the camera and pinch to zoom. Use the left joystick,
hold **Warp** or **Brake**, adjust the factor with the quick selector, and
open **Tools** for extra maneuvers. Open one sheet from the bottom dock;
**Flight** returns to the cockpit. The Menu offers Hangar, Settings, Codex,
Photo and Help.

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
  51 Eridani, Sirius, HD 69830) render as hundreds of drifting rocky/icy shards.
- Planets are shaded spheres lit from their own star, with rotating surface
  features (Earth continents/clouds, Jupiter's bands & Great Red Spot,
  cratered Mercury/Mars, Venusian swirls, Neptune's dark spot…).
- Major sites get custom 3D scenery: additive nebula gas clouds, 950-star
  globular cluster fields, rotating pulsar lighthouse beams (also on the
  PSR B1257+12, PSR B1620-26, PSR J1719-1438 and Geminga pulsar systems),
  1,500-particle tilted spiral galaxies (Andromeda, Triangulum, Whirlpool,
  Pinwheel, Sombrero, LMC, SMC, Cigar, Antennae, Bode's, Black Eye, Sculptor,
  M83, M94, M74, NGC 1300),
  ring galaxies with an old core and a bright young-star ring (Hoag's Object,
  Cartwheel — plus radial spokes), a smooth golden elliptical swarm for M87
  and a dust-lane elliptical for Centaurus A (both with black-hole disk &
  jets), dark silhouetted dust lanes for Bode's, Sculptor, Black Eye and
  Centaurus A, and ring-shaped planetary-nebula shells
  (Ring, Helix, Cat's Eye, Dumbbell, Butterfly, Eskimo, Southern Ring,
  Ghost of Jupiter, Little Dumbbell).
- Lava worlds (55 Cnc e, WASP-12b, Kepler-90i and others) have glowing magma
  pools and shadowed crust plates; gas giants show bands and storms, ice
  giants get subtle storms, and terrestrial worlds have cratered/rocky
  surfaces.
- **Black holes** (Sagittarius A\*, the rogue hole, M87\* and Centaurus A\*) are modelled with real
  relativistic flavour: an 850-particle accretion disk with an ISCO inner
  edge, temperature colours, Doppler beaming (the approaching side burns
  blue-white, the receding side dims red), lensed far-side halo arcs over
  the shadow, polar jets, gravitational lensing that bends the background
  starfield (plus an Einstein ring), ship gravity, capture/spaghettification
  inside the horizon, and gravitational time dilation that slows orbital
  motion (and your mission clock) as you approach.
- Layered star sky shell with a Milky Way band, warp star-streaks in-system,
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

`tests/validate.test.mjs` checks catalogue integrity (162 systems / 391
worlds + 72 sites / 213 features, unique world keys, habitable worlds, planet
fields, ring galaxies, dust lanes, belts and site scenery generation), ship mesh indices, HTML/JS ID consistency,
paused binary stars, manual-warp remaining-distance math, system charting
helpers, save validation/clamping round-trip, local loader sanitisation,
unknown-system fallback, resume and visited-destination persistence.

## Installable PWA edition (`pwa` branch)

The PWA packages the complete game, catalogue, ships, UI and launcher icons
in a versioned service-worker cache. No account, server-side simulation or
internet connection is needed after the initial offline download.

1. Serve this branch over **HTTPS** (or `http://localhost` for development).
2. Open the game online; in **Settings → Install & offline**, wait for
   **Offline ready**. On mobile, open **Menu → Install & offline**.
3. Choose **Install Warp Drive** when offered. Otherwise use the browser's
   installation menu; on iOS, use Safari's Share → Add to Home Screen.
4. Launch the app from the home screen, including with airplane mode enabled.

Installation is optional: the browser version can also work offline once
its cache is ready. Opening `index.html` directly still plays the game,
but cannot register the service worker. Browser storage limits or clearing
site data may remove offline files and saves; keep backups with
Settings → Export save.

The app checks for new versions online; a downloaded update is applied
only when you select **Apply update & reload**. Existing save keys are
preserved. Offline cache versions are isolated by deployment URL and old
versions are removed after successful activation.

### Development

No build tools or dependencies are required. For a local PWA test, run
`python -m http.server 8080` from the project root and open
`http://localhost:8080/`. After editing any shipped file, run:

```sh
node scripts/generate-precache.mjs
node --test
```

Commit the generated `sw-precache.js` with the changes. The generator
hashes the worker and every local page, script, stylesheet and launcher
icon. The installer validates asset integrity before accepting a release.
Automated tests exercise the offline lifecycle; for release verification,
also install on a real Android/iOS browser, enable airplane mode, relaunch,
then reconnect and test an update.

## Android edition (`android` branch)

The Android app uses Capacitor 7 with the existing flight engine and all
24 verified game resources bundled into the APK. It launches **offline on
the very first run**. The app uses its own local WebView storage (separate
from the PWA), immersive fullscreen, both portrait and landscape layouts,
safe-area margins, system-respecting touch haptics, and Android's document
picker for game-save JSON and PNG exports.

### Install the preview

Download the APK from an Android APK workflow artifact (extract its ZIP)
or a preview release. Open the APK on Android 6.0+ (API 23+) with an updated
Android System WebView. If Android asks, permit installation from the app
you used to open the file. This preview is debug-signed for sideloading,
not a Play Store release. Future builds must use the same signing
certificate to update in place. Backup/export saves before uninstalling
or switching to a differently signed build. Browser/PWA saves can be
transferred through Settings → Export save and Import save.

### Build from source

Requires Node.js 22, Java 21, Android SDK platform 35 and build tools 35.0.0.
Gradle wrapper 8.11.1 and npm dependencies are pinned.

```sh
npm ci
npm test
npm run android:apk
node scripts/verify-apk.mjs
```

APK: `android/app/build/outputs/apk/debug/app-debug.apk`.

Run `node scripts/generate-precache.mjs` when modifying game assets before
syncing. `npm run android:sync` copies and verifies each source file
instead of relying on a website or development server. Never set
`server.url` in the Capacitor config for a distributed offline build.

GitHub Actions builds and verifies a debug-signed APK on each push to the
`android` branch, with the ZIP artifact retained for 30 days. To publish a
GitHub prerelease, manually run the Android APK workflow with
`publish_preview` enabled. For production signing and Play distribution,
configure a private user-owned signing key (never commit it), increase
the version code for each update, and verify target SDK requirements.

Native instrumentation / manual test checklist: first launch in airplane
mode; take a warp jump and land; rotate during flight; verify system-bar
swipes and touch controls; export a save and PNG to Downloads; restart and
import the save; confirm game progress persists. No network connection
should be required for any of these tests.
