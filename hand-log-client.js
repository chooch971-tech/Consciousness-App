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
  // An edited session stays on its own day (form.onDay), however old.
  if (!form.onDay && form.day !== 'today' && form.day !== 'yesterday') return { error:'Only today or yesterday can be logged' };
  var t = /^(\d{1,2}):(\d{2})$/.exec(String(form.time || ''));
  if (!t) return { error:'Enter the time you sat' };
  // Seconds come from the clock so two logs for the same minute stay distinct
  // (synced histories tell entries apart by their date).
  var d = new Date(now);
  if (form.onDay) d.setFullYear(form.onDay.getFullYear(), form.onDay.getMonth(), form.onDay.getDate());
  d.setHours(Number(t[1]), Number(t[2]), now.getSeconds(), now.getMilliseconds());
  if (!form.onDay && form.day === 'yesterday') d.setDate(d.getDate() - 1);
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
  markPracticed(dayKey);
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
    state.handRefundDays = (state.handRefundDays || []).concat(dayKey);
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

function handInsert(entry) {
  state.handSessions = [entry].concat(state.handSessions || []).sort(function(a, b) {
    return new Date(b.date) - new Date(a.date);
  }).slice(0, 100);
  recordPracticeReviewEntry(handPractice(entry.practice).kind, handReviewEntry(entry));
}

function handRemove(entry) {
  state.handSessions = (state.handSessions || []).filter(function(h) { return h.date !== entry.date; });
  state.handRemoved = (state.handRemoved || []).concat(entry.date).sort().slice(-365);
  PresencePracticeReview.remove(localStorage, handPractice(entry.practice).kind, handReviewEntry(entry));
}

function handCommit() {
  elPick = null; // Elemental Work re-reads its suggested breath count
  saveState();
  if (syncEnabled && authToken) syncPushData();
}

function handSave(entry) {
  handInsert(entry);
  handMarkDay(presenceDayKey(new Date(entry.date)));
  handCommit();
}

// An edit is a removal plus a new session on the same day: synced lists only
// ever add, so changing an entry in place would lose to a stale copy.
function handReplace(old, entry) {
  handRemove(old);
  while (entry.date === old.date) entry.date = new Date(new Date(entry.date).getTime() + 1).toISOString();
  handInsert(entry);
  handCommit();
}

function handDelete(entry) {
  var dayKey = presenceDayKey(new Date(entry.date));
  var only = handIsOnlyPractice(entry);
  handRemove(entry);
  if (only) handUnmarkDay(dayKey);
  handCommit();
}

// Does the day count only because of this hand log? When the capped histories
// no longer reach back that far there is no telling, so the day is kept.
function handIsOnlyPractice(entry) {
  var dayKey = presenceDayKey(new Date(entry.date));
  function onDay(h) { return h && h.date && presenceDayKey(new Date(h.date)) === dayKey; }
  if (state.lastSessionDate && presenceDayKey(new Date(state.lastSessionDate)) === dayKey) return false;
  if (handSessions().some(function(h) { return h.date !== entry.date && onDay(h); })) return false;
  return [state.history || [], concState.history || []].every(function(list) {
    if (list.some(onDay)) return false;
    return list.length < 100 || presenceDayKey(new Date(list[list.length - 1].date)) < dayKey;
  });
}

// The reverse of handMarkDay, including any freeze or broken streak the log
// had put right; otherwise logging and deleting would be a free freeze.
function handUnmarkDay(dayKey) {
  if ((state.practicedDates || []).indexOf(dayKey) === -1) return;
  var run = {
    dates:[dayKey], freezes:state.streakFreezes || 0, runKey:state.streakMilestoneRunKey || null,
    awarded:(state.streakMilestonesAwarded || []).slice(), goalBase:state.streakGoalBaseDays || 0
  };
  var startBefore = state.streakStartDate;
  state.practicedDates = state.practicedDates.filter(function(d) { return d !== dayKey; });
  dayMarkAdd(dayKey, 'x');

  if ((state.handRefundDays || []).indexOf(dayKey) !== -1) {
    state.handRefundDays = state.handRefundDays.filter(function(d) { return d !== dayKey; });
    state.streakFreezes = Math.max(0, (state.streakFreezes || 0) - 1);
    state.freezesUsed = (state.freezesUsed || 0) + 1;
    state.lastFreezeSpend = { dates:[dayKey] };
  }

  // Treat it as the missed day it now is: a freeze may cover it, or the streak
  // ends with the usual offer to rekindle.
  checkStreakStatus();
  var handled = state.brokenRun && state.brokenRun.dates.indexOf(dayKey) !== -1;
  var broke = startBefore && startBefore < dayKey && dayKey !== presenceDayKey() && state.streakStartDate !== startBefore;
  if (broke && !handled) {
    // Broken by a day checkStreakStatus doesn't look at (practice came after
    // it). Start a new milestone run, keeping the old one in case of a re-log.
    state.brokenRun = run;
    state.streakMilestoneRunKey = state.streakStartDate;
    state.streakMilestonesAwarded = [];
    state.streakGoalBaseDays = 0;
  }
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
  return '<div class="conc-history-item" role="button" tabindex="0" onclick="handEdit(\'' + escHtml(h.date) + '\')"><div class="conc-history-top">'
    + '<span class="conc-history-date">' + when + '</span>'
    + '<span class="conc-history-time">' + Math.round(h.durationSec / 60) + ' min<span class="hl-edit">Edit</span></span></div>'
    + '<div class="conc-history-foot"><span class="hl-tag">Logged by hand</span>'
    + '<span style="font-size:0.5625rem;color:var(--muted);letter-spacing:.1em;">' + escHtml(handTitle(h)) + '</span></div>'
    + (h.notes ? '<div class="history-notes">' + escHtml(h.notes) + '</div>' : '')
    + '</div>';
}

// ── Sheet ──
function handEdit(date) {
  var entry = handSessions().find(function(h) { return h.date === date; });
  if (entry) openHandLog(entry);
}

// Redraw whichever screen the sheet was opened over.
function handRefreshScreen() {
  var active = document.querySelector('.screen.active');
  var draw = {
    journalScreen:renderJournal, journalEntryScreen:journalRefreshLog, historyScreen:renderHistory,
    concHistoryScreen:renderConcHistory, prayerHistoryScreen:renderPrayerHistory
  }[active && active.id];
  if (draw) draw();
}

// With an entry, the sheet edits it; without, it logs a new session.
function openHandLog(editing) {
  var now = new Date();
  var at = editing ? new Date(editing.date) : now;
  var form = {
    practice:'', day:'today', minutes:20, notes:'', element:'fire', breaths:'',
    time:String(at.getHours()).padStart(2, '0') + ':' + String(at.getMinutes()).padStart(2, '0')
  };
  if (editing) {
    form.practice = editing.practice;
    form.onDay = at;
    form.minutes = Math.round(editing.durationSec / 60);
    form.notes = editing.notes || '';
    form.element = editing.element || 'fire';
    form.breaths = editing.breaths || '';
  }
  function chip(attr, value, label, on) {
    return '<button type="button" class="in-chip' + (on ? ' on' : '') + '" data-' + attr + '="' + value + '">' + label + '</button>';
  }
  var overlay = document.createElement('div');
  overlay.className = 'in-overlay';
  overlay.innerHTML = '<div class="in-sheet" role="dialog" aria-labelledby="hlTitle">'
    + '<div class="in-title" id="hlTitle">' + (editing ? 'Edit session' : 'Log a session') + '</div>'
    + '<div class="in-sub">For practice away from the app. It counts toward your streak and practice history, but earns no Akasha or XP.</div>'
    + '<div class="in-label">Practice</div><div class="in-chips">'
    + HAND_PRACTICES.map(function(p) { return chip('practice', p.id, p.name, p.id === form.practice); }).join('') + '</div>'
    + '<div id="hlElements" style="' + (form.practice === 'elements' ? '' : 'display:none;') + '"><div class="in-label">Element</div><div class="in-chips">'
    + EL_ELEMENTS.map(function(e) { return chip('element', e.id, e.name, e.id === form.element); }).join('') + '</div>'
    + '<div class="hl-row"><label class="in-label" for="hlBreaths">Breaths in</label><input class="hl-num" id="hlBreaths" type="number" inputmode="numeric" min="1" max="40" placeholder="—" value="' + form.breaths + '"></div></div>'
    + '<div class="in-label">When</div><div class="in-chips">'
    + (editing ? '<span class="hl-day">' + at.toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric' }) + '</span>'
      : chip('day', 'today', 'Today', true) + chip('day', 'yesterday', 'Yesterday', false))
    + '<input class="hl-num hl-time" id="hlTime" type="time" aria-label="Time" value="' + form.time + '"></div>'
    + '<div class="hl-row"><label class="in-label" for="hlMinutes">Minutes</label><input class="hl-num" id="hlMinutes" type="number" inputmode="numeric" min="1" max="' + HAND_MAX_MIN + '" value="' + form.minutes + '"></div>'
    + '<textarea class="in-place-input" id="hlNotes" rows="2" maxlength="1000" placeholder="Notes (optional)">' + escHtml(form.notes) + '</textarea>'
    + '<button type="button" class="in-set" id="hlSave">' + (editing ? 'Save changes' : 'Log session') + '</button>'
    + (editing ? '<button type="button" class="in-skip hl-delete" id="hlDelete">Delete session</button>' : '')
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
    if (editing) handReplace(editing, built.entry); else handSave(built.entry);
    close();
    handRefreshScreen();
    showToast(handTitle(built.entry) + (editing ? ' updated' : ' logged'), 2600);
  };
  if (editing) $('hlDelete').onclick = function() {
    close();
    showConfirm('Delete session', 'This hand-logged session will be removed.'
      + (handIsOnlyPractice(editing) ? ' It is your only practice that day, so the day will stop counting toward your streak.' : ''), function() {
      handDelete(editing);
      handRefreshScreen();
      showToast('Session deleted', 2400);
    }, null, 'Delete');
  };
  requestAnimationFrame(function() { requestAnimationFrame(function() { overlay.classList.add('in-vis'); }); });
}

document.getElementById('journalLogBtn').addEventListener('click', function() { openHandLog(); });
