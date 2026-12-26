# Using the app with a mouse (2026-12-26)

Result, written after the change. Branch `program-arms-shoulders`, not committed, not deployed. Behaviour is in [the spec](../docs/SPEC-strength.md), v1.25.

The owner tried the app in a desktop browser: no visible way to scroll sideways, and the mouse wheel skipped. Both were there before v1.24.

- **Wheel on a dial:** one click moved two notches, measured in the browser pane at 1280 x 800. The dial now handles the wheel itself (`createWheelStepper` in `app/js/ui/dial.js`, tested in `test/dial-wheel.test.mjs`).
- **Cards:** ‹ and › buttons, shown only under `(hover: hover) and (pointer: fine)`.

## Checked

- `node --test`: 764 tests, all pass.
- Browser pane at 1280 x 800: one wheel notch down and one up moved a weight dial 2.5 lb each way; real clicks on › moved one card each.
- Browser pane at phone size with touch emulated: neither arrow is shown.

## Not covered

- A real mouse or trackpad, Safari and Firefox: the wheel logic is tested with made-up events and in the browser pane only.
