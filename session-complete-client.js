// One shared sequence owns every screen earned by a completed exercise.
// Producers can enqueue their ceremony as soon as the reward is known; the
// sequence keeps the session-complete screen above the destination, then
// reveals Streak → body level → level-up → Achievements without flashing the
// Home/Guide screen between them.
var _completionFlow = {
  active:false,
  sessionOpen:false,
  current:null,
  queue:[],
  seq:0,
  autoTimer:null,
  after:null
};

function completionFlowIsActive() {
  return !!_completionFlow.active;
}

function completionFlowBegin() {
  _completionFlow.active = true;
  clearTimeout(_completionFlow.autoTimer);
  // A few completion paths do not use the full session-complete legend. Give
  // them a short grace period to enqueue everything, then play the same queue.
  _completionFlow.autoTimer = setTimeout(function() {
    _completionFlow.autoTimer = null;
    completionFlowShowNext();
  }, 1000);
}

function completionFlowQueue(id, priority, show) {
  if (!id || typeof show !== 'function') return false;
  if (_completionFlow.current && _completionFlow.current.id === id) return false;
  if (_completionFlow.queue.some(function(step) { return step.id === id; })) return false;
  completionFlowBegin();
  _completionFlow.queue.push({
    id:id,
    priority:Number(priority) || 50,
    seq:_completionFlow.seq++,
    show:show
  });
  return true;
}

function completionFlowQueueLevelUp(level, kind) {
  kind = kind === 'awareness' ? 'awareness' : 'concentration';
  return completionFlowQueue('level-up:' + kind, kind === 'awareness' ? 31 : 30, function(done) {
    if (kind === 'concentration' && typeof showConcLevelUp === 'function') {
      showConcLevelUp(level, done);
    } else if (typeof showLevelUp === 'function') {
      showLevelUp(level, done);
    } else {
      done();
    }
  });
}

function completionFlowSessionOpened() {
  completionFlowBegin();
  clearTimeout(_completionFlow.autoTimer);
  _completionFlow.autoTimer = null;
  _completionFlow.sessionOpen = true;
}

function completionFlowShowNext() {
  if (!_completionFlow.active || _completionFlow.sessionOpen || _completionFlow.current) return false;
  clearTimeout(_completionFlow.autoTimer);
  _completionFlow.autoTimer = null;
  if (!_completionFlow.queue.length) {
    _completionFlow.active = false;
    var after = _completionFlow.after;
    _completionFlow.after = null;
    if (after) after();
    return false;
  }
  _completionFlow.queue.sort(function(a, b) {
    return a.priority === b.priority ? a.seq - b.seq : a.priority - b.priority;
  });
  var step = _completionFlow.queue.shift();
  _completionFlow.current = step;
  var finished = false;
  try {
    step.show(function() {
      if (finished) return;
      finished = true;
      completionFlowStepDone(step.id);
    });
  } catch(e) {
    console.error('[completion-flow] Unable to show ' + step.id, e);
    completionFlowStepDone(step.id);
  }
  return true;
}

function completionFlowStepDone(id) {
  if (!_completionFlow.current || _completionFlow.current.id !== id) return false;
  _completionFlow.current = null;
  return completionFlowShowNext();
}

function completionFlowSessionDone(after) {
  _completionFlow.sessionOpen = false;
  if (typeof after === 'function') _completionFlow.after = after;
  return completionFlowShowNext();
}

function playSessionCompleteSound() {
  try {
    var ctx = new (window.AudioContext || window.webkitAudioContext)();
    // Ascending major arpeggio — C5, E5, G5, C6
    var notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach(function(freq, i) {
      var osc  = ctx.createOscillator();
      var osc2 = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.connect(gain); osc2.connect(gain); gain.connect(ctx.destination);
      osc.type  = 'sine'; osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.16);
      osc2.type = 'sine'; osc2.frequency.setValueAtTime(freq * 2.756, ctx.currentTime + i * 0.16);
      gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.16);
      gain.gain.linearRampToValueAtTime(i === 3 ? 0.22 : 0.15, ctx.currentTime + i * 0.16 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + (i === 3 ? 1.8 : 0.9));
      osc.start(ctx.currentTime + i * 0.16);  osc.stop(ctx.currentTime + i * 0.16 + 2);
      osc2.start(ctx.currentTime + i * 0.16); osc2.stop(ctx.currentTime + i * 0.16 + 2);
    });
    if (navigator.vibrate) navigator.vibrate([80, 60, 80, 60, 200]);
  } catch(e) {}
}


function buildOmniaShowerHtml() {
  var crystalSVG = '<svg class="tut-ps-omnia-crystal" viewBox="0 0 72 118" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
    + '<defs>'
    + '<radialGradient id="scog3" cx="50%" cy="40%" r="60%">'
    + '<stop offset="0%" stop-color="#e8f8ff" stop-opacity=".55"/>'
    + '<stop offset="100%" stop-color="#8ecce0" stop-opacity="0"/>'
    + '</radialGradient>'
    + '<filter id="scogl"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'
    + '</defs>'
    + '<ellipse cx="36" cy="62" rx="24" ry="42" fill="url(#scog3)" filter="url(#scogl)" opacity=".55"/>'
    + '<polygon points="36,2 50,14 36,26 22,14" fill="#ceeaff" stroke="#90cce8" stroke-width=".8" opacity=".95"/>'
    + '<polygon points="36,2 50,14 36,13" fill="#e8f8ff" opacity=".55"/>'
    + '<polygon points="36,2 22,14 36,13" fill="#b4daf5" opacity=".35"/>'
    + '<line x1="36" y1="2" x2="36" y2="26" stroke="#b8e0f8" stroke-width=".5" opacity=".4"/>'
    + '<polygon points="36,26 56,37 60,59 36,70 12,59 16,37" fill="#b8dcf5" stroke="#88c4e0" stroke-width=".7" opacity=".88"/>'
    + '<polygon points="36,26 56,37 36,45" fill="#d4ecff" opacity=".44"/>'
    + '<polygon points="36,26 16,37 36,45" fill="#a8d4f0" opacity=".28"/>'
    + '<line x1="36" y1="26" x2="36" y2="70" stroke="#a8d8f2" stroke-width=".5" opacity=".38"/>'
    + '<polygon points="36,70 60,59 52,88 36,100 20,88 12,59" fill="#a8d4f0" stroke="#88c4e0" stroke-width=".7" opacity=".82"/>'
    + '<polygon points="36,100 52,88 36,116" fill="#98c8e8" stroke="#88c4e0" stroke-width=".6" opacity=".7"/>'
    + '<polygon points="36,100 20,88 36,116" fill="#88c0e0" stroke="#88c4e0" stroke-width=".6" opacity=".52"/>'
    + '</svg>';
  var _beads = [
    [24,18,0,6],[37,10,.22,5],[52,14,.44,8],[68,8,.66,5],
    [78,24,.88,7],[18,35,1.1,5],[34,30,1.32,7],[58,34,1.54,6],
    [72,42,1.76,5],[27,50,1.98,8],[46,46,2.2,5],[64,56,2.42,7]
  ];
  var beadsHTML = _beads.map(function(p) {
    return '<span class="tut-ps-bead" style="left:' + p[0] + '%;top:' + p[1] + '%;width:' + p[3] + 'px;height:' + p[3] + 'px;animation-delay:' + p[2] + 's"></span>';
  }).join('');
  return '<div class="tut-ps-omnia-wrap"><div class="tut-ps-omnia-stage">' + crystalSVG + beadsHTML + '</div></div>';
}

function showSessionComplete(opts) {
  var el = document.getElementById('sessionComplete');
  if (!el) return;
  completionFlowSessionOpened();
  playSessionCompleteSound();
  // Consume any pending streak-goal reward so it shows in this overlay,
  // not as a timed toast that fires behind the session-complete screen.
  var _psb = window._pendingStreakBonus || null;
  window._pendingStreakBonus = null;
  if (_psb && _psb.leveled) completionFlowQueueLevelUp(_psb.level, 'awareness');
  var streakBannerHtml = _psb
    ? '<div style="margin:12px 0 4px;padding:12px 16px;background:rgba(212,149,110,.12);border:1px solid rgba(212,149,110,.35);border-radius:10px;text-align:center;">'
      + '<div style="font-size:0.5625rem;letter-spacing:.14em;text-transform:uppercase;color:#d4956e;margin-bottom:6px;">🔥 ' + _psb.days + '-Day Awareness Streak</div>'
      + '<div style="display:flex;justify-content:center;gap:16px;">'
      + '<span style="font-family:serif;font-size:1.125rem;color:#d4b08e;">+' + _psb.akasha.toLocaleString() + ' <span style="font-size:0.6875rem;font-family:\'DM Mono\',monospace;letter-spacing:.08em;color:#d4956e;">Akasha</span></span>'
      + '<span style="font-family:serif;font-size:1.125rem;color:#d4b08e;">+' + _psb.xp + ' <span style="font-size:0.6875rem;font-family:\'DM Mono\',monospace;letter-spacing:.08em;color:#d4956e;">Awareness XP</span></span>'
      + '</div>'
      + '</div>'
    : '';

  // One-time bonuses credited during the completion are shown as their own gold
  // banner, never folded into the Akasha stat card — otherwise a milestone
  // session looks like the exercise itself paid thousands. Achievements are NOT
  // shown here anymore: they get the full unlock ceremony after this screen is
  // dismissed (see queueAchievementReveal). Only Gift Path milestones remain.
  var _pcb = window._pendingCompletionBonus || null;
  window._pendingCompletionBonus = null;
  var bonusBannerHtml = '';
  if (_pcb) {
    var _bonusRows = [];
    if (_pcb.gift > 0) _bonusRows.push(['✦ Gift Path', _pcb.gift]);
    bonusBannerHtml = _bonusRows.map(function(row) {
      return '<div style="margin:12px 0 4px;padding:12px 16px;background:rgba(216,184,106,.12);border:1px solid rgba(216,184,106,.35);border-radius:10px;text-align:center;">'
        + '<div style="font-size:0.5625rem;letter-spacing:.14em;text-transform:uppercase;color:#d4b064;margin-bottom:6px;">' + row[0] + '</div>'
        + '<div style="display:flex;justify-content:center;gap:16px;">'
        + '<span style="font-family:serif;font-size:1.125rem;color:#e8cd8e;">+' + row[1].toLocaleString() + ' <span style="font-size:0.6875rem;font-family:\'DM Mono\',monospace;letter-spacing:.08em;color:#d4b064;">Akasha</span></span>'
        + '</div></div>';
    }).join('');
  }

  // How this sit compares with your own past (set by recordExerciseCompletion).
  var _ppb = window._pendingPersonalBest || null;
  window._pendingPersonalBest = null;
  var personalBestHtml = typeof pbBannerHtml === 'function' ? pbBannerHtml(_ppb) : '';
  // Progress toward relighting a just-broken streak (set by rekindleOnSession).
  var _prk = window._pendingRekindle || null;
  window._pendingRekindle = null;
  // Yesterday's "I will sit…" intention, kept today (set by intentionOnSession).
  var _pik = window._pendingIntentionKept || null;
  window._pendingIntentionKept = null;
  var intentionHtml = typeof intentionKeptBannerHtml === 'function' ? intentionKeptBannerHtml(_pik) : '';
  var rekindleHtml = !_prk ? ''
    : _prk.rekindled
      ? '<div class="so-rekindle-card so-rekindle-card--lit"><div class="so-rekindle-kicker">🔥 Streak rekindled</div>'
        + '<div class="so-rekindle-text">The flame is back · <b>' + _prk.days + ' day' + (_prk.days === 1 ? '' : 's') + '</b></div></div>'
      : '<div class="so-rekindle-card"><div class="so-rekindle-kicker">🔥 Rekindling · ' + _prk.done + ' of ' + _prk.need + '</div>'
        + '<div class="so-rekindle-text">One more session today relights your ' + _prk.prevDays + '-day streak.</div></div>';

  // What the session did for the generators (set by recordExerciseCompletion).
  var _ppw = window._pendingPower || null;
  window._pendingPower = null;
  var powerText = typeof omniaPowerText === 'function' ? omniaPowerText(_ppw) : '';

  el.innerHTML =
    buildOmniaShowerHtml()
    + '<div class="tut-legend-title">' + opts.title + '</div>'
    + '<div class="tut-legend-sub">' + opts.sub + '</div>'
    + '<div class="tut-legend-cards">'
    + '<div class="tut-legend-card amber">'
    + '<span class="tut-legend-card-label">XP</span>'
    + '<span class="tut-legend-card-value">+' + opts.xp + '</span>'
    + '</div>'
    + '<div class="tut-legend-card teal">'
    + '<span class="tut-legend-card-label">Akasha</span>'
    + '<span class="tut-legend-card-value">+' + (opts.akashaDelta || 0) + '</span>'
    + '</div>'
    + '<div class="tut-legend-card ' + (opts.stat3.color || 'blue') + '">'
    + '<span class="tut-legend-card-label">' + opts.stat3.label + '</span>'
    + '<span class="tut-legend-card-value">' + opts.stat3.value + '</span>'
    + '</div>'
    + '</div>'
    + (powerText ? '<div class="sc-power">' + powerText.replace(' · Upgrade', '<br>Upgrade') + '</div>' : '')
    + rekindleHtml
    + intentionHtml
    + personalBestHtml
    + streakBannerHtml
    + bonusBannerHtml
    + (opts.omniaMsg ? '<div class="omnia-speak">' + opts.omniaMsg + '</div>' : '')
    + '<button class="sc-done-btn" id="scDoneBtn">Done →</button>'
    + (opts.onRepeat ? '<button class="sc-repeat-btn" id="scRepeatBtn">Repeat ↺</button>' : '');
  document.getElementById('scDoneBtn').onclick = function() {
    // Switch the screen behind FIRST while the overlay is still fully opaque,
    // so the exercise screen is replaced under cover. Only once the new screen
    // has painted do we fade the overlay out — this guarantees no flash of the
    // exercise clock between the legend and the home menu.
    if (opts.onDone) opts.onDone();
    // Start the next earned screen while this opaque one still covers the
    // destination. Its fade therefore reveals another ceremony, never Home.
    completionFlowSessionDone();
    requestAnimationFrame(function() {
      el.classList.remove('sc-vis');
      setTimeout(function() {
        el.classList.remove('sc-show');
      }, 560);
    });
  };
  if (opts.onRepeat) {
    document.getElementById('scRepeatBtn').onclick = function() {
      el.classList.remove('sc-vis');
      completionFlowSessionDone(opts.onRepeat);
      setTimeout(function() { el.classList.remove('sc-show'); }, 560);
    };
  }
  el.classList.add('sc-show');
  requestAnimationFrame(function() {
    requestAnimationFrame(function() { el.classList.add('sc-vis'); });
  });
  // The reward numbers tick up from 0 — the payoff should feel earned, not
  // merely stated. Only plain "+N" values animate; times/labels are left alone.
  el.querySelectorAll('.tut-legend-card-value').forEach(function(vEl) {
    var m = /^\+(\d+)$/.exec((vEl.textContent || '').trim());
    if (!m) return;
    var target = parseInt(m[1], 10);
    if (!target || target > 100000) return;
    var t0 = null;
    function tick(ts) {
      if (!t0) t0 = ts;
      var k = Math.min(1, (ts - t0) / 650);
      k = 1 - Math.pow(1 - k, 3); // ease-out
      vEl.textContent = '+' + Math.round(target * k);
      if (k < 1) requestAnimationFrame(tick);
    }
    vEl.textContent = '+0';
    requestAnimationFrame(tick);
  });
}
