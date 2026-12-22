'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { mergeHistoryValues } = require('../sync-merge');

const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const source = read('hand-log-client.js');
const NOW = new Date(2026, 11, 22, 18, 30, 5);

const awareness = read('awareness-client.js');
const between = (from, to) => awareness.slice(awareness.indexOf(from), awareness.indexOf(to));
const dayKey = d => { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
const daysAgo = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - n); return d; };
const key = n => dayKey(daysAgo(n));

// The hand-log module on top of the app's real streak code.
function load(state, histories) {
  const store = {};
  const ctx = {
    console, Date, state:Object.assign({ streakReconciledV2:true, streakMilestonesAbsoluteV1:true, history:[] }, state), window:{},
    concState:Object.assign({ history:[] }, histories),
    localStorage:{ getItem:k => store[k] || null, setItem:(k, v) => { store[k] = v; } },
    document:{ getElementById:() => ({ addEventListener() {} }), addEventListener() {} },
    PresencePracticeReview:require('../practice-review-state'),
    elElement:id => ({ id:id || 'fire', name:'Fire', cap:30 }), elPick:null,
    presenceDayKey:d => dayKey(d || new Date()), setTimeout() {}, saveState() {}, showStreakEndedPrompt() {},
    backfillPracticedDates() {}, migratePracticedDatesToLocal() {},
    _streakISO:d => dayKey(d), syncEnabled:false, authToken:null
  };
  ctx.recordPracticeReviewEntry = (kind, e) => ctx.PresencePracticeReview.record(ctx.localStorage, kind, e);
  vm.createContext(ctx);
  vm.runInContext(between('// Record a practiced day.', 'function backfillPracticedDates'), ctx);
  vm.runInContext(between('function streakUncoveredMissedDates', '// Re-check whenever the app is resumed'), ctx);
  vm.runInContext(source, ctx);
  return ctx;
}
// JSON round trip: values made inside the vm have another realm's prototypes.
const plain = v => JSON.parse(JSON.stringify(v));
const handEntry = (n, extra) => Object.assign({ date:daysAgo(n).toISOString(), manual:true, practice:'asana', durationSec:1200, notes:'' }, extra);
const streakOf = (from, to) => { const out = []; for (let n = from; n >= to; n--) out.push(key(n)); return out; };
const form = extra => Object.assign({ practice:'asana', day:'today', time:'07:15', minutes:20 }, extra);

test('only today or yesterday, and never the future, can be logged', () => {
  const { handBuildEntry } = load();
  assert.ok(handBuildEntry(form(), NOW).entry);
  assert.equal(new Date(handBuildEntry(form({ day:'yesterday', time:'23:00' }), NOW).entry.date).getDate(), 21);
  assert.match(handBuildEntry(form({ time:'23:00' }), NOW).error, /hasn’t come yet/);
  assert.ok(handBuildEntry(form({ day:'last week' }), NOW).error);
  assert.ok(handBuildEntry(form({ minutes:0 }), NOW).error);
  assert.ok(handBuildEntry(form({ minutes:9999 }), NOW).error);
  assert.ok(handBuildEntry(form({ practice:'' }), NOW).error);
});

test('a hand log cannot pay: it never enters the histories or calls a reward', () => {
  assert.doesNotMatch(source, /recordExerciseCompletion\(|awardOmniaForExercise|omniaCreditAkasha|\.xp\b|xpEarned|pushHistory|achEvaluate|\.hwm/);
  assert.doesNotMatch(source, /(concState|state)\.history\s*=|history\.(push|unshift)/, 'it only ever reads the histories');
  // touchPracticeStreak pays streak milestones, so it must not be called either.
  assert.doesNotMatch(source.replace(/\/\/.*/g, ''), /touchPracticeStreak/);
});

test('Practice Review gets the time but never a personal best', () => {
  const { handReviewEntry, HAND_PRACTICES } = load();
  const review = require('../practice-review-state');
  HAND_PRACTICES.forEach(p => {
    const n = review.normalize(p.kind, handReviewEntry({ date:NOW.toISOString(), practice:p.id, durationSec:1200 }));
    assert.equal(n.event.s, 1200, p.id);
    assert.equal(n.event.v, 0, p.id + ' must not count as a best');
    assert.equal(n.event.p, p.id);
  });
});

test('logging yesterday refunds its freeze; deleting that log takes it back', () => {
  const ctx = load({ practicedDates:streakOf(10, 2), frozenDates:[key(1)], streakFreezes:1, freezesUsed:1, lastFreezeSpend:{ dates:[key(1)] }, lastSessionDate:daysAgo(2).toDateString(), streak:10 });
  const e = handEntry(1);
  ctx.handSave(e);
  assert.equal(ctx.state.streakFreezes, 2);
  ctx.handDelete(e);
  assert.equal(ctx.state.streakFreezes, 1, 'log-then-delete must not mint a freeze');
  assert.equal(ctx.state.streak, 10, 'the freeze covers the day again');
  ctx.handSave(handEntry(1, { date:new Date(daysAgo(1).getTime() + 5).toISOString() }));
  assert.equal(ctx.state.streakFreezes, 2, 'and a corrected log can refund it again');
});

test('logging the missed day undoes the break without reopening paid milestones; deleting restores the break', () => {
  const ctx = load({ practicedDates:streakOf(11, 2), frozenDates:[], streakFreezes:0, streak:10, streakStartDate:key(11), streakMilestoneRunKey:key(11), streakMilestonesAwarded:[7], lastSessionDate:daysAgo(2).toDateString() });
  ctx.checkStreakStatus();
  assert.equal(ctx.state.streak, 0);
  assert.deepEqual(plain(ctx.state.streakMilestonesAwarded), []);
  const e = handEntry(1);
  ctx.handSave(e);
  assert.equal(ctx.state.streak, 11);
  assert.deepEqual(plain(ctx.state.streakMilestonesAwarded), [7]);
  assert.equal(ctx.state.endedStreakInfo, null);
  ctx.handDelete(e);
  assert.equal(ctx.state.streak, 0);
  assert.deepEqual(plain(ctx.state.streakMilestonesAwarded), []);
  ctx.handSave(handEntry(1, { date:new Date(daysAgo(1).getTime() + 5).toISOString() }));
  assert.equal(ctx.state.streak, 11);
  assert.deepEqual(plain(ctx.state.streakMilestonesAwarded), [7], 'cycling log and delete never pays a milestone twice');
});

test('deleting a day behind today\'s practice breaks the streak there, and re-logging mends it', () => {
  const ctx = load({ practicedDates:streakOf(9, 2).concat(key(0)), frozenDates:[], streakFreezes:1, streakStartDate:key(9), streakMilestoneRunKey:key(9), streakMilestonesAwarded:[7], lastSessionDate:daysAgo(0).toDateString() });
  const e = handEntry(1);
  ctx.handSave(e);
  assert.equal(ctx.state.streak, 10);
  ctx.handDelete(e);
  assert.equal(ctx.state.streak, 1);
  assert.deepEqual(plain(ctx.state.streakMilestonesAwarded), []);
  ctx.handSave(handEntry(1, { date:new Date(daysAgo(1).getTime() + 5).toISOString() }));
  assert.equal(ctx.state.streak, 10);
  assert.deepEqual(plain(ctx.state.streakMilestonesAwarded), [7]);
});

test('a two-day gap stays broken when only yesterday was practiced', () => {
  const ctx = load({ practicedDates:streakOf(12, 3), frozenDates:[], streakFreezes:0, streak:10, streakMilestonesAwarded:[7], lastSessionDate:daysAgo(3).toDateString() });
  ctx.checkStreakStatus();
  ctx.handSave(handEntry(1));
  assert.equal(ctx.state.streak, 1);
  assert.deepEqual(plain(ctx.state.streakMilestonesAwarded), []);
});

test('deleting keeps the day when other practice holds it up', () => {
  const e = handEntry(1);
  const inApp = load({ practicedDates:[] }, { history:[{ date:daysAgo(1).toISOString() }] });
  inApp.handSave(e);
  assert.equal(inApp.handIsOnlyPractice(e), false);
  inApp.handDelete(e);
  assert.ok(inApp.state.practicedDates.includes(key(1)));

  const two = load({ practicedDates:[] });
  two.handSave(e);
  two.handSave(handEntry(1, { practice:'prayer', date:new Date(daysAgo(1).getTime() + 5).toISOString() }));
  two.handDelete(e);
  assert.ok(two.state.practicedDates.includes(key(1)));
  assert.equal(two.handSessions().length, 1);

  // Capped history that no longer reaches that day proves nothing.
  const full = Array.from({ length:100 }, () => ({ date:daysAgo(0).toISOString() }));
  assert.equal(load({}, { history:full }).handIsOnlyPractice(handEntry(30)), false);
});

test('an edit replaces the session on its own day and leaves the streak alone', () => {
  const ctx = load({ practicedDates:[] });
  const old = handEntry(5);
  ctx.handSave(old);
  const built = ctx.handBuildEntry({ practice:'clock', onDay:new Date(old.date), time:'06:00', minutes:45 }, new Date());
  assert.equal(dayKey(built.entry.date), key(5), 'an older session can be corrected in place');
  const dates = plain(ctx.state.practicedDates);
  ctx.handReplace(old, built.entry);
  assert.deepEqual(plain(ctx.state.practicedDates), dates);
  assert.equal(ctx.handSessions().length, 1);
  const sum = ctx.PresencePracticeReview.summarize(ctx.localStorage, null, null);
  assert.equal(sum.sessions, 1);
  assert.equal(sum.totalSeconds, 2700);
});

test('an edit saved in the same instant still gets its own date', () => {
  const ctx = load({ practicedDates:[] });
  const old = handEntry(1);
  ctx.handSave(old);
  ctx.handReplace(old, Object.assign({}, old, { durationSec:600 }));
  assert.equal(ctx.handSessions().length, 1);
  assert.equal(ctx.PresencePracticeReview.summarize(ctx.localStorage, null, null).totalSeconds, 600);
});

test('a stale copy from another device cannot bring a deleted session back', () => {
  const ctx = load({ xp:5, practicedDates:[key(3)] });
  const e = handEntry(1);
  ctx.handSave(e);
  const stale = plain(ctx.state), staleReview = ctx.localStorage.getItem('presence_practice_review_v1');
  ctx.handDelete(e);
  [[ctx.state, stale], [stale, ctx.state]].forEach(pair => {
    const m = mergeHistoryValues('presence_v3', plain(pair));
    assert.equal(m.handSessions.length, 0);
    assert.deepEqual(m.practicedDates, [key(3)]);
  });
  const now = ctx.localStorage.getItem('presence_practice_review_v1');
  [[now, staleReview], [staleReview, now]].forEach(pair => {
    const box = { getItem:() => JSON.stringify(require('../sync-merge').mergePracticeReviewValues(pair)) };
    const sum = ctx.PresencePracticeReview.summarize(box, null, null);
    assert.equal(sum.sessions, 0);
    assert.equal(sum.activeDays, 0);
  });
  // Practicing that day after all outranks the deletion, on every device.
  ctx.markPracticed(key(1));
  assert.ok(mergeHistoryValues('presence_v3', plain([stale, ctx.state])).practicedDates.includes(key(1)));
});

test('hand logs from two devices are both kept', () => {
  const a = { xp:5, history:[], handSessions:[{ date:'2026-12-22T07:00:00.000Z' }] };
  const b = { xp:9, history:[], handSessions:[{ date:'2026-12-21T07:00:00.000Z' }] };
  assert.equal(mergeHistoryValues('presence_v3', [a, b]).handSessions.length, 2);
});

test('Step III sessions keep their own Guide tally and can be added to the path', () => {
  const guide = read('guide-path-client.js');
  const ctx = {};
  vm.runInNewContext(guide.slice(guide.indexOf('function guideHistoryExerciseId'), guide.indexOf('function guideExerciseStats')), ctx);
  assert.equal(ctx.guideHistoryExerciseId({ type:'elements' }), 'elements', 'was counted as Clock');
  assert.equal(ctx.guideHistoryExerciseId({ type:'multi-sense' }), 'multisense', 'was counted as Visualization');
  assert.match(guide, /addable\.push\(\{ id: 'multisense' \}\)/);
  assert.match(guide, /addable\.push\(\{ id: 'elements' \}\)/);
});

test('a released swipe always lands on a whole Step, at most one away', () => {
  const vis = read('visualization-client.js');
  const ctx = { CONC_STEP_COUNT:10 };
  vm.runInNewContext(vis.slice(vis.indexOf('function concSwipeTarget'), vis.indexOf("(function() {\n  var pager")), ctx);
  const t = ctx.concSwipeTarget;
  assert.equal(t(0, 0.22, 0), 0, 'the stalled position from the bug report settles back on Step I');
  assert.equal(t(0, 0.6, 0), 1);
  assert.equal(t(0, 0.1, -1), 1, 'a quick flick turns the page');
  assert.equal(t(3, 3.2, 1), 2);
  assert.equal(t(0, -0.2, 1), 0);
  assert.equal(t(9, 9.2, -1), 9);
});
