'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const H = 3600000;
const NOW = Date.UTC(2026, 11, 22, 18);

function load(opts) {
  opts = opts || {};
  class FakeDate extends Date {
    constructor(...a) { super(...(a.length ? a : [ctx.now])); }
    static now() { return ctx.now; }
  }
  const ctx = {
    now: NOW, Date: FakeDate,
    PRESTIGE_BOOK2:3,
    omniaState:Object.assign({ akasha:0, bardonStep:1, bodies:{}, upgrades:{ current:1, vessel:20 }, reservoirs:{}, lastTick:NOW, chargeGiftMs:NOW - 1000 * H }, opts.omnia),
    OMNIA_GEN_META:[{ id:'current' }, { id:'gen2' }, { id:'gen3' }],
    concState:{ history:(opts.conc || []).map(([ago, sec]) => ({ date:new Date(NOW - ago * H).toISOString(), sessionDurationSec:sec })) },
    state:{ history:(opts.aware || []).map(([ago, min]) => ({ date:new Date(NOW - ago * H).toISOString(), durationMin:min })), handSessions:opts.hand || [] },
    darkMatterUnlocked:() => false, getActiveAkashaBoost:() => 1,
    omniaGenUnlockedCount:() => 1, omniaPumpReservoirCap:() => 1e9, omniaDevotionMult:() => 1,
    omniaMintAkasha() {}, saveOmniaState() {}, presenceDayKey:() => '2026-12-22'
  };
  vm.createContext(ctx);
  vm.runInContext(read('omnia-economy-client.js'), ctx);
  ctx.omniaGenContribution = () => 100;
  return ctx;
}

test('the approved charge table: 35% with no practice, then 105, 115, 125', () => {
  const at = conc => load({ conc }).omniaChargeNow().mult;
  assert.equal(at([]), 0.35);
  assert.equal(at([[1, 600]]), 1.05);
  assert.equal(at([[1, 600], [5, 600]]), 1.15);
  assert.equal(at([[1, 600], [5, 600], [9, 600]]), 1.25);
  assert.equal(at([[1, 600], [2, 600], [3, 600], [4, 600]]), 1.25, 'no more than three count');
});

test('only recent sessions of five minutes or more charge; Awareness counts, hand logs do not', () => {
  assert.equal(load({ conc:[[1, 299]] }).omniaChargeNow().level, 0);
  assert.equal(load({ conc:[[25, 3600]] }).omniaChargeNow().level, 0);
  assert.equal(load({ aware:[[1, 30]] }).omniaChargeNow().level, 1);
  assert.equal(load({ hand:[{ date:new Date(NOW - H).toISOString(), durationSec:3600 }] }).omniaChargeNow().level, 0);
});

test('the time shown is when the charge next drops', () => {
  assert.equal(load({ conc:[[2, 600]] }).omniaChargeNow().msLeft, 22 * H);
  assert.equal(load({ conc:[[2, 600], [20, 600]] }).omniaChargeNow().msLeft, 4 * H);
  // A fourth session keeps it at three until two have lapsed.
  assert.equal(load({ conc:[[1, 600], [2, 600], [3, 600], [23, 600]] }).omniaChargeNow().msLeft, 21 * H);
});

test('income follows the charge as it stood hour by hour', () => {
  // Away 48h; one session ended 30h ago: 18h of hum, 24h charged, 6h of hum.
  const ctx = load({ conc:[[30, 600]], omnia:{ lastTick:NOW - 48 * H } });
  ctx.omniaAccrue();
  assert.ok(Math.abs(ctx.omniaState.reservoirs.current - 100 * (18 * 0.35 + 24 * 1.05 + 6 * 0.35)) < 1e-6);
});

test('practicing now does not re-price the hours before it', () => {
  const ctx = load({ conc:[[0, 600]], omnia:{ lastTick:NOW - 10 * H } });
  ctx.omniaAccrue();
  assert.ok(Math.abs(ctx.omniaState.reservoirs.current - 350) < 1e-6);
});

test('launch: earlier time is paid in full, then a free 24-hour charge, given once', () => {
  const ctx = load({ omnia:{ chargeGiftMs:0, lastTick:NOW - 10 * H } });
  ctx.omniaAccrue();
  assert.ok(Math.abs(ctx.omniaState.reservoirs.current - 1000) < 1e-6, 'not cut for hours before the rule existed');
  assert.equal(ctx.omniaChargeNow().mult, 1.05);
  assert.equal(ctx.omniaChargeNow().msLeft, 24 * H);
  ctx.now += 25 * H;
  assert.equal(ctx.omniaChargeNow().mult, 0.35);
  assert.equal(ctx.omniaState.chargeGiftMs, NOW, 'not given again');
  ['omnia-state-client.js', 'server.js'].forEach(f =>
    assert.match(read(f), /base\.chargeGiftMs = Math\.min\(base\.chargeGiftMs \|\| Infinity/, f + ' keeps the first gift'));
});

test('practice brings Akasha builds closer: 3 minutes per minute, 90 a day, never Dark Matter', () => {
  const ctx = load({ omnia:{ upgradeBuilds:{ current:NOW + 5 * H, dm1:NOW + 5 * H } } });
  assert.equal(ctx.omniaPracticePower(600).buildMin, 30);
  assert.equal(ctx.omniaState.upgradeBuilds.current, NOW + 4.5 * H);
  assert.equal(ctx.omniaState.upgradeBuilds.dm1, NOW + 5 * H);
  assert.equal(ctx.omniaPracticePower(3600).buildMin, 60, 'the day has 60 minutes of help left');
  assert.equal(ctx.omniaPracticePower(3600).buildMin, 0);
});

test('a build never finishes in the past, and only the time used counts toward the daily help', () => {
  const ctx = load({ omnia:{ upgradeBuilds:{ current:NOW + 10 * 60000 } } });
  assert.equal(ctx.omniaPracticePower(1200).buildMin, 10);
  assert.equal(ctx.omniaState.upgradeBuilds.current, NOW);
  assert.equal(ctx.omniaState.buildHelpMin, 10);
});

test('the result line says only what happened', () => {
  const { omniaPowerText } = load();
  assert.equal(omniaPowerText({ charged:true, pct:105, buildMin:30 }), 'Generators charged for 24h · 105% · Upgrade 30 min closer');
  assert.equal(omniaPowerText({ charged:false, pct:35, buildMin:0 }), '');
});

test('a friend\'s gift runs the generators one level higher for twelve hours, within the usual limit', () => {
  const at = (conc, gifts) => load({ conc, omnia:{ giftCharges:gifts.map(h => NOW - h * H) } }).omniaChargeNow();
  assert.equal(at([[1, 600]], [0]).mult, 1.15);
  assert.equal(at([[1, 600]], [0]).msLeft, 12 * H);
  assert.equal(at([[1, 600]], [13]).mult, 1.05, 'over after twelve hours');
  assert.equal(at([[1, 600], [2, 600], [3, 600]], [0]).mult, 1.25);
});
