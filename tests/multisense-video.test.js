'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'visualization-client.js'), 'utf8');

function slice(from, to) { return source.slice(source.indexOf(from), source.indexOf(to)); }

test('Multi-Sense scene types follow Step III: sounding objects, places, animals, people', () => {
  const ctx = { document:{ querySelectorAll:() => [] } };
  vm.runInNewContext(slice('var visMultiSense = false;', 'var VIS_IMAGE_TYPE_DEFS = ['), ctx);
  assert.equal(ctx.MS_VIDEO_TYPE_DEFS.map(t => t.id).join(','), 'ms_objects,ms_places,ms_animals,ms_people');
  Object.values(ctx.MS_VIDEO_CLIPS).forEach(list => list.forEach(clip => {
    assert.equal(clip.shape, 'video');
    assert.ok(clip.id && clip.label);
  }));
});

test('every clip file exists, is listed with its source, and is credited when its license requires it', () => {
  const ctx = { visRepActive:false, document:{ querySelectorAll:() => [] } };
  vm.runInNewContext(slice('var visMultiSense = false;', 'var VIS_IMAGE_TYPE_DEFS = ['), ctx);
  vm.runInNewContext(slice('function renderVisObject(obj, size) {', "  if (obj.shape === 'photo') {") + '  return "";\n}', ctx);
  const sources = fs.readFileSync(path.join(root, 'assets/multisense/SOURCES.md'), 'utf8').split('\n');
  const clips = Object.values(ctx.MS_VIDEO_CLIPS).flat().filter(clip => clip.src);
  assert.ok(clips.length);
  clips.forEach(clip => {
    assert.ok(fs.existsSync(path.join(root, clip.src)), clip.src);
    const line = sources.find(l => l.startsWith('- `' + path.basename(clip.src) + '`'));
    assert.ok(line, clip.src + ' has no source');
    if (!/CC BY/.test(line)) return;
    const html = ctx.renderVisObject(clip, 230);
    [clip.credit.by, clip.credit.page, clip.credit.license, clip.credit.licenseUrl].forEach(part => {
      assert.ok(part && line.includes(part) && html.includes(part), clip.src + ' credit: ' + part);
    });
  });
});

test('Multi-Sense and Visualization keep separate records', () => {
  const history = [
    { type:'visualization', eyesMode:'closed', cleanSeconds:90 },
    { type:'multi-sense', eyesMode:'closed', cleanSeconds:40 },
    { type:'multi-sense', object:'old untimed log' }
  ];
  const run = multi => {
    const ctx = { concState:{ history }, visOpenEyesMode:false, visMultiSense:multi, document:{ getElementById:() => null } };
    vm.runInNewContext(slice('function getVisualizationBest', 'function visImageTypeOptionsHTML'), ctx);
    return ctx.getVisualizationBest('closed');
  };
  assert.equal(run(false), 90);
  assert.equal(run(true), 40);
});

test('a clip plays only while studying, never during a rep, and a missing clip shows a placeholder', () => {
  const render = slice('function renderVisObject(obj, size) {', "  if (obj.shape === 'photo') {") + '  return "";\n}';
  const make = repActive => {
    const ctx = { visRepActive: repActive };
    vm.runInNewContext(render, ctx);
    return ctx.renderVisObject;
  };
  const clip = { shape:'video', label:'A gong being struck', src:'assets/multisense/gong.mp4' };
  assert.match(make(false)(clip, 230), /<video class="vis-video"/);
  assert.doesNotMatch(make(true)(clip, 260), /<video/, 'eyes are closed during a rep');
  const missing = make(false)({ shape:'video', label:'A gong being struck', src:'' }, 230);
  assert.doesNotMatch(missing, /<video/);
  assert.match(missing, /Clip coming soon/);
});

test('Multi-Sense runs on the Visualization engine and is logged and paid as its own exercise', () => {
  assert.match(source, /multisense: \{[\s\S]*?setupHTML: function\(\) \{ setVisMode\(true\); return buildVisualizationSetupHTML\(\); \}[\s\S]*?begin: function\(\) \{ startVisSession\(\); \}/);
  assert.match(source, /visual: \{[\s\S]*?setupHTML: function\(\) \{ setVisMode\(false\);/);
  assert.match(source, /type: visMultiSense \? 'multi-sense' : 'visualization'/);
  assert.match(source, /exId: visMultiSense \? 'multisense' : 'visual'/);
  assert.ok(!fs.existsSync(path.join(root, 'multisense-steps-client.js')), 'the replaced Step III design is gone');
});

test('clips bypass the offline cache, which Safari cannot play video from', () => {
  const handlers = {};
  const ctx = { URL, indexedDB:null, caches:{ open:() => new Promise(() => {}) }, fetch() {}, clients:{},
    self:{ location:{ origin:'https://app.test' }, addEventListener:(type, fn) => { handlers[type] = fn; } } };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'sw.js'), 'utf8'), ctx);
  const answered = file => {
    let took = false;
    handlers.fetch({ request:{ method:'GET', url:'https://app.test/' + file }, respondWith() { took = true; } });
    return took;
  };
  assert.equal(answered('assets/multisense/gong.mp4'), false);
  assert.equal(answered('visualization-client.js'), true);
});
