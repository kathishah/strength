# Program v1.24: more arm and side-shoulder work, less leg volume (2026-12-26)

Result, written after the change. The owner asked for a new mix for the next block: direct biceps work, more side shoulders, legs maintained on fewer sets. No plan or draft spec entry preceded it; the mix was agreed in discussion and the behaviour is in [the spec](../docs/SPEC-strength.md), v1.24. Branch `program-arms-shoulders`, not committed, not deployed.

## What changed

- **Program:** 7 exercises per workout. Sets A 2,3,2,3,3,2,2 · B 2,3,2,3,3,3,2 · C 2,3,3,3,2,2,2. Four new curls; the lateral raise gets its own slot in B and C; reverse lunge and the pushup slot are gone (both still offered as alternatives).
- **Defaults** now match the exercises usually swapped in: one-arm row, reverse pec deck, plank, machine high row. A slot keeps its number where its movement stayed, so saved swaps still mean the same thing.
- **History by date** counted every workout against the current program, which would have tagged earlier workouts "missing". A workout dated before 2026-12-27 that holds none of the new curls is now counted as 6, 6, 5.
- **Server:** the event registry accepted `slotNumber` 1 to 6 only, so a swap in slot 7 would have been rejected. It now accepts 1 to 12. A test checks every program slot against the server.

## Checked

- `node --test`: 760 tests, all pass.
- The owner's exported log, replayed read-only: earlier workouts are counted correctly, saved swaps apply where still offered.
- Browser, local-only mode, phone width: Workout A shows 7 cards; a new curl shows the placeholder; History by exercise lists the new slots; no console errors.

## Deploying

The server goes first: `scripts/deploy-stack.sh`, then `scripts/deploy-app.sh`. An app deployed against the old server would have its slot-7 swaps rejected. Deploy before 2026-12-27, or move `EARLIER.before` in `app/js/seed/program.js` to the deploy date, so workouts logged on the old program in between are not tagged "missing".

## Not covered

- The four curls have no image. The demo also shows the placeholder for the reverse pec deck, plank and lateral raise, which have no original art.
- Workouts B and C, the demo page and the landing page were not looked at in a browser.
- Opening a finished workout from before the change shows the new program's cards; what was logged then appears under its exercise or as "Extra exercise".
