'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const prefs = fs.readFileSync(path.join(root, 'app-preferences-client.js'), 'utf8');

function load() {
  const made = [], touches = [];
  const env = { now:1000 };
  function AudioContext() {
    made.push(this);
    this.state = 'suspended'; this.currentTime = 0; this.destination = {};
    this.resume = () => { this.state = 'running'; return Promise.resolve(); };
    this.close = () => { this.state = 'closed'; };
    this.createBuffer = () => ({});
    this.createBufferSource = () => ({ connect() {}, start() {} });
  }
  const ctx = { Date:{ now:() => env.now }, document:{ addEventListener:(type, fn) => { if (type === 'pointerdown') touches.push(fn); } } };
  ctx.window = ctx;
  ctx.AudioContext = AudioContext;
  vm.runInNewContext(prefs.slice(prefs.indexOf('window.presenceAudioCtx'), prefs.indexOf('(function bindSoundControl()')), ctx);
  const touch = (ms, clock) => {
    env.now += ms;
    if (clock) made[made.length - 1].currentTime += clock;
    touches.forEach(fn => fn());
  };
  return { ctx, made, touch };
}

test('every sound shares one audio context', () => {
  // iPhones allow only a few. The completion chime used to leak one per
  // session, and the app went silent until it was restarted.
  const { ctx, made } = load();
  for (let i = 0; i < 20; i += 1) ctx.presenceAudioCtx();
  assert.equal(made.length, 1);
  fs.readdirSync(root).filter(f => /-client\.js$/.test(f)).forEach(file => {
    const source = fs.readFileSync(path.join(root, file), 'utf8');
    const opened = (source.match(/new ?\((window\.)?AudioContext|new Ctor\(/g) || []).length;
    // These two loop for a while and close their own when they stop.
    const allowed = ['app-preferences-client.js', 'tutorial-client.js', 'visualization-client.js'].includes(file) ? 1 : 0;
    assert.ok(opened <= allowed, file + ' opens its own audio context');
  });
});

test('a touch brings sound back after iOS interrupts it', () => {
  const { made, touch } = load();
  touch(1000);
  assert.equal(made[0].state, 'running');
  made[0].state = 'interrupted';
  touch(1000, 1);
  assert.equal(made[0].state, 'running');
  assert.equal(made.length, 1);
});

test('a context that claims to run while its clock stands still is replaced', () => {
  const { made, touch } = load();
  touch(1000);
  touch(1000, 1);
  touch(1000, 1);
  assert.equal(made.length, 1, 'a healthy one is kept');
  touch(1000, 0);
  assert.equal(made[0].state, 'closed');
  assert.equal(made.length, 2);
  assert.equal(made[1].state, 'running');
});
