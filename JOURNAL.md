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
