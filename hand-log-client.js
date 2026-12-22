// Hand-logged sessions: practice done away from the app.
//
// They live in state.handSessions, apart from the in-app histories, because
// every reward, record, quest and progression reads those histories. Keeping
// hand logs out of them means a typed-in session cannot earn Akasha or XP, or
// set a record, without each of those systems having to know about it.
//
// A hand log does count toward the Journal, the history screens, Practice
// Review and the streak calendar, for today or yesterday only. The one piece
// of progression it moves is Elemental Work's breath count, which only decides
// how many breaths the next session suggests.

var HAND_MAX_MIN = 240;
var HAND_PRACTICES = [
  { id:'awareness',      name:'Awareness',        icon:'◎', kind:'awareness' },
  { id:'prayer',         name:'Prayer',           icon:'☽', kind:'prayer' },
  { id:'clock',          name:'Clock',            icon:'⊙', kind:'concentration' },
  { id:'thought',        name:'Thought Control',  icon:'◌', kind:'concentration' },
  { id:'visualization',  name:'Visualization',    icon:'◉', kind:'concentration' },
  { id:'auditory',       name:'Auditory',         icon:'◈', kind:'concentration' },
  { id:'sense',          name:'Senses',           icon:'✺', kind:'concentration' },
  { id:'asana',          name:'Asana',            icon:'✦', kind:'concentration' },
  { id:'pore_breathing', name:'Pore Breathing',   icon:'≋', kind:'concentration' },
  { id:'autosuggestion', name:'Autosuggestion',   icon:'✱', kind:'concentration' },
  { id:'multi-sense',    name:'Multi-Sense',      icon:'◇', kind:'concentration' },
  { id:'elements',       name:'Elemental Work',   icon:'△', kind:'concentration' }
];

function handPractice(id) {
  return HAND_PRACTICES.find(function(p) { return p.id === id; }) || null;
}

function handSessions(kind) {
  var all = (typeof state !== 'undefined' && state && state.handSessions) || [];
  return kind ? all.filter(function(h) { var p = handPractice(h.practice); return p && p.kind === kind; }) : all;
}

// Pure: turn the form into an entry, or say why it can't be logged.
function handBuildEntry(form, now) {
  var practice = handPractice(form.practice);
  if (!practice) return { error:'Choose what you practiced' };
  var min = Math.round(Number(form.minutes));
  if (!(min >= 1 && min <= HAND_MAX_MIN)) return { error:'Enter a length from 1 to ' + HAND_MAX_MIN + ' minutes' };
  if (form.day !== 'today' && form.day !== 'yesterday') return { error:'Only today or yesterday can be logged' };
  var t = /^(\d{1,2}):(\d{2})$/.exec(String(form.time || ''));
  if (!t) return { error:'Enter the time you sat' };
  // Seconds come from the clock so two logs for the same minute stay distinct
  // (synced histories tell entries apart by their date).
  var d = new Date(now);
  d.setHours(Number(t[1]), Number(t[2]), now.getSeconds(), now.getMilliseconds());
  if (form.day === 'yesterday') d.setDate(d.getDate() - 1);
  if (d > now) return { error:'That time hasn’t come yet' };
  var entry = { date:d.toISOString(), manual:true, practice:practice.id, durationSec:min * 60, notes:String(form.notes || '').trim().slice(0, 1000) };
  if (practice.id === 'elements') {
    var element = elElement(form.element);
    entry.element = element.id;
    var breaths = Math.round(Number(form.breaths));
    if (breaths >= 1) entry.breaths = Math.min(element.cap, breaths);
  }
  return { entry:entry };
}

// What Practice Review stores: time only, so a typed figure is never a best.
function handReviewEntry(entry) {
  var kind = handPractice(entry.practice).kind;
  if (kind === 'awareness') return { date:entry.date, durationMin:entry.durationSec / 60 };
  return { date:entry.date, type:entry.practice, durationSec:entry.durationSec };
}

// Mark the day practiced. This does not go through touchPracticeStreak, which
// also pays milestones and advances a rekindle.
function handMarkDay(dayKey) {
  if (!state.practicedDates) state.practicedDates = [];
  if (state.practicedDates.indexOf(dayKey) !== -1) return;
  state.practicedDates.push(dayKey);
  state.practicedDates.sort();
  if (state.practicedDates.length > 365) state.practicedDates = state.practicedDates.slice(-365);
  if (!state.streakCalendarStartDate || dayKey < state.streakCalendarStartDate) state.streakCalendarStartDate = dayKey;

  // A freeze was spent on a day that turns out to have been practiced.
  var saved = state.frozenStreakInfo || state.lastFreezeSpend;
  if (saved && (saved.dates || []).indexOf(dayKey) !== -1) {
    state.streakFreezes = Math.min(3, (state.streakFreezes || 0) + 1);
    state.freezesUsed = Math.max(0, (state.freezesUsed || 0) - 1);
    state.frozenStreakInfo = null;
    state.lastFreezeSpend = null;
  }

  // The break was declared over days that are now all accounted for: it never
  // happened, so put back the milestone run it reset (else milestones already
  // paid would pay again).
  var b = state.brokenRun;
  if (b && b.dates.indexOf(dayKey) !== -1) {
    var covered = b.dates.every(function(k) {
      return state.practicedDates.indexOf(k) !== -1 || (state.frozenDates || []).indexOf(k) !== -1;
    });
    if (covered) {
      state.streakMilestoneRunKey = b.runKey;
      state.streakMilestonesAwarded = b.awarded;
      state.streakGoalBaseDays = b.goalBase;
      state.streakFreezes = b.freezes;
      state.endedStreakInfo = null;
      state.rekindle = null;
      state.brokenRun = null;
    }
  }
  syncStreakFromCalendar();
}

function handSave(entry) {
  state.handSessions = [entry].concat(state.handSessions || []).sort(function(a, b) {
    return new Date(b.date) - new Date(a.date);
  }).slice(0, 100);
  handMarkDay(presenceDayKey(new Date(entry.date)));
  if (entry.breaths && typeof achState !== 'undefined' && achState && achState.hwm) {
    var k = 'el:' + entry.element + ':breaths';
    achState.hwm[k] = Math.max(achState.hwm[k] || 0, entry.breaths);
    achSave();
    elPick = null; // the setup screen re-reads the suggested count
  }
  recordPracticeReviewEntry(handPractice(entry.practice).kind, handReviewEntry(entry));
  saveState();
  if (syncEnabled && authToken) syncPushData();
}

function handTitle(h) {
  var p = handPractice(h.practice) || { name:'Practice' };
  if (h.practice !== 'elements') return p.name;
  return p.name + ' · ' + elElement(h.element).name + (h.breaths ? ' · ' + h.breaths + ' breaths' : '');
}

// One row for the Awareness, Concentration and Prayer history screens.
function handHistoryItemHtml(h, withDate) {
  var d = new Date(h.date);
  var when = (withDate ? d.toLocaleDateString('en-US', { month:'short', day:'numeric', weekday:'short' }) + ' · ' : '')
    + d.toLocaleTimeString('en-US', { hour:'numeric', minute:'2-digit' });
  return '<div class="conc-history-item"><div class="conc-history-top">'
    + '<span class="conc-history-date">' + when + '</span>'
    + '<span class="conc-history-time">' + Math.round(h.durationSec / 60) + ' min</span></div>'
    + '<div class="conc-history-foot"><span class="hl-tag">Logged by hand</span>'
    + '<span style="font-size:0.5625rem;color:var(--muted);letter-spacing:.1em;">' + escHtml(handTitle(h)) + '</span></div>'
    + (h.notes ? '<div class="history-notes">' + escHtml(h.notes) + '</div>' : '')
    + '</div>';
}

// ── Sheet ──
function openHandLog() {
  var now = new Date();
  var form = {
    practice:'', day:'today', minutes:20, notes:'', element:'fire', breaths:'',
    time:String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0')
  };
  function chip(attr, value, label, on) {
    return '<button type="button" class="in-chip' + (on ? ' on' : '') + '" data-' + attr + '="' + value + '">' + label + '</button>';
  }
  var overlay = document.createElement('div');
  overlay.className = 'in-overlay';
  overlay.innerHTML = '<div class="in-sheet" role="dialog" aria-labelledby="hlTitle">'
    + '<div class="in-title" id="hlTitle">Log a session</div>'
    + '<div class="in-sub">For practice away from the app. It counts toward your streak and practice history, but earns no Akasha or XP.</div>'
    + '<div class="in-label">Practice</div><div class="in-chips">'
    + HAND_PRACTICES.map(function(p) { return chip('practice', p.id, p.name, false); }).join('') + '</div>'
    + '<div id="hlElements" style="display:none;"><div class="in-label">Element</div><div class="in-chips">'
    + EL_ELEMENTS.map(function(e) { return chip('element', e.id, e.name, e.id === form.element); }).join('') + '</div>'
    + '<div class="hl-row"><label class="in-label" for="hlBreaths">Breaths in</label><input class="hl-num" id="hlBreaths" type="number" inputmode="numeric" min="1" max="40" placeholder="—"></div></div>'
    + '<div class="in-label">When</div><div class="in-chips">'
    + chip('day', 'today', 'Today', true) + chip('day', 'yesterday', 'Yesterday', false)
    + '<input class="hl-num hl-time" id="hlTime" type="time" aria-label="Time" value="' + form.time + '"></div>'
    + '<div class="hl-row"><label class="in-label" for="hlMinutes">Minutes</label><input class="hl-num" id="hlMinutes" type="number" inputmode="numeric" min="1" max="' + HAND_MAX_MIN + '" value="' + form.minutes + '"></div>'
    + '<textarea class="in-place-input" id="hlNotes" rows="2" maxlength="1000" placeholder="Notes (optional)"></textarea>'
    + '<button type="button" class="in-set" id="hlSave">Log session</button>'
    + '<button type="button" class="in-skip" id="hlCancel">Cancel</button></div>';
  document.body.appendChild(overlay);
  function $(id) { return overlay.querySelector('#' + id); }
  function close() {
    overlay.classList.remove('in-vis');
    setTimeout(function() { overlay.remove(); }, 320);
  }
  ['practice', 'element', 'day'].forEach(function(field) {
    var chips = overlay.querySelectorAll('[data-' + field + ']');
    chips.forEach(function(btn) {
      btn.onclick = function() {
        form[field] = btn.dataset[field];
        chips.forEach(function(c) { c.classList.toggle('on', c === btn); });
        $('hlElements').style.display = form.practice === 'elements' ? '' : 'none';
      };
    });
  });
  $('hlCancel').onclick = close;
  overlay.onclick = function(e) { if (e.target === overlay) close(); };
  $('hlSave').onclick = function() {
    form.time = $('hlTime').value;
    form.minutes = $('hlMinutes').value;
    form.breaths = $('hlBreaths').value;
    form.notes = $('hlNotes').value;
    var built = handBuildEntry(form, new Date());
    if (built.error) { showToast(built.error, 2600); return; }
    handSave(built.entry);
    close();
    renderJournal();
    showToast(handTitle(built.entry) + ' logged', 2600);
  };
  requestAnimationFrame(function() { requestAnimationFrame(function() { overlay.classList.add('in-vis'); }); });
}

document.getElementById('journalLogBtn').addEventListener('click', openHandLog);
