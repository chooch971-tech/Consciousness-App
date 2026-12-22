'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const server = read('server.js');
const DAY = 86400000;
const ANNA = 'a'.repeat(24), BEN = 'b'.repeat(24), CARA = 'c'.repeat(24);

// The real routes, over an in-memory collection that enforces the same two
// unique indexes the server declares.
function makeServer() {
  const rows = [], routes = {}, pushes = [];
  let id = 0;
  const clock = { now:Date.UTC(2026, 11, 22, 18) };
  class FakeDate extends Date {
    constructor(...a) { super(...(a.length ? a : [clock.now])); }
    static now() { return clock.now; }
  }
  const hit = (row, q) => Object.entries(q).every(([k, v]) => {
    if (v && v.$gt) return row[k] > v.$gt;
    if (v && v.$lte) return row[k] <= v.$lte;
    return String(row[k]) === String(v);
  });
  const duplicate = keyPattern => { throw Object.assign(new Error('E11000'), { code:11000, keyPattern }); };
  function ObjectId(v) { this.toString = () => v; }
  ObjectId.isValid = v => /^[a-f\d]{24}$/.test(v);
  const register = method => (route, ...h) => { routes[method + ' ' + route] = h[h.length - 1]; };
  const ctx = {
    Date:FakeDate, ObjectId, verifyToken:null, mutationRateLimit:null, pushes,
    app:{ get:register('GET'), post:register('POST') },
    blocksCollection:{ findOne:async () => ctx.blocked || null },
    isMutualFollow:async (a, b) => ![a, b].includes(CARA) || !ctx.caraIsStranger,
    usersCollection:{ findOne:async q => ({ username:String(q._id) === ANNA ? 'anna' : 'ben' }) },
    sendFriendPush:(...a) => pushes.push(a),
    chargesCollection:{
      insertOne:async doc => {
        if (rows.some(r => r.fromId === doc.fromId && r.day === doc.day)) duplicate({ fromId:1, day:1 });
        if (rows.some(r => r.toId === doc.toId && r.status === 'waiting')) duplicate({ toId:1 });
        rows.push(Object.assign({ _id:String(++id).padStart(24, '0') }, doc));
      },
      findOne:async q => rows.find(r => hit(r, q)) || null,
      updateMany:async (q, u) => rows.filter(r => hit(r, q)).forEach(r => Object.assign(r, u.$set)),
      updateOne:async (q, u) => { const r = rows.find(x => hit(x, q)); if (r) Object.assign(r, u.$set); return { modifiedCount:r ? 1 : 0 }; }
    }
  };
  vm.runInNewContext(server.slice(server.indexOf('const CHARGE_GIFT_TTL_MS'), server.indexOf('// ── EXISTING ROUTES')), ctx);
  ctx.clock = clock;
  ctx.call = async (user, route, req) => {
    const out = { status:200 };
    const res = { status(c) { out.status = c; return res; }, json(b) { out.body = b; } };
    await routes[route](Object.assign({ user:{ userId:user }, body:{}, query:{}, params:{} }, req), res);
    return out;
  };
  ctx.send = (from, to, day) => ctx.call(from, 'POST /api/social/charges', { body:{ userId:to, day:day || new Date(clock.now).toISOString().slice(0, 10) } });
  ctx.look = who => ctx.call(who, 'GET /api/social/charges', { query:{ day:new Date(clock.now).toISOString().slice(0, 10) } });
  ctx.open = (who, giftId) => ctx.call(who, 'POST /api/social/charges/:id/open', { params:{ id:giftId } });
  return ctx;
}

test('a gift reaches the friend and is handed over exactly once, to them only', async () => {
  const s = makeServer();
  assert.equal((await s.send(ANNA, BEN)).status, 200);
  const held = (await s.look(BEN)).body.held;
  assert.equal(held.fromUsername, 'anna');
  assert.equal((await s.look(ANNA)).body.sentToday, true);
  assert.equal((await s.open(CARA, held.id)).body.opened, false);
  assert.equal((await s.open(BEN, held.id)).body.opened, true);
  assert.equal((await s.open(BEN, held.id)).body.opened, false, 'a second device gets nothing');
  assert.equal((await s.look(BEN)).body.held, null);
});

test('one sent a day, one waiting per friend, gone after three days', async () => {
  const s = makeServer();
  await s.send(ANNA, BEN);
  assert.match((await s.send(ANNA, CARA)).body.error, /today/);
  assert.match((await s.send(CARA, BEN)).body.error, /already have a charge waiting/);
  s.clock.now += 3 * DAY + 1;
  assert.equal((await s.look(BEN)).body.held, null);
  assert.equal((await s.send(CARA, BEN)).status, 200, 'an expired gift does not block the next');
});

test('friends only, and the day cannot be invented to send more', async () => {
  const s = makeServer();
  s.caraIsStranger = true;
  assert.equal((await s.send(ANNA, CARA)).status, 403);
  assert.equal((await s.send(ANNA, ANNA)).status, 400);
  assert.equal((await s.send(ANNA, BEN, '2027-01-15')).status, 400);
  assert.equal((await s.send(ANNA, BEN, 'nonsense')).status, 400);
  s.blocked = {};
  assert.equal((await s.send(ANNA, BEN)).status, 403);
});

test('both limits are unique indexes on the real collection', () => {
  assert.match(server, /keys: \{ fromId: 1, day: 1 \}, options: \{ unique: true \}/);
  assert.match(server, /keys: \{ toId: 1 \}, options: \{ unique: true, partialFilterExpression: \{ status: 'waiting' \} \}/);
});

function makeClient(opts) {
  const calls = [];
  const ctx = {
    calls, spent:0, Date,
    omniaState:{ akasha:opts.akasha === undefined ? 1000 : opts.akasha },
    omniaGenUnlockedCount:() => 2, omniaGenContribution:i => [100, 50][i],
    omniaSpendAkasha:n => { ctx.spent += n; }, saveOmniaState() {}, omniaAccrue() {}, renderOmniaCharge() {},
    omniaChargeNow:() => ({ mult:1.15 }), omniaSessionTimes:() => opts.sessions || [],
    showToast() {}, showConfirm:(t, x, ok) => ok(), escHtml:x => x, presenceDayKey:() => '2026-12-22',
    syncEnabled:false, authToken:null, document:{ querySelectorAll:() => [] },
    vigilApi:(p, m) => { calls.push(p); return opts.fail ? Promise.reject(new Error('no')) : Promise.resolve(opts.reply ? opts.reply(p) : { opened:true }); }
  };
  vm.runInNewContext(read('charge-gift-client.js'), ctx);
  return ctx;
}
const settle = () => new Promise(r => setTimeout(r, 5));
const GIFT = { id:'g1', fromUsername:'anna', createdAt:new Date(1000).toISOString() };
const holding = p => (/^\/charges\?/.test(p) ? { held:GIFT } : { opened:true });

test('a gift waits for practice done after it arrived', async () => {
  const before = makeClient({ sessions:[500], reply:holding });
  await before.chargeGiftRefresh();
  assert.equal(before.omniaState.giftCharges, undefined);
  assert.match(before.chargeGiftLineHtml(), /@anna left you a charge/);

  const after = makeClient({ sessions:[500, 2000], reply:holding });
  await after.chargeGiftRefresh();
  assert.equal(after.omniaState.giftCharges.length, 1);
  assert.equal(after.chargeGiftLineHtml(), '');
});

test('the sender pays three hours of output, and only if the gift went through', async () => {
  const ok = makeClient({});
  ok.chargeGiftSend('x', 'ben', {});
  await settle();
  assert.equal(ok.spent, 450);

  const failed = makeClient({ fail:true });
  failed.chargeGiftSend('x', 'ben', {});
  await settle();
  assert.equal(failed.spent, 0);

  const poor = makeClient({ akasha:449 });
  poor.chargeGiftSend('x', 'ben', {});
  await settle();
  assert.equal(poor.calls.length, 0);
});
