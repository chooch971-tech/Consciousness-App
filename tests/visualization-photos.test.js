'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const visualSource = fs.readFileSync(path.join(root, 'visualization-client.js'), 'utf8');
const swSource = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');

const householdPhotos = [
  ['assets/visualization/blue-mug.jpg', 'Blue Mug'],
  ['assets/visualization/brass-keys.jpg', 'Brass Keys'],
  ['assets/visualization/yellow-lamp.jpg', 'Yellow Lamp'],
  ['assets/visualization/houseplant.jpg', 'Potted Houseplant']
];

test('Visualization includes local household study photographs', () => {
  householdPhotos.forEach(([relativePath, label]) => {
    const fullPath = path.join(root, relativePath);
    assert.equal(fs.existsSync(fullPath), true, relativePath + ' must exist');
    assert.ok(fs.statSync(fullPath).size > 20_000, relativePath + ' must be a real photograph');
    assert.match(visualSource, new RegExp("src:'" + relativePath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + "'"));
    assert.match(visualSource, new RegExp("label:'" + label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + "'"));
  });
});

test('local Visualization photographs are available offline', () => {
  householdPhotos.forEach(([relativePath]) => {
    assert.match(swSource, new RegExp("'" + relativePath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + "'"));
  });
});

test('every photograph stored with the app exists and works offline', () => {
  const list = visualSource.slice(visualSource.indexOf('var VIS_REALLIFE = ['), visualSource.indexOf('var VIS_OBJECTS = VIS_SHAPES'));
  assert.doesNotMatch(list, /https?:/, 'no photo depends on an outside site');
  const local = [...list.matchAll(/src:'([^']+)'/g)].map(m => m[1]);
  assert.ok(local.length >= 30);
  assert.equal(new Set(local).size, local.length, 'no photo is listed twice');
  local.forEach(file => {
    assert.ok(fs.statSync(path.join(root, file)).size > 20_000, file);
    assert.ok(swSource.includes("'" + file + "'"), file + ' is precached');
  });
});

test('a photo enlarges while studying, but a tap during a rep stays a halt', () => {
  const body = visualSource.slice(visualSource.indexOf('function renderVisObject(obj, size) {'), visualSource.indexOf("  if (obj.shape === 'emoji') {")) + '}';
  const render = rep => new Function('visRepActive', body + '; return renderVisObject;')(rep);
  const photo = { shape:'photo', src:'a.jpg', label:'A' };
  assert.match(render(false)(photo, 230), /vis-zoomable/);
  assert.doesNotMatch(render(true)(photo, 260), /vis-zoomable/);
  assert.doesNotMatch(render(false)(photo, 28), /vis-zoomable/, 'not the thumbnails on the results list');
});
