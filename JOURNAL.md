# Development Journal — Features Branch

This journal is intentionally tracked in Git (not gitignored) so progress is
saved with every push.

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
