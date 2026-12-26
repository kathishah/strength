# Recomp Tracker — Product Spec (v1.25)

A mobile-first strength-training log that records workouts and suggests what to lift next. It is designed for a single private account, with data synced across that user’s devices. Activity tracking and body metrics are out of scope.

## Changelog
- **v1.25**
  - With a mouse (0.B.1, 6.3): one click of the wheel over a dial moves it one notch (the browser's own scroll passed two or three), and arrow buttons beside the cards go to the previous and next exercise. A touch screen is unchanged: it swipes, and shows no arrows.
  - A card can show a video clip instead of a GIF (4.5.6): the cross-body hammer curl's is a silent video that loops, in a taller box. A tap pauses or starts it.
- **v1.24**
  - New program mix (4.1, 4.3, 4.5, 5.3, 5.6): direct biceps and side-shoulder work, less leg volume. Each workout has 7 exercises and 17 or 18 sets. Curls are new: Dumbbell Preacher Curl (A), Strict EZ Bar Curl (B), Face-Away Cable Curl and Cross-Body Hammer Curl (C), and the Dumbbell Lateral Raise is a slot of its own in B and C. The squat, hinge and leg press slots drop from 3 sets to 2. Reverse lunge leaves C (it is offered under Leg press with Step-up) and the pushup slot leaves B (pushup stays under Dumbbell bench press).
  - Defaults change to what a slot was mostly swapped to in use: One-Arm Dumbbell Row (A4, was Chest-supported row), Reverse Pec Deck (A6, was Face pull), Plank (A7, was Dead bug), Machine High Row (B2, was Lat pulldown). The former default is the slot's alternative. A saved swap still applies only where the exercise is one of the slot's options.
  - Three slots have no alternative (both lateral raises, the hammer curl), so their cards have no Options button. The catalog goes from 61 to 65; the four curls have third-party images (4.5.6; the hammer curl's is a video), not cleared for redistribution.
  - History by date (6.6) counts a workout logged before this change against the slots it had then, so earlier workouts are not tagged "missing".
- **v1.23**
  - Options list shows the original, not the exercise in use (6.3): after **Use this** the list no longer repeats the exercise now on the card (it was a disabled "In use" row) and instead starts with the original exercise and a **Revert** button, then the other alternatives with **Use this**. Before a swap the list is the slot's alternatives, as before. The Options count does not change on a swap. **Revert** is drawn in reversed colours (dark with bright text on the light theme, bright with dark text on the dark theme) so it stands apart from **Use this**. The card's "Swapped from <original> · Revert" note is removed: after a swap the card shows nothing extra, and the way back is Options. Display only: a swap and a revert are the same events as before. Journal: [options list, revert](../journal/2026-11-11-0947-options-list-revert.md).
- **v1.22**
  - TRX removed (4.5, 4.5.1, 5.4, 5.7, 6.2, 6.3, 6.6, 8, 10): no slot has TRX alternatives, the **TRX** button, its colour and its list are gone from the card, and the ten `trx-*` exercises and the `suspension` type are gone from the seed. The level box (1–5) stays for the pushup ladder. Events already logged for a TRX exercise stay in the log: they are not offered or listed, and a saved swap to a TRX exercise is ignored (the slot shows its default). The seven Truman State image URLs leave the image list (51 left, 4.5.3). Section 4.5.1 is kept as a stub so the numbering holds; sections 0.A and 0.B describe the retired viewers and are not rewritten. Reason: not used. Journal: [issues and decisions](../journal/2026-11-10-1056-trx-plank-dumbbell-issues-and-decisions.md).
  - Six dumbbell options for the upper body (4.5, 4.5.3, 4.5.4, 5.3): Dumbbell Floor Press, Dumbbell Chest Fly, Dumbbell Pullover, Seated Arnold Press, Half-Kneeling One-Arm Dumbbell Press and Incline-Bench Dumbbell Y Raise, offered as alternatives for Dumbbell bench press, Pushup, Incline dumbbell press, Lat pulldown, Seated dumbbell shoulder press and Face pull. Existing exercises are offered in more slots: Incline dumbbell press (A2, B5), Dumbbell bench press (C2, B5), One-Arm Dumbbell Row (B2). A slot no longer has an upper limit on its alternatives (it was 1 to 4; Pushup now has 8 and Dumbbell bench press 7), so the open Options list is three rows tall and scrolls (6.3). The catalog goes from 55 to 61. The six have original art by the repository owner: no third-party source and no credit line (4.5.3).
  - Plank logs a time for each set (4.5, 5.4, 6.3, 6.6, 8): the card shows one seconds dial per set (5 s notches), each opening at 45 s with no history, then at what that set was last time (5.2, v1.21). The time is stored on the set as `holdSeconds` (whole seconds, 1–3600) and is never changed by the app; the CSV export gets a `holdSeconds` column. History measures plank in seconds (longest set). Plank's prescription is "2 × 45 s hold" instead of "20–40 s hold". Side plank and bird dog (weighted hold) stay completion only. Server: the event registry accepts `holdSeconds` on `set.logged` and `set.edited`, so deploy the stack before the app (an older server rejects the field).
- **v1.21**
  - No rest timer (4.3, 6.3, 8, 9, 10): the rest bar with its countdown, −15 / +15 and Skip, the vibration, the rest state in the local draft and the card line "Rest about 90 s between sets." are gone, and nothing starts when an exercise is ticked. `restTimerDefaultSec` is no longer read; the server still accepts the key so events already in a log stay valid, and a draft saved with the old rest fields loads with them ignored.
  - Each set starts from what was lifted last time (5.2, 6.3, 8): every dial opens at the weight (or pushup level) that set had in the previous session, not at the heaviest weight on every set, so a 25 / 30 / 35 ramp opens as 25 / 30 / 35. A set not logged last time takes the one before it, and sets beyond today's plan are ignored. A changed dial moves the sets after it only while they started out equal to it, so flat weights behave as before and a ramp is not flattened. When a scheduled increase is due (5.12) every set goes up one increment. The suggestion line, the increase text and the finish-summary callout list every set's weight when the sets differ, and each logged set records its own suggestion. When increases are suggested (5.12) is unchanged. Reps and a carry's distance keep the recommended value.
- **v1.20**
  - Local-only mode (6.7, 6.2): when the app's sync settings are missing or incomplete it runs with no account and no network, keeping events in the browser's IndexedDB (docs/SHOWCASE-AND-SELF-HOST-SPEC.md, sections 3 and 4). The header chip reads "On this device" and its panel says "Saved in this browser only. Not synced to other devices."; Home shows a one-time note about it; if the browser keeps nothing (IndexedDB unavailable) a notice on every screen says the workouts will be lost when the page closes.
  - Settings (6.7) depends on the mode. Synced mode is unchanged. Local-only Settings has Storage, Export backup (a JSON file in the format of `scripts/export-data.mjs`) and Clear data on this device (two taps). There is no in-app import: a backup moves to an AWS deployment with `scripts/post-events.mjs`. Demo Settings has the demo explanation and Reset.
- **v1.19**
  - More alternatives (4.5): 16 new exercises (hack squat, leg extension, seated leg curl, cable glute kickback, cable chest press, pec deck fly, incline machine press, machine high row, one-arm dumbbell row, single-arm cable row, cable reverse fly, chest-supported rear delt raise, dumbbell lateral raise, plank, goblet carry, trap bar carry), and existing exercises offered in more slots, so every slot has 1 to 4 non-TRX alternatives (it was 0 to 2). The catalog goes from 49 to 65. The new exercises use existing exercise types, so the engine, events and export are unchanged. Their starting weights, the slots they fit and their images are in 4.5.2 and 4.5.3. A variation of the same movement (another grip, machine or stride) is not an alternative; the equipment is a full gym with all machines and a landmine, no sled.
  - No supersets (4.3, 6.3, 6.6, 8): a workout is a list of exercises done one at a time, all sets of one before the next, in the same slot order. Cards say "Exercise 2 of 6" with no coloured edge and "Rest about 90 s between sets". The TRX pairing tip (4.5.1) is removed. Reason: alternating two stations is hard in a busy gym. Layout and seed data only: the superset number was never stored, so logged workouts and swaps stay valid.
  - Exercise cards may show locally supplied images. The source list is third-party media without documented redistribution rights; images are optional and the default deploy skips them (4.5.3 and `docs/MEDIA-RIGHTS-AUDIT.md`). The Content-Security-Policy in `app/index.html` is removed.
  - The frozen v0.2 viewer is retired (0.C): the root `index.html` is now a redirect to https://strength.logbook.me, and the viewer lives on only in git history. The seed in `app/js/seed/` is the only copy of the program and catalog, so the test that compared it with the viewer is gone.
- **v1.18**
  - Phone in landscape (6.2): each exercise card is two columns, the form GIF on the left and the title, the log dials and the tick on the right, so a card needs no vertical scroll. The description, tags and Options/TRX follow below the dials. The header and cards use the full width, and the rest bar is slimmer. Portrait is unchanged. Layout only: no data, events or engine changes.
- **v1.17** (Phase E, agreed from mock-ups)
  - Header: History, Settings and sign-out are icon buttons after Sunday (6.2). The "Finished workouts" card is gone from Home; finished workouts live in History.
  - History (6.6) has two views: by exercise (grouped by workout A, B, C, with a chart and session table per exercise) and by date (every finished workout, newest first, grouped by week and month, each with Edit and a "missing" tag when an exercise was not ticked).
  - Settings (6.7) is sync only: status, last sync, events waiting, recent events, Sync now, Add test note. The program, rest timer, recovery-day, scheduled-increase, per-exercise and trap-bar settings screens are not built (struck through); those values keep their defaults and the engine still honours any `setting.changed` events.
  - Export is a script (`scripts/export-data.mjs`), not a screen. No install-help screen.
  - Phase E also adds the service worker so the app loads offline.
- **v1.16**
  - Back pain rating removed from the app: not asked before or after a workout, not on the header, the finish card or the summary. The `backPainBefore` and `backPainAfter` fields stay in the data model, unused, so events already logged stay valid (6.2, 6.3, 8).
- **v1.15**
  - A finished workout can be reopened and corrected (6.2, 6.3): a missed tick, a wrong weight or rep count. Home lists the workouts finished in the last 7 days, and the summary screen has an edit button. Found when a Workout B was finished with the pushups not ticked and there was no way back to them.
- **v1.14**
  - Set counts: Phase 1 (weeks 1–4) uses the full set counts of Section 4.3 (it was 2 sets per exercise). The phases now differ only in target effort (5.1).
  - Exercises that start at 0 and have a first-loaded weight (leg press, hip thrust, reverse lunge) pre-fill that weight when there is no history (5.6). What was logged last time still wins.
  - Reps in reserve (RIR) is no longer asked per set. Target effort is shown in plain words ("stop each set with about 3 reps left"). The `rir` field stays in the data model, unused.
  - Session screen follows the v0.2 viewer: one horizontal swipe carousel of exercise cards, colour-coded supersets (6.3).
  - Home is that viewer's page (6.2): a slim header (status line, day pills, save state, theme, sign out) over the day's cards; no Start button, the workout starts when the first exercise is ticked.
  - Logging is one tick per exercise with a barrel dial per set for the weight (2.5 lb notches, at the suggested weight) and a shared reps dial (at the recommended reps); Edit and Undo after the tick; rest timer after each tick (6.3).
- **v1.13**
  - Progression scope cut to what the app needs: show the weights used last time, pre-fill an editable suggestion, and prompt an increase after a few weeks (scheduled increase, 5.12). Struck-through text in Section 5 (and where it is mentioned elsewhere) is removed and is not built; it is kept for reference.
  - Removed: ramp-up sets (5.5), calibration (5.6), earned increases and reductions (5.2 rules 1 and 2), deload weeks (5.8), back pain gate (5.9), stall detection (5.10), expected pace (5.11), and all progression for bodyweight-based exercises (5.4: bodyweight, loadable, TRX levels, pushup ladder). Those exercises still show sets, reps, last time and an editable box; nothing is suggested to change.
  - Load increments (5.3): dumbbell exercises that use two dumbbells go up 2.5 lbs per dumbbell; goblet squat and box squat (one dumbbell) go up 5 lbs. First-loaded weights stay.
  - Scheduled-increase timer with no increase yet now starts at the exercise's first completed session (there is no calibration to end).
- **v1.12**
  - Time zone: all dates and times use US Pacific time (`America/Los_Angeles`, PDT/PST), including days of the week, program weeks, and the monthly event-file boundary (Section 9; API-CONTRACT.md section 7).
  - Sign-in is email plus a single permanent 6-digit PIN (Section 6.1).
  - Hosting: v1 is served at https://strength.logbook.me from a single stack (`strength-prod`); no dev stack (Section 0.C).
  - Program start date is seeded to the example program start date (Sections 5.1, 6.7, 8).
- **v1.11**
  - Gym warm-up (4.2) and post-lift cardio (4.4) dropped from the app: not shown, not logged. Their session fields and settings are removed.
  - Recovery routine (4.6) is guidance only: exercise cards with prescription and cues, no done state, no logging, no sync.
  - Custom exercise entry removed: the exercise catalog is fixed and ships with the app (4.5, 5.6, 7, 8).
  - Hosting (Section 0.C): the v0.2 viewer (`index.html`) is frozen on GitHub Pages; v1 is built in a separate `app/` directory and deployed to S3 + CloudFront.
- **v1.10**
  - Scope reduced to workout logging and exercise history. Removed: activity log (6.4), body metrics (6.5), weekly progress and reminders on Home (6.2), DEXA seed data and comparison (Sections 3, 8), the back pain trend chart. Steps, dance classes, hikes, and mobility are tracked on the Apple Watch.
  - The Tue/Thu recovery routine stays as a checklist with local-only done state (4.6); it is no longer logged as an activity.
  - Data model trimmed (Section 8): ActivityLog, DexaScan, WaistMeasurement, BodyWeight removed; storage is an append-only event log.
  - Milestones renumbered (Section 10) and acceptance criteria trimmed (Section 11).
  - Deployment architecture (static site + one Lambda behind an HTTP API + Cognito + private S3 event log) is described in DEPLOYMENT-PLAN.md and API-CONTRACT.md.
- **v1.9**
  - v0.2 header collapses again: the status line is a tap target with a chevron that shows or hides the day picker. Picking a day or scrolling down collapses it (0.B.1).
  - v0.2 carousel: Prev/Next buttons, progress dots, and the bottom bar removed; navigation is by swipe only (0.B.1).
- **v1.8**
  - App v0.2 shipped. Section 0 status updated; 0.B now describes what shipped.
  - v0.2 header simplified: one status line plus the day picker, with a small icon button that cycles the theme (System, Light, Dark). The title, date, phase chip, progress row and collapse behavior were removed (0.B.1).
  - Carousel swipe fix for iOS (cards no longer restrict horizontal touch panning).
  - Wording fixes: starting-weight prefix, glute bridge cue, pushup rationale, rest-card layout; the "(2 sets in weeks 1–4)" hint shows on every gym card.
  - Known issues listed in 0.B.8.
- **v1.7**
  - Section 0 (Releases) added: App v0.1 (shipped, built against the spec v1.0 program) with its gaps vs. v1.6, and the plan for App v0.2 (static viewer aligned to the v1.6 program).
  - Milestones (Section 10) include the static viewer releases.
- **v1.6**
  - TRX (suspension trainer) alternatives added to the swap list where a good match exists (Section 4.5.1).
  - New exercise type `suspension`: difficulty is a level 1–5 (body angle or foot position) instead of weight, with its own progression rule (Section 5.4).
  - Scheduled increases (5.12) apply to suspension exercises as +1 level.
- **v1.5**
  - Pushups moved from the Tue/Thu home session into Workout B (slot 5, supersetted with back extension), replacing the Pallof press (now an alternative). Reason: ACSM guidance for older adults recommends ≥48 h between training the same muscle group; the v1.4 plan pressed Mon–Fri consecutively.
  - Band rows removed (gym pulling volume is sufficient and the same 48 h logic applies).
  - Tue/Thu reverts to the mobility routine only (~10 min). Home-session strength logging removed.
  - Weekly progress now tracks at least one full rest day.
- **v1.4**
  - Pushups and band rows added to the Tuesday/Thursday home session as a strength block (Section 4.6 Part B). No pushups on gym days.
  - New exercise type `bodyweight_ladder` with a variation ladder for pushups (Section 5.4).
  - Home strength sets are logged with the same set-logging UI as the gym and appear in exercise history.
- **v1.3**
  - Scheduled increases: each exercise's suggested weight goes up automatically if its load hasn't increased in 3 weeks, regardless of rep performance (Section 5.12).
  - Any increased suggestion is visually highlighted, labeled "Earned" or "Scheduled" (Section 6.3).
  - Each suggestion records its source; exercise history shows the next scheduled increase date.
  - Stall detection redefined to catch increases that come too fast (Section 5.10).
- **v1.2**
  - Seeded starting weights per exercise, pre-filled as the default and always editable (Section 5.6).
  - Calibration: "How did that feel?" prompt during the first 2 sessions of each exercise adjusts the next set (Section 5.6).
  - First-loaded weight rule for exercises that start at bodyweight (hip thrust, reverse lunge, back extension).
  - Scheduled deload weeks, with manual trigger and postpone (Section 5.8).
  - Back pain gate: no load increases on back-loading exercises when back pain is above 3/10 (Section 5.9).
  - Stall detection and an expected-pace guide per exercise (Sections 5.10–5.11).
  - Suggested vs. actual weight stored on each set, so overrides are visible.
- **v1.1**
  - Gym warm-up is now 5 min of cardio + a 3-min back activation block (McGill Big 3). Mobility drills moved out of the gym warm-up.
  - New Tuesday/Thursday "sitting recovery" mobility routine, logged as a new activity type.
  - Ramp-up sets auto-calculated before the first exercise of Supersets 1 and 2.
  - Workout A: added face pull (supersetted with dead bug). Workout B: added 45° back extension (supersetted with Pallof press).
  - New exercise type `bodyweight_loadable` (back extension) with its own progression rule.
  - Optional post-lift cardio (incline walk) logged on the session.
- **v1.0** — Initial spec.

---

## 0. Releases

App release versions (v0.x) are separate from spec versions (v1.x in the Changelog). Static releases are stepping stones before v1 (Sections 6–11).

| App version | Status | Program it shows |
|---|---|---|
| v0.1 | Shipped (commit `543d99b`) | Spec v1.0 program |
| v0.2 | Retired (v1.19). The root `index.html` redirected to the owner's private copy until v1.20, when it became the project landing page | Spec v1.6 program (Section 4) |
| v1 | Shipped; in daily use by the owner (the app in `app/`, the backend in `lambda/events/`) | Full app: logging, progression, history (Sections 5–6). Hosting and API: [DEPLOYMENT-PLAN.md](../DEPLOYMENT-PLAN.md) and [API-CONTRACT.md](API-CONTRACT.md) |

### 0.C Hosting of v0.x and v1
- **v0.2 viewer:** retired in v1.19. For a time the root `index.html` redirected to the owner's private copy; since v1.20 it is the project landing page (`docs/SHOWCASE-AND-SELF-HOST-SPEC.md`). The old viewer is in git history (the commit before v1.19). Sections 0.A and 0.B below describe it as it was.
- **v1:** built in `app/` in the same repo (separate `index.html`, JS modules, PWA files) and deployed to S3 + CloudFront with the backend described in [DEPLOYMENT-PLAN.md](../DEPLOYMENT-PLAN.md) and [API-CONTRACT.md](API-CONTRACT.md). v1 started from the v0.2 catalog data (copied into `app/js/seed/`) and has diverged: from v1.19 the seed adds exercises and alternatives and has no supersets.
- **v1 address:** https://strength.logbook.me (CloudFront alias; DNS is a CNAME at GoDaddy). One stack, `strength-prod`, while the app is unpublished and being tested.
- v1 is the daily-use app; the viewer is gone (v1.19).

### 0.A App v0.1 — Static program viewer (shipped)

A read-only guide to the **spec v1.0** program (the v1.0 text is in git at commit `543d99b`), shipped as a single static `index.html` (no build step, no backend, no sign-in). Hosted on GitHub Pages from `main`. Any state lives only in the browser's `localStorage` (per device, not synced).

#### 0.A.1 Weekly schedule (fixed by weekday)
| Day | Content |
|---|---|
| Monday | Workout A |
| Tuesday | Mobility circuit |
| Wednesday | Workout B |
| Thursday | Mobility circuit |
| Friday | Workout C |
| Saturday, Sunday | Rest / activity |

- The day selector defaults to today; any day can be opened. Gym days are marked with a green dot, mobility days with an indigo dot.
- v0.1 maps workouts to fixed weekdays. v1 rotates by last completed workout (Section 4.1).

#### 0.A.2 Gym days
- The 5 slots of each spec v1.0 workout, in order: **Superset 1** (slots 1+2), **Superset 2** (slots 3+4), **Finisher** (slot 5). Workout A has no face pull; Workout B slot 5 is the Pallof press. No warm-up cards on gym days.
- Each card shows the Phase 2 set count with the hint "(2 sets in weeks 1–4)", the rep target, a short back-friendly form cue, target muscles, and for superset slots "Alternate with <partner>; rest 60–90 s between rounds" (partner name reflects any swap).

#### 0.A.3 Mobility days (Tuesday, Thursday)
- The spec v1.0 per-session warm-up used as a stand-alone circuit: cat-cow 1 × 8–10, bird dog 1 × 6 / side, glute bridge 1 × 10, bodyweight squat 1 × 10.
- The header shows the next gym day, e.g. "Next: Wednesday – Workout B".

#### 0.A.4 Rest days (Saturday, Sunday)
- A rest card suggesting dance classes, a longer hike, or 8,000–10,000 steps, plus the next gym day.

#### 0.A.5 Session navigation and progress
- One exercise card at a time with Prev/Next buttons, swipe, and progress dots.
- "Mark this exercise as done" checkbox per card. The header shows "Workout A: x/5" or "Mobility: x/4". Done state is stored per date and session (`localStorage` key `strengthV01Progress`).

#### 0.A.6 Alternatives
- Slots with alternatives in the spec v1.0 list show an **Alternatives (n)** button that opens a list with a GIF thumbnail, name, source credit, and **Use this** button for each option. The v1.0 list includes 45° back extension (light) as a Dumbbell Romanian deadlift alternative.
- A swap replaces the card's exercise (name, GIF, cue, tags); sets and reps stay the slot's. It persists for that workout and slot (`localStorage` key `strengthV01Swaps`). The card then shows "Swapped from <original> · Revert", and the original stays in the list.

#### 0.A.7 Exercise media
- Every exercise and alternative has an animated GIF, hotlinked from the publisher (not stored in the repo), with an "Art credit" link to the publisher's page for that exercise. Sources: StrengthLog (25), Spotebi (bird dog, split squat), Yoga Journal (cat-cow).
- If a GIF is missing or fails to load, a placeholder image is shown.
- Known gap: suitcase carry has no GIF (no free one-sided carry GIF was found); it shows the placeholder.

#### 0.A.8 Not in v0.1
Weight/rep logging, progression suggestions (Section 5), rest timer, sign-in and sync, exercise history, settings/export, PWA install. These arrive with the v1 milestones in Section 10.

#### 0.A.9 Gaps vs. spec v1.6
All closed by v0.2 (0.B) except the gym warm-up, which stays out by choice.

- Workout A has no face pull (slot 6); Workout B has the Pallof press in slot 5 instead of the pushup, and no 45° back extension (slot 6). Supersets are fixed at slots 1+2 / 3+4 / 5.
- Tue/Thu shows the old 4-item circuit instead of the sitting recovery routine (4.6).
- Alternatives follow the v1.0 list: no face pull, back extension, or pushup alternatives, no TRX alternatives (4.5.1), and back extension is still listed for the Dumbbell Romanian deadlift.
- The gym warm-up (4.2) is not shown. This stays out of v0.2 by choice.
- Progress dates use the UTC date (`toISOString()`), so checkmarks made after ~5 pm Pacific are stored under the next day.

### 0.B App v0.2 — Static viewer aligned to spec v1.6 (shipped)

Same delivery as v0.1: a single static `index.html` on GitHub Pages, no build step, no backend, no sign-in, state only in `localStorage`. Shows the spec v1.6 program (Section 4). Still no logging.

#### 0.B.1 Weekly schedule (fixed by weekday, as in v0.1)
| Day | Content |
|---|---|
| Monday | Workout A |
| Tuesday | Sitting recovery routine (4.6) |
| Wednesday | Workout B |
| Thursday | Sitting recovery routine (4.6) |
| Friday | Workout C |
| Saturday, Sunday | Rest / activity |

- **Header (sticky):** pinned to the top while scrolling. It has only two parts: a status line, e.g. "Mon · Workout A · 2/6 done", "Tue · Recovery · Round 1 · 3/8", or "Sat · Rest day"; and the day selector (v0.1 dots). It starts collapsed, showing only the status line with a chevron. Tapping the status line expands it to show the day selector. Picking a day collapses it, and so does scrolling down while it's expanded. A small icon button at the right end of the status line cycles the theme and is always visible. There is no title, date, phase chip, or progress row.
- **Card carousel:** all of a day's cards sit in one continuous horizontal swipe carousel (one card per swipe, neighbors peeking at the edges). Swiping past the second exercise of a superset continues into the next superset. On a touch screen navigation is by swipe only: no Prev/Next buttons, dots, or position indicator. With a mouse (v1.25) a ‹ and a › button beside the cards go to the previous and next exercise; neither shows where there is nowhere to go. Replaces v0.1's one-card-at-a-time view.
- Rest card: dance classes, a longer hike, or 8,000–10,000 steps, plus "Take at least one full rest day this week (an easy walk is fine)" and the next gym day.
- **Theme:** light and dark themes. A single small icon button (44 px tap area, 18 px icon) in the header cycles System → Light → Dark, showing a half-filled circle, a sun, or a moon. The default "System" follows the device setting and switches live when it changes. Stored per device (`localStorage` key `strengthTheme`) and applied before first paint, so there's no flash of the wrong theme.

#### 0.B.2 Gym days
**Workout slots only.** The gym warm-up (4.2 cardio and back activation) and the optional post-lift cardio (4.4) are not shown; the day opens directly on the first workout slot and ends on the last one.

Card order, grouped by superset (4.3):
- **A:** Superset 1 goblet squat + dumbbell bench press · Superset 2 dumbbell Romanian deadlift + chest-supported row · Superset 3 dead bug + face pull
- **B:** Superset 1 leg press + lat pulldown · Superset 2 hip thrust + seated dumbbell shoulder press · Superset 3 pushup + 45° back extension
- **C:** Superset 1 trap bar deadlift + incline dumbbell press · Superset 2 reverse lunge + seated cable row · Finisher farmer carry

Each workout card shows everything a v0.1 card shows (sets with the "(2 sets in weeks 1–4)" hint, reps, cue, target muscles, superset partner line), plus:
- **Superset marking:** the card label reads "Superset 1 · 1 of 2" / "Superset 1 · 2 of 2" ("Finisher" for Workout C slot 5), and each superset has its own accent color on the card's left edge (Superset 1 green, 2 indigo, 3 amber).
- **Alternatives:** two small buttons on one row, **Options** (cyan) and **TRX** (fuchsia), each with a count badge, opening the two groups defined in 0.B.4.
- **Starting weight** from 5.6, as display text only (e.g. "New to this? Start at 20 lbs per hand — one dumbbell"). Trap bar: "Empty trap bar (45–65 lbs, set by the bar)". Exercises starting at 0 show their note (e.g. hip thrust "Bodyweight first, then empty bar"). Pushup: "Level 1 (standard), 10 reps per set". Swapped-in alternatives without a seeded value show no starting weight; TRX alternatives show their starting level (0.B.4).
- **Ramp-up hint** on slots 1 and 3: "Before your first set: ~50% × 8, then ~75% × 4 of your working weight." Not shown for bodyweight, bodyweight_loadable, carry, or suspension (TRX) types. On exercises whose starting weight is 0 (leg press, hip thrust, reverse lunge) it reads "Once loaded: …".
- **Seeded cues** from 4.3 for face pull, 45° back extension, and pushup.

**Pushup card (B5):** level 1 (standard), target 10 reps, plus the rationale text from 4.3. An expandable **Pushup ladder** lists levels 0–5 with reps and cues (5.4); display only, no level tracking.

Header status line counts: "x/6 done" for A and B, "x/5 done" for C.

#### 0.B.3 Recovery days (Tuesday, Thursday)
- The 8 exercises from 4.6, one card each, with prescription and cue: half-kneeling hip flexor stretch, glute bridge, McGill curl-up, side plank, bird dog, open book thoracic rotation, band pull-apart, dowel hip hinge.
- A **Round 1 / Round 2** toggle; done state is stored per round, so the routine can be split into two chunks on the same day.
- Header status line: "Tue · Recovery · Round 1 · x/8".
- Equipment note: resistance band, mat, dowel/broomstick.

#### 0.B.4 Alternatives (two groups)
Each gym card can open two separate lists from a single row of small buttons: **Options** (the back-friendly swaps from 4.5) and **TRX** (4.5.1). Each button has its own color (Options cyan, TRX fuchsia), and the open list is edged in that color. Opening one closes the other. Each list works like v0.1: GIF thumbnail, name, source credit, and **Use this** per option. A button is hidden when its group is empty.

| Slot | Exercise | Alternatives | TRX alternatives |
|---|---|---|---|
| A1 | Goblet squat | Leg press, Box squat | TRX squat |
| A2 | Dumbbell bench press | — | TRX chest press |
| A3 | Dumbbell Romanian deadlift | Hip thrust, Cable pull-through | TRX hamstring curl |
| A4 | Chest-supported row | Seated cable row, Machine row | TRX row |
| A5 | Dead bug | — | TRX plank |
| A6 | Face pull | Reverse pec deck, Band pull-apart | TRX face pull |
| B1 | Leg press | — | TRX Bulgarian split squat |
| B2 | Lat pulldown | — | TRX high row |
| B3 | Hip thrust | — | TRX hip thrust |
| B4 | Seated dumbbell shoulder press | Machine shoulder press, Landmine press | — |
| B5 | Pushup | Machine chest press, Pallof press | TRX chest press |
| B6 | 45° back extension | Machine back extension, Bird dog (weighted hold) | — |
| C1 | Trap bar deadlift | Bulgarian split squat, Leg press | — |
| C2 | Incline dumbbell press | — | TRX chest press |
| C3 | Reverse lunge | Split squat, Step-up | TRX reverse lunge |
| C4 | Seated cable row | — | TRX row |
| C5 | Farmer carry | Suitcase carry (one side) | — |

- One active swap per slot, from either group. The card shows "Swapped from <original> · Revert", and the original stays reachable from the list it was swapped from.
- **Sets** always come from the slot. **Reps** come from the alternative when the spec gives it its own (all TRX alternatives per 4.5.1, e.g. TRX plank "2 × 20–40 s hold"; Pallof press 10 per side); otherwise they stay the slot's.
- TRX cards show "Level: start at 2 of 5" with the level description and cue from 4.5.1 (TRX plank: hold, no levels).
- When both exercises in a superset are TRX, show the pairing tip from 4.5.1.

#### 0.B.5 Storage and migration
- **Progress:** new key `strengthV02Progress`. v0.1 stores done state by card index, and the card lists change (A6, B5, B6, 8-item recovery routine), so v0.1 progress is not migrated.
- **Swaps:** keep `strengthV01Swaps` (keyed by workout + slot). On load, ignore any saved swap that is not in that slot's current Alternatives or TRX alternatives (e.g. a v0.1 A3 → 45° back extension swap is dropped).
- **Date fix:** use the local date for progress keys, not the UTC date (0.A.9).

#### 0.B.6 Exercise media
- Same rules as v0.1: GIFs hotlinked from the publisher with an "Art credit" link; placeholder when missing or failing to load.
- Reused from v0.1: all current workout exercises and alternatives, bird dog, glute bridge. Removed: cat-cow, bodyweight squat (no longer in the program).
- No media for the gym warm-up (not shown).
- **New GIFs:**
  - StrengthLog: face pull, pushup, machine chest press, reverse pec deck (reverse machine fly), band pull-apart. 45° back extension keeps its v0.1 GIF.
  - Spotebi: machine back extension, half-kneeling hip flexor stretch, side plank; bird dog (weighted hold) reuses the bird dog GIF.
  - Truman State Campus Rec (public TRX GIF pages): TRX row (low row), high row, squat, reverse lunge (backward lunge), Bulgarian split squat (rear foot in strap), chest press (standing pushup), plank (feet in straps).
- **Known gaps (placeholder):** TRX face pull, TRX hip thrust, TRX hamstring curl (no matching free GIF found; Planfit only offers video); McGill curl-up, open book thoracic rotation, dowel hip hinge; suitcase carry (as in v0.1).

#### 0.B.7 Not in v0.2
Weight/rep/level logging, progression, calibration, scheduled increases, deloads and program-week tracking (no program start date), back pain gate, rest timer, sign-in and sync, exercise history, settings/export, PWA install. These arrive with the v1 milestones in Section 10. The gym warm-up (4.2) and post-lift cardio (4.4) are not planned at all (dropped in v1.11).

#### 0.B.8 Known issues (accepted for v0.2)
- The default day uses the device's weekday name (`toLocaleDateString`), so a non-English locale falls back to Monday.
- Done state is stored under today's date, not the selected day's; ticking cards while viewing another day files them under today.
- Cards with no GIF show the placeholder image with the "Live form reference" label still on it.

---

## 1. Goals

The app supports consistent strength training through quick workout logging, simple progression suggestions, and exercise history. It does not assess health, body composition, or medical conditions.

**What the app must do well**
- Make logging a gym session fast enough to do between sets on a phone.
- Tell the user what weight to use next time, based on the progression rules in Section 5.
- Show per-exercise history so progress is visible (6.6).

---

## 2. Example context

The sample program assumes a fictional person who trains at a general gym three times per week and prefers workouts that fit into about 45 minutes. These assumptions explain the sample schedule only; the app does not store a health profile. Units throughout: **lbs** for mass.

---

## 3. Personal metrics

Personal health measurements are intentionally omitted from this public product spec and are not stored by the app.

---

## 4. Training program

### 4.1 Weekly structure
- 3 full-body gym sessions per week, rotating **A → B → C → A …**. Rotation is by last completed workout, not by weekday.
- No gym sessions on consecutive days. If the user starts a gym session the day after a previous gym session, show a non-blocking warning.
- Tuesday and Thursday: sitting recovery mobility routine only (Section 4.6), done at home. These are recovery days for the upper body: no pushups or other resistance work.
- Recovery rule: each muscle group gets at least 48 hours between resistance sessions (ACSM guidance for older adults). A schedule with sessions spaced through the week satisfies this.
- At least one full rest day per week (an easy walk is fine).
- dance classes 3x/week, 1 longer hike per week, and daily steps are tracked on the Apple Watch, outside this app.
- Target gym session length: ~45 minutes (straight sets with about 90 s rest run close to that for 17 or 18 sets; a busy day may run past it).

### 4.2 Gym warm-up — not in the app
A warm-up (about 5 min of easy-to-brisk cardio, then the McGill Big 3: curl-up, side plank, bird dog) is still recommended, but the app does not show, time, or log it. ~~Ramp-up sets (5.5) are part of the workout, not the warm-up.~~

### 4.3 Workouts

Exercises are done one at a time, in slot order: all sets of one exercise before the next (v1.19; there are no supersets).

**Workout A**
| Slot | Exercise | Sets | Reps | Type |
|---|---|---|---|---|
| 1 | Goblet squat | 2 | 8–12 | dumbbell |
| 2 | Dumbbell bench press | 3 | 8–12 | dumbbell |
| 3 | Dumbbell Romanian deadlift | 2 | 8–10 | dumbbell |
| 4 | One-arm dumbbell row | 3 | 10–12 | dumbbell |
| 5 | Dumbbell preacher curl | 3 | 8–12 | dumbbell |
| 6 | Reverse pec deck | 2 | 12–15 | machine |
| 7 | Plank | 2 | 45 s hold | hold |

**Workout B**
| Slot | Exercise | Sets | Reps | Type |
|---|---|---|---|---|
| 1 | Leg press | 2 | 10–12 | machine |
| 2 | Machine high row | 3 | 10–12 | machine |
| 3 | Hip thrust | 2 | 10–12 | barbell/machine |
| 4 | Seated dumbbell shoulder press | 3 | 8–12 | dumbbell |
| 5 | Dumbbell lateral raise | 3 | 12–15 | dumbbell |
| 6 | Strict EZ bar curl | 3 | 6–8 | barbell |
| 7 | 45° back extension | 2 | 10–15 | bodyweight_loadable |

**Workout C**
| Slot | Exercise | Sets | Reps | Type |
|---|---|---|---|---|
| 1 | Trap bar deadlift | 2 | 6–10 | barbell |
| 2 | Incline dumbbell press | 3 | 8–12 | dumbbell |
| 3 | Seated cable row | 3 | 10–12 | cable |
| 4 | Face-away cable curl | 3 | 10–12 per side | cable |
| 5 | Cross-body hammer curl | 2 | 8–10 per side | dumbbell |
| 6 | Dumbbell lateral raise | 2 | 12–15 | dumbbell |
| 7 | Farmer carry | 2 | 40 m | carry (load + distance) |

**Exercise cues to seed (shown on tap):**
- 45° back extension: "Start bodyweight only. Move slowly, pause 1 s at the top. Go only as low as comfortable. Stop when the body forms a straight line; don't arch or swing."
- Face pull: "Rope at face height, pull toward forehead, elbows high, squeeze shoulder blades."
- Pushup: "Body in a straight line from head to heels, like a moving plank. Stop 2–3 reps short of failure." Starting point: level 1 (standard), target 10 reps per set. Rationale to display in exercise info: "Baseline was 15, 15, 10, 5 over 4 sets, so later sets reached failure. Starting at 10 reps with 2–3 in reserve keeps quality high and leaves room to progress." Pushups double as core (anti-extension) work.
- Curls (all four, seeded in the catalog): lower for 3–4 s through the whole range without swinging; turn the little finger up on the supinated curls; on the last set of the preacher, EZ bar and face-away curls add a few half reps from the bottom. No cheat curls: the swing goes through the lower back.

### 4.4 Post-lift cardio — not in the app
An optional 15–20 min incline walk or bike ride after lifting is still fine, but the app does not show or log it.

### 4.5 Back-friendly substitutions
Each slot must support swapping the exercise for an alternative. Swaps persist for future sessions of that workout until changed back. A swapped-in exercise takes the sets and reps of the slot it replaces (plank, a timed hold, keeps its own 45 s start).

**What counts as an alternative (v1.19).** It trains the same movement and main muscles as the slot, is at least as back-friendly as the default (supported or low spinal load, no loaded spinal flexion), and is found in a normal gym (this gym has all machines, cables and a landmine, but no sled). A variation of the default with a different grip, machine or stride (for example neutral-grip pulldown, machine hip thrust, walking lunge) is not an alternative. Seed these, with no upper limit (at least 1 per slot, except the three noted under the table since v1.24), (the exercises new in v1.19 are in 4.5.2, those new in v1.22 in 4.5.4):

| Slot | Exercise | Alternatives |
|---|---|---|
| A1 | Goblet squat | Leg press, Box squat, Hack Squat, Leg Extension |
| A2 | Dumbbell bench press | Machine chest press, Pushup, Cable Chest Press, Pec Deck Fly, Dumbbell Floor Press, Dumbbell Chest Fly, Incline Dumbbell Press |
| A3 | Dumbbell Romanian deadlift | Hip thrust, Cable pull-through, Seated Leg Curl |
| A4 | One-arm dumbbell row | Chest-supported row, Seated cable row, Machine row, Single-Arm Cable Row |
| A5 | Dumbbell preacher curl | Strict EZ bar curl, Face-away cable curl |
| A6 | Reverse pec deck | Cable Reverse Fly, Face pull, Band pull-apart, Chest-Supported Rear Delt Raise, Incline-Bench Dumbbell Y Raise |
| A7 | Plank | Dead bug, Pallof press, Side plank, Bird dog (weighted hold) |
| B1 | Leg press | Hack Squat, Goblet squat, Split squat, Leg Extension, Reverse lunge, Step-up |
| B2 | Machine high row | Lat pulldown, Dumbbell Pullover, One-Arm Dumbbell Row |
| B3 | Hip thrust | Cable pull-through, Cable Glute Kickback |
| B4 | Seated dumbbell shoulder press | Machine shoulder press, Landmine press, Seated Arnold Press, Half-Kneeling One-Arm Dumbbell Press |
| B5 | Dumbbell lateral raise | — |
| B6 | Strict EZ bar curl | Dumbbell preacher curl, Face-away cable curl |
| B7 | 45° back extension | Machine back extension, Bird dog (weighted hold), Cable pull-through, Plank |
| C1 | Trap bar deadlift | Bulgarian split squat, Leg press, Hack Squat, Dumbbell Romanian deadlift |
| C2 | Incline dumbbell press | Incline Machine Press, Landmine press, Machine chest press, Dumbbell Floor Press, Dumbbell Bench Press |
| C3 | Seated cable row | Machine row, Chest-supported row, Single-Arm Cable Row, One-Arm Dumbbell Row |
| C4 | Face-away cable curl | Dumbbell preacher curl, Strict EZ bar curl |
| C5 | Cross-body hammer curl | — |
| C6 | Dumbbell lateral raise | — |
| C7 | Farmer carry | Suitcase carry (one side), Goblet Carry, Trap Bar Carry |

In a curl slot the other curls count as alternatives, although they are variations of one movement. The lateral raise and hammer curl slots have none.

Side plank is also a recovery-routine item (4.6); as an alternative it is a `hold` (completion only, 15–20 s), as band pull-apart already is. Plank is a `timed` hold (5.4): a time in seconds for each set, starting at 45.

**Not offered, on purpose:** barbell back squat, conventional deadlift, barbell row and good morning (spinal load); Smith machine squat (axial load; hack squat gives the same work with the back supported); assisted pull-up (the weight is assistance, so a scheduled increase would make it easier); cable crunch, GHD sit-up and ab wheel (loaded spinal flexion); pull-up and chin-up (no load to progress); sled push (no sled here).

The exercise catalog is fixed: it ships with the app, and there is no UI to add custom exercises. Changing the catalog is a code change.

#### 4.5.1 ~~TRX alternatives~~
Removed in v1.22. The app has no TRX exercises, no `suspension` type and no TRX button. See the changelog for what happens to events already logged.

#### 4.5.2 Exercises added in v1.19
Catalog entries (name, cue, muscles, type, image) for these 16 are written during implementation. A swapped-in exercise takes the slot's sets and reps. **Start** is the pre-filled first weight (5.6): dumbbell values are per hand, machine and cable values are the stack setting, and the person can always log something else. Values are conservative guesses for a detrained 50-year-old with a sensitive back, scaled from the existing seeds; machine stacks differ between gyms, so the first logged session corrects them. Exercises that start at 0 jump to a first-loaded weight, as leg press and reverse lunge do (5.6).

| Id | Name | Type | Muscles | Alternative for (workout, slot) | Start |
|---|---|---|---|---|---|
| hack-squat | Hack Squat | machine | Quads, Glutes | Goblet squat (A1) · Leg press (B1) · Trap bar deadlift (C1) | 0 (empty sled), first loaded 20 |
| leg-extension | Leg Extension | machine | Quads | Goblet squat (A1) · Leg press (B1) | 30 lbs |
| seated-leg-curl | Seated Leg Curl | machine | Hamstrings | Dumbbell Romanian deadlift (A3) | 30 lbs |
| cable-glute-kickback | Cable Glute Kickback | cable | Glutes | Hip thrust (B3) | 10 lbs |
| cable-chest-press | Cable Chest Press | cable | Chest, Triceps, Shoulders | Dumbbell bench press (A2) | 15 lbs per handle |
| pec-deck-fly | Pec Deck Fly | machine | Chest | Dumbbell bench press (A2) | 40 lbs |
| incline-machine-press | Incline Machine Press | machine | Chest, Shoulders, Triceps | Incline dumbbell press (C2) | 40 lbs |
| machine-high-row | Machine High Row | machine | Lats, Upper back | Default of slot B2 | 40 lbs |
| one-arm-db-row | One-Arm Dumbbell Row (bench-supported) | dumbbell | Back, Lats, Biceps | Default of slot A4; Machine high row (B2) · Seated cable row (C3) | 20 lbs |
| single-arm-cable-row | Single-Arm Cable Row | cable | Back, Lats, Biceps | One-arm dumbbell row (A4) · Seated cable row (C3) | 20 lbs |
| cable-reverse-fly | Cable Reverse Fly | cable | Rear delts, Upper back | Reverse pec deck (A6) | 10 lbs per handle |
| chest-supported-rear-delt-raise | Chest-Supported Rear Delt Raise | dumbbell | Rear delts, Upper back | Reverse pec deck (A6) | 5 lbs |
| db-lateral-raise | Dumbbell Lateral Raise | dumbbell | Shoulders | Default of slots B5 and C6 | 5 lbs |
| plank | Plank | hold | Core | Default of slot A7; 45° back extension (B7) | none (timed hold, starts at 45 s) |
| goblet-carry | Goblet Carry | carry | Core, Grip, Upper back | Farmer carry (C7) | 25 lbs (one dumbbell) |
| trap-bar-carry | Trap Bar Carry (high handles) | carry | Grip, Traps, Core, Glutes | Farmer carry (C7) | the empty trap bar (45 lbs; 45–65 by bar) |

Load steps are the 5.3 defaults, with the small cable exercises (glute kickback, reverse fly, single-arm row) at +5, like face pull, and trap bar carry at +10 total, like the trap bar deadlift. Goblet carry is one dumbbell, trap bar carry is one total load: a carry card does not say "per hand" for them.

#### 4.5.3 Exercise images (optional local media)
The catalog may point to `app/img/<id>.gif` (or `.webp`, or `.mp4` for a clip, 4.5.6), but exercise images are optional. The existing 54 source URLs are third-party media without documented redistribution rights; see [`docs/MEDIA-RIGHTS-AUDIT.md`](MEDIA-RIGHTS-AUDIT.md). The six exercises of 4.5.4 are the exception: their images are original art by the repository owner, released under the repository's license, so they have no source URL and no credit line (the catalog marks them `original`). They are in `demo/media/<id>.gif` for the demo, and the owner's own copy in the git-ignored `app/img/` shows them in the app. When a local file is absent, the app uses its built-in placeholder.

- `scripts/image-sources.json` records source URLs for the existing media set. `scripts/fetch-images.mjs` is an optional downloader and is not part of the default preview or deployment path. Fetching a file does not grant rights to use or redistribute it.
- `app/img/` is not committed. `scripts/deploy-app.sh` skips image upload by default; `--include-images` uploads local files only and requires documented redistribution rights for every included asset.
- Any media included in a public demo or a distributable image pack must have a per-file record of creator/source, permission or license, required attribution, and permitted redistribution/modification.
- The service worker does not precache images; a supplied local image is cached the first time it is shown.
- The app has no Content-Security-Policy (removed in v1.19).
- The current production site already serves copies of the third-party images as public static files. This showcase spec does not remove those deployed files; review that existing use separately.

Where the 16 new images came from (each source URL was fetched and confirmed to be an image, 4 to 43 frames, except the LoadMuscle files, which are animated WebP):

| Exercise id | Source image URL | Credit (label and page) | Notes |
|---|---|---|---|
| hack-squat | https://www.strengthlog.com/wp-content/uploads/2020/04/hack-squat-machine.gif | StrengthLog: https://www.strengthlog.com/hack-squat/ |  |
| leg-extension | https://www.strengthlog.com/wp-content/uploads/2020/03/leg-extension-seated.gif | StrengthLog: https://www.strengthlog.com/leg-extension/ |  |
| seated-leg-curl | https://www.strengthlog.com/wp-content/uploads/2020/03/leg-curl-seated.gif | StrengthLog: https://www.strengthlog.com/seated-leg-curl/ |  |
| cable-glute-kickback | https://www.strengthlog.com/wp-content/uploads/2025/09/cable-glute-kickback.gif | StrengthLog: https://www.strengthlog.com/cable-glute-kickback/ |  |
| cable-chest-press | https://www.strengthlog.com/wp-content/uploads/2020/03/cable-chest-press.gif | StrengthLog: https://www.strengthlog.com/cable-chest-press/ |  |
| pec-deck-fly | https://www.strengthlog.com/wp-content/uploads/2020/04/pec-deck.gif | StrengthLog: https://www.strengthlog.com/pec-deck/ |  |
| incline-machine-press | https://fitnessprogramer.com/wp-content/uploads/2021/02/Incline-Chest-Press-Machine.gif | Fitness Programer: https://fitnessprogramer.com/exercise/incline-chest-press-machine/ | Plate-loaded lever machine; logo watermark. |
| machine-high-row | https://fitnessprogramer.com/wp-content/uploads/2023/06/Lever-High-Row.gif | Fitness Programer: https://fitnessprogramer.com/exercise/lever-high-row/ | Plate-loaded lever machine; logo watermark. |
| one-arm-db-row | https://www.strengthlog.com/wp-content/uploads/2020/03/Dumbbell-Row.gif | StrengthLog: https://www.strengthlog.com/dumbbell-row/ | Bench-supported one-arm row (checked). |
| single-arm-cable-row | https://www.strengthlog.com/wp-content/uploads/2020/04/cable-row-seated-single-arm.gif | StrengthLog: https://www.strengthlog.com/one-handed-cable-row/ |  |
| cable-reverse-fly | https://www.strengthlog.com/wp-content/uploads/2023/08/Reverse-cable-fly.gif | StrengthLog: https://www.strengthlog.com/reverse-cable-fly/ |  |
| chest-supported-rear-delt-raise | https://www.strengthlog.com/wp-content/uploads/2025/10/Reverse-Dumbbell-Flyes-on-Incline-Bench.gif | StrengthLog: https://www.strengthlog.com/reverse-dumbbell-flyes-on-incline-bench/ | Chest on an incline bench. |
| db-lateral-raise | https://www.strengthlog.com/wp-content/uploads/2020/12/Dumbbell-Lateral-Raise.gif | StrengthLog: https://www.strengthlog.com/dumbbell-lateral-raise/ |  |
| plank | https://cdn.jefit.com/assets/img/exercises/gifs/631.gif | Jefit: https://www.jefit.com/exercises/631/plank | Forearm plank, a person on a mat, 4 frames, no watermark (checked). |
| goblet-carry | https://exercises.loadmuscle.com/gifs/720/2916.webp | LoadMuscle: https://loadmuscle.com/exercises/kettlebell-goblet-carry | Animated WebP, not GIF; shows a kettlebell held at the chest (the closest found for a dumbbell); watermark. |
| trap-bar-carry | https://exercises.loadmuscle.com/gifs/720/2912.webp | LoadMuscle: https://loadmuscle.com/exercises/trap-bar-farmers-carry | Animated WebP, not GIF; watermark. |

- Incline machine press, machine high row, goblet carry and trap bar carry carry a site watermark. The goblet carry image shows a kettlebell held at the chest (the closest found for a dumbbell).
- Fitness Programer, LoadMuscle and Jefit are commercial sites. Because the images are copied, a source that later blocks downloads only matters for a re-fetch.
- Planfit and GymKee were not used: they publish video (MP4) only, which the card's image element cannot show.

#### 4.5.4 Exercises added in v1.22
Dumbbell options for the upper body. Catalog entries (name, cue, muscles, type, image) are in `app/js/seed/catalog.js`. A swapped-in exercise takes the slot's sets and reps (the one-arm press counts per side). **Start** is the pre-filled first weight (5.6), per hand unless noted. All six are supported or low in spinal load (4.5). Load step is the 5.3 default, +2.5 lbs per dumbbell, except the pullover, one dumbbell, +5.

| Id | Name | Type | Muscles | Alternative for (workout, slot) | Start |
|---|---|---|---|---|---|
| db-floor-press | Dumbbell Floor Press | dumbbell | Chest, Triceps | Dumbbell bench press (A2) · Incline dumbbell press (C2) | 20 lbs |
| db-chest-fly | Dumbbell Chest Fly | dumbbell | Chest | Dumbbell bench press (A2) | 10 lbs |
| db-pullover | Dumbbell Pullover | dumbbell | Lats, Chest | Machine high row (B2) | 20 lbs (one dumbbell) |
| seated-arnold-press | Seated Arnold Press | dumbbell | Shoulders | Seated dumbbell shoulder press (B4) | 15 lbs |
| half-kneeling-one-arm-db-press | Half-Kneeling One-Arm Dumbbell Press | dumbbell | Shoulders, Core | Seated dumbbell shoulder press (B4) | 10 lbs |
| incline-bench-db-y-raise | Incline-Bench Dumbbell Y Raise | dumbbell | Rear delts, Lower traps | Reverse pec deck (A6) | 5 lbs |

Also offered in more slots (no new entry): Incline dumbbell press in A2, Dumbbell bench press in C2, One-Arm Dumbbell Row in B2.

#### 4.5.5 Exercises added in v1.24
Curls. Catalog entries (name, cue, muscles, type) are in `app/js/seed/catalog.js`. Each has a third-party image (4.5.6), not cleared for redistribution (`docs/MEDIA-RIGHTS-AUDIT.md`). **Start** is the pre-filled first weight (5.6).

| Id | Name | Type | Muscles | Default of | Start |
|---|---|---|---|---|---|
| db-preacher-curl | Dumbbell Preacher Curl | dumbbell | Biceps | slot A5 | 10 lbs per hand |
| ez-bar-curl | Strict EZ Bar Curl | barbell | Biceps | slot B6 | 30 lbs (bar included) |
| face-away-cable-curl | Face-Away Cable Curl | cable | Biceps | slot C4 | 10 lbs per side |
| cross-body-hammer-curl | Cross-Body Hammer Curl | dumbbell | Brachialis, Forearms | slot C5 | 15 lbs per hand |

#### 4.5.6 Images of the exercises added in v1.24
Where the four curl images came from. Three are GIFs from StrengthLog:

| Exercise id | Source image URL | Credit (label and page) | Notes |
|---|---|---|---|
| db-preacher-curl | https://www.strengthlog.com/wp-content/uploads/2020/03/Dumbbell-Preacher-Curl.gif | StrengthLog: https://www.strengthlog.com/dumbbell-preacher-curl/ | Shows the incline-bench version. |
| ez-bar-curl | https://www.strengthlog.com/wp-content/uploads/2024/11/EZ-curl.gif | StrengthLog: https://www.strengthlog.com/ez-curl/ | Shows a free-standing curl, not against a wall. |
| face-away-cable-curl | https://www.strengthlog.com/wp-content/uploads/2024/11/Bayesian-curls.gif | StrengthLog: https://www.strengthlog.com/bayesian-curl/ |  |

The cross-body hammer curl shows the whole of a video the owner supplied, as a silent H.264 `.mp4` (`app/img/cross-body-hammer-curl.mp4`, about 19 s; a GIF of it was eight times the size). The video is someone else's, so it is not original art and is not cleared for redistribution. It has no source URL, so `scripts/fetch-images.mjs` cannot fetch it, and no credit line yet (the catalog marks it `clip`).

The card plays a clip muted and looping, in a box up to 420 px high, since the video is upright; a tap pauses or starts it, which also covers a phone that will not start it by itself. The app loads the file whole and plays it from memory, so the service worker caches it for offline like an image. If it cannot be loaded, the card shows the placeholder.

### 4.6 Tuesday/Thursday sitting recovery routine (~10 min, at home)
2 rounds. Shown as guidance only: one card per exercise with prescription and cue. Nothing is checked off, logged, or synced.

| Exercise | Prescription | Cue to display |
|---|---|---|
| Half-kneeling hip flexor stretch | 30 s per side | Squeeze the glute of the back leg. |
| Glute bridge | 12 reps | Pause at the top. |
| McGill curl-up | 5 holds × 8–10 s | One knee bent, hands under lower back; lift head and shoulders only slightly. |
| Side plank | 15–20 s per side | From knees if needed. |
| Bird dog | 5 per side, 8–10 s hold | Hips level. |
| Open book thoracic rotation | 5 per side | Lying on side, rotate top arm open. |
| Band pull-apart | 15 reps | Arms straight, squeeze shoulder blades. |
| Dowel hip hinge | 5 reps | Dowel touches head, upper back, and tailbone throughout. |

Band pull-aparts here are light activation, not a training stimulus; no progression.

---

## 5. Progression rules (the core logic)

Implement as **pure functions** with unit tests. These rules drive the "suggested weight" and "suggested sets" shown when a session starts, next to the weights used last time.

**v1.13 scope.** The app shows last session's sets, pre-fills the suggestion in an editable box, and after a few weeks prompts a load increase (5.12). Struck-through text is removed and not built.

### 5.1 Phases
- **Phase 1 (program weeks 1–4):** the full set counts from Section 4.3 (v1.14; it was 2 working sets per exercise). Target effort: stop with ~3 reps left (RIR 3).
- **Phase 2 (week 5 onward):** the same set counts. Target effort: 1–2 reps left (RIR 1–2).
- Program week = weeks elapsed since `programStartDate` (stored on UserProfile; user-editable), counted in Pacific-time calendar days. Initial value: **2026-09-28** (a Monday, the first Workout A), so that day is program week 1, Phase 1.
- Display the current phase and target effort on the session screen, in plain words ("stop each set with about 3 reps left").

### 5.2 Base load and suggestion (weighted exercises)
For each exercise, look at the most recent completed session containing that exercise (working sets only). If that session's working sets used different weights (a ramp from the first set to the last, or a manual override), the heaviest weight used is the **base load**. History, the "last increase" and the scheduled increase (5.12) use the base load; the weight each set opens at is that set's own weight (below).
- **Each set starts from last time (v1.21).** Set *n* is pre-filled with the weight set *n* had in that session. A set number that was not logged (skipped, or a shorter session) takes the weight of the set before it, or the first logged set's weight if there is none; a set beyond what was logged takes the weight of the set before it, and logged sets beyond today's plan are ignored. Flat weights give the same weight on every set, as before. Reps and a carry's distance are not pre-filled from last time (6.3).
- The suggestion is that pre-fill (hold), or that pre-fill plus one increment on every set when a scheduled increase is due (5.12; a set at 0 goes to `firstLoadedWeightLbs`). The screen shows last session's sets ("Last: 25 × 12 · 30 × 12 · 35 × 11") and the suggestion ("Suggested: 25 / 30 / 35 lbs", or "Suggested: 35 lbs" when the sets are the same) next to the dials, and each dial is editable. Back extension's load (5.4) and the pushup levels follow last time set by set in the same way.
- Each logged set records its own pre-fill as `suggestedWeightLbs` (or `suggestedLevel`), so a changed set is one that differs from its own suggestion (8).
- ~~1. If **every working set** reached the **top of the rep range** → suggest increasing the load next time and target the bottom of the rep range.~~
- ~~2. Else if reps fell **below the bottom of the range** on at least one set in **each of the last 2 sessions** → suggest reducing load ~10% (rounded to available increment).~~
- ~~3. Else → suggest the same load, and aim to add reps.~~

For per-side exercises (reverse lunge, Pallof press, dead bug), reps are per side.

### 5.3 Load increments (defaults, user-editable per exercise)
| Type | Increment |
|---|---|
| Dumbbell, one dumbbell (goblet squat, box squat) | +5 lbs |
| Dumbbell, one in each hand (all other dumbbell exercises) | +2.5 lbs per dumbbell |
| Barbell / trap bar | +10 lbs total |
| Machine / cable | +10 lbs (or next stack plate); face pull +5 lbs |
| Carry | +5 lbs per hand |
| ~~Bodyweight loadable~~ | ~~+5 lbs (plate held to chest)~~ (no progression, see 5.4) |

Since v1.24 the reverse pec deck, the Strict EZ Bar Curl and the Face-Away Cable Curl go up by +5, like the face pull. Exercises added in v1.19 (4.5.2) use these defaults, with the exceptions noted there: cable glute kickback, cable reverse fly and single-arm cable row +5; trap bar carry +10 total; goblet carry (one dumbbell) +5. Exercises added in v1.22 (4.5.4) use the 2.5 per dumbbell default, except the dumbbell pullover (one dumbbell) +5.

### 5.4 Bodyweight exercises
**Timed hold (plank, v1.22).** The time held is logged for each set, in whole seconds (`holdSeconds`). A set opens at the seconds that set had last time, else 45; a set not logged last time takes the one before it. The app never suggests a longer time. A set with no time is left out when the exercise is ticked.
**v1.13: no progression logic for bodyweight-based exercises** (dead bug, 45° back extension, pushup ladder). They show sets, reps and last time, and the weight or level box is pre-filled with the last value used (or the starting value) and stays editable; the app never suggests a change. The rules below are struck except first-loaded weights (which apply to the weighted exercises that start empty) and the recovery routine note.
- ~~**Bodyweight (dead bug):** no load. When all sets hit the top of the range, show a text hint suggesting a harder variation or slower tempo (no auto-change).~~
- ~~**Bodyweight loadable (45° back extension):** load starts at 0 (bodyweight). Apply double progression (5.2); when all sets hit the top of the range, suggest adding the increment (0 → 5 lbs → 10 lbs …). Never suggest a negative load; a reduction from 5 lbs goes to 0.~~
- **First-loaded weight:** any exercise whose current load is 0 and has `firstLoadedWeightLbs` set jumps to that value on its first increase instead of the normal increment (e.g. hip thrust 0 → 45 lb empty bar; reverse lunge 0 → 10 lbs per hand). ~~A reduction below `firstLoadedWeightLbs` goes to 0.~~
- **Recovery routine items** are guidance only; no progression.
- ~~**Suspension (TRX):** load is the level (1–5), not weight. Apply double progression (5.2) with levels in place of load: when every working set reaches the top of the rep range, suggest the next level (max 5) at the bottom of the range; if reps fall below the bottom of the range on a set in each of the last 2 sessions, suggest dropping one level (min 1). At level 5 and top of range, show a hint to add slower lowering (3 s) or switch back to the loaded gym exercise. The level field replaces the weight field in the set-logging UI (stepper 1–5), pre-filled with the suggested level and always editable. No ramp-up sets, no calibration prompts, not affected by the back pain gate (not flagged loadsBack). Suspension holds (TRX plank) follow the hold rules: completion only.~~
- ~~**Bodyweight ladder (pushup):** progress by reps, then by variation. Each variation has its own rep range. When every working set reaches the top of the current level's range, suggest moving up one level at the bottom of the next level's range, with the increase highlight from 6.3 (label "↑ Next level · Earned"). If reps fall below the bottom of the range in each of the last 2 sessions at a new level, suggest dropping back one level. Scheduled increases (5.12) do not apply. The user can pick any level manually.~~

  | Level | Variation | Reps | Cue |
  |---|---|---|---|
  | 0 | Incline pushup (hands on bench) | 10–20 | Regression only; used if dropping back from level 1. |
  | 1 | Standard pushup (start here) | 10–20 | |
  | 2 | Tempo pushup | 8–15 | 3 s lowering, 1 s pause at the bottom. |
  | 3 | Feet-elevated pushup | 8–15 | Feet on a step or bench, 12–18 in. |
  | 4 | Deficit pushup | 8–15 | Hands on pushup handles or dumbbells; chest below hand level. |
  | 5 | Weighted pushup | 8–15 | Weight vest or loaded backpack; then progress load by +5 lbs using double progression (5.2). |


### ~~5.5 Ramp-up sets~~ — removed (v1.13)

Not built. The original text is kept for reference.

- ~~Generated before the **first exercise of Superset 1 and Superset 2** (slots 1 and 3) when that exercise has a suggested working weight.~~
- ~~Ramp set 1: 50% of working weight × 8 reps. Ramp set 2: 75% × 4 reps.~~
- ~~Round each to the exercise's load increment (nearest; exact ties round up). Omit a ramp set if it rounds to 0 or equals the working weight.~~
- ~~No ramp sets for bodyweight, bodyweight_loadable, or carry types, when the working weight is 0, or during an exercise's calibration sessions (5.6).~~
- ~~Ramp sets are logged with `isRampUp = true` and excluded from progression and volume stats.~~

### 5.6 Starting weights ~~and calibration~~

**Starting weights.** Every exercise has a seeded `startingWeightLbs`, used as the suggested weight when the exercise has no history. The suggestion is **pre-filled as the default in every set's weight field, and the user can always log a different weight**. The logged (actual) weight, not the suggestion, drives all future progression. Starting weights are editable in Settings. Values are conservative for a detrained 50-year-old with a sensitive lower back; back-loading hinges start lightest on purpose.

Dumbbell values are per hand. Leg press values are added plates, excluding the sled.

| Exercise | startingWeightLbs | firstLoadedWeightLbs | Note to display |
|---|---|---|---|
| Goblet squat | 20 | — | One dumbbell |
| Dumbbell bench press | 20 | — | |
| Dumbbell Romanian deadlift | 15 | — | Learn the hinge first |
| Chest-supported row | 20 | — | |
| Dead bug | 0 | — | Bodyweight |
| Face pull | 20 | — | Cable stacks vary by machine |
| Leg press | 0 | 50 | Empty sled; next step one 25-lb plate per side |
| Lat pulldown | 60 | — | |
| Hip thrust | 0 | 45 | Bodyweight first, then empty bar |
| Seated dumbbell shoulder press | 15 | — | |
| Pushup | 0 (ladder level 1, standard) | — | Target 10 reps per set to start |
| Pallof press (alternative) | 10 | — | |
| 45° back extension | 0 | — | Bodyweight |
| Trap bar deadlift | = `trapBarWeightLbs` (default 45) | — | Empty trap bar; bar weight varies 45–65 lbs, set in Settings |
| Incline dumbbell press | 20 | — | |
| Reverse lunge | 0 | 10 | Bodyweight first |
| Seated cable row | 60 | — | |
| Farmer carry | 35 | — | |
| One-arm dumbbell row | 20 | — | |
| Dumbbell preacher curl | 10 | — | |
| Reverse pec deck | 20 | — | |
| Machine high row | 40 | — | |
| Dumbbell lateral raise | 5 | — | |
| Strict EZ bar curl | 30 | — | Bar included |
| Face-away cable curl | 10 | — | |
| Cross-body hammer curl | 15 | — | |

**No history (v1.14).** An exercise whose `startingWeightLbs` is 0 and that has a `firstLoadedWeightLbs` (leg press 50, hip thrust 45, reverse lunge 10) pre-fills its first-loaded weight instead of 0, and the person can still log less. Once a weight has been logged, the pre-fill is that (5.2), including a logged 0.

Exercises added in v1.19 have their seeded starting weights, and hack squat (0, first loaded 20), in 4.5.2 rather than in this table. Swapped-in alternatives without a seeded value (box squat, machine row, and the other older alternatives): no pre-fill; prompt the user to enter a weight they could lift for the top of the range with ~3 reps to spare.

~~Calibration~~ — removed (v1.13). The first sessions of an exercise are not special; the starting weight is only a pre-fill. Original text, struck:

~~**Calibration.** An exercise's first 2 completed sessions are calibration sessions (`isCalibration` on its SetLogs). During calibration, after each working set of a weighted exercise, show a one-tap prompt: "How did that feel?"~~
- ~~**Too easy** (could do 5+ more reps than the top of the range) → next set's pre-filled weight goes up one increment (or to `firstLoadedWeightLbs` from 0).~~
- ~~**About right** → no change.~~
- ~~**Too hard** (couldn't reach the bottom of the range with good form) → next set's pre-filled weight goes down one increment (minimum 0).~~

~~The prompt is skippable. After calibration ends, normal double progression (5.2) applies.~~

### 5.7 Examples (use as unit test cases)
Struck examples belong to removed rules (v1.13). Unless stated otherwise, assume no scheduled increase (5.12) is due.

- ~~Goblet squat, range 8–12, last session 3×12 at 35 lbs → suggest 40 lbs, target 8 reps.~~
- Goblet squat, last session 12, 11, 10 at 35 lbs → suggest 35 lbs, add reps.
- ~~Lat pulldown, range 10–12, last two sessions each had a set of 8 at 100 lbs → suggest 90 lbs.~~
- ~~Reverse lunge 8 per leg (repMin = repMax = 8), 2×8 achieved → suggest +5 lbs.~~
- Phase 1 week 2 → Workout A shows its full set counts (2, 3, 2, 3, 3, 2, 2).
- ~~Back extension, last session 2×15 at 0 lbs → suggest 5 lbs, target 10 reps.~~
- ~~Back extension at 5 lbs, below 10 reps on a set in each of the last 2 sessions → suggest 0 lbs.~~
- ~~Trap bar deadlift working weight 135 lbs (increment 10) → ramp sets 70 × 8 (67.5 rounds to 70) and 100 × 4 (101.25 rounds to 100).~~
- ~~Goblet squat working weight 15 lbs (increment 5) → ramp sets 10 × 8 (7.5 rounds to 10) and 10 × 4 (11.25 rounds to 10); both kept since neither is 0 or 15.~~
- ~~Hip thrust with no history → no ramp sets.~~
- ~~Face pull (slot 6) → never gets ramp sets.~~
- Dumbbell bench press, no history → pre-filled 20 lbs on every set; user logs 25 instead → 25 is stored as actual, 20 as suggested.
- ~~Goblet squat calibration, set 1 at 20 lbs rated "Too easy" → set 2 pre-filled at 25 lbs.~~
- ~~Dumbbell RDL calibration, set 1 at 15 lbs rated "Too hard" → set 2 pre-filled at 10 lbs.~~
- ~~Hip thrust, last session 2×12 at 0 lbs (range 10–12) → suggest 45 lbs, target 10 reps.~~
- ~~Reverse lunge, last session 2×8 at 0 lbs → suggest 10 lbs.~~
- ~~Goblet squat suggested 40, user logs 35 and completes 3×12 → next suggestion is 40 (progression uses actual weight).~~
- ~~Program week 11 → deload: Workout A shows 2 sets for 3-set exercises and 1 set for 2-set exercises, at the base load, no increases.~~
- ~~Program weeks 11 and 18 are scheduled deloads; weeks 10 and 12 are not.~~
- ~~Manual deload started in program week 9 → next scheduled deload is week 16.~~
- ~~Back pain before = 5; Dumbbell RDL base 25 lbs with all sets at top of range → suggest 25 (gated); Dumbbell bench press in the same session still progresses normally.~~
- ~~Back pain before not entered → no gate applied.~~
- ~~Lat pulldown with the reduction rule firing in week 8 and again in week 14 → "stalled" flag (2 reductions within 9 weeks).~~
- ~~Pushup level 1, last session 20, 20, 20 → suggest level 2 (tempo), target 8 reps, highlighted "Next level".~~
- ~~Pushup level 1, last session 14, 12, 10 → stay at level 1.~~
- ~~Pushup level 2, below 8 reps on a set in each of the last 2 sessions → suggest level 1.~~
- ~~Pushup at level 1 for 5 weeks without reaching 3×20 → no scheduled increase (ladder exercises excluded).~~
- Workout B in Phase 1 → the Strict EZ Bar Curl shows 3 sets, and 3 sets in Phase 2 too; ~~in a deload week, 2 sets~~.
- ~~Pushup is never flagged loadsBack and never gets ramp-up sets.~~
- ~~TRX row at level 2, last session 3×15 → suggest level 3, target 10 reps, highlighted "↑ Level 3 · Earned".~~
- ~~TRX row at level 3, reps not at top, 21 days since last level increase → suggest level 4, "Scheduled".~~
- ~~TRX chest press at level 1, below the bottom of the range in each of the last 2 sessions → stays at level 1 (minimum).~~
- ~~TRX row at level 5 with 3×15 → stays at level 5; show the slower-lowering hint.~~
- Swapping Dumbbell bench press → Pushup pre-fills level 1 with no history; ~~no ramp-up sets~~.
- Dumbbell bench press, last session 25 × 12, 30 × 12, 35 × 11 → the dials open at 25, 30 and 35 and the suggestion reads "Suggested: 25 / 30 / 35 lbs" (not 35 on every set).
- Dumbbell bench press, last session 35, 35, 35; the user changes set 1 to 40 → sets 2 and 3 follow to 40. Last session 25, 30, 35 and set 1 changed to 30 → set 2 stays 30 and set 3 stays 35.
- Dumbbell bench press, last session only sets 25 and 30, plan 3 sets → the dials open at 25, 30, 30. Last session set 2 skipped (25, then 35 as set 3) → 25, 25, 35. Last session 4 sets → the first three.
- Pushup, last session at levels 2, 3, 3 → the dials open at levels 2, 3, 3.
- Dumbbell bench press, last session 25, 30, 35, scheduled increase due (5.12) → the dials open at 27.5, 32.5, 37.5 and the increase text reads "↑ +2.5 lbs on each set · Scheduled".
- Dumbbell bench press, last session 25, 30, 35, now logged as 25, 32.5, 35 → each set records its own suggestion (25, 30, 35), and the next session opens at 25, 32.5, 35.

### ~~5.8 Deload weeks~~ — removed (v1.13)

Not built; there are no deload weeks, banners or controls. The original text is kept for reference.

- ~~Schedule: the first deload is program week 11 (after Phase 1 plus 6 Phase 2 weeks). After any deload, the next is scheduled 7 program weeks later (6 training weeks + 1 deload). Phase 1 has no deload.~~
- ~~In a deload week, every session uses: working sets = ceil(normal set count ÷ 2); weight = the exercise's base load (no increase); target RIR 3–4. Ramp-up sets still apply. No calibration prompts.~~
- ~~Deload sessions are stored with `isDeload = true` and excluded from progression (5.2), stall detection (5.10), and the "weight increase next time" callouts.~~
- ~~User controls on Home and in Settings: **Start deload week now** (marks the current program week as a deload; the schedule restarts from it) and **Postpone 1 week** (allowed once per scheduled deload).~~
- ~~Show a banner on Home and the session screen during a deload week: "Deload week: same weights, half the sets. Let your joints and back catch up."~~

### ~~5.9 Back pain gate~~ — removed (v1.13)

Not built. The back pain rating is gone from the app altogether (v1.16). The original text is kept for reference.

- ~~At session start, prompt for back pain before (0–10, one tap, skippable).~~
- ~~Exercises flagged `loadsBack = true` (seed: goblet squat, dumbbell Romanian deadlift, trap bar deadlift, 45° back extension, farmer carry): if back pain before is **above 3**, the suggestion never increases load for that session; it stays at the base load (reductions still apply). Show a note on those exercises offering the back-friendly swap (4.5).~~
- ~~Other exercises progress normally.~~

### ~~5.10 Stall detection~~ — removed (v1.13)

Not built. The original text is kept for reference.

- ~~Because scheduled increases (5.12) raise load at least every 3 weeks, a stall shows up as repeated reductions rather than a flat load.~~
- ~~An exercise is **stalled** if the reduction rule (5.2 rule 2) has fired **2 or more times within the last 9 weeks**.~~
- ~~Show a "stalled" badge on the exercise and in exercise history with tips: "Weight is going up faster than your reps can follow. Check sleep and protein, or consider turning off scheduled increases for this exercise." No automatic change.~~
- ~~Clears after 9 weeks without a reduction.~~

### ~~5.11 Expected pace~~ — removed (v1.13)

Not built. The original text is kept for reference.

~~Each exercise is performed about once a week (A/B/C rotation). "Earned" increases come from performance (5.2); scheduled increases (5.12) fill in every 3 weeks otherwise. Show this guide in exercise history so the user can judge progress:~~

| ~~Exercise group~~ | ~~Typical load increase in the first 3 months~~ |
|---|---|
| ~~Leg press, trap bar deadlift, hip thrust~~ | ~~Every 1–3 weeks~~ |
| ~~Machine/cable upper body (pulldown, rows, face pull)~~ | ~~Every 2–4 weeks~~ |
| ~~Dumbbell exercises (a 5-lb jump is a large % change)~~ | ~~Every 3–5 weeks~~ |
| ~~Back extension, carries~~ | ~~Every 3–6 weeks~~ |

~~Note to display: "Progress slows after the first few months. Adding reps counts as progress too."~~

### 5.12 Scheduled increases (every 3 weeks, per exercise)
Tracked independently for each exercise.
- **Timer start:** the date of the exercise's last load increase (a session whose heaviest weight is above the previous session's, whether it followed a suggestion or a manual override to a heavier weight). If there has been no increase yet, the timer starts on the date of its first completed session.
- **Trigger:** at the first session on or after timer start + `scheduledIncreaseDays` (default 21), the suggested weight on every set = that set's weight last time + one increment (or `firstLoadedWeightLbs` from 0), so a ramp keeps its shape (a goblet squat at 25 / 30 / 35 becomes 30 / 35 / 40). Readiness is not checked and no warning is shown. Target reps = bottom of the rep range.
- ~~If an earned increase (5.2 rule 1) is already due, apply only that one increase (never two increments at once).~~ An increase is always exactly one increment.
- **Precedence:** a due scheduled increase is applied; otherwise the suggestion holds at last time's weights (5.2). (Removed: ~~1. deload week~~, ~~2. reduction~~, ~~3. back pain gate~~.)
- The increase applies to the suggestion only. The weight field stays editable; if the user logs the old weight instead, the timer does not reset (it resets only when a heavier weight is actually logged), so the next session suggests the increase again.
- Not applied to bodyweight-based exercises (5.4: no progression), holds, or exercises with no starting weight and no history. ~~For suspension exercises, a scheduled increase is +1 level (max 5).~~
- ~~Ramp-up sets (5.5) are calculated from the increased weight.~~
- Settings: global on/off and interval (days); per-exercise on/off.

Test cases:
- Lat pulldown last increased on Oct 1 to 70 lbs, reps not at top of range; next session Oct 22 → suggest 80 lbs, source "scheduled".
- Same exercise, session on Oct 20 → suggest 70 lbs (hold).
- ~~Goblet squat all sets at top of range and scheduled increase also due → suggest +5 only, source "earned".~~
- ~~Scheduled increase due but reduction rule fires → suggest the reduced weight, source "reduction".~~
- ~~Scheduled increase due, back pain before = 5 on a loadsBack exercise → hold this session, increase suggested next session.~~
- ~~Scheduled increase due in program week 11 (deload) → no increase; applied at first session of week 12.~~
- Suggested 80 (scheduled), user logs 70 → next session suggests 80 again.
- Hip thrust at 0 lbs, 21 days since its first completed session → suggest 45 lbs.
- Scheduled increases turned off for an exercise → no increase is suggested; the suggestion holds at the base load.

---

## 6. Features (v1 scope)

### 6.1 Authentication and sync
- Sign-in required (single user today, but data model is per-user). The user signs in with an email address and a single permanent **6-digit PIN** (Cognito's minimum password length is 6, so a shorter PIN is not possible).
- Data syncs across phone and desktop via the backend.

### 6.2 Home / Today screen
- Home is the v0.2 viewer's page (v1.14, 0.B.1): a slim header (one status line such as "Wed · Workout B · 0/6 done", which opens to the day pills Monday to Sunday, then three icon buttons (History, Settings, sign out, two taps) after a divider, and the save state; a dot for whether the work is saved; a theme button) over the day's swipe carousel of cards. There is no Start button: the next workout (A/B/C by rotation) is shown as cards, and it starts when the first exercise is marked done. The no-consecutive-days warning shows above the cards if applicable.
- **Landscape (v1.18).** On a phone turned sideways (landscape, under 500 px high) a card is two columns: the form GIF, sized to the screen height, on the left; the title, the log dials and the tick, then the description and Options, on the right. Portrait keeps the single column.
- On Tuesdays and Thursdays the cards are the recovery routine (4.6), with a last card to show the workout instead (a workout is never blocked). Picking a day pill shows that day's cards.
- **Finished workouts.** ~~A "Finished workouts" card on Home listing the last 7 days (v1.15).~~ Moved to History by date (6.6, v1.17). A finished workout never changes which workout is next (rotation, 4.1).
- ~~Deload banner during a deload week (5.8), and the Start deload / Postpone controls.~~

### 6.3 Workout session (most important screen; phone-first)
- **Exercises in one horizontal swipe carousel, as in the v0.2 viewer (0.B.1)** (v1.14): one card per swipe with the neighbours peeking, in slot order, labelled "Exercise 2 of 6" (v1.19: there are no supersets, so no grouping, no superset colour and no "Finisher"; do all sets of an exercise before the next). Each card shows: suggested weight, target reps, set count for the current phase, and last session's result (e.g. "Last: 35 × 12, 12, 11"). ~~Ramp-up sets shown above the first working set for slots 1 and 3, visually distinct.~~
- **Logging (v1.14): one tick per exercise.** At the bottom of the card, where the viewer had "mark this exercise as done", a barrel dial per set holds the weight and one shared dial holds the reps; each shows one value, a weight dial already at that set's weight from last time (5.2) and the reps dial at the recommended reps, and turns in 2.5 lb notches (drag up for more, down for less, or tap its upper or lower half). With a mouse wheel over a dial (v1.25), one click of the wheel is one notch, down for more; a continuous scroll, as from a trackpad, moves one notch for each notch of travel. One tick logs every set of the exercise at once; after that the card shows a one-line summary with Edit and Undo. A weight that differs between sets is set on that set's dial; a dial changed on a set carries to the sets after it only while they started out with the same value (below). Levels (pushups) use dials of 1 to 5, carries a distance dial, and plank a seconds dial per set (5 s notches, no reps dial). No RIR. The layout follows what was asked for: the GIF is the hero at the top of the card, with the cue, muscles and the Options list above the dials.
- **Options list (v1.22).** Opening **Options** shows the alternatives in a panel three rows tall; with more than three it scrolls inside the panel (touch, wheel or scrollbar), and a list of three or fewer is shown whole. A row keeps its size (thumbnail, name, **Use this**). There is no limit on how many alternatives a slot has (4.5). **What is listed (v1.23).** Every choice for the slot except the exercise on the card, which the card already names. After a swap the first row is the original exercise with a **Revert** button (it clears the swap, 4.5), then the other alternatives with **Use this**; there is no "In use" row. **Revert** is drawn in reversed colours (dark background with bright text on the light theme, the other way round on the dark theme); **Use this** is unchanged. A swapped card has no "Swapped from" note: the original is reached from this list.
- **Linked while equal (v1.21).** Changing the weight (or pushup level) on one set moves the sets after it that were pre-filled with the same value as the set before them, so a flat 35 / 35 / 35 follows set 1 (set 1 to 40 gives 40 / 40 / 40). A set that last time's ramp made different keeps its own value (25 / 30 / 35 with set 1 changed to 30 gives 30 / 30 / 35), and earlier sets never change.
- For the pushup ladder, the weight field is replaced by a level dial (1–5) with the level's description shown on tap.
- **Increase highlight:** when the suggested weight is higher than the previous session's base load, the weight field and exercise header use a distinct accent color and bold weight, with an up-arrow badge and text such as "↑ +5 lbs from 25 · Scheduled", or "↑ +5 lbs on each set · Scheduled" when the sets differ. Meaning must not rely on color alone (arrow + text always shown). The highlight stays for that session only.
- ~~Calibration prompt after each working set during an exercise's first 2 sessions (5.6).~~
- ~~Back pain before is an optional field asked at session start (one tap, skippable); it changes no suggestion.~~ Removed (v1.16).
- ~~Deload banner and halved set counts during deload weeks (5.8).~~
- Swap exercise (Section 4.5). Tap exercise name for cues.
- Optional session field: notes. (~~Back pain rating 0–10, before and after~~: removed, v1.16.)
- **Draft safety:** an in-progress session must survive a page refresh, app switch, or dropped gym Wi-Fi. Persist the draft locally and save to the backend on finish (and opportunistically during the session).
- Finish → summary screen showing total working sets, session duration, and any "weight increase next time" callouts. The summary has an **Edit workout** button (6.3, v1.15).
- **Editing a finished workout (v1.15).** A finished workout can be reopened from History by date (6.6) or from its summary. It shows the same cards as during the workout, for that workout's day: the same exercises (swaps as they were), what was ticked with its summary line and Edit and Undo, and the rest with their dials at what was suggested for that day. Ticking an exercise logs its sets into the workout; Edit and Undo change or remove the logged sets. The workout keeps its date, start and finish times and notes; swapping an exercise, Finish and Discard are not offered (a swap is for the next workout, and a finished workout is not deleted). Weights and reps logged this way count for the next suggestions like any others (5.2, 5.12), because they are sets of that workout.

### 6.4 Activity log — removed
Steps, dance classes, hikes, and mobility are tracked on the Apple Watch. Nothing is logged in this app.

### 6.5 Body metrics — removed
DEXA, waist, and body weight are not tracked in this app.

### 6.6 History (v1.17)
Opened from the History icon in the header. A switch at the top picks **By exercise** or **By date**.
- **By exercise.** Exercises grouped under Workout A, B and C (each slot's current exercise, swaps included, then anything else logged in that workout). A row shows the exercise and its last session ("Mon Sep 28 · 25 lbs × 10, 10, 9", or "Not logged yet"). A badge "↑ due" shows when a scheduled increase is pending (5.12). Tapping a row opens the exercise.
- **Exercise detail.** The date of the last increase and the next scheduled increase date (or "Off"; "Not used" for bodyweight-based exercises, which have no progression, 5.4). A chart with a switch between **Top set** (heaviest weight; the level for pushups; the longest hold in seconds for plank; the longest distance for a carry) and **Volume** (working-set volume: weight × reps summed, reps alone for bodyweight; ramp sets excluded), with each increase marked. A table of past sessions, newest first: date and workout, the sets, the top value. Tapping a row opens that workout for editing (6.3).
- **By date.** Every finished workout, newest first, grouped "This week", "Last week", then by month (Weeks start on Monday, Pacific dates). A row shows the workout letter, the date, exercises done of the total, working sets, duration, and an **Edit** button that opens the workout as in 6.3. A workout logged before the v1.24 program change (dated before 2026-12-27 and holding none of its curls) is counted against the slots it had then: A 6, B 6, C 5. A workout with an exercise that was not ticked carries an amber "1 missing" tag (more than one: "2 missing"). This replaces the Home card of v1.15.
- Empty states say what to do ("No finished workouts yet. Finish one and it shows up here.").

### 6.7 Settings (v1.20: depends on the mode)
The app runs in one of three modes (docs/SHOWCASE-AND-SELF-HOST-SPEC.md, section 3). Settings is the heading followed by the mode's own content.
- **Synced** (the sync settings in the app config are complete; unchanged from v1.17). Sync: what the Phase B panel shows, moved here from Home: status, last sync and how long it took, events waiting to upload, events on this device, where they are stored, anything the server set aside, and the recent events. Buttons: **Sync now** and **Add test note**.
- **Local only** (no sync settings; no account and no network). Three cards. **Storage:** whether workouts are saved on this device (or the browser is keeping them in memory only), how many events it holds and how many workouts are finished. **Export backup:** downloads `strength-events-<date>.json` as `{ exportedAt, count, events }`, the file `scripts/export-data.mjs` writes; there is no import in the app. Under it: "Moving to your own AWS deployment? Export a backup, then upload it with `scripts/post-events.mjs` (see the self-hosting guide)." **Clear data on this device:** two taps; the first reads "Tap again to delete all workouts on this device. Export first if you want a copy."; the second deletes the local database and the app's saved values (the theme choice stays) and reloads into an empty app.
- **Demo** (the public sandbox). A short explanation, **Reset demo** (two taps) and a link back to the project page.
- Sign out stays in the header (6.2), in synced mode only (local-only and demo have no account).
- ~~Program start date, recovery days, units.~~ Not built. The start date stays 2026-09-28, the recovery days Tuesday and Thursday.
- ~~Per exercise: starting weight, first-loaded weight, load increment; trap bar weight; scheduled increases on/off, interval, per-exercise on/off.~~ Not built. Defaults apply (5.3, 5.6, 5.12). The engine still reads `setting.changed` events for these keys, so a value can be set by a script if ever needed.
- ~~Export all data as JSON (and CSV of logged sets).~~ Not a screen in synced mode: `scripts/export-data.mjs` writes the JSON and the CSV (archive/DEPLOYMENT-PLAN-history.md section 15e). Local-only mode has Export backup (above), which writes the JSON.

---

## 7. Out of scope for v1
- Protein / nutrition tracking (planned for v2).
- Activity tracking (steps, dance classes, hikes, mobility logs) and body metrics (DEXA, waist, weight): not tracked in this app (v1.10).
- Wearable integrations (Apple Health, Google Fit, Garmin). Steps and other activity are not tracked in this app at all.
- Push notifications.
- Program builder UI beyond swaps; custom exercise entry (the catalog is fixed, v1.11).
- A screen for the program and exercise settings, and in-app export (v1.17).
- Social or multi-user features, AI coaching.

---

## 8. Data model (logical; adapt to the chosen backend)

All records belong to an owner (the signed-in user). Storage is an append-only event log (one event per change, edits are later events on the same entity, state is derived by replaying events); see DEPLOYMENT-PLAN.md and API-CONTRACT.md. The static seed data below ships with the app code; only user-generated records (sessions, set logs, settings, swaps, deloads) are stored as events.

- **UserProfile**: programStartDate (initial value 2026-09-28), recoveryDays (default [Tue, Thu]), trapBarWeightLbs (default 45), scheduledIncreasesEnabled (default true), scheduledIncreaseDays (default 21)
- **Exercise**: name, type (dumbbell | barbell | machine | cable | bodyweight | bodyweight_loadable | bodyweight_ladder | carry | hold | mobility), repMin, repMax, perSide (bool), holdSeconds (nullable), loadIncrementLbs, startingWeightLbs (nullable), firstLoadedWeightLbs (nullable), startingNote (nullable), startingLevel (nullable; pushup ladder, default 1), levelDescription (nullable; pushup ladder), ~~loadsBack (bool)~~, scheduledIncreasesEnabled (default true), cues (optional text)
- **WorkoutTemplate**: code (A | B | C), name
- **TemplateSlot**: templateId, slotNumber (1–6), ~~supersetGroup (1 | 2 | 3 | null)~~ (removed, v1.19), exerciseId, phase2Sets, alternativeExerciseIds[]
- **SlotOverride**: templateSlotId, exerciseId (the user's persistent swap)
- **Routine**: code (SITTING_RECOVERY), name, rounds
- **RoutineItem**: routineId, order, exerciseId, prescription (text), sets/holds, reps, holdSeconds, perSide
- **WorkoutSession**: date, templateCode, startedAt, finishedAt, phase, programWeek, isDeload, backPainBefore, backPainAfter, notes (v1.16: the two back pain fields are no longer written by the app; old values stay valid in the log)
- **ExerciseLevel** (for bodyweight_ladder): exerciseId, level, name, repMin, repMax, cue
- **SetLog**: sessionId, exerciseId, levelNumber (nullable; pushup ladder), suggestedLevel (nullable), setNumber, isRampUp, isCalibration, suggestedWeightLbs (nullable; that set's own pre-fill since v1.21, 5.2), suggestionSource (starting | hold | scheduled | null in v1.13; the registry still accepts calibration, earned, reduction, deload and gated), weightLbs (nullable; actual, drives progression), reps (nullable), distanceM (nullable, carries), holdSeconds (nullable; whole seconds held, plank, v1.22), rir (nullable; not asked in the UI since v1.14), calibrationFeel (too_easy | about_right | too_hard | null), completed
- ~~**DeloadWeek**: programWeek, source (scheduled | manual), postponedFromWeek (nullable)~~ (removed, v1.13; the event types stay in the registry, unused)

Seed data: exercise catalog (65 exercises from v1.19) with cues, starting weights, first-loaded weights, and ~~loadsBack flags~~ (Sections 4 and 5), templates A/B/C with slots and alternatives (with their alternatives, Section 4.5), the recovery routine (Section 4.6), and pushup ladder levels (Section 5.4). Seed data is bundled with the app, so there is nothing to seed into storage.

---

## 9. Non-functional requirements
- Mobile-first responsive UI; fully usable one-handed on a phone. Works well on desktop too.
- **Time zone:** all dates and times are US Pacific (`America/Los_Angeles`), stored with an explicit UTC offset (for example `2026-09-28T11:00:00.000-07:00`). Weekdays, the Tuesday/Thursday recovery day, program weeks, and the "date" of a session are Pacific. Timestamps are compared by instant, not as strings, because the offset changes at daylight saving.
- Installable as a PWA (home screen icon, standalone display).
- Light and dark mode.
- Fast: session screen interactive in under 2 seconds on a phone over mobile data.
- Accessible: 44px minimum tap targets, labeled inputs, sufficient contrast.
- Privacy: health data is personal. No third-party analytics or trackers. All data access requires auth.

---

## 10. Milestones (build in order; each ends deployable)

0. **Static viewer releases (Section 0):** App v0.1 program viewer (done, 0.A); App v0.2 viewer aligned to spec v1.6 (done, 0.B).
1. **Scaffold + auth + deploy:** sign-in, empty home screen, event sync endpoints, deployed and reachable from phone (see DEPLOYMENT-PLAN.md).
2. **Event store + seed data:** local outbox, sync, replay into state, catalog/templates/routines bundled in the app.
3. **Progression engine:** pure functions for Section 5 as cut in v1.13 (starting weights, last-time data, first-loaded weight, scheduled increases) with unit tests covering every example in 5.7 and 5.12 that is not struck.
4. **Workout logging:** pushup ladder in Workout B, session screen, draft safety, swaps, summary, rotation logic, recovery routine guidance cards. Reopening a finished workout to correct it (v1.15) follows as a small addition before milestone 5.
5. **History (by exercise and by date), the sync screen in Settings, an export script, the service worker (PWA polish).**
6. **Alternatives and straight sets (v1.19):** the 16 new exercises and the alternatives of 4.5 in the seed, no supersets in the cards, history and engine, the viewer retired (0.C). (The Content-Security-Policy is already removed.)

## 11. Acceptance criteria (v1 done when)
- I can sign in on my phone and desktop and see the same data.
- I can complete a full gym session (Workout A) on my phone without the app losing data, and the next Workout A shows correct suggested weights per Section 5.
- On a Tuesday, the home screen offers the recovery routine.
- Pushups appear in Workout B (no progression suggestions, v1.13).
- If I finish a workout and find an exercise was not ticked or was logged wrongly, I can reopen that workout from History or its summary and fix it, and the next suggestions use the corrected numbers (6.3, v1.15).
- On a new exercise, the starting weight is pre-filled, I can log a different weight, and the next session's suggestion is based on what I actually lifted.
- If I lifted 25, 30 and 35 on an exercise's three sets, its dials open at 25, 30 and 35 next time, and changing one set does not flatten the others (5.2, 6.3, v1.21).
- An exercise whose weight hasn't gone up in 3 weeks shows an increased, clearly highlighted suggestion labeled "Scheduled" at its next session.
- A script exports all my data as JSON and my logged sets as CSV (not a screen).
- History by date lists every finished workout, flags one with an exercise not ticked, and opens it for editing; History by exercise shows each exercise's last increase, next scheduled increase, chart and sessions.
- With the network off, the installed app still opens and lets me log a workout.
- Every workout slot offers at least one alternative; swapping into any of them keeps the slot's sets and reps, and a swapped-in exercise shows its image.
- A workout shows its exercises one at a time in slot order, labelled "Exercise N of M", with no supersets.
