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
