'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'charge-note-client.js'), 'utf8');
const DAY = 86400000;

function decide(o) {
  const ctx = {
    localStorage:{ getItem:() => o.seen || null }, setInterval() {}, clearInterval() {}, window:{}, Date,
    omniaState:{ chargeGiftMs:o.gift === undefined ? Date.now() - 1000 : o.gift },
    state:{ history:[] }, sessionStartTime:o.session || null,
    concState:{ history:o.practiced === false ? [] : [{ date:new Date(Date.now() - 3 * DAY).toISOString() }] },
    document:{ elementFromPoint:() => ({ closest:() => (o.covered ? null : {}) }) }
  };
  vm.runInNewContext(source, ctx);
  return ctx.chargeNoteDecision();
}

test('Omnia tells people who already practiced, once', () => {
  assert.equal(decide({}), 'show');
  assert.equal(decide({ seen:'1' }), 'never');
});

test('it is not news to someone new, or weeks later', () => {
  assert.notEqual(decide({ practiced:false }), 'show');
  assert.equal(decide({ gift:Date.now() - 15 * DAY }), 'never');
});

test('it waits for a clear Home', () => {
  assert.equal(decide({ covered:true }), 'wait');
  assert.equal(decide({ session:123 }), 'wait');
});

test('opening the app starts the free charge, but not while an account is still restoring', () => {
  const run = pending => {
    let tick;
    const ctx = {
      localStorage:{ getItem:() => null }, setInterval:fn => { tick = fn; }, clearInterval() {}, Date,
      window:{ _syncPullPending:pending }, omniaState:{}, state:{}, concState:{}, sessionStartTime:null,
      document:{ visibilityState:'visible' }, saveOmniaState() { ctx.saved = true; }
    };
    ctx.omniaGiveLaunchCharge = () => { ctx.omniaState.chargeGiftMs = Date.now(); };
    vm.runInNewContext(source, ctx);
    tick();
    return ctx;
  };
  assert.ok(run(false).omniaState.chargeGiftMs);
  assert.ok(run(false).saved);
  assert.equal(run(true).omniaState.chargeGiftMs, undefined);
});
