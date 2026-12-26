// The mouse wheel on a barrel dial (spec 6.3, v1.25): one click of the wheel is one notch.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { ITEM_PX, createWheelStepper } from '../app/js/ui/dial.js';

// events: [delta in px, time in ms]
const run = (events) => { const step = createWheelStepper(); return events.map(([delta, at]) => step(delta, at)); };

describe('the wheel on a dial', () => {
  test('one click is one notch, however many pixels the browser reports for it', () => {
    assert.deepEqual(run([[4, 0], [100, 500], [120, 1000], [-4, 1500], [-120, 2000]]), [1, 1, 1, -1, -1]);
  });

  test('a continuous scroll (a trackpad) moves a notch for each notch of travel, not for each event', () => {
    const events = Array.from({ length: 12 }, (_, i) => [ITEM_PX / 4, i * 16]);
    assert.deepEqual(run(events), [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
  });

  test('a wheel spun fast moves one notch an event at the most', () => {
    assert.deepEqual(run([[300, 0], [300, 20], [300, 40]]), [1, 1, 1]);
  });

  test('turning back answers at once, and no movement is no step', () => {
    assert.deepEqual(run([[10, 0], [10, 16], [-10, 32], [0, 48]]), [1, 0, -1, 0]);
  });
});
