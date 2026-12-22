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

function load(state) {
  const ctx = {
    console, Date, state: state || {},
    document:{ getElementById:() => ({ addEventListener() {} }) },
    elElement:id => ({ id:id || 'fire', name:'Fire', cap:30 }),
    syncStreakFromCalendar() {}
  };
  vm.runInNewContext(source, ctx);
  return ctx;
}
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
  assert.doesNotMatch(source, /recordExerciseCompletion\(|awardOmniaForExercise|omniaCreditAkasha|\.xp\b|xpEarned|concState|state\.history|achEvaluate/);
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

test('logging yesterday refunds the freeze spent on it', () => {
  const state = { practicedDates:['2026-12-20'], frozenDates:['2026-12-21'], streakFreezes:1, freezesUsed:1, lastFreezeSpend:{ dates:['2026-12-21'] } };
  const ctx = load(state);
  ctx.handMarkDay('2026-12-21');
  assert.equal(state.streakFreezes, 2);
  ctx.handMarkDay('2026-12-21');
  assert.equal(state.streakFreezes, 2, 'only once');
});

test('logging the missed day undoes the break and does not reopen paid milestones', () => {
  const state = {
    practicedDates:['2026-12-20'], frozenDates:[], streakFreezes:3, streakMilestonesAwarded:[],
    endedStreakInfo:{ days:10 }, rekindle:{ day:'2026-12-22' },
    brokenRun:{ dates:['2026-12-21'], freezes:0, runKey:'2026-12-11', awarded:[7], goalBase:0 }
  };
  load(state).handMarkDay('2026-12-21');
  assert.deepEqual(state.streakMilestonesAwarded, [7]);
  assert.equal(state.streakFreezes, 0);
  assert.equal(state.endedStreakInfo, null);
  assert.equal(state.rekindle, null);
});

test('a two-day gap stays broken when only yesterday was practiced', () => {
  const state = {
    practicedDates:['2026-12-19'], frozenDates:[], streakMilestonesAwarded:[], endedStreakInfo:{ days:10 },
    brokenRun:{ dates:['2026-12-20', '2026-12-21'], freezes:0, runKey:'x', awarded:[7], goalBase:0 }
  };
  load(state).handMarkDay('2026-12-21');
  assert.ok(state.endedStreakInfo);
  assert.deepEqual(state.streakMilestonesAwarded, []);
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
