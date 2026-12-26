// Structured rules per exercise: the numeric fields spec section 8 lists, which the display catalog (catalog.js) does not
// have. Same exercise ids as catalog.js and program.js.
//
// Values come from spec 4.3 (reps), 5.3 (increments) and the 5.6 table
// (starting and first-loaded weights). test/rules.test.mjs reads those tables out of
// docs/SPEC-strength.md and compares. A null where a value would be is "the spec gives none":
//   - repMin/repMax/perSide/targetDistanceM null: an alternative with no range of its own uses the range of the
//     slot it is swapped into (spec question in archive/DEPLOYMENT-PLAN-history.md section 14).
//   - startingWeightLbs null: no pre-fill; the user is asked for a weight (spec 5.6, swapped-in alternatives).

// How the engine treats an exercise:
//   load        weight: pre-filled with last time's heaviest weight, raised one increment when a scheduled increase is
//               due (spec 5.12): dumbbell, barbell, machine, cable, carry
//   loadable    45° back extension: pre-filled with last time's weight, never changed (no progression, spec 5.4)
//   bodyweight  dead bug: no load, no progression
//   ladder      pushup: pre-filled with last time's level, never changed
//   hold        completion only (side plank, weighted bird dog)
//   timed       plank: a time in seconds for each set, pre-filled with last time's (start 45), never changed
//   none        sets and reps only (band pull-apart)
const base = {
  progression: 'load',
  repMin: null,
  repMax: null,
  perSide: null,
  holdSeconds: null,
  targetDistanceM: null,
  loadIncrementLbs: null,
  startingWeightLbs: null,
  firstLoadedWeightLbs: null,
  startingLevel: null,
};
const ex = (type, fields) => ({ ...base, type, ...fields });
const reps = (repMin, repMax, perSide = false) => ({ repMin, repMax, perSide });

// Increments (spec 5.3): one dumbbell (goblet squat, box squat) 5; two dumbbells 2.5 per dumbbell; barbell/trap bar 10;
// machine/cable 10 (face pull 5); carry 5 per hand.
const DB1 = 5;
const DB = 2.5;
const BB = 10;
const MC = 10;

export const RULES = {
  // ---- Workout A ----
  'goblet-squat': ex('dumbbell', { ...reps(8, 12), loadIncrementLbs: DB1, startingWeightLbs: 20 }),
  'db-bench-press': ex('dumbbell', { ...reps(8, 12), loadIncrementLbs: DB, startingWeightLbs: 20 }),
  'db-romanian-deadlift': ex('dumbbell', { ...reps(8, 10), loadIncrementLbs: DB, startingWeightLbs: 15 }),
  'chest-supported-row': ex('dumbbell', { ...reps(10, 12), loadIncrementLbs: DB, startingWeightLbs: 20 }),
  'dead-bug': ex('bodyweight', { progression: 'bodyweight', ...reps(8, 8, true), startingWeightLbs: 0 }),
  'face-pull': ex('cable', { ...reps(12, 15), loadIncrementLbs: 5, startingWeightLbs: 20 }),

  // ---- Workout B ----
  'leg-press': ex('machine', { ...reps(10, 12), loadIncrementLbs: MC, startingWeightLbs: 0, firstLoadedWeightLbs: 50 }),
  'lat-pulldown': ex('cable', { ...reps(10, 12), loadIncrementLbs: MC, startingWeightLbs: 60 }),
  'hip-thrust': ex('barbell', { ...reps(10, 12), loadIncrementLbs: BB, startingWeightLbs: 0, firstLoadedWeightLbs: 45 }),
  'seated-db-shoulder-press': ex('dumbbell', { ...reps(8, 12), loadIncrementLbs: DB, startingWeightLbs: 15 }),
  // Level 1 range (standard, 10-20); the other levels are in PUSHUP_LADDER (display only).
  pushup: ex('bodyweight_ladder', { progression: 'ladder', ...reps(10, 20), startingWeightLbs: 0, startingLevel: 1 }),
  // Bodyweight-based: no progression (spec 5.4); the box is pre-filled with last time's weight.
  'back-extension-45': ex('bodyweight_loadable', { progression: 'loadable', ...reps(10, 15), startingWeightLbs: 0 }),

  // ---- Workout C ----
  // The trap bar starts at the bar's own weight: the trapBarWeightLbs setting (default 45).
  'trap-bar-deadlift': ex('barbell', { ...reps(6, 10), loadIncrementLbs: BB, startingWeightLbs: null }),
  'incline-db-press': ex('dumbbell', { ...reps(8, 12), loadIncrementLbs: DB, startingWeightLbs: 20 }),
  'reverse-lunge': ex('dumbbell', { ...reps(8, 8, true), loadIncrementLbs: DB, startingWeightLbs: 0, firstLoadedWeightLbs: 10 }),
  'seated-cable-row': ex('cable', { ...reps(10, 12), loadIncrementLbs: MC, startingWeightLbs: 60 }),
  'farmer-carry': ex('carry', { targetDistanceM: 40, loadIncrementLbs: 5, startingWeightLbs: 35 }),

  // ---- Back-friendly alternatives (spec 4.5) ----
  'box-squat': ex('dumbbell', { loadIncrementLbs: DB1 }),
  'cable-pull-through': ex('cable', { loadIncrementLbs: MC }),
  'bulgarian-split-squat': ex('dumbbell', { loadIncrementLbs: DB }),
  'split-squat': ex('dumbbell', { loadIncrementLbs: DB }),
  'step-up': ex('dumbbell', { loadIncrementLbs: DB }),
  'machine-row': ex('machine', { loadIncrementLbs: MC }),
  'machine-shoulder-press': ex('machine', { loadIncrementLbs: MC }),
  'landmine-press': ex('barbell', { loadIncrementLbs: BB }),
  'suitcase-carry': ex('carry', { loadIncrementLbs: 5 }),
  'machine-chest-press': ex('machine', { loadIncrementLbs: MC }),
  // Default of A6 since v1.24: its own range and start, and +5 like the face pull.
  'reverse-pec-deck': ex('machine', { ...reps(12, 15), loadIncrementLbs: 5, startingWeightLbs: 20 }),
  'band-pull-apart': ex('mobility', { progression: 'none' }),
  'machine-back-extension': ex('machine', { loadIncrementLbs: MC }),
  'bird-dog-weighted-hold': ex('bodyweight_loadable', { progression: 'hold' }),
  // The catalog gives the pallof press "10 / side"; the spec table gives only its starting weight (10).
  'pallof-press': ex('cable', { ...reps(10, 10, true), loadIncrementLbs: MC, startingWeightLbs: 10 }),

  // ---- Added in spec v1.19 (4.5.2). Reps and distance come from the slot they are swapped into (null here) ----
  'hack-squat': ex('machine', { loadIncrementLbs: MC, startingWeightLbs: 0, firstLoadedWeightLbs: 20 }),
  'leg-extension': ex('machine', { loadIncrementLbs: MC, startingWeightLbs: 30 }),
  'seated-leg-curl': ex('machine', { loadIncrementLbs: MC, startingWeightLbs: 30 }),
  'cable-glute-kickback': ex('cable', { loadIncrementLbs: 5, startingWeightLbs: 10 }),
  'cable-chest-press': ex('cable', { loadIncrementLbs: MC, startingWeightLbs: 15 }),
  'pec-deck-fly': ex('machine', { loadIncrementLbs: MC, startingWeightLbs: 40 }),
  'incline-machine-press': ex('machine', { loadIncrementLbs: MC, startingWeightLbs: 40 }),
  'machine-high-row': ex('machine', { ...reps(10, 12), loadIncrementLbs: MC, startingWeightLbs: 40 }),
  'one-arm-db-row': ex('dumbbell', { ...reps(10, 12), loadIncrementLbs: DB, startingWeightLbs: 20 }),
  'single-arm-cable-row': ex('cable', { loadIncrementLbs: 5, startingWeightLbs: 20 }),
  'cable-reverse-fly': ex('cable', { loadIncrementLbs: 5, startingWeightLbs: 10 }),
  'chest-supported-rear-delt-raise': ex('dumbbell', { loadIncrementLbs: DB, startingWeightLbs: 5 }),
  'db-lateral-raise': ex('dumbbell', { ...reps(12, 15), loadIncrementLbs: DB, startingWeightLbs: 5 }),
  // A hold with a time logged for each set (4.5, v1.22): starts at 45 s, then follows last time. Side plank (recovery item 4.6) is also an alternative to the dead bug.
  plank: ex('hold', { progression: 'timed', holdSeconds: 45 }),
  'side-plank': ex('hold', { progression: 'hold', holdSeconds: { min: 15, max: 20 } }),
  'goblet-carry': ex('carry', { loadIncrementLbs: 5, startingWeightLbs: 25 }),
  // One total load, bar included (the bar weighs 45-65 lbs): +10 like the trap bar deadlift.
  'trap-bar-carry': ex('carry', { loadIncrementLbs: BB, startingWeightLbs: 45 }),

  // ---- Added in spec v1.22 (4.5.4). Reps come from the slot they are swapped into (null here); the pullover is one dumbbell ----
  'db-floor-press': ex('dumbbell', { loadIncrementLbs: DB, startingWeightLbs: 20 }),
  'db-chest-fly': ex('dumbbell', { loadIncrementLbs: DB, startingWeightLbs: 10 }),
  'db-pullover': ex('dumbbell', { loadIncrementLbs: DB1, startingWeightLbs: 20 }),
  'seated-arnold-press': ex('dumbbell', { loadIncrementLbs: DB, startingWeightLbs: 15 }),
  'half-kneeling-one-arm-db-press': ex('dumbbell', { perSide: true, loadIncrementLbs: DB, startingWeightLbs: 10 }),
  'incline-bench-db-y-raise': ex('dumbbell', { loadIncrementLbs: DB, startingWeightLbs: 5 }),

  // ---- Added in spec v1.24 (4.5.5): curls. The EZ bar is one total load, bar included, in +5 steps ----
  'db-preacher-curl': ex('dumbbell', { ...reps(8, 12), loadIncrementLbs: DB, startingWeightLbs: 10 }),
  'ez-bar-curl': ex('barbell', { ...reps(6, 8), loadIncrementLbs: 5, startingWeightLbs: 30 }),
  'face-away-cable-curl': ex('cable', { ...reps(10, 12, true), loadIncrementLbs: 5, startingWeightLbs: 10 }),
  'cross-body-hammer-curl': ex('dumbbell', { ...reps(8, 10, true), loadIncrementLbs: DB, startingWeightLbs: 15 }),
};

// Catalog ids with no rules: recovery-routine items (spec 4.6), guidance only, never progressed and never
// a slot or alternative. (band-pull-apart and side-plank are also recovery items but are alternatives, so they have rules.)
export const GUIDANCE_ONLY = [
  'bird-dog', 'glute-bridge', 'hip-flexor-stretch', 'mcgill-curl-up', 'open-book', 'dowel-hip-hinge',
];

// Working sets per template slot in Phase 2 (spec 4.3), by slot number 1..n. A swapped-in exercise keeps the slot's count.
export const SLOT_SETS = {
  A: [2, 3, 2, 3, 3, 2, 2],
  B: [2, 3, 2, 3, 3, 3, 2],
  C: [2, 3, 3, 3, 2, 2, 2],
};

// Pushup ladder (spec 5.4): rep range per level. Level 0 is a regression only.
export const PUSHUP_LADDER = [
  { level: 0, repMin: 10, repMax: 20 },
  { level: 1, repMin: 10, repMax: 20 },
  { level: 2, repMin: 8, repMax: 15 },
  { level: 3, repMin: 8, repMax: 15 },
  { level: 4, repMin: 8, repMax: 15 },
  { level: 5, repMin: 8, repMax: 15 },
];

// Program-wide numbers (spec 5.1, 5.12 and the UserProfile defaults of spec 8).
export const PROGRAM = {
  defaultProgramStartDate: '2026-09-28',
  defaultTrapBarWeightLbs: 45,
  defaultScheduledIncreaseDays: 21,
  phase1Weeks: 4,
};
