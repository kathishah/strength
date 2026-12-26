// app/js/seed/rules.js against the spec: the tables are read out of docs/SPEC-strength.md, so an edited spec fails here.
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { EXERCISES, WORKOUTS, RECOVERY } from '../app/js/seed/index.js';
import { GUIDANCE_ONLY, PROGRAM, PUSHUP_LADDER, RULES, SLOT_SETS } from '../app/js/seed/rules.js';

const spec = readFileSync(new URL('../docs/SPEC-strength.md', import.meta.url), 'utf8');

// Text of a section: from a line starting with `heading` to the next heading of the same or higher level.
function section(heading) {
  const start = spec.indexOf(`\n${heading}`);
  assert.ok(start >= 0, `${heading} not found in the spec`);
  const level = /^#+/.exec(heading)[0].length;
  const rest = spec.slice(start + 1 + heading.length);
  const m = new RegExp(`\\n#{1,${level}} `).exec(rest);
  return m ? rest.slice(0, m.index) : rest;
}

// Rows of every markdown table in the text, as arrays of trimmed cells (header and separator rows dropped).
function tableRows(text) {
  const lines = text.split('\n').map((l) => l.trim());
  const rows = [];
  lines.forEach((l, i) => {
    if (!l.startsWith('|') || /^\|[\s|:-]+\|?$/.test(l)) return;
    if (/^\|[\s|:-]+\|?$/.test(lines[i + 1] ?? '')) return; // header
    rows.push(l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
  });
  return rows;
}

// Exercise name in the spec ("Dumbbell bench press", "Bird dog (weighted hold)") -> catalog id.
const norm = (s) => s.replace(/\s*\(.*\)\s*$/, '').replace(/\s*\(one side\)/, '').toLowerCase();
const idByName = new Map(Object.entries(EXERCISES).map(([id, e]) => [norm(e.name), id]));
function idOf(name) {
  const id = idByName.get(norm(name));
  assert.ok(id, `no catalog exercise named "${name}"`);
  return id;
}

// "8–12" -> {repMin, repMax}; "8 per side" -> 8..8 per side; "8–12 per leg"; "2 × 20–40 s hold"; "40 m".
function parseReps(text) {
  const range = /(\d+)\s*[–-]\s*(\d+)/.exec(text);
  const perSide = /per (side|leg)/.test(text);
  if (/\d+ m$/.test(text)) return { distanceM: Number(/(\d+) m/.exec(text)[1]) };
  if (/s hold/.test(text)) return { holdSeconds: range ? { min: Number(range[1]), max: Number(range[2]) } : Number(/\d+/.exec(text)[0]) };
  if (range) return { repMin: Number(range[1]), repMax: Number(range[2]), perSide };
  const single = /^(\d+) per/.exec(text);
  return { repMin: Number(single[1]), repMax: Number(single[1]), perSide };
}

describe('rules.js covers the catalog', () => {
  test('every catalog id has rules, or is guidance only, never both', () => {
    for (const id of Object.keys(EXERCISES)) {
      const has = Object.hasOwn(RULES, id);
      const guidance = GUIDANCE_ONLY.includes(id);
      assert.ok(has !== guidance, `${id}: ${has ? 'has rules and is listed guidance-only' : 'no rules and not guidance-only'}`);
    }
    for (const id of Object.keys(RULES)) assert.ok(Object.hasOwn(EXERCISES, id), `rules for unknown exercise ${id}`);
  });

  test('guidance-only ids are recovery items and appear in no slot or alternatives', () => {
    const recovery = RECOVERY.map((r) => r.exercise);
    const inSlots = new Set();
    for (const w of Object.values(WORKOUTS)) {
      for (const s of w.slots) [s.exercise, ...s.alternatives].forEach((id) => inSlots.add(id));
    }
    for (const id of GUIDANCE_ONLY) {
      assert.ok(recovery.includes(id), `${id} is not in the recovery routine`);
      assert.ok(!inSlots.has(id), `${id} is a slot or alternative but has no rules`);
    }
  });

  test('every slot exercise and alternative has rules', () => {
    for (const w of Object.values(WORKOUTS)) {
      for (const s of w.slots) {
        for (const id of [s.exercise, ...s.alternatives]) assert.ok(RULES[id], `no rules for ${id}`);
      }
    }
  });

  test('each rules entry has the same type as the catalog, and a consistent progression', () => {
    for (const [id, r] of Object.entries(RULES)) {
      assert.equal(r.type, EXERCISES[id].type, `${id} type`);
      if (r.progression === 'load') {
        assert.ok(r.loadIncrementLbs > 0, `${id} needs a load increment`);
        assert.ok(['dumbbell', 'barbell', 'machine', 'cable', 'carry'].includes(r.type), `${id} load type`);
      }
      if (r.repMin !== null) assert.ok(r.repMin <= r.repMax, `${id} rep range`);
    }
  });

  test('rules reference no field the spec section 8 does not know', () => {
    const allowed = new Set([
      'type', 'progression', 'repMin', 'repMax', 'perSide', 'holdSeconds', 'targetDistanceM', 'loadIncrementLbs',
      'startingWeightLbs', 'firstLoadedWeightLbs', 'startingLevel',
    ]);
    for (const [id, r] of Object.entries(RULES)) {
      for (const k of Object.keys(r)) assert.ok(allowed.has(k), `${id}.${k}`);
    }
  });
});

describe('rules.js matches spec 4.3 (slots, sets, reps)', () => {
  const s43 = section('### 4.3 Workouts');
  for (const code of ['A', 'B', 'C']) {
    test(`Workout ${code}`, () => {
      const block = s43.split(`**Workout ${code}**`)[1].split('**Workout')[0].split('**Exercise cues')[0];
      const rows = tableRows(block);
      assert.equal(rows.length, WORKOUTS[code].slots.length);
      rows.forEach(([slot, name, sets, repsText], i) => {
        const s = WORKOUTS[code].slots[i];
        const id = idOf(name);
        assert.equal(Number(slot), s.slot);
        assert.equal(id, s.exercise, `${code} slot ${slot} exercise`);
        assert.equal(SLOT_SETS[code][i], Number(sets), `${code} slot ${slot} sets`);
        const r = RULES[id];
        if (/ladder/.test(repsText)) {
          const level1 = parseReps(/standard: ([^)]*)/.exec(repsText)[1]);
          assert.deepEqual([r.repMin, r.repMax], [level1.repMin, level1.repMax]);
        } else {
          const want = parseReps(repsText);
          if (want.distanceM) assert.equal(r.targetDistanceM, want.distanceM, `${id} distance`);
          else if (want.holdSeconds) assert.equal(r.holdSeconds, want.holdSeconds, `${id} hold`);
          else assert.deepEqual({ repMin: r.repMin, repMax: r.repMax, perSide: r.perSide }, want, `${id} reps`);
        }
      });
    });
  }

  test('SLOT_SETS has exactly the slots of the templates', () => {
    for (const code of ['A', 'B', 'C']) assert.equal(SLOT_SETS[code].length, WORKOUTS[code].slots.length);
  });
});

describe('program.js matches spec 4.5 and 4.5.2 (alternatives, v1.19)', () => {
  // Names as the spec writes them: in full, or without a trailing "(bench-supported)"-style note; a full name wins a clash.
  const lower = new Map(Object.entries(EXERCISES).map(([id, e]) => [e.name.toLowerCase().replace(/\s*\(.*\)$/, ''), id]));
  for (const [id, e] of Object.entries(EXERCISES)) lower.set(e.name.toLowerCase(), id);
  const byName = (name) => {
    const id = lower.get(name.trim().toLowerCase());
    assert.ok(id, `no catalog exercise named "${name}"`);
    return id;
  };
  const table45 = section('### 4.5 Back-friendly substitutions').split('#### 4.5.1')[0];

  test('every slot row of the 4.5 table is the slot exercise and its alternatives, in order', () => {
    const rows = tableRows(table45).filter(([slot]) => /^[ABC]\d$/.test(slot));
    assert.equal(rows.length, 21);
    for (const [slot, exercise, alternatives] of rows) {
      const s = WORKOUTS[slot[0]].slots[Number(slot[1]) - 1];
      assert.equal(byName(exercise), s.exercise, `${slot} exercise`);
      const list = alternatives === '—' ? [] : alternatives.replace(/\([^)]*,[^)]*\)/g, '').split(',').map((x) => x.replace(/\(for sessions.*$/, '').trim());
      assert.deepEqual(list.map(byName), s.alternatives, `${slot} alternatives`);
    }
  });

  test('every exercise added in v1.22 (4.5.4) is in the catalog with rules and its start, and the slots list it', () => {
    const rows = tableRows(section('#### 4.5.4 Exercises added in v1.22'));
    assert.equal(rows.length, 6);
    for (const [id, name, type, , alternativeFor, start] of rows) {
      assert.equal(EXERCISES[id]?.name, name, `${id} name`);
      assert.equal(EXERCISES[id].type, type, `${id} type`);
      assert.equal(RULES[id].startingWeightLbs, Number(/^\d+/.exec(start)[0]), `${id} start`);
      assert.ok(EXERCISES[id].start.startsWith(/^\d+/.exec(start)[0]), `${id} start text`);
      for (const [, code, slotNumber] of alternativeFor.matchAll(/\(([ABC])(\d)\)/g)) {
        assert.ok(WORKOUTS[code].slots[Number(slotNumber) - 1].alternatives.includes(id), `${id} is not an alternative in ${code}${slotNumber}`);
      }
    }
    // The slots listed in the table are the only ones that offer a new exercise.
    const listed = rows.flatMap(([id, , , , alternativeFor]) => [...alternativeFor.matchAll(/\(([ABC])(\d)\)/g)].map((m) => `${id}@${m[1]}${m[2]}`));
    const offered = Object.entries(WORKOUTS).flatMap(([code, w]) => w.slots.flatMap((s) => s.alternatives.filter((a) => rows.some((r) => r[0] === a)).map((a) => `${a}@${code}${s.slot}`)));
    assert.deepEqual(offered.sort(), listed.sort());
  });

  test('every exercise added in v1.24 (4.5.5) is in the catalog with rules and its start, and is its slot\'s default', () => {
    const rows = tableRows(section('#### 4.5.5 Exercises added in v1.24'));
    assert.equal(rows.length, 4);
    for (const [id, name, type, , defaultOf, start] of rows) {
      assert.equal(EXERCISES[id]?.name, name, `${id} name`);
      assert.equal(EXERCISES[id].type, type, `${id} type`);
      assert.equal(RULES[id].startingWeightLbs, Number(/^\d+/.exec(start)[0]), `${id} start`);
      const [, code, slotNumber] = /slot ([ABC])(\d)/.exec(defaultOf);
      assert.equal(WORKOUTS[code].slots[Number(slotNumber) - 1].exercise, id, `${id} default`);
    }
  });

  test('every exercise added in v1.19 (4.5.2) is in the catalog with rules, and a slot lists it as an alternative', () => {
    const rows = tableRows(section('#### 4.5.2 Exercises added in v1.19'));
    assert.equal(rows.length, 16);
    for (const [id, name, type, , alternativeFor] of rows) {
      assert.equal(EXERCISES[id]?.name, name, `${id} name`);
      assert.equal(EXERCISES[id].type, type, `${id} type`);
      assert.ok(RULES[id], `${id} has no rules`);
      // "Goblet squat (A1) · Leg press (B1)": each (slot) is a slot that offers it.
      for (const [, code, slotNumber] of alternativeFor.matchAll(/\(([ABC])(\d)\)/g)) {
        const s = WORKOUTS[code].slots[Number(slotNumber) - 1];
        assert.ok(s.alternatives.includes(id), `${id} is not an alternative in ${code}${slotNumber}`);
      }
    }
  });
});

describe('rules.js matches spec 5.3 and 5.6', () => {
  test('load increments (5.3, v1.13): two dumbbells 2.5 each, one dumbbell 5', () => {
    const table = Object.fromEntries(tableRows(section('### 5.3 Load increments')).map(([type, inc]) => [type, inc]));
    const rowFor = (prefix) => {
      const key = Object.keys(table).find((k) => k.startsWith(prefix));
      assert.ok(key, `no 5.3 row starting "${prefix}"`);
      return table[key];
    };
    const amount = (text) => Number(/\+(\d+(?:\.\d+)?)/.exec(text)[1]);
    const oneDumbbell = Object.keys(table).find((k) => k.startsWith('Dumbbell, one dumbbell'));
    const single = [...oneDumbbell.matchAll(/(goblet squat|box squat)/g)].map((m) => idOf(m[1]));
    assert.deepEqual(single.sort(), ['box-squat', 'goblet-squat']);
    const byType = { barbell: amount(rowFor('Barbell')), machine: amount(rowFor('Machine')), cable: amount(rowFor('Machine')), carry: amount(rowFor('Carry')) };
    assert.match(rowFor('Machine'), /face pull \+5 lbs/);
    // The exceptions for exercises added in v1.19, named in the note under the table (4.5.2).
    const exceptions = { 'cable-glute-kickback': 5, 'cable-reverse-fly': 5, 'single-arm-cable-row': 5, 'trap-bar-carry': 10, 'goblet-carry': 5, 'db-pullover': 5, 'reverse-pec-deck': 5, 'ez-bar-curl': 5, 'face-away-cable-curl': 5 };
    const note = section('### 5.3 Load increments').toLowerCase();
    for (const id of Object.keys(exceptions)) assert.ok(note.includes(EXERCISES[id].name.toLowerCase().replace(/ \(.*/, '')), `5.3 note names ${id}`);
    for (const [id, r] of Object.entries(RULES)) {
      if (r.progression !== 'load') continue;
      let want = byType[r.type];
      if (r.type === 'dumbbell') want = single.includes(id) ? amount(rowFor('Dumbbell, one dumbbell')) : amount(rowFor('Dumbbell, one in each hand'));
      if (id === 'face-pull') want = 5;
      if (Object.hasOwn(exceptions, id)) want = exceptions[id];
      assert.equal(r.loadIncrementLbs, want, `${id} (${r.type})`);
    }
    assert.equal(RULES['goblet-squat'].loadIncrementLbs, 5);
    assert.equal(RULES['db-bench-press'].loadIncrementLbs, 2.5);
  });

  test('bodyweight-based exercises have no increment and no progression (5.4, v1.13)', () => {
    for (const id of ['dead-bug', 'back-extension-45', 'pushup']) {
      assert.ok(!['load'].includes(RULES[id].progression), id);
    }
    assert.equal(RULES['back-extension-45'].progression, 'loadable');
  });

  test('starting weights and first-loaded weights (5.6 table)', () => {
    const rows = tableRows(section('### 5.6 Starting weights'));
    assert.equal(rows.length, 26);
    for (const [name, start, first] of rows) {
      const r = RULES[idOf(name)];
      const wantStart = /trapBarWeightLbs/.test(start) ? null : Number(/^\d+/.exec(start)[0]);
      assert.equal(r.startingWeightLbs, wantStart, `${name} startingWeightLbs`);
      assert.equal(r.firstLoadedWeightLbs, first === '—' ? null : Number(first), `${name} firstLoadedWeightLbs`);
    }
    assert.equal(PROGRAM.defaultTrapBarWeightLbs, 45);
    assert.match(spec, /trapBarWeightLbs \(default 45\)/);
  });

  test('the pushup starts at ladder level 1', () => assert.equal(RULES.pushup.startingLevel, 1));

  test('pushup ladder (5.4) has the spec ranges', () => {
    const rows = tableRows(section('### 5.4 Bodyweight exercises')).filter(([level]) => /^\d$/.test(level));
    assert.equal(rows.length, 6);
    for (const [level, , range] of rows) {
      const [, min, max] = /(\d+)–(\d+)/.exec(range);
      assert.deepEqual(PUSHUP_LADDER[Number(level)], { level: Number(level), repMin: Number(min), repMax: Number(max) });
    }
  });
});

describe('program constants match the spec', () => {
  test('phase and scheduled-increase numbers', () => {
    assert.equal(PROGRAM.phase1Weeks, 4);
    assert.equal(PROGRAM.defaultScheduledIncreaseDays, 21);
    assert.equal(PROGRAM.defaultProgramStartDate, '2026-09-28');
    assert.match(spec, /Initial value: \*\*2026-09-28\*\*/);
    assert.match(spec, /default 21/);
  });
});
