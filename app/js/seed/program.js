// Program data: the sitting recovery routine (spec 4.6), the A/B/C templates with their alternatives (4.3, 4.5, 4.5.1) and the
// recovery label. It began as a copy of the v0.2 viewer's data and has since diverged (spec 0.C, v1.19): more alternatives and
// no supersets. Set counts are the Phase 2 counts, as text. v1.24 keeps a slot's number where its movement stayed, so a saved swap (kept by workout and slot number) still means the same thing. There is no fixed weekday mapping: v1 rotates by last completed
// workout (spec 4.1). Exercises are done one at a time, in slot order.

export const RECOVERY = [
  { exercise: "hip-flexor-stretch", prescription: "30 s per side" },
  { exercise: "glute-bridge",       prescription: "12 reps" },
  { exercise: "mcgill-curl-up",     prescription: "5 holds × 8–10 s" },
  { exercise: "side-plank",         prescription: "15–20 s per side" },
  { exercise: "bird-dog",           prescription: "5 per side, 8–10 s hold" },
  { exercise: "open-book",          prescription: "5 per side" },
  { exercise: "band-pull-apart",    prescription: "15 reps" },
  { exercise: "dowel-hip-hinge",    prescription: "5 reps" }
];

export const WORKOUTS = {
  A: {
    label: "Workout A – Full body",
    slots: [
      { slot: 1, exercise: "goblet-squat",             sets: "2", reps: "8–12",     alternatives: ["leg-press", "box-squat", "hack-squat", "leg-extension"] },
      { slot: 2, exercise: "db-bench-press",           sets: "3", reps: "8–12",     alternatives: ["machine-chest-press", "pushup", "cable-chest-press", "pec-deck-fly", "db-floor-press", "db-chest-fly", "incline-db-press"] },
      { slot: 3, exercise: "db-romanian-deadlift",     sets: "2", reps: "8–10",     alternatives: ["hip-thrust", "cable-pull-through", "seated-leg-curl"] },
      { slot: 4, exercise: "one-arm-db-row",           sets: "3", reps: "10–12",    alternatives: ["chest-supported-row", "seated-cable-row", "machine-row", "single-arm-cable-row"] },
      { slot: 5, exercise: "db-preacher-curl",         sets: "3", reps: "8–12",     alternatives: ["ez-bar-curl", "face-away-cable-curl"] },
      { slot: 6, exercise: "reverse-pec-deck",         sets: "2", reps: "12–15",    alternatives: ["cable-reverse-fly", "face-pull", "band-pull-apart", "chest-supported-rear-delt-raise", "incline-bench-db-y-raise"] },
      { slot: 7, exercise: "plank",                    sets: "2", reps: "45 s",     alternatives: ["dead-bug", "pallof-press", "side-plank", "bird-dog-weighted-hold"] }
    ]
  },
  B: {
    label: "Workout B – Full body",
    slots: [
      { slot: 1, exercise: "leg-press",                sets: "2", reps: "10–12",    alternatives: ["hack-squat", "goblet-squat", "split-squat", "leg-extension", "reverse-lunge", "step-up"] },
      { slot: 2, exercise: "machine-high-row",         sets: "3", reps: "10–12",    alternatives: ["lat-pulldown", "db-pullover", "one-arm-db-row"] },
      { slot: 3, exercise: "hip-thrust",               sets: "2", reps: "10–12",    alternatives: ["cable-pull-through", "cable-glute-kickback"] },
      { slot: 4, exercise: "seated-db-shoulder-press", sets: "3", reps: "8–12",     alternatives: ["machine-shoulder-press", "landmine-press", "seated-arnold-press", "half-kneeling-one-arm-db-press"] },
      { slot: 5, exercise: "db-lateral-raise",         sets: "3", reps: "12–15",    alternatives: [] },
      { slot: 6, exercise: "ez-bar-curl",              sets: "3", reps: "6–8",      alternatives: ["db-preacher-curl", "face-away-cable-curl"] },
      { slot: 7, exercise: "back-extension-45",        sets: "2", reps: "10–15",    alternatives: ["machine-back-extension", "bird-dog-weighted-hold", "cable-pull-through", "plank"] }
    ]
  },
  C: {
    label: "Workout C – Full body",
    slots: [
      { slot: 1, exercise: "trap-bar-deadlift",        sets: "2", reps: "6–10",     alternatives: ["bulgarian-split-squat", "leg-press", "hack-squat", "db-romanian-deadlift"] },
      { slot: 2, exercise: "incline-db-press",         sets: "3", reps: "8–12",     alternatives: ["incline-machine-press", "landmine-press", "machine-chest-press", "db-floor-press", "db-bench-press"] },
      { slot: 3, exercise: "seated-cable-row",         sets: "3", reps: "10–12",    alternatives: ["machine-row", "chest-supported-row", "single-arm-cable-row", "one-arm-db-row"] },
      { slot: 4, exercise: "face-away-cable-curl",     sets: "3", reps: "10–12 / side",alternatives: ["db-preacher-curl", "ez-bar-curl"] },
      { slot: 5, exercise: "cross-body-hammer-curl",   sets: "2", reps: "8–10 / side",alternatives: [] },
      { slot: 6, exercise: "db-lateral-raise",         sets: "2", reps: "12–15",    alternatives: [] },
      { slot: 7, exercise: "farmer-carry",             sets: "2", reps: "40 m",     alternatives: ["suitcase-carry", "goblet-carry", "trap-bar-carry"] }
    ]
  }
};

// v1.24 added exercises (spec 6.6), so History counts a workout logged before it against the slots it had then. A workout is an
// earlier one when it is dated before the change and holds none of the curls the change brought in (every workout has one).
const EARLIER = {
  before: "2026-12-27",
  slots: { A: 6, B: 6, C: 5 },
  addedSince: ["db-preacher-curl", "ez-bar-curl", "face-away-cable-curl", "cross-body-hammer-curl"]
};

// How many exercises that workout planned. date: the Pacific "yyyy-mm-dd" it started; loggedIds: the exercises it has sets for.
export function plannedExerciseCount(templateCode, date, loggedIds) {
  const earlier = date < EARLIER.before && !EARLIER.addedSince.some((id) => loggedIds.has(id));
  return earlier ? EARLIER.slots[templateCode] : WORKOUTS[templateCode].slots.length;
}

export const RECOVERY_LABEL = "Sitting recovery · ~10 min, 2 rounds";
