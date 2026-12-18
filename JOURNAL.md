# Development Journal — Features Branch

This journal is intentionally tracked in Git (not gitignored) so progress is
saved with every push.

## Session 2026-12-16 — `Mobile` branch: touch cockpit & PWA

### Goal
Make Stellar Voyage genuinely playable on phones and tablets without changing
the desktop experience: analogue touch flight, bottom-sheet panels, a
phone-first galaxy picker, safe-area/fullscreen/wake-lock support and an
installable PWA.

### What changed
- **Touch detection** (`setTouchUI`/`isTouchUI`, `html.touch`) gated at boot
  from coarse-pointer + small-screen + mobile UA, so desktops keep the classic
  cockpit and a touch laptop still works with mouse/keyboard.
- **Flight**: virtual joystick with dead-zone and analogue thrust
  (forward/back + strafe), ▲/▼ climb & dive holds, hold-to-brake, all merged
  into `readThrustVector()` / `isBraking()` with the keyboard controls.
- **Camera**: one finger orbits; two fingers pinch-zoom; taps get a larger
  hit radius on touch; 9px drag dead-zone avoids accidental orbits.
- **Cockpit HUD**: compact top bar with Settings / Logbook / Hangar, a
  mini nearest-body + mission-clock readout, and a six-button action pad
  (Brake, Course, Cam, Info, Mission, Map).
- **Panels**: mission and inspector became scrollable bottom sheets with ✕
  buttons and a scrim; selecting a world slides up the inspector.
- **Galaxy map**: full-screen mobile layout, canvas rendered at phone
  resolution, labels limited to the local neighbourhood + selection, tap hit
  radius widened, and a search-by-dropdown listing all 234 destinations.
- **Modals**: logbook, settings, hangar and help are full-screen on touch with
  single-column world/achievement lists, 16px inputs (no iOS zoom) and
  landscape/safe-area rules; the old "use a laptop" wall was replaced with a
  first-run touch tutorial that can be reopened from Settings.
- **Display**: Fullscreen, Lock landscape and Keep screen awake settings;
  wake lock re-acquired on visibility change and first gesture; haptics on
  scan/discovery/arrival/warp/course.
- **Performance**: DPR capped at 1.5 on touch, lighter sky shell and warp
  tunnel, conservative quality stride on mobile.
- **PWA**: `manifest.webmanifest` + SVG/192/512/apple-touch icons, theme
  colour, `viewport-fit=cover`, safe-area insets, 100dvh.
- **Tests**: 3 new tests (touch flag, wake-lock persistence, manifest/touch
  assets/CSS) — 14 passing; Playwright phone portrait/landscape and desktop
  smoke runs with zero console errors.


## Session 2026-12-15

### Goal
Expand and harden Warp Drive: new real star systems, new galactic sites,
better manual-warp behaviour, a discovery logbook, richer UI/features, stronger
tests, updated docs, and incremental pushes to the `Features` branch at least
every 20 minutes.

### Plan
1. Create `Features` branch and start journal (push #1).
2. Fix manual-warp progress regression: releasing SHIFT should preserve
   progress instead of making remaining distance climb; add smooth resume.
3. Add expanded real star-system catalogue and new major sites, with unique
   world names and validated data.
4. Add player-facing features: discovery logbook/codex, save export/import or
   quick travel helpers, improved HUD/UX, accessibility polish.
5. Add regression tests, CI updates, README/help refresh, and final push.

### Log
- 2026-12-15T15:48Z — Branch `Features` created from `main` @ `04625cf`.
  Repository analysis completed. Baseline: 4 passing tests; 18 systems
  (52 worlds), 7 sites (18 features), 6 ship models. Starting phased work.
- 2026-12-15T15:52Z — Fixed manual-warp regression: releasing SHIFT now
  pauses progress instead of decaying it; progress only bleeds when actively
  flying away from the target. Added paused/off-course state text in travel
  bar, shared `manualWarpRemainingLy`/`fmtLy` helpers in state.js, and
  deduplicated remaining-distance formatting between ui.js and render3d.js.
- 2026-12-15T16:02Z — Expanded catalogue from 18 systems / 7 sites to
  **38 real star systems (111 worlds) + 14 major sites (39 features) = 150
  destinations' worth of content**:
  - New systems: Ross 128, Teegarden's Star, Gliese 581, 51 Pegasi,
    55 Cancri (binary + lava world), Upsilon Andromedae (binary),
    HD 40307 (6 super-Earths), Fomalhaut, Vega, GJ 1214, Kepler-22,
    Kepler-62, Kepler-442, Kepler-1649, Kepler-90 (8 planets), Kepler-11
    (6 planets), HD 189733, WASP-12, Kepler-438, Luyten's Star.
  - New sites: Andromeda Galaxy, Large Magellanic Cloud (new `galaxy`
    siteKind with 1,500-particle tilted spiral field), Ring Nebula & Helix
    Nebula (new `planetary` siteKind with ring-shaped gas shells), Lagoon
    Nebula, Hyades Cluster, Vela Pulsar.
  - Added `lava` surface rendering (glowing magma pools) for 55 Cnc e,
    WASP-12b and Kepler-90i.
  - Added discovered/charted helpers (`discoveredInSystem`,
    `isSystemCharted`), charted green rings on both galaxy views, scan
    counts in destination panel, and map-edge clamping so distant
    destinations stay clickable.
  - Tests updated: 6 passing, validating 150 unique world keys + site
    scenery generation.
- 2026-12-15T16:06Z — Added major new features:
  - **Discovery Logbook / Galactic Codex (B)** with search across world
    names/types/descriptions/systems, All/Discovered/Undiscovered/Charted
    filters, live progress stats (scans %, destinations charted/visited,
    warps, warp record), per-world jump-to-system / inspect actions, and a
    full **16-achievement** system with toast + chime notifications
    (persisted in localStorage alongside lifetime stats and visited
    destinations).
  - **Save export / import** (Settings): downloads a versioned JSON save of
    discovered worlds, visited systems, achievements, stats, ship config
    and settings; import validates structure, clamps values and reloads.
  - **Random destination** button (🎲 Surprise me) in the galaxy map.
  - Destination dropdown grouped into Star systems / Major galactic sites;
    ESC and B shortcuts wired for logbook; reset now clears meta progress
    too.
  - Tests: 8 passing, including save validation/clamping round-trip and
    visited-destination persistence.
- 2026-12-15T16:12Z — Catalogue expansion wave 2 + docs sync:
  - Added 10 more real star systems (Wolf 1061, Gliese 876, HD 219134,
    Beta Pictoris, PDS 70, Kepler-47 circumbinary, Kapteyn's Star,
    LHS 475, Kepler-20, L 98-59) → **48 systems / 143 worlds**.
  - Added 5 more sites (Carina Nebula with Eta Carinae, Whirlpool Galaxy,
    Triangulum Galaxy, 47 Tucanae, North America Nebula) → **19 sites /
    54 features**, **197 worlds/features total**.
  - Galaxy renderer now gives 2 spiral arms to Andromeda, Whirlpool and
    Triangulum; 47 Tucanae uses the dense 950-star cluster field.
  - README fully refreshed (all 48 systems, 19 sites, logbook, save
    export/import, manual-warp hold behaviour, new scenery, validation
    list); help modal count updated; tests updated to 197 unique worlds
    (8 passing).
- 2026-12-15T16:27Z — Map UX polish + catalogue wave 3:
  - Galaxy maps now have **hover highlighting + tooltip** (name, distance,
    tagline), smart **collision-managed labels** (selected/current/hovered
    always labelled; sites and local worlds placed cooperatively), pointer
    cursor, tighter hit-testing that prefers the hovered marker in crowded
    clusters. Panels are mutually exclusive (logbook closes map/settings/help
    and vice versa).
  - Hardened save import: 2 MB file cap, ship model whitelist, tint numeric
    validation/clamping, engine hex validation, name trim/length cap,
    boolean defaults; test covers hostile/malformed ship fields.
  - Added 8 more real systems → **56 systems / 159 worlds**: Kepler-10,
    Kepler-36, Kepler-37, Kepler-138, CoRoT-7, 51 Eridani, GJ 1132,
    HD 80606.
  - Added 4 more sites → **23 sites / 66 features**: Horsehead Nebula
    (IC 434 + Flame Nebula), Rosette Nebula (NGC 2244 + dust pillars),
    Cassiopeia A (pulsar remnant), Sombrero Galaxy (M104; 2-arm spiral).
  - **Grand total: 225 unique worlds/features**; README, help modal and
    tests (8 passing) updated.

- 2026-12-15T16:27Z — UX hardening + catalogue wave 4:
  - Settings/Hangar HUD buttons now sit side-by-side (`hudRow`), logbook
    header shows unlocked achievement count (`x/20`), and all full-screen
    panels are mutually exclusive (logbook, galaxy map, settings, help,
    hangar).
  - Flight keys are suppressed while a modal is open; ESC from a search input
    now blurs and closes the panel. Ship-name input capped at 32 chars.
  - Hardened local loaders (`loadProgress`, `loadShipCfg`, `loadSettings`) to
    filter/sanitise malformed localStorage data; `loadSystem` falls back to a
    valid destination id; removed duplicate logbook re-render.
  - Added 13 more real systems → **69 systems / 187 worlds**: HD 209458,
    Pollux, Epsilon Indi, Gliese 12, GJ 357, Kepler-69, Kepler-444,
    Kepler-1647, WASP-107, HD 110067, WASP-121, KELT-9 and millisecond pulsar
    PSR B1257+12 (Draugr, Poltergeist, Phobetor).
  - Added 5 more sites → **28 sites / 81 features**: Small Magellanic Cloud,
    Pinwheel Galaxy, Cat's Eye Nebula, Dumbbell Nebula, Veil Nebula.
  - Pulsar systems now render lighthouse beams and a neutron-star core in
    normal star systems; 4 new achievements (20 total); special palettes for
    Cat's Eye/Dumbbell/Veil/Horsehead; 2-arm Pinwheel spiral.
  - **Grand total: 268 unique worlds/features**; README, help modal and tests
    (10 passing) updated.

- 2026-12-15T16:36Z — Save resume, debris belts + catalogue wave 5 (294 worlds):
  - The last visited destination is now saved in meta and restored on boot
    (`G.savedSystem`), and save import filters discovered worlds/visited sites
    against the real catalogue before applying them.
  - Debris belts now render for Epsilon Eridani, Vega, Fomalhaut,
    Beta Pictoris and 51 Eridani alongside Sol (drifting asteroid particles).
  - Added 10 more real systems → **79 systems / 198 worlds**: Gamma Cephei
    (Tadmor), Gliese 687, Gliese 832, Tau Boötis, Rho Coronae Borealis,
    16 Cygni, Gliese 674, LHS 3844, OGLE-2005-BLG-390L and pulsar binary
    PSR B1620-26 (Methuselah, oldest known planet).
  - Added 5 more sites → **33 sites / 96 features**: Cigar Galaxy, Antennae
    Galaxies, Butterfly Nebula, Eskimo Nebula and Tycho's Supernova Remnant.
  - Custom palettes for Butterfly/Eskimo/Tycho scenery, PSR B1620-26 beams;
    README, help modal and tests synced (11 passing).
  - **Grand total: 294 unique worlds/features.**

- 2026-12-15T16:55Z — Catalogue wave 6 + logbook filters (349 worlds):
  - Added 21 more real systems (replacing/refreshing 5 existing nearby
    systems with NASA Exoplanet Archive values) → **100 systems / 232 worlds**:
    Teegarden's Star (3 worlds incl. 2024 d), Ross 128, Luyten's Star,
    Lacaille 9352 (4 worlds incl. newly listed d & e), Gliese 667 (3-star),
    Gliese 876 (4-planet resonance), Gliese 436, 61 Virginis, HD 149026,
    TrES-2, KELT-11, Kepler-78, Kepler-1520, TOI-1338 (2 circumbinary worlds),
    Kepler-413, PSR J1719-1438 (diamond planet), WASP-43, WASP-76, WASP-17,
    K2-229, LTT 1445, GJ 9827, Kepler-9, Kepler-453, Kepler-8 and HD 17156.
  - Added 7 more sites → **40 sites / 117 features**: Southern Ring Nebula,
    Ghost of Jupiter, Little Dumbbell Nebula, Boomerang Nebula, California
    Nebula, Bubble Nebula and M87 (Virgo A).
  - M87 renders as a 1,500-particle golden elliptical galaxy with M87*'s
    black hole shadow, accretion disk, lensed arcs and polar jets.
  - New scenery palettes for the new nebulae; 5 new achievements (25 total);
    logbook gains Star systems / Major sites filters; README, help modal and
    tests synced (11 passing).
  - **Grand total: 349 unique worlds/features.**

- 2026-12-16T07:35Z — Catalogue wave 7 (465 worlds: rings, dust lanes, active galaxy):
  - Added 27 more real systems from NASA Exoplanet Archive values →
    **127 systems / 303 worlds**: GJ 15 A, YZ Ceti, GJ 1002, GJ 3323,
    HD 20794 (82 Eridani, 4 worlds), GJ 625, GJ 514, HD 192310, HD 260655,
    Ross 508, HD 69830 (3 Neptunes + asteroid belt), 47 Ursae Majoris,
    GJ 676 A, 14 Herculis, GJ 3998, GJ 3293, TOI-270, HD 10180, K2-3,
    HD 191939 (6 worlds), WASP-189, WASP-18, Kepler-296, HAT-P-70, HAT-P-7,
    Kepler-1625 (candidate exomoon) and Kepler-223 (3:2:4:6 resonance).
  - Added 15 more sites → **55 sites / 162 features**: Centaurus A, Hoag's
    Object, Cartwheel Galaxy, Bode's Galaxy, Sculptor Galaxy, Black Eye
    Galaxy, Trifid Nebula, Omega (Swan) Nebula, Flame Nebula, Iris Nebula,
    Pelican Nebula, Wizard Nebula, Hercules Cluster (M13), Double Cluster
    and the Geminga Pulsar.
  - New `ringGalaxy` generator: Hoag's Object renders an old golden core
    inside a 1,500-particle young blue ring; the Cartwheel adds 220 radial
    spokes for its bullseye shape.
  - New `dustLane` generator draws 320 dark silhouette particles across
    Centaurus A, Bode's, Sculptor and Black Eye; Centaurus A also gets a
    black-hole accretion disk and relativistic jets.
  - Nebula palettes for Trifid, Swan, Flame, Iris, Pelican and Wizard; M13
    uses the dense 950-star globular cluster field.
  - 3 new achievements (28 total): Cosmic Bullseye, Ancient Swarms and
    Stellar Ghost.
  - README systems/sites tables regenerated and distance-sorted; all counts,
    help modal and validation tests synced (127/303 + 55/162 = 465; 11 tests
    passing, `git diff --check` clean).

- 2026-12-16T07:55Z — Catalogue wave 8 (542 worlds: resonances, super-puffs & edge-on galaxies):
  - Added 19 more real systems from NASA Exoplanet Archive composite values →
    **146 systems / 353 worlds**: GJ 887 (4), GJ 1061 (3), GJ 367 (3, iron
    world with a 7.7-hour year), GJ 486, GJ 414 A (sub-Neptune + giant +
    white-dwarf companion), TOI-178 (6-planet 3:2:4:6 resonance), TOI-1452
    (possible ocean world), K2-72 (4), K2-155 (3), Kepler-51 (4 super-puffs),
    Kepler-79 (resonant quartet), Kepler-107 (4, one denser than Mercury),
    Kepler-1544 (habitable-zone super-Earth), HAT-P-11 (tilted hot Neptune +
    distant giant), WASP-39 (photochemistry), WASP-69 (helium tail),
    KELT-20 (ultra-hot Jupiter), LHS 1678 (3 tiny planets) and LTT 3780.
  - Added 9 more sites → **64 sites / 189 features**: Messier 22, PSR
    B1919+21 (the first pulsar ever discovered), Cocoon, Pacman, Monkey
    Head and Seagull nebulae, plus the Southern Pinwheel (M83), Crocodile
    Eye (M94) and Needle (NGC 4565) galaxies.
  - New nebula palettes (Cocoon, Pacman, Monkey Head, Seagull); M22 joins
    the dense 950-star globular field; M83/M94 render two-armed spirals;
    M83 and NGC 4565 get dark dust lanes.
  - README tables regenerated and distance-sorted; tests extended for
    resonant chains, super-puffs, tiny planets and wave-8 scenery.
  - **Grand total: 542 unique worlds/features across 210 destinations**
    (11 tests passing, all `node --check` clean).

- 2026-12-16T08:10Z — Logbook polish & astronomy wording pass:
  - Logbook now lists destinations nearest-first and gains a **🎯 Nearest
    undiscovered** button that jumps straight to the closest system/feature
    still unscanned (dynamic, works at any catalogue size).
  - Corrected TOI-178's description to a *chain of Laplace resonances*
    instead of an unsupported exact ratio; Kepler-223 keeps its documented
    3:2:4:6 chain.
  - Added a 210-destination invariant to the validation suite (11 tests
    passing, all files syntax-clean, `git diff --check` clean).

- 2026-12-16T08:35Z — Catalogue wave 9 (586 worlds: newborn planets & Wolf-Rayet bubbles):
  - Added 9 more real systems from NASA Exoplanet Archive values →
    **155 systems / 382 worlds**: pi Mensae (temperate super-Earth + eccentric
    12-Jupiter giant), 70 Virginis (one of the 1996 first discoveries), Mu
    Arae (4 planets, near 2:1 giants), HD 217107, HD 28185 (habitable-zone
    giant), AU Microscopii (debris disk + 4 newborn planets, 22 Myr old),
    K2-33 (planet only ~10 Myr old), K2-138 (6-planet near-resonant chain)
    and Kepler-80 (6 planets in a three-body resonance chain).
  - Added 5 more sites → **69 sites / 204 features**: Thor's Helmet (WR 7
    bubble), Running Chicken Nebula (IC 2944 + Thackeray's globules), M78
    (brightest reflection nebula), Messier 4 (globular with white dwarfs and
    a pulsar planet) and the Phantom Galaxy (M74).
  - AU Mic renders its 240-particle debris belt; M4 joins the dense
    globular field; M74 renders as a two-armed grand-design spiral; new
    palettes for Thor's Helmet, Running Chicken and M78.
  - `fmtLy` now formats millions of light-years cleanly (`2.54M ly`,
    `600M ly`) and main.js reuses it instead of duplicating the logic.
  - README tables and help modal synced; tests extended (155/382 + 69/204 =
    586 across 224 destinations; 11 tests passing; all files syntax-clean).

- 2026-12-16T08:55Z — Catalogue wave 10 (604 worlds: record-breaking hot Jupiters & barred spirals):
  - Added 7 more real systems from NASA Exoplanet Archive values →
    **162 systems / 391 worlds**: WASP-33 (backwards-orbiting ultra-hot
    Jupiter, ~2,782 K dayside), KELT-1 (27-M_J planet/brown-dwarf
    companion), TrES-4 (density below cork), CoRoT-2 (X-ray-bright spotted
    star), HAT-P-1 (low-density hot Jupiter in a binary), WASP-19
    (18.9-hour year) and HD 37124 (three well-spaced giants).
  - Added 3 more sites → **72 sites / 213 features**: the Cat's Paw Nebula
    (NGC 6334, hundreds of protostars), Messier 15 (collapsed core + Pease
    1) and NGC 1300 (barred spiral with an inner spiral inside the bar).
  - NGC 1300 gets a two-armed field + dust lane; M15 joins the dense
    globular renderer; new Cat's Paw palette.
  - README tables/help modal and all validation counts synced.
  - **Grand total: 604 unique worlds/features across 234 destinations**
    (11 tests passing, all files syntax-clean).

- 2026-12-16T09:05Z — Progression milestones & help copy:
  - Two new discovery achievements (30 total): **Deep Survey** (250
    worlds) and **Grand Cartographer** (500 worlds), so progression keeps
    rewarding players across the 604-world catalogue.
  - Help modal now mentions the logbook's nearest-undiscovered jump.

- 2026-12-16T07:26Z — Destination markers: only draw in-front systems:
  - Removed the edge "bearing arrow" ticks and the screen-rim pinning for
    destinations behind the camera. Systems/sites whose direction is not in
    the current view simply aren't marked, so no stray arrows or clamped
    dots appear for unseen systems.
  - Markers that sit right on the viewport rim are still nudged inward
    slightly, but are drawn as plain points/diamonds with a normal distance
    label (the "off-axis · turn to face it" text is gone).
