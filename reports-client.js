'use strict';

// ═══════════════════════════════════════
// PRACTICE REVIEW
// Journal owns the day-level record. This screen owns longitudinal meaning:
// consistency, quality, discipline-specific development, and one next step.
// ═══════════════════════════════════════

var currentReportPeriod = 'weekly';
var reportOffset = 0;
var _reviewRequestSerial = 0;
var _reviewFetchFlights = {};
var REVIEW_HISTORY_LIMIT = PresenceReviewAiPolicy.HISTORY_LIMIT;

// Icons and colors mirror the Guide Path exercise cards (guide-quests-client.js
// exIcon/exColor) so a discipline reads the same wherever it appears. Entries
// with no Guide Path card of their own (awareness, prayer, autosuggestion,
// all-angles, multi-sense) borrow the nearest established app color instead.
var REVIEW_PRACTICES = {
  awareness:      { label:'Awareness', icon:'◎', color:'#7eb8a4', metric:null },
  clock:          { label:'Clock', icon:'⊙', color:'#d4b08e', metric:'hold' },
  thought:        { label:'Thought Control', icon:'◌', color:'#98b4cc', metric:'hold' },
  visualization:  { label:'Visualization', icon:'◉', color:'#8ab8e0', metric:'hold' },
  auditory:       { label:'Auditory', icon:'◈', color:'#8eccc0', metric:'hold' },
  asana:          { label:'Asana', icon:'✦', color:'#d49898', metric:'duration' },
  pore_breathing: { label:'Pore Breathing', icon:'≋', color:'#8ecce0', metric:'breaths' },
  prayer:         { label:'Prayer', icon:'☽', color:'#c4a8d4', metric:null },
  autosuggestion: { label:'Autosuggestion', icon:'✱', color:'#c4a8d4', metric:'taps' },
  sense:          { label:'Senses', icon:'✺', color:'#e0a8c4', metric:'duration' },
  'all-angles':   { label:'All Angles', icon:'◇', color:'#8ab8e0', metric:'duration' },
  elements:       { label:'Elemental Work', icon:'△', color:'#e8a888', metric:'duration' },
  'multi-sense':  { label:'Multi-Sense', icon:'◇', color:'#8ab8e0', metric:'duration' }
};

function reviewDayStart(value) {
  var date = value ? new Date(value) : new Date();
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function reviewAddDays(value, amount) {
  var date = reviewDayStart(value);
  date.setDate(date.getDate() + amount);
  return date;
}

// ── Fixed calendar periods ──
// Practice Review is bucketed into fixed Sunday–Saturday weeks and calendar
// months (rather than rolling "last 7/30 days"), so a period is a stable,
// intuitive unit: a past week/month is immutable and its insight is frozen
// once generated, while the current one fills in. Sunday start matches the
// app's existing week logic (calendar.js weekKey).
function reviewWeekStart(value) {
  var date = reviewDayStart(value);
  date.setDate(date.getDate() - date.getDay()); // back up to Sunday
  return date;
}
function reviewMonthStart(value) {
  var date = value ? new Date(value) : new Date();
  return new Date(date.getFullYear(), date.getMonth(), 1);
}
function reviewAddMonths(value, amount) {
  var date = reviewMonthStart(value);
  date.setMonth(date.getMonth() + amount);
  return date;
}

// Number of days in the displayed period: 7 for a week, the actual length of
// the calendar month otherwise. Defaults to the current view's offset.
function reviewDaysFor(period, offset) {
  if (period === 'yearly') return null;
  if (period === 'weekly') return 7;
  if (offset == null) offset = (typeof reportOffset !== 'undefined') ? reportOffset : 0;
  var range = getDateRange('monthly', offset);
  return Math.round((range.now.getTime() - range.start.getTime()) / 86400000);
}

function getDateRange(period, offset) {
  offset = Number(offset) || 0;
  if (period === 'yearly') {
    return { start:null, now:reviewAddDays(new Date(), 1), prevStart:null, prevEnd:null };
  }
  if (period === 'monthly') {
    var mStart = reviewAddMonths(new Date(), offset);
    return { start:mStart, now:reviewAddMonths(mStart, 1), prevStart:reviewAddMonths(mStart, -1), prevEnd:mStart };
  }
  // weekly — fixed Sunday–Saturday calendar week
  var wStart = reviewWeekStart(new Date());
  wStart.setDate(wStart.getDate() + offset * 7);
  return { start:wStart, now:reviewAddDays(wStart, 7), prevStart:reviewAddDays(wStart, -7), prevEnd:wStart };
}

function reviewRangeLabel(period, offset) {
  if (period === 'yearly') return 'Since you began';
  var range = getDateRange(period, offset);
  var nowYear = new Date().getFullYear();
  if (period === 'monthly') {
    if (offset === 0) return 'This month';
    return range.start.toLocaleDateString('en-US', { month:'long', year: range.start.getFullYear() !== nowYear ? 'numeric' : undefined });
  }
  if (offset === 0) return 'This week';
  var end = reviewAddDays(range.now, -1); // Saturday
  return range.start.toLocaleDateString('en-US',{month:'short',day:'numeric'}) + ' – '
    + end.toLocaleDateString('en-US',{month:'short',day:'numeric',year:range.start.getFullYear() !== end.getFullYear() ? 'numeric' : undefined});
}

function reviewSeconds(value) {
  value = Math.max(0, Math.round(Number(value) || 0));
  if (value < 60) return value + 's';
  var minutes = Math.floor(value / 60);
  var seconds = value % 60;
  if (minutes < 60) return minutes + 'm' + (seconds ? ' ' + seconds + 's' : '');
  var hours = Math.floor(minutes / 60);
  minutes %= 60;
  return hours + 'h' + (minutes ? ' ' + minutes + 'm' : '');
}

function reviewSigned(value, formatter) {
  if (!value || Math.abs(value) < 0.05) return '<span class="review-trend review-trend--flat">steady</span>';
  var direction = value > 0 ? 'up' : 'down';
  var prefix = value > 0 ? '+' : '−';
  return '<span class="review-trend review-trend--' + direction + '">' + prefix + formatter(Math.abs(value)) + '</span>';
}

function reviewBackfill() {
  if (!window.PresencePracticeReview) return null;
  var review = PresencePracticeReview.backfill(localStorage, {
    awareness: (state && state.history) || [],
    concentration: (concState && concState.history) || [],
    prayer: (prayerState && prayerState.history) || []
  });
  if (typeof buildGuideRegimentItems === 'function') {
    try { PresencePracticeReview.capturePlan(localStorage, new Date(), buildGuideRegimentItems()); }
    catch(e) {}
  }
  return review;
}

function reviewJournalCount(start, end) {
  var count = 0;
  try {
    var journal = JSON.parse(localStorage.getItem('presence_journal_v1') || '{}');
    Object.keys(journal).forEach(function(key) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return;
      var entry = journal[key] || {};
      if (!(entry.title && entry.title.trim()) && !(entry.note && entry.note.trim())) return;
      if (start && key < PresencePracticeReview.dayKey(start)) return;
      if (end && key >= PresencePracticeReview.dayKey(end)) return;
      count++;
    });
  } catch(e) {}
  return count;
}

function reviewSummary(period, offset) {
  var range = getDateRange(period, offset);
  return PresencePracticeReview.summarize(localStorage, range.start, range.now);
}

// The current weekly AI checkpoint only sees practice completed by 10 PM.
// Before 10 PM, use data through yesterday so opening the app the next morning
// can generate last night's checkpoint without including a new, unfinished day.
function reviewAiSummary(period, offset, value) {
  var range = getDateRange(period, offset);
  if (period !== 'weekly' || (Number(offset) || 0) < 0) {
    return PresencePracticeReview.summarize(localStorage, range.start, range.now);
  }
  var end = PresenceReviewAiPolicy.checkpointEnd(value || new Date());
  if (end.getTime() > range.now.getTime()) end = range.now;
  if (end.getTime() < range.start.getTime()) end = range.start;
  return PresencePracticeReview.summarize(localStorage, range.start, end);
}

function reviewPreviousSummary(period, offset) {
  if (period === 'yearly') return null;
  var range = getDateRange(period, offset);
  return PresencePracticeReview.summarize(localStorage, range.prevStart, range.prevEnd);
}

function updateReportTabStyles() {
  document.querySelectorAll('.rpt-period-menu__item').forEach(function(item) {
    item.classList.toggle('active', item.dataset.period === currentReportPeriod);
  });
}

function updateReportNav() {
  var label = document.getElementById('reportNavLabel');
  var prev = document.getElementById('reportNavPrev');
  var next = document.getElementById('reportNavNext');
  if (label) label.textContent = reviewRangeLabel(currentReportPeriod, reportOffset);
  var lifetime = currentReportPeriod === 'yearly';
  var atHistoryLimit = reportOffset <= -REVIEW_HISTORY_LIMIT;
  if (prev) {
    prev.style.opacity = lifetime || atHistoryLimit ? '.15' : '.7';
    prev.style.pointerEvents = lifetime || atHistoryLimit ? 'none' : '';
  }
  if (next) {
    var disabled = lifetime || reportOffset >= 0;
    next.style.opacity = disabled ? '.15' : '.7';
    next.style.pointerEvents = disabled ? 'none' : '';
  }
}

function showReports() {
  currentReportPeriod = 'weekly';
  reportOffset = 0;
  reviewBackfill();
  updateReportTabStyles();
  showScreen('reportsScreen');
  renderReport(currentReportPeriod);
}

function reviewMetricText(practice, value) {
  var meta = REVIEW_PRACTICES[practice] || { metric:'duration' };
  if (!value) return '—';
  if (meta.metric === 'breaths') return Math.round(value) + ' breaths';
  if (meta.metric === 'taps') return Math.round(value) + ' taps';
  return reviewSeconds(value);
}

function reviewQualityRow(label, explanation, current, previous) {
  if (current == null) return '';
  var delta = previous == null ? '<span class="review-trend review-trend--flat">new</span>'
    : reviewSigned(current - previous, function(value){ return value.toFixed(1); });
  var pct = Math.max(0, Math.min(100, current / 5 * 100));
  return '<div class="review-quality-row">'
    + '<div class="review-quality-copy"><div class="review-quality-name">' + label + '</div><div class="review-quality-sub">' + explanation + '</div></div>'
    + '<div class="review-quality-score">' + current.toFixed(1) + '<small>/5</small>' + delta + '</div>'
    + '<div class="review-quality-track"><i style="width:' + pct.toFixed(0) + '%"></i></div>'
    + '</div>';
}

function reviewQualityHtml(summary, previous) {
  var quality = summary.awareness;
  if (!quality || !quality.count || quality.stability == null) return '';
  var prior = previous ? previous.awareness : {};
  return '<section class="review-section">'
    + '<div class="review-section-head"><div><span>Presence quality</span><small>' + quality.count + ' awareness session' + (quality.count === 1 ? '' : 's') + '</small></div></div>'
    + '<div class="review-quality-card">'
    + reviewQualityRow('Stability','How consistently attention stayed present',quality.stability,prior && prior.stability)
    + reviewQualityRow('Return','How easily awareness was restored',quality.returnEase,prior && prior.returnEase)
    + reviewQualityRow('Independence','How little the reminders were needed',quality.independence,prior && prior.independence)
    + '</div></section>';
}

function reviewPracticeRows(summary, previous) {
  var practices = Object.keys(summary.byPractice || {}).filter(function(key) {
    return summary.byPractice[key].sessions > 0;
  }).sort(function(a,b) {
    return summary.byPractice[b].seconds - summary.byPractice[a].seconds;
  });
  if (!practices.length) return '';
  var maxSeconds = Math.max.apply(null, practices.map(function(key){ return summary.byPractice[key].seconds; })) || 1;
  var rows = practices.map(function(key) {
    var current = summary.byPractice[key];
    var prior = previous && previous.byPractice ? previous.byPractice[key] : null;
    var meta = REVIEW_PRACTICES[key] || { label:key.replace(/_/g,' '), icon:'·', color:'#8ab8e0', metric:'duration' };
    var metric = meta.metric && current.best > 0
      ? '<span>Best ' + reviewMetricText(key,current.best) + (current.typical > 0 && current.typical !== current.best ? ' · typical ' + reviewMetricText(key,current.typical) : '') + '</span>'
      : '<span>' + reviewSeconds(current.seconds) + ' practiced</span>';
    var change = '';
    if (meta.metric && prior && prior.best > 0 && current.best !== prior.best) {
      change = reviewSigned(current.best - prior.best, function(value){ return reviewMetricText(key,value); });
    }
    var modeDetail = '';
    if (key === 'sense' || key === 'visualization') {
      // Both breakdowns slice the same sessions on the same metric — one by
      // eyes, one by faculty. A slice is only worth its numbers when it
      // actually divides the practice: with every sit in one eyes mode and one
      // faculty, each line repeated the count and the best from the row
      // directly above it, three times over. A bare "Closed eyes 9" also never
      // said what the 9 counted.
      var eyeSlices = [];
      if (current.closedEyesSessions) eyeSlices.push({ label:'Closed eyes', sessions:current.closedEyesSessions, best:current.closedEyesBest || 0 });
      if (current.openEyesSessions) eyeSlices.push({ label:'Open eyes', sessions:current.openEyesSessions, best:current.openEyesBest || 0 });
      var senseSlices = [];
      if (key === 'sense') {
        ['feeling','smell','taste'].forEach(function(mode) {
          var count = current[mode + 'Sessions'] || 0;
          if (count) senseSlices.push({ label:mode.charAt(0).toUpperCase() + mode.slice(1), sessions:count, best:current[mode + 'Best'] || 0 });
        });
      }
      var modeBits = [];
      function sliceLine(slice) {
        return slice.label + ' · ' + slice.sessions + ' session' + (slice.sessions === 1 ? '' : 's')
          + ' · best clean ' + reviewSeconds(slice.best);
      }
      if (eyeSlices.length > 1) eyeSlices.forEach(function(s) { modeBits.push(sliceLine(s)); });
      if (senseSlices.length > 1) senseSlices.forEach(function(s) { modeBits.push(sliceLine(s)); });
      // Whatever did not divide is stated once, as the fact it carries.
      var uniform = [];
      if (senseSlices.length === 1) uniform.push(senseSlices[0].label);
      if (eyeSlices.length === 1) uniform.push(eyeSlices[0].label.toLowerCase());
      if (uniform.length) modeBits.push('Every sit · ' + uniform.join(' · '));
      if (modeBits.length) modeDetail = '<div class="review-practice-modes">' + modeBits.join('<br>') + '</div>';
    }
    return '<div class="review-practice-row">'
      + '<div class="review-practice-icon" style="background:' + meta.color + '1e;border-color:' + meta.color + '38;color:' + meta.color + ';">' + meta.icon + '</div>'
      + '<div class="review-practice-main"><div class="review-practice-title">' + escHtml(meta.label) + '<small>' + current.sessions + ' session' + (current.sessions === 1 ? '' : 's') + '</small></div>'
      + '<div class="review-practice-meta">' + metric + change + modeDetail + '</div>'
      + '<div class="review-practice-track"><i style="width:' + Math.max(4,current.seconds/maxSeconds*100).toFixed(0) + '%"></i></div></div>'
      + '</div>';
  }).join('');
  var sensoryTrackHtml = '';
  try {
    if (typeof guideSensoryTrackProgress === 'function') {
      var track = guideSensoryTrackProgress();
      // The stage the practitioner is actually training, not simply the next
      // unmastered one in Bardon order — those differ whenever the sensory
      // work on their path is something they chose themselves, and naming the
      // sequence stage then reported a clean-hold best from a stage they have
      // never sat.
      var currentStage = (typeof guideSensoryHeadlineStage === 'function'
        ? guideSensoryHeadlineStage() : null) || track.current;
      sensoryTrackHtml = '<div class="review-sensory-summary">'
        + '<strong>Sensory concentration · ' + track.completedCount + ' / ' + track.stages.length + ' foundations mastered</strong>'
        + (track.complete || !currentStage
          ? 'Multi-Sense unlocked · elemental work follows later'
          : 'Training: ' + currentStage.name + ' · ' + currentStage.label + ' · practice 10–20m · best clean ' + reviewSeconds(currentStage.bestCleanSec) + ' / 5m')
        + '</div>';
    }
  } catch (e) {}
  return '<section class="review-section"><div class="review-section-head"><div><span>Practice development</span><small>Each discipline measured on its own terms</small></div></div><div class="review-practice-card">' + sensoryTrackHtml + rows + '</div></section>';
}

function reviewTimelineHtml(summary, range, period) {
  if (period === 'yearly' || !range.start) return '';
  var dayMap = {};
  (summary.daily || []).forEach(function(day){ dayMap[day.key] = day; });
  var days = Math.round((range.now.getTime() - range.start.getTime()) / 86400000);
  var slots = [];
  for (var i=0; i<days; i++) {
    var date = reviewAddDays(range.start,i);
    var key = PresencePracticeReview.dayKey(date);
    var item = dayMap[key] || { seconds:0, sessions:0 };
    slots.push({ date:date, key:key, seconds:item.seconds, sessions:item.sessions });
  }
  var grouped = [];
  var size = period === 'monthly' ? 5 : 1;
  for (var j=0; j<slots.length; j+=size) {
    var chunk = slots.slice(j,j+size);
    grouped.push({
      label: period === 'monthly' ? chunk[0].date.toLocaleDateString('en-US',{month:'short',day:'numeric'}) : chunk[0].date.toLocaleDateString('en-US',{weekday:'narrow'}),
      seconds: chunk.reduce(function(sum,item){return sum+item.seconds;},0),
      active: chunk.filter(function(item){return item.sessions>0;}).length,
      today: chunk.some(function(item){return item.key===PresencePracticeReview.dayKey(new Date());})
    });
  }
  var max = Math.max.apply(null, grouped.map(function(item){return item.seconds;})) || 1;
  var bars = grouped.map(function(item) {
    return '<div class="review-bar-col' + (item.today ? ' today' : '') + '"><div class="review-bar-wrap"><i style="height:' + (item.seconds ? Math.max(7,item.seconds/max*100) : 2).toFixed(0) + '%"></i></div><span>' + item.label + '</span></div>';
  }).join('');
  return '<section class="review-section review-section--chart"><div class="review-section-head"><div><span>Practice rhythm</span><small>' + (period === 'monthly' ? 'Five-day windows' : 'Daily practice time') + '</small></div></div><div class="review-bars">' + bars + '</div></section>';
}

function reviewBestImprovement(summary, previous) {
  if (!previous) return null;
  var best = null;
  Object.keys(summary.byPractice || {}).forEach(function(key) {
    var current = summary.byPractice[key];
    var prior = previous.byPractice && previous.byPractice[key];
    if (!current.best || !prior || !prior.best || current.best <= prior.best) return;
    var gain = current.best - prior.best;
    var relativeGain = gain / prior.best;
    if (!best || relativeGain > best.relativeGain) best = { key:key, gain:gain, relativeGain:relativeGain, current:current.best };
  });
  return best;
}

// How many disciplines the window actually touched.
function reviewDisciplineCount(summary) {
  return Object.keys(summary.byPractice || {}).filter(function(key) {
    return (summary.byPractice[key].sessions || 0) > 0;
  }).length;
}

// How far the sensory track is from its next mastery hold. Unlike every
// window-over-window comparison this needs no previous window, so it also
// speaks to a practitioner's first week — and it is the number they are
// actually working toward. Held to the live window: in a past review it would
// report today's standing against a window that closed long ago.
function reviewSensoryGateText() {
  try {
    if ((Number(typeof reportOffset !== 'undefined' ? reportOffset : 0) || 0) !== 0) return '';
    if (typeof guideSensoryHeadlineStage !== 'function') return '';
    var stage = guideSensoryHeadlineStage();
    if (!stage) return '';
    var goal = typeof GUIDE_SENSORY_CLEAN_GOAL_SEC === 'number' ? GUIDE_SENSORY_CLEAN_GOAL_SEC : 300;
    var best = Math.max(0, stage.bestCleanSec || 0);
    // Nothing held yet says only that they have not started; a hold already at
    // the goal is a mastery the track reports on its own.
    if (best <= 0 || best >= goal) return '';
    return stage.name + ' · ' + stage.label + ' is ' + reviewSeconds(goal - best)
      + ' from the ' + reviewSeconds(goal) + ' clean hold that masters it.';
  } catch (e) { return ''; }
}

// The one observation worth the top of the screen, or '' when there is none.
//
// The hero tiles directly beneath this card already state practice days and
// practice time, so a sentence reciting them is the most prominent element on
// the page saying what the next row says. That is exactly what this used to
// fall back to whenever no discipline set a personal best — which, for anyone
// past the beginner stretch, is most windows, and on the in-progress month is
// every window, since the AI insight is never generated there.
//
// Each rung below states something the numbers on screen do not. When none of
// them can, the caller drops the card rather than filling it.
function reviewObservation(summary, previous, period) {
  var improvement = reviewBestImprovement(summary,previous);
  if (improvement) {
    var meta = REVIEW_PRACTICES[improvement.key] || {label:improvement.key};
    return meta.label + ' moved forward: your best reached ' + reviewMetricText(improvement.key,improvement.current) + ' in this window.';
  }
  var gate = reviewSensoryGateText();
  if (gate) return gate;
  if (summary.awareness.stability != null && previous && previous.awareness.stability != null
      && summary.awareness.stability - previous.awareness.stability >= .25) {
    return 'Your attention was more stable than in the preceding window, improving from '
      + previous.awareness.stability.toFixed(1) + ' to ' + summary.awareness.stability.toFixed(1) + ' out of 5.';
  }
  // Window-over-window movement. Each needs a real prior window to have moved
  // from — rising from nothing is a start, not a trend, and the tiles say it.
  var span = period === 'monthly' ? 'month' : 'week';
  if (previous) {
    if (previous.totalSeconds > 0 && summary.totalSeconds >= previous.totalSeconds * 1.15) {
      return 'You practiced ' + reviewSeconds(summary.totalSeconds) + ' this ' + span
        + ', up from ' + reviewSeconds(previous.totalSeconds) + ' the ' + span + ' before.';
    }
    if (previous.activeDays > 0 && summary.activeDays > previous.activeDays) {
      return 'You practiced on ' + summary.activeDays + ' day' + (summary.activeDays === 1 ? '' : 's')
        + ' this ' + span + ', against ' + previous.activeDays + ' the ' + span + ' before.';
    }
    var breadth = reviewDisciplineCount(summary), priorBreadth = reviewDisciplineCount(previous);
    if (priorBreadth > 0 && breadth > priorBreadth) {
      return 'You worked across ' + breadth + ' disciplines this ' + span
        + ', against ' + priorBreadth + ' the ' + span + ' before.';
    }
    // Holding level is the story of a maintenance window, and for a practice
    // measured in years it is the one that matters most. Stated flatly rather
    // than as praise — and it is still a comparison, which the tiles are not.
    if (previous.activeDays >= 2 && summary.activeDays === previous.activeDays) {
      return 'You kept the same rhythm as the ' + span + ' before: '
        + summary.activeDays + ' practice days.';
    }
  }
  // A window that fell behind the one before it gets no observation. Reciting
  // the tiles back would not inform, and this card is not the place to scold;
  // "Carry forward" below already names the next step.
  return '';
}

function buildReviewGuidance(summary, previous, period) {
  if (!summary.sessions) {
    return {
      insight:'There is no practice recorded in this window yet. Nothing is wrong; the next completed session is the whole beginning.',
      action:'Choose one small practice from the Guide and complete it without trying to make up for lost time.'
    };
  }
  var insight = reviewObservation(summary,previous,period);

  var action;
  if (summary.plan.assigned > 0 && summary.plan.completed / summary.plan.assigned < .7) {
    action = 'Keep the current regimen. Complete one assigned practice before adding anything new.';
  } else if (period !== 'yearly' && summary.activeDays < Math.ceil(reviewDaysFor(period) * .5)) {
    action = 'Protect a short practice window on the next two open days; consistency matters more than extending a single session.';
  } else if (summary.awareness.stability != null && summary.awareness.stability < 3) {
    action = 'Keep reminders close for now and make the return itself the practice; there is no need to lengthen the interval yet.';
  } else {
    action = 'Continue the current Guide plan and give the least-practiced assigned exercise the first clear slot this week.';
  }
  return { insight:insight, action:action };
}

function reviewOmniaCacheKey(period, offset) {
  var range = getDateRange(period,offset);
  var stage = PresenceReviewAiPolicy.stage(period, offset);
  // Key by the fixed period's start day — Sunday for a week, the 1st for a
  // month — so the whole period maps to one stable, immutable insight.
  // A generated insight persists for its period forever (see loadReviewOmnia);
  // do NOT bump this suffix to push a format/grounding change, since that
  // orphans every cached insight and forces a fresh API call per period. The
  // v5 separates an in-progress weekly checkpoint from the completed period's
  // final synthesis. This prevents a Thursday draft from becoming the frozen
  // final insight when that same calendar week closes.
  // The v5 suffix is frozen; only
  // change it if a deliberate mass-regeneration is truly intended.
  return 'presence_omnia_practice_review_v5_' + period + '_' + PresencePracticeReview.dayKey(range.start) + '_' + stage;
}

function reviewOmniaContext(period, offset, summary, previous, decision) {
  var concentration = {};
  Object.keys(summary.byPractice || {}).forEach(function(key) {
    if (key === 'awareness' || key === 'prayer') return;
    var row = summary.byPractice[key];
    var meta = REVIEW_PRACTICES[key] || {label:key,metric:'duration'};
    var measure = meta.metric === 'breaths' ? 'breaths' : meta.metric === 'taps' ? 'taps' : 'seconds';
    concentration[meta.label] = { sessions:row.sessions, total_sec:row.seconds, measure:measure, best:row.best, typical:row.typical };
    if (key === 'sense' || key === 'visualization') {
      concentration[meta.label].eyes_modes = {
        closed: { sessions:row.closedEyesSessions || 0, clean_best_sec:row.closedEyesBest || 0 },
        open: { sessions:row.openEyesSessions || 0, clean_best_sec:row.openEyesBest || 0, advanced_successor:true }
      };
    }
    if (key === 'sense') {
      concentration[meta.label].sense_modes = {};
      ['feeling','smell','taste'].forEach(function(mode) {
        concentration[meta.label].sense_modes[mode] = {
          sessions:row[mode + 'Sessions'] || 0,
          clean_best_sec:row[mode + 'Best'] || 0
        };
      });
    }
    if (measure === 'seconds') {
      // Hand Omnia the same human-readable durations shown on screen (minutes,
      // e.g. "8m 11s") so its insight never states a raw seconds count and its
      // numbers match the visible stats exactly. Raw *_sec stay for grounding.
      concentration[meta.label].best_sec = row.best;
      concentration[meta.label].best_label = reviewSeconds(row.best);
      concentration[meta.label].typical_label = reviewSeconds(row.typical);
      concentration[meta.label].total_label = reviewSeconds(row.seconds);
    }
  });
  var bestImprovement = reviewBestImprovement(summary,previous);
  var currentItems = [];
  try { currentItems = typeof buildGuideRegimentItems === 'function' ? buildGuideRegimentItems() : []; } catch(e) {}
  var sensoryTrack = null;
  try {
    if (typeof guideSensoryTrackProgress === 'function') {
      var trackProgress = guideSensoryTrackProgress();
      sensoryTrack = {
        clean_goal_sec:trackProgress.goalSec,
        recommended_practice_range_min:[10, 20],
        completed_foundations:trackProgress.completedCount,
        total_foundations:trackProgress.stages.length,
        foundations_complete:trackProgress.complete,
        current_stage:trackProgress.current ? trackProgress.current.id : 'multi_sense',
        stages:trackProgress.stages.map(function(stage) {
          return {
            id:stage.id,
            mastered:stage.mastered,
            best_clean_sec:stage.bestCleanSec,
            attempts:stage.attempts,
            halts:stage.halts,
            mastered_at:stage.masteredAt || null
          };
        }),
        next_after_foundations:'multi_sense',
        later_stage:'elemental_work'
      };
    }
  } catch(e) {}
  // How far through the period we are. A past period is fully elapsed; the
  // current period is only partway, so its running totals are naturally lower
  // than a finished period — Omnia must not read that as a decline.
  var _concentrationSec = Object.keys(concentration).reduce(function(sum,key){return sum+(concentration[key].total_sec||0);},0);
  var _totalDays = reviewDaysFor(period, offset);
  var _elapsedDays = _totalDays;
  if ((Number(offset) || 0) === 0) {
    var _pStart = getDateRange(period, offset).start.getTime();
    var _checkpointEnd = PresenceReviewAiPolicy.checkpointEnd(new Date()).getTime();
    _elapsedDays = Math.max(1, Math.min(_totalDays, Math.round((_checkpointEnd - _pStart) / 86400000)));
  }
  return {
    report_policy_version:3,
    period:period === 'monthly' ? 'monthly' : 'weekly',
    offset:offset || 0,
    utcOffsetMinutes:-new Date().getTimezoneOffset(),
    window_days:_totalDays,
    period_complete:(Number(offset) || 0) < 0,
    review_stage:(decision && decision.stage) || PresenceReviewAiPolicy.stage(period, offset),
    review_checkpoint_key:(decision && decision.checkpointKey) || null,
    review_metrics:PresenceReviewAiPolicy.metrics(summary),
    period_elapsed_days:_elapsedDays,
    period_total_days:_totalDays,
    active_days:summary.activeDays,
    total_sessions:summary.sessions,
    // total_practice_sec blends every discipline, and an Awareness sitting can
    // run to eight hours — long enough on its own to bury a week of
    // concentration work. It stays for continuity, but it is now explicitly
    // labelled as combined and given a breakdown, because the prompt asks the
    // model to reuse the human-readable labels verbatim and concentration had
    // no label of its own to reach for.
    total_practice_sec:summary.totalSeconds,
    total_practice:reviewSeconds(summary.totalSeconds),
    total_practice_is_combined:true,
    awareness_sessions:(summary.byPractice.awareness || {}).sessions || 0,
    awareness_minutes:Math.round(((summary.byPractice.awareness || {}).seconds || 0)/60),
    awareness_total_sec:(summary.byPractice.awareness || {}).seconds || 0,
    awareness_practice:reviewSeconds((summary.byPractice.awareness || {}).seconds || 0),
    awareness_quality:summary.awareness,
    concentration_sessions:Object.keys(concentration).reduce(function(sum,key){return sum+concentration[key].sessions;},0),
    concentration_total_sec:_concentrationSec,
    concentration_practice:reviewSeconds(_concentrationSec),
    concentration_best_sec:Object.keys(concentration).reduce(function(best,key){return Math.max(best,concentration[key].best_sec||0);},0),
    // Both disciplines have a real place, but they are not interchangeable:
    // the concentration exercises are the training this app exists for, and
    // Awareness supports them. Stated as data so the insight cannot read a
    // heavy Awareness week as progress while the holds stood still.
    practice_emphasis:{
      primary:'concentration',
      secondary:'awareness',
      note:'Concentration is the core training; Awareness supports it. Judge progress on concentration first.'
    },
    completed_exercises:Object.keys(concentration),
    sensory_concentration_track:sensoryTrack,
    concentration_by_exercise:concentration,
    current_regimen_exercises:currentItems.map(function(item){return item.name||item.id;}).slice(0,16),
    regimen_total:summary.plan.assigned || null,
    regimen_completed:summary.plan.completed || null,
    regimen_complete:summary.plan.assigned ? summary.plan.completed >= summary.plan.assigned : null,
    allowed_recommendations:[],
    recommendation_exclusions:['Clock','Thought Control','Visualization','Auditory','Asana','Pore Breathing'],
    avoid_clock_recommendation:true,
    thought_control_stack_count:currentItems.filter(function(item){return item.id==='thought'||item.tcMode;}).length,
    ready_for_new_exercises:false,
    days_without_improvement:0,
    needs_push:false,
    has_previous_data:!!(previous && previous.sessions),
    is_new_best_hold:false,
    progress_signals:{
      best_focus_improved:!!bestImprovement,
      practice_duration_improved:!!(previous && summary.totalSeconds > previous.totalSeconds),
      improved_exercises:bestImprovement ? [(REVIEW_PRACTICES[bestImprovement.key]||{label:bestImprovement.key}).label] : [],
      newly_practiced_exercises:[]
    },
    comparison_baseline:previous ? {
      window:'preceding_equal_window',
      active_days:previous.activeDays,
      total_sessions:previous.sessions,
      total_practice_sec:previous.totalSeconds,
      total_practice:reviewSeconds(previous.totalSeconds),
      awareness_sessions:(previous.byPractice.awareness||{}).sessions||0,
      concentration_sessions:previous.sessions-((previous.byPractice.awareness||{}).sessions||0)-((previous.byPractice.prayer||{}).sessions||0)
    } : {},
    practice_streak_days:state.streak || 0,
    // A real, current streak is the strongest signal that practice is sustained
    // — hiding it (this was hardcoded false) let Omnia frame a dip in one
    // discipline's session count as an overall decline for a consistent user.
    streak_worth_mentioning:(Number(state.streak) || 0) >= 3,
    omnia_candor:typeof getOmniaCandor === 'function' ? getOmniaCandor() : 1
  };
}

function fetchOmniaReport(period, context, flightKey) {
  var token = authToken || localStorage.getItem('presence_auth_token');
  if (!token) return Promise.reject(new Error('sign-in required'));
  flightKey = flightKey || (period + ':' + JSON.stringify(context && context.offset));
  if (_reviewFetchFlights[flightKey]) return _reviewFetchFlights[flightKey];
  var controller = typeof AbortController === 'function' ? new AbortController() : null;
  var timeout = setTimeout(function(){ if(controller) controller.abort(); }, 12000);
  var request = fetch(SYNC_API_URL + '/omnia/report', {
    method:'POST',
    headers:{'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token},
    body:JSON.stringify({period:period,context:context}),
    signal:controller ? controller.signal : undefined
  }).then(function(response){
    if(!response.ok) throw new Error('review unavailable');
    return response.json();
  }).finally(function(){
    clearTimeout(timeout);
    delete _reviewFetchFlights[flightKey];
  });
  _reviewFetchFlights[flightKey] = request;
  return request;
}

function reviewCachedRecord(period, offset) {
  if (period === 'yearly') return null;
  try {
    var cached = JSON.parse(localStorage.getItem(reviewOmniaCacheKey(period, offset)) || 'null');
    if (cached && cached.commentary) return cached;
  } catch (e) {}
  return null;
}

function reviewCachedInsight(period, offset) {
  var cached = reviewCachedRecord(period, offset);
  return cached && cached.commentary;
}

function loadReviewOmnia(period, offset, summary, previous, fallback, decision) {
  if (period === 'yearly' || !decision || !decision.eligible) return;
  var key = reviewOmniaCacheKey(period,offset);
  var serial = ++_reviewRequestSerial;
  var requestPeriod = period === 'monthly' ? 'review30' : 'review7';
  function _applyInsight(textVal) {
    var el = document.getElementById('reviewInsightText');
    if (!el) return;
    // A generation that fails back onto an empty local observation must take
    // the card with it, or the loading line resolves into a blank card — the
    // one state this whole card is meant not to reach.
    if (!textVal) {
      var section = el.closest ? el.closest('.review-insight') : null;
      if (section && section.remove) section.remove();
      return;
    }
    el.textContent = textVal;
    el.classList.remove('is-loading');
  }
  fetchOmniaReport(requestPeriod,reviewOmniaContext(period,offset,summary,previous,decision),key)
    .then(function(data){
      if(serial!==_reviewRequestSerial)return;
      // Empty/failed generation falls back to the local insight, replacing the
      // loading line so it can never be left spinning.
      if(!data.commentary){ _applyInsight(fallback); return; }
      localStorage.setItem(key,JSON.stringify({
        ts:Date.now(),
        commentary:data.commentary,
        stage:decision.stage,
        checkpointKey:decision.checkpointKey || null,
        metrics:PresenceReviewAiPolicy.metrics(summary)
      }));
      _applyInsight(data.commentary);
    }).catch(function(){
      if(serial!==_reviewRequestSerial)return;
      _applyInsight(fallback);
    });
}

// Warm the current weekly checkpoint plus any missing final review for the
// just-closed week/month. This runs on the next app open rather than requiring
// the user to be online at exactly 10 PM, and never touches the DOM or the live
// screen's request serial.
function prewarmReviewOmnia() {
  if (typeof PresencePracticeReview === 'undefined' || !PresencePracticeReview) return;
  try {
    reviewBackfill();
    [['weekly',0],['weekly',-1],['monthly',-1]].forEach(function (target) {
      var period = target[0];
      var offset = target[1];
      var summary = reviewAiSummary(period, offset, new Date());
      var key = reviewOmniaCacheKey(period, offset);
      var cached = reviewCachedRecord(period, offset);
      var decision = PresenceReviewAiPolicy.eligibility(period, offset, summary, cached, new Date());
      if (!decision.eligible) return;
      var previous = reviewPreviousSummary(period, offset);
      var requestPeriod = period === 'monthly' ? 'review30' : 'review7';
      fetchOmniaReport(requestPeriod, reviewOmniaContext(period, offset, summary, previous, decision), key)
        .then(function (data) {
          if (!data || !data.commentary) return;
          localStorage.setItem(key, JSON.stringify({
            ts:Date.now(),
            commentary:data.commentary,
            stage:decision.stage,
            checkpointKey:decision.checkpointKey || null,
            metrics:PresenceReviewAiPolicy.metrics(summary)
          }));
        })
        .catch(function () { /* signed out / unavailable — retry on a later open */ });
    });
  } catch (e) {}
}

function reviewInsightHtml(guidance, period, loading) {
  if (period === 'yearly') return '';
  // An observation with nothing to observe is worse than no card: it sits
  // above the hero tiles, so it would be the most prominent thing on screen
  // saying nothing. "Carry forward" below still names the next action.
  if (!loading && !guidance.insight) return '';
  var body = loading ? 'Reading your ' + (period === 'monthly' ? 'month' : 'week') + '…' : escHtml(guidance.insight);
  return '<section class="review-insight">'
    + '<div class="review-insight-glyph">' + (typeof OMNIA_CRYSTAL_SVG_RPT !== 'undefined' ? OMNIA_CRYSTAL_SVG_RPT : '◇') + '</div>'
    + '<div><div class="review-insight-label">Practice insight</div><div class="review-insight-text' + (loading ? ' is-loading' : '') + '" id="reviewInsightText">' + body + '</div></div>'
    + '</section>';
}

function reviewHeroHtml(summary, previous, period, reflections) {
  var days = reviewDaysFor(period);
  var dayValue = period === 'yearly' ? summary.activeDays : summary.activeDays + '/' + days;
  // The current period (offset 0) is still in progress, so a delta against the
  // previous, finished period compares a partial span to a full one — a phantom
  // "loss". Only show period-over-period deltas once this period is complete.
  var periodInProgress = (Number(typeof reportOffset !== 'undefined' ? reportOffset : 0) || 0) === 0;
  var showDelta = !!previous && !periodInProgress;
  var timeDelta = showDelta ? reviewSigned(summary.totalSeconds-previous.totalSeconds,reviewSeconds) : '';
  var dayDelta = showDelta ? reviewSigned(summary.activeDays-previous.activeDays,function(value){return Math.round(value)+'d';}) : '';
  var thirdValue, thirdLabel, thirdSub;
  if (summary.plan.assigned > 0) {
    thirdValue = Math.round(summary.plan.completed/summary.plan.assigned*100)+'%';
    thirdLabel = 'Follow-through';
    thirdSub = summary.plan.completed + ' of ' + summary.plan.assigned + ' assigned';
  } else {
    thirdValue = reflections;
    thirdLabel = 'Reflections';
    thirdSub = 'written in this window';
  }
  return '<div class="review-hero">'
    + '<div class="review-hero-cell review-hero-cell--green"><div class="review-hero-value">'+dayValue+'</div><div class="review-hero-label">Practice days</div>'+dayDelta+'</div>'
    + '<div class="review-hero-cell review-hero-cell--blue"><div class="review-hero-value">'+reviewSeconds(summary.totalSeconds)+'</div><div class="review-hero-label">Practice time</div>'+timeDelta+'</div>'
    + '<div class="review-hero-cell review-hero-cell--gold"><div class="review-hero-value">'+thirdValue+'</div><div class="review-hero-label">'+thirdLabel+'</div><div class="review-hero-sub">'+thirdSub+'</div></div>'
    + '</div>';
}

function reviewNextHtml(guidance) {
  return '<section class="review-next"><div class="review-next-label">Carry forward</div><div class="review-next-text">'+escHtml(guidance.action)+'</div><button class="review-next-btn" data-review-guide>View today’s practice <span>›</span></button></section>';
}

function reviewJournalHtml(count) {
  var copy = count ? count + ' reflection' + (count === 1 ? '' : 's') + ' written in this period.' : 'No written reflections in this period yet.';
  return '<button class="review-journal-link" data-review-journal><span class="review-journal-icon">✎</span><span><b>Journal</b><small>'+copy+'</small></span><i>›</i></button>';
}

function reviewLifetimeHtml(summary, reflections) {
  var lifetimeSessions = Math.max(summary.sessions,(state.totalSessions||0)+(concState.totalSessions||0));
  var rows = Object.keys(summary.byPractice||{}).filter(function(key){return summary.byPractice[key].best>0;}).map(function(key){
    var meta=REVIEW_PRACTICES[key]||{label:key,icon:'·',color:'#8ab8e0'};
    return '<div class="review-record-row"><span class="review-practice-icon" style="background:'+meta.color+'1e;border-color:'+meta.color+'38;color:'+meta.color+';">'+meta.icon+'</span><span><b>'+escHtml(meta.label)+'</b><small>Personal best</small></span><strong>'+reviewMetricText(key,summary.byPractice[key].best)+'</strong></div>';
  }).join('');
  return '<div class="review-lifetime-note">A quiet record of the practice preserved on this account.</div>'
    + '<div class="review-hero review-hero--lifetime">'
    + '<div class="review-hero-cell review-hero-cell--green"><div class="review-hero-value">'+summary.activeDays+'</div><div class="review-hero-label">Recorded days</div></div>'
    + '<div class="review-hero-cell review-hero-cell--blue"><div class="review-hero-value">'+lifetimeSessions+'</div><div class="review-hero-label">Sessions</div></div>'
    + '<div class="review-hero-cell review-hero-cell--gold"><div class="review-hero-value">'+reviewSeconds(summary.totalSeconds)+'</div><div class="review-hero-label">Recorded time</div></div></div>'
    + (rows?'<section class="review-section"><div class="review-section-head"><div><span>Practice records</span><small>Each discipline keeps its own measure</small></div></div><div class="review-record-card">'+rows+'</div></section>':'')
    + reviewJournalHtml(reflections);
}

function renderReport(period) {
  currentReportPeriod = period || currentReportPeriod;
  reviewBackfill();
  updateReportTabStyles();
  updateReportNav();
  var range = getDateRange(currentReportPeriod,reportOffset);
  var summary = reviewSummary(currentReportPeriod,reportOffset);
  var previous = reviewPreviousSummary(currentReportPeriod,reportOffset);
  var reflections = reviewJournalCount(range.start,range.now);
  var bannerSub = document.getElementById('reportsBannerSub');
  if (bannerSub) bannerSub.textContent = currentReportPeriod === 'yearly'
    ? 'Milestones held across your practice'
    : summary.activeDays + ' practice day' + (summary.activeDays===1?'':'s') + ' · ' + reviewSeconds(summary.totalSeconds);

  if (currentReportPeriod === 'yearly') {
    document.getElementById('reportContent').innerHTML = reviewLifetimeHtml(summary,reflections);
    return;
  }

  var guidance = buildReviewGuidance(summary,previous,currentReportPeriod);
  var aiSummary = reviewAiSummary(currentReportPeriod,reportOffset,new Date());
  var cachedRecord = reviewCachedRecord(currentReportPeriod,reportOffset);
  var decision = PresenceReviewAiPolicy.eligibility(currentReportPeriod,reportOffset,aiSummary,cachedRecord,new Date());
  // Below the evidence threshold (and throughout the in-progress month), the
  // deterministic local insight appears immediately. Loading is reserved for
  // an actually eligible generation.
  var cachedInsight = reviewCachedInsight(currentReportPeriod,reportOffset);
  var _reviewToken = (typeof authToken !== 'undefined' && authToken) || localStorage.getItem('presence_auth_token');
  var insightLoading = !cachedInsight && !!_reviewToken && decision.eligible;
  var insightGuidance = cachedInsight ? { insight:cachedInsight, action:guidance.action } : guidance;
  var html = reviewInsightHtml(insightGuidance,currentReportPeriod,insightLoading)
    + reviewHeroHtml(summary,previous,currentReportPeriod,reflections)
    + reviewTimelineHtml(summary,range,currentReportPeriod)
    + reviewQualityHtml(summary,previous)
    + reviewPracticeRows(summary,previous)
    + reviewNextHtml(guidance)
    + reviewJournalHtml(reflections);
  document.getElementById('reportContent').innerHTML = html;
  loadReviewOmnia(currentReportPeriod,reportOffset,aiSummary,previous,guidance.insight,decision);
}

function openGuideFromReview() {
  showScreen('homeScreen');
  if (typeof switchMode === 'function') switchMode('guide');
}

function openJournalFromReview() {
  if (typeof renderJournal === 'function') renderJournal();
  showScreen('journalScreen');
}

(function wirePracticeReview() {
  var filter = document.getElementById('reportFilterBtn');
  var menu = document.getElementById('reportPeriodMenu');
  filter.addEventListener('click',function(event){event.stopPropagation();menu.style.display=menu.style.display==='none'?'block':'none';});
  menu.addEventListener('click',function(event){
    var item=event.target.closest('[data-period]');
    if(!item)return;
    currentReportPeriod=item.dataset.period;
    reportOffset=0;
    menu.style.display='none';
    renderReport(currentReportPeriod);
  });
  document.addEventListener('click',function(event){if(!event.target.closest('#reportPeriodMenu')&&!event.target.closest('#reportFilterBtn'))menu.style.display='none';});
  document.getElementById('reportNavPrev').addEventListener('click',function(){
    if(currentReportPeriod==='yearly'||reportOffset<=-REVIEW_HISTORY_LIMIT)return;
    reportOffset--;
    renderReport(currentReportPeriod);
  });
  document.getElementById('reportNavNext').addEventListener('click',function(){if(currentReportPeriod==='yearly'||reportOffset>=0)return;reportOffset++;renderReport(currentReportPeriod);});
  document.getElementById('reportsBack').addEventListener('click',function(){if(typeof renderHomeForNavigation==='function')renderHomeForNavigation();showScreen('homeScreen');});
  document.getElementById('reportContent').addEventListener('click',function(event){
    if(event.target.closest('[data-review-guide]'))openGuideFromReview();
    if(event.target.closest('[data-review-journal]'))openJournalFromReview();
  });
})();
