// Home (spec 6.2, 6.3): one horizontal swipe carousel of exercise cards, one exercise at a time (no supersets, v1.19).
// On a recovery day the cards are the recovery routine; otherwise they are the next workout's exercises, and the
// workout starts by itself when the first exercise is marked done.
//
// Each exercise card reads top to bottom: name and position ("Exercise 2 of 6"), the form GIF as the hero, the cue, muscles, the Options list, and
// at the bottom: one barrel dial per set for the weight (2.5 lb notches, each already
// at the suggested weight), one shared dial for the reps (already at the recommended number), and one tick for the whole exercise. The logic is in
// logging/day-view.js and logging/actions.js; this file only draws.
//
// Rendering. A change in structure (an exercise done, a swap, a list opening) rebuilds the carousel and puts it back where it was.
// Anything else only moves the dials. Typed values live in the draft, so a refresh loses nothing.

import { dayView, dialNotches, editView, formatNumber } from '../logging/index.js';
import { EXERCISES, PLACEHOLDER_GIF } from '../seed/index.js';
import { pacificDate } from '../time.js';
import { createDial } from './dial.js';
import { armedButton, fill, h, isVideo } from './dom.js';

const clips = new Map(); // video url -> promise of an address for the loaded file, so a redrawn card does not load it again

const FIELD = {
  weightLbs: { caption: 'lbs', label: 'weight in pounds', format: (v) => formatNumber(v) },
  levelNumber: { caption: 'level', label: 'level', format: (v) => String(v) },
  reps: { caption: 'reps', label: 'reps', format: (v) => String(v) },
  distanceM: { caption: 'metres', label: 'distance in metres', format: (v) => String(v) },
  holdSeconds: { caption: 'secs', label: 'time held in seconds', format: (v) => String(v) },
};

const cardKey = (c) => [
  c.exerciseId, c.mode, c.swapped, c.canSwap, c.chipText, c.increaseText, c.suggestionText, c.lastText, c.hints,
  c.swapBlockedReason, c.summaryText, c.rows.map((r) => [r.id, r.status, r.reps === null, r.holdSeconds === null]),
];

// ctx: { events, actions, now(), navigate(hash), notify(text, kind), header, day: { picked, forceWorkout } }
// editId: the id of a finished workout reopened to correct it (#/workout/<id>); null for Home.
export function mountDay(container, ctx, editId = null) {
  const ui = { alt: new Map(), slide: 0 }; // alt: exercise id -> which list is open ('alternatives')
  let current = null; // the latest view
  let structure = null;
  let dials = []; // { dial, read() } for every dial on screen, so they follow the values

  const body = h('div', { class: 'day-body' });
  container.replaceChildren(body);

  const guard = async (fn) => {
    try { return await fn(); } catch (err) { ctx.notify(err.message ?? 'Something went wrong.', 'error'); return undefined; } finally { render(); }
  };
  const findCard = (exerciseId) => current.cards.find((c) => c.exerciseId === exerciseId);

  // ---- pieces of a card ----
  const thumb = (id, name) => {
    const picture = EXERCISES[id]?.gifUrl;
    const img = h('img', { src: (!isVideo(picture) && picture) || PLACEHOLDER_GIF, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer', width: 56, height: 42 });
    img.addEventListener('error', () => { img.src = PLACEHOLDER_GIF; }, { once: true });
    return h('div', { class: 'alt-thumb', 'aria-label': name }, img);
  };

  function altPanel(card, group) {
    return h('div', { class: 'alt-panel', 'data-group': group, role: 'group', 'aria-label': `Options for ${card.name}` },
      card.optionGroups[group].map((o) => h('div', { class: 'alt-item' },
        thumb(o.exerciseId, o.name),
        h('div', { class: 'alt-name', text: o.name }),
        h('button', {
          type: 'button', class: o.revert ? 'alt-use revert' : 'alt-use',
          onclick: () => guard(async () => {
            await ctx.actions.swap(current.sessionId, { slotNumber: card.slot, exerciseId: o.exerciseId, templateCode: current.templateCode });
            ui.alt.delete(card.exerciseId);
          }),
        }, o.revert ? 'Revert' : 'Use this'))));
  }

  // The open Options list is as tall as its first three rows and scrolls when it has more (spec 6.3, v1.22). Rows differ in height when a
  // name wraps to two lines, so the limit is measured from the rows, not fixed in CSS. Redone when the panel's width changes.
  const OPTION_ROWS = 3;
  const altResize = typeof ResizeObserver === 'function' ? new ResizeObserver((entries) => entries.forEach((e) => fitAltPanel(e.target))) : null;
  function fitAltPanel(panel) {
    const rows = [...panel.querySelectorAll('.alt-item')];
    if (rows.length <= OPTION_ROWS || typeof panel.getBoundingClientRect !== 'function') { panel.style.maxHeight = ''; return; }
    const rowsHeight = rows.slice(0, OPTION_ROWS).reduce((n, r) => n + r.getBoundingClientRect().height, 0);
    if (!(rowsHeight > 0)) return; // not laid out (hidden, or no layout engine): leave it unlimited
    panel.style.maxHeight = `${Math.ceil(rowsHeight + panel.offsetHeight - panel.clientHeight)}px`; // plus the panel's own border
  }
  function fitAltPanels() {
    altResize?.disconnect();
    for (const panel of body.querySelectorAll('.alt-panel')) { fitAltPanel(panel); altResize?.observe(panel); }
  }

  // A clip is a silent video that loops; a tap pauses or starts it. It is loaded whole and played from memory, so that the
  // service worker keeps it for offline like an image: it cannot keep the part-responses a video element asks for by itself.
  function clip(name, url) {
    const video = h('video', { 'aria-label': `${name} demonstration`, loop: true, playsinline: true, onclick: () => (video.paused ? play() : video.pause()) });
    video.muted = true; // the property, not only an attribute: a browser starts only a muted video by itself
    const play = () => video.play()?.catch(() => {}); // refused (a phone saving power): the tap starts it
    if (!clips.has(url)) clips.set(url, fetch(url).then((res) => (res.ok ? res.blob() : Promise.reject(new Error(`${res.status}`)))).then((blob) => URL.createObjectURL(blob)));
    clips.get(url).then((src) => { video.src = src; play(); }).catch(() => {
      clips.delete(url);
      video.replaceWith(h('img', { src: PLACEHOLDER_GIF, alt: `${name} demonstration`, width: 640, height: 400 }));
    });
    return video;
  }

  function still(name, gifUrl) {
    const img = h('img', { src: gifUrl || PLACEHOLDER_GIF, alt: `${name} demonstration`, loading: 'lazy', referrerpolicy: 'no-referrer', width: 640, height: 400 });
    img.addEventListener('error', () => { img.src = PLACEHOLDER_GIF; }, { once: true });
    return img;
  }

  // The hero: the form GIF or clip, then the cue, the partner line, hints, levels and the muscles (spec 0.B.2).
  function hero(name, gifUrl, attribution) {
    const video = isVideo(gifUrl);
    return [
      h('div', { class: video ? 'gif-wrapper video' : 'gif-wrapper' }, video ? clip(name, gifUrl) : still(name, gifUrl), h('div', { class: 'gif-label' }, h('span'), 'Live form reference')),
      attribution ? h('div', { class: 'gif-attribution' }, 'Art credit: ', h('a', { href: attribution.url, target: '_blank', rel: 'noopener noreferrer', text: attribution.label })) : null,
    ];
  }

  function description(card) {
    const c = card.cues;
    return [
      h('div', { class: 'exercise-body' },
        c.notes,
        card.hints.map((t) => h('div', { class: 'pairing-tip', text: t })),
        c.rationale ? h('div', { class: 'start-line', text: c.rationale }) : null,
        c.ladder ? h('details', { class: 'ladder' }, h('summary', { text: 'Pushup ladder' }),
          h('ul', {}, c.ladder.map((l) => h('li', {}, h('strong', { text: `L${l.level}` }), ` ${l.variation} — ${l.reps}${l.cue ? ` · ${l.cue}` : ''}`)))) : null),
      c.tags.length ? h('div', { class: 'tags' }, c.tags.map((t) => h('span', { class: 'tag', text: t }))) : null,
    ];
  }

  // ---- the input line: a barrel dial per set, one shared dial for reps (or metres), and one tick ----
  // Skipping a set (tap its caption): its reps (or its seconds, for a timed hold) are cleared, so the tick leaves it out. Tapping again brings the reps back.
  function toggleSkip(card, setNumber) {
    const rows = findCard(card.exerciseId).rows;
    const row = rows.find((r) => r.setNumber === setNumber);
    const field = card.inputs.hold ? 'holdSeconds' : 'reps';
    const back = rows.find((r) => r[field] !== null)?.[field] ?? (card.inputs.hold ? card.suggestion.holdSeconds : row.placeholderReps);
    ctx.actions.setValue(current.sessionId, card.exerciseId, setNumber, field, row[field] === null ? back : null);
    render();
  }

  function dialColumn(card, field, rowNumbers, caption, { skippable = false } = {}) {
    const { format, label } = FIELD[field];
    const first = card.rows.find((r) => r.setNumber === rowNumbers[0]);
    const used = [...card.rows.map((r) => r[field]), ...(field === 'weightLbs' ? [card.suggestion.weightLbs, ...(card.suggestion.setWeightsLbs ?? [])] : []),
      ...(field === 'holdSeconds' ? [card.suggestion.holdSeconds, ...(card.suggestion.setHolds ?? [])] : [])];
    const dial = createDial({
      values: dialNotches(field, used), format, label: `${card.name} ${rowNumbers.length > 1 ? 'all sets' : `set ${rowNumbers[0]}`} ${label}`,
      className: field === 'weightLbs' && card.increased ? 'increase' : '',
      onChange(value) {
        if (rowNumbers.length > 1) ctx.actions.setAll(current.sessionId, card.exerciseId, rowNumbers, field, value);
        else ctx.actions.setValue(current.sessionId, card.exerciseId, rowNumbers[0], field, value);
        render();
      },
    });
    // A skipped timed hold has no seconds; its dial rests at the start value (dimmed) until the set is included again.
    const read = () => findCard(card.exerciseId)?.rows.find((r) => r.setNumber === rowNumbers[0])?.[field] ?? (field === 'holdSeconds' ? card.suggestion.holdSeconds : first[field]);
    dials.push({ dial, read });
    const skipField = card.inputs.hold ? 'holdSeconds' : 'reps';
    const skipped = skippable && first[skipField] === null;
    const cap = skippable
      ? h('button', { type: 'button', class: 'dcap skip', 'aria-pressed': String(skipped), 'aria-label': `${skipped ? 'Include' : 'Skip'} ${caption}`, onclick: () => toggleSkip(card, rowNumbers[0]) }, caption)
      : h('span', { class: 'dcap', text: caption });
    return h('div', { class: `dcol${rowNumbers.length > 1 ? ' shared' : ''}${skipped ? ' skipped' : ''}` }, cap, dial.el);
  }

  function logLine(card) {
    const editing = card.mode === 'editing';
    const numbers = card.rows.map((r) => r.setNumber);
    const primary = card.inputs.weight ? 'weightLbs' : card.inputs.level ? 'levelNumber' : card.inputs.hold ? 'holdSeconds' : card.inputs.reps ? 'reps' : null;
    const secondary = primary === 'weightLbs' || primary === 'levelNumber' ? (card.inputs.distance ? 'distanceM' : card.inputs.reps ? 'reps' : null) : null;
    const cols = [];
    if (primary === null) cols.push(h('p', { class: 'hold-text', text: `${card.prescription}. Do your sets, then tap the tick.` }));
    else {
      // Not offered when reopening a logged exercise (that would be deleting a set: Undo does that) or with a single set.
      const skippable = card.mode === 'input' && (card.inputs.reps || card.inputs.hold) && numbers.length > 1;
      for (const n of numbers) cols.push(dialColumn(card, primary, [n], `set ${n}`, { skippable }));
      if (secondary) cols.push(h('span', { class: 'times', 'aria-hidden': 'true' }, '×'), dialColumn(card, secondary, numbers, FIELD[secondary].caption));
    }
    const ok = h('button', {
      type: 'button', class: 'okbtn', 'aria-label': `${editing ? 'Save changes to' : 'Done with'} ${card.name}`,
      onclick: () => guard(() => ctx.actions.saveExercise(current.sessionId, {
        exerciseId: card.exerciseId, rows: findCard(card.exerciseId).rows, suggestion: card.suggestion,
      })),
    }, '✓');
    return [
      h('div', { class: 'logline' }, cols, ok),
      editing ? h('button', { type: 'button', class: 'linklike', onclick() { ctx.actions.cancelEdit(current.sessionId, card.exerciseId); render(); } }, 'Cancel changes') : null,
    ];
  }

  function doneLine(card) {
    const undo = armedButton(h('button', { type: 'button', class: 'btn quiet', text: 'Undo' }), {
      armedText: 'Tap again to undo',
      onConfirm: () => guard(() => ctx.actions.undoExercise(current.sessionId, card.exerciseId)),
    });
    return h('div', { class: 'doneline' },
      h('span', { class: 'tick', 'aria-hidden': 'true' }, '✓'),
      h('span', { class: 'done-summary', text: card.summaryText || 'Done' }),
      h('button', { type: 'button', class: 'btn', 'aria-label': `Edit ${card.name}`, onclick() { ctx.actions.beginEdit(current.sessionId, card.exerciseId); render(); } }, 'Edit'),
      undo);
  }

  // ---- the cards ----
  function buildCard(card) {
    const open = ui.alt.get(card.exerciseId) ?? null;
    const toggle = (group) => () => { open === group ? ui.alt.delete(card.exerciseId) : ui.alt.set(card.exerciseId, group); render(); };
    const groups = card.optionGroups;
    const altButtons = [];
    if (groups.alternatives.length) altButtons.push(h('button', { type: 'button', class: 'alt-toggle opt', 'aria-expanded': String(open === 'alternatives'), disabled: !card.canSwap, onclick: toggle('alternatives') }, 'Options ', h('span', { class: 'alt-badge', text: String(groups.alternatives.length) })));
    // head / media / rest: plain stacked in portrait (display: contents), two columns in phone landscape (app.css).
    return h('article', { class: `ex slide split${card.increased ? ' increased' : ''}${card.done ? ' done' : ''}`, 'aria-label': card.name },
      h('div', { class: 'ex-head' },
        card.done ? h('div', { class: 'done-flag' }, h('span'), 'Done') : null,
        h('div', { class: 'ex-header' },
          h('div', {}, h('h3', { class: 'ex-title', text: card.name }), h('div', { class: 'phase-chip', text: card.chipText })),
          h('div', { class: 'ex-meta' }, h('strong', { text: card.prescription }), h('span', { text: 'Sets × Reps' }))),
        card.increaseText ? h('p', { class: 'up', text: card.increaseText }) : null),
      h('div', { class: 'ex-media' }, hero(card.name, card.cues.gifUrl, card.cues.attribution)),
      h('div', { class: 'ex-rest' },
        description(card),
        altButtons.length ? h('div', { class: 'alt-row' }, altButtons) : null,
        card.swapBlockedReason && altButtons.length ? h('p', { class: 'small muted', text: card.swapBlockedReason }) : null,
        open && card.canSwap ? altPanel(card, open) : null,
        h('div', { class: 'log-area' },
          card.lastText ? h('p', { class: 'last muted small', text: card.lastText }) : null,
          card.mode === 'done' ? doneLine(card) : logLine(card))));
  }

  function buildRecoveryCard(card) {
    return h('article', { class: 'ex slide split rec', 'aria-label': card.name },
      h('div', { class: 'ex-head' },
        h('div', { class: 'ex-header' },
          h('div', {}, h('h3', { class: 'ex-title', text: card.name }), h('div', { class: 'phase-chip', text: card.chipText })),
          h('div', { class: 'ex-meta' }, h('strong', { text: card.prescription }), h('span', { text: 'Per round · 2 rounds' })))),
      h('div', { class: 'ex-media' }, hero(card.name, card.gifUrl, card.attribution)),
      h('div', { class: 'ex-rest' },
        h('div', { class: 'exercise-body', text: card.notes }),
        card.tags.length ? h('div', { class: 'tags' }, card.tags.map((t) => h('span', { class: 'tag', text: t }))) : null));
  }

  // The last card of a workout: notes and Finish (there is no separate Finish screen).
  function buildFinishCard(view) {
    const sid = view.sessionId;
    const notes = h('textarea', {
      id: 'session-notes', rows: 3, maxlength: 4000, placeholder: 'How did it go? (optional)',
      oninput() { ctx.actions.typeNotes(sid, notes.value); },
      onchange() { guard(() => ctx.actions.saveNotes(sid, notes.value)); },
    });
    notes.value = view.notes;
    const discard = armedButton(h('button', { type: 'button', class: 'btn quiet', text: 'Discard workout' }), {
      armedText: 'Tap again to discard',
      onConfirm: () => guard(() => ctx.actions.discard(sid)),
    });
    const left = Math.max(0, view.exerciseCount - view.exercisesDone);
    return h('article', { class: 'ex slide finish-card', 'aria-label': 'Finish workout' },
      h('div', { class: 'ex-header' }, h('div', {}, h('h3', { class: 'ex-title', text: 'Finish workout' }), h('div', { class: 'phase-chip', text: 'Last card' }))),
      h('p', { class: 'muted', text: `${view.exercisesDone} of ${view.exerciseCount} exercises done${left > 0 ? `. ${left} left; you can still finish.` : '.'}` }),
      h('label', { for: 'session-notes', text: 'Notes (optional)' }), notes,
      h('button', {
        type: 'button', class: 'btn primary block', disabled: !view.canFinish,
        onclick: () => guard(async () => {
          await ctx.actions.finish(sid, { notes: notes.value });
          ctx.navigate(`#/summary/${sid}`);
        }),
      }, 'Save and finish'),
      h('div', { class: 'actions finish-actions' }, discard));
  }

  function trainInsteadCard() {
    return h('article', { class: 'ex slide rec', 'aria-label': 'Train instead' },
      h('div', { class: 'ex-header' }, h('div', {}, h('h3', { class: 'ex-title', text: 'Prefer to lift today?' }))),
      h('p', { class: 'muted', text: 'Recovery days are for the upper body to rest, but a workout is never blocked.' }),
      h('button', { type: 'button', class: 'btn primary block', onclick() { ctx.day.forceWorkout = true; render(); } }, 'Show the workout'));
  }

  function olderCard(view) {
    return h('section', { class: 'card older', 'aria-label': 'Older unfinished workouts' },
      h('h3', { text: 'Older unfinished workouts' }),
      view.older.map((o) => h('div', { class: 'older-row' },
        h('span', { text: `${o.label}, ${o.dateText} ${o.startedText} · ${o.loggedSets} ${o.loggedSets === 1 ? 'set' : 'sets'}` }),
        armedButton(h('button', { type: 'button', class: 'btn quiet', text: 'Discard' }), { armedText: 'Tap again', onConfirm: () => guard(() => ctx.actions.discard(o.sessionId)) }))));
  }

  // ---- the whole page ----
  function build(view) {
    for (const { dial } of dials) dial.dispose(); // the old dials are leaving the page: none of them may report a value again
    dials = [];
    const slides = view.mode === 'recovery'
      ? [...view.cards.map(buildRecoveryCard), trainInsteadCard()]
      : [...view.cards.map(buildCard), view.started && view.mode !== 'edit' ? buildFinishCard(view) : null];
    const track = h('div', { class: 'track', role: 'region', tabindex: '0', 'aria-label': 'Exercises. Swipe sideways for the next one.' }, slides);
    // Arrows for a mouse (app.css hides them on a touch screen, which swipes). aim is where the last click is heading, so
    // quick clicks count from there and not from wherever the smooth scroll has got to.
    const count = slides.filter(Boolean).length;
    const cardIndex = () => Math.round(track.scrollLeft / (track.firstElementChild.offsetWidth + 10));
    let aim = null;
    const arrow = (by, side, text, label) => h('button', {
      type: 'button', class: `track-arrow ${side}`, 'aria-label': label,
      onclick() {
        aim = Math.max(0, Math.min(count - 1, (aim ?? cardIndex()) + by));
        mark(aim);
        track.scrollTo({ left: aim * (track.firstElementChild.offsetWidth + 10), behavior: 'smooth' });
      },
    }, text);
    const prev = arrow(-1, 'prev', '‹', 'Previous exercise');
    const next = arrow(1, 'next', '›', 'Next exercise');
    const mark = (index) => { prev.disabled = index <= 0; next.disabled = index >= count - 1; };
    mark(Math.min(ui.slide, count - 1));
    // A move to another card returns the page to the top, so the new card starts at its title.
    let settle = null;
    track.addEventListener('scroll', () => {
      clearTimeout(settle);
      settle = setTimeout(() => {
        const first = track.firstElementChild;
        if (!first) return;
        const index = cardIndex();
        aim = null;
        mark(index);
        if (index === ui.slide) return;
        ui.slide = index;
        const top = track.getBoundingClientRect().top;
        if (top < 0) window.scrollBy({ top: top - 8 });
      }, 120);
    }, { passive: true });
    fill(body,
      view.warningText ? h('p', { class: 'notice day-notice', role: 'note', text: view.warningText }) : null,
      view.older.length ? olderCard(view) : null,
      view.mode === 'edit' ? h('div', { class: 'edit-bar' },
        h('a', { class: 'back', href: '#/history/date' }, '← History'),
        h('p', { class: 'muted small', text: `Finished workout. What you tick or change is added to it. Week ${view.programWeek} · ${view.phaseText}` })) : null,
      view.mode === 'workout' ? h('p', { class: 'phase-line muted small', text: `Week ${view.programWeek} · ${view.phaseText}` }) : null,
      view.mode === 'recovery' ? h('p', { class: 'phase-line muted small', text: `${view.label}. Guidance only: nothing to check off.` }) : null,
      prev, next, track);
    return track;
  }

  function render() {
    const view = editId !== null
      ? editView(ctx.events.state, { sessionId: editId, nowMs: ctx.now(), draftFor: (id) => ctx.actions.draft(id) })
      : dayView(ctx.events.state, {
        today: pacificDate(ctx.now()), nowMs: ctx.now(), draftFor: (id) => ctx.actions.draft(id), pickedWeekday: ctx.day.picked, forceWorkout: ctx.day.forceWorkout,
      });
    if (view === null) { ctx.navigate('#/'); return; } // the workout is gone, or not finished: Home shows what there is
    current = view;
    ctx.header.setStatus(view.statusText);
    ctx.header.setDays(view.pills, view.selectedWeekday);

    const key = JSON.stringify([
      view.mode, view.started, view.canFinish, view.exercisesDone, view.warningText, view.older.map((o) => [o.sessionId, o.loggedSets]),
      view.mode === 'recovery' ? view.cards.length : view.cards.map(cardKey), [...ui.alt],
    ]);
    if (key !== structure) {
      const y = window.scrollY;
      const x = body.querySelector('.track')?.scrollLeft ?? 0;
      const active = document.activeElement;
      const restoreId = active && body.contains(active) && active.id ? active.id : null;
      structure = key;
      const track = build(view);
      track.scrollLeft = x;
      fitAltPanels();
      for (const { dial, read } of dials) dial.init(read());
      const target = restoreId ? document.getElementById(restoreId) : null;
      target?.focus({ preventScroll: true });
      window.scrollTo(0, y);
    }
    for (const { dial, read } of dials) dial.set(read());
  }

  render();
  return {
    update: render,
    destroy() {
      altResize?.disconnect();
      for (const { dial } of dials) dial.dispose();
    },
  };
}
