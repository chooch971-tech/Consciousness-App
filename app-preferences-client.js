'use strict';

// Shared user preferences that are consumed by multiple runtime modules.
var OMNIA_CANDOR_NAMES = {
  1: 'Encouraging mentor',
  2: 'Honest but kind',
  3: 'Direct coach',
  4: 'Demanding teacher',
  5: 'Pitiless'
};

function getOmniaCandor() {
  var value = parseInt(localStorage.getItem('presence_omnia_candor'), 10);
  if (!Number.isFinite(value) || value < 1 || value > 5) value = 1;
  return value;
}

function syncOmniaCandorUI() {
  var value = getOmniaCandor();
  var slider = document.getElementById('omniaCandorSlider');
  var valueLabel = document.getElementById('omniaCandorValue');
  var name = document.getElementById('omniaCandorName');
  if (slider) slider.value = value;
  if (valueLabel) valueLabel.textContent = value;
  if (name) name.textContent = OMNIA_CANDOR_NAMES[value];
}

(function bindOmniaCandorControl() {
  var slider = document.getElementById('omniaCandorSlider');
  if (!slider) return;
  slider.addEventListener('input', function() {
    var value = parseInt(this.value, 10) || 1;
    try { localStorage.setItem('presence_omnia_candor', String(value)); } catch (e) {}
    var valueLabel = document.getElementById('omniaCandorValue');
    var name = document.getElementById('omniaCandorName');
    if (valueLabel) valueLabel.textContent = value;
    if (name) name.textContent = OMNIA_CANDOR_NAMES[value];
  });
})();

// ── Text size ────────────────────────────────────────────────────────────────
// The scale itself is read and applied in the document head, before first
// paint. This is only the Settings control that writes it.
//
// The slider is a percentage on top of whatever the reader's browser or OS
// already asks for, not an absolute size — the root rule is calc(100% * --fs),
// so someone who has enlarged text system-wide keeps that and adds to it.
function syncTextScaleUI() {
  var scale = typeof presenceReadTextScale === 'function' ? presenceReadTextScale() : 1;
  var pct = Math.round(scale * 100);
  var slider = document.getElementById('textScaleSlider');
  var label = document.getElementById('textScaleValue');
  if (slider) slider.value = pct;
  if (label) label.textContent = pct + '%';
}

(function bindTextScaleControl() {
  var slider = document.getElementById('textScaleSlider');
  if (!slider) return;
  syncTextScaleUI();
  slider.addEventListener('input', function() {
    var pct = parseInt(this.value, 10);
    if (!isFinite(pct)) pct = 100;
    var scale = Math.min(2, Math.max(1, pct / 100));
    try { localStorage.setItem('presence_text_scale', String(scale)); } catch (e) {}
    if (typeof presenceApplyTextScale === 'function') presenceApplyTextScale(scale);
    var label = document.getElementById('textScaleValue');
    if (label) label.textContent = Math.round(scale * 100) + '%';
  });
})();

window.appSoundEnabled = function() {
  return localStorage.getItem('presence_sound_enabled') !== '0';
};

window.setAppSoundEnabled = function(enabled) {
  try { localStorage.setItem('presence_sound_enabled', enabled ? '1' : '0'); } catch (e) {}
};

// The one AudioContext every short sound plays through. Each sound used to open
// its own, and several never closed it; iPhones allow only a few, so after an
// exercise or two the app went silent until it was restarted.
window.presenceAudioCtx = function() {
  var Ctor = window.AudioContext || window.webkitAudioContext;
  if (!window._appAudioCtx || window._appAudioCtx.state === 'closed') window._appAudioCtx = new Ctor();
  var ctx = window._appAudioCtx;
  // 'suspended', or on iOS 'interrupted' after a lock, a call or another app.
  if (ctx.state !== 'running') { var p = ctx.resume(); if (p && p.catch) p.catch(function() {}); }
  return ctx;
};

// iOS only lets sound start or restart from a touch, so every touch checks.
(function keepAudioAwake() {
  var lastClock = -1, lastAt = 0;
  function wake() {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    try {
      var ctx = window._appAudioCtx, now = Date.now();
      // Sometimes iOS says 'running' while the clock stands still. Only a new
      // context recovers from that.
      if (ctx && ctx.state === 'running' && now - lastAt > 500) {
        if (ctx.currentTime === lastClock) { ctx.close(); window._appAudioCtx = null; }
        lastClock = ctx.currentTime; lastAt = now;
      }
      if (window._appAudioCtx && window._appAudioCtx.state === 'running') return;
      ctx = window.presenceAudioCtx();
      // A silent in-gesture sample satisfies iOS's audio activation rule.
      var source = ctx.createBufferSource();
      source.buffer = ctx.createBuffer(1, 1, 22050);
      source.connect(ctx.destination);
      source.start(0);
    } catch (e) {}
  }
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(function(eventName) {
    document.addEventListener(eventName, wake, true);
  });
})();

(function bindSoundControl() {
  var button = document.getElementById('settingsSoundToggle');
  var indicator = document.getElementById('settingsSoundSwitch');
  if (!button || !indicator) return;
  function render() { indicator.classList.toggle('on', appSoundEnabled()); }
  render();
  button.addEventListener('click', function() {
    setAppSoundEnabled(!appSoundEnabled());
    render();
    if (appSoundEnabled() && typeof playReminderBell === 'function') {
      try { playReminderBell(); } catch (e) {}
    }
  });
})();
