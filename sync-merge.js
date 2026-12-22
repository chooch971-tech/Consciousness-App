'use strict';

(function exposeSyncMerge(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.PresenceSyncMerge = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createSyncMerge() {
  const HISTORY_MERGE = Object.freeze({
    presence_conc_v1: Object.freeze({
      arrays: Object.freeze(['history']),
      maxNums: Object.freeze(['xp', 'totalSessions', 'bestSeconds', 'bestAsanaSeconds', 'level'])
    }),
    presence_v3: Object.freeze({
      arrays: Object.freeze(['history', 'weeklyScores', 'handSessions']),
      maxNums: Object.freeze(['xp', 'totalSessions', 'streak', 'longestStreak', 'level']),
      // practicedDates/frozenDates aren't covered by maxNums (they're day-key
      // lists, not numbers) or arrays (mergeHistoryArrays dedups by an
      // entry.date field, which plain day-key strings don't have) — without
      // an explicit merge they just ride along with whichever candidate wins
      // as `base`. state.streak is recomputed from these on every load, so a
      // stale cloud snapshot silently becoming base can erase weeks of
      // practicedDates and collapse an otherwise-unbroken streak back down to
      // whatever that stale copy happened to cover. A practiced/frozen day is
      // a permanent fact once recorded by either side, so union instead.
      // rekindleMonths follows the same rule: a month whose rekindle was used on
      // any device stays used everywhere.
      // handRemoved and dayMarks are what let a deletion survive all this
      // unioning; see applyHandRemovals.
      stringArrays: Object.freeze(['practicedDates', 'frozenDates', 'rekindleMonths', 'handRemoved', 'dayMarks']),
      // The calendar beginning only ever moves earlier when an older device
      // supplies missing history; never let a stale snapshot move it forward.
      minDayKeys: Object.freeze(['streakCalendarStartDate'])
    })
  });

  function parseValue(value) {
    if (!value) return null;
    if (typeof value === 'object') return value;
    try {
      const parsed = JSON.parse(value);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (error) {
      return null;
    }
  }

  function cloneValue(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function resetAt(value) {
    return Math.max(0, Number(value && value._resetAt) || 0);
  }

  function progressScore(value) {
    if (!value || typeof value !== 'object') return 0;
    if (value.xp != null) return Number(value.xp) || 0;
    if (value.totalSessions != null) return Number(value.totalSessions) || 0;
    return Array.isArray(value.history) ? value.history.length : 0;
  }

  function candidatesAtNewestReset(values) {
    const candidates = (Array.isArray(values) ? values : [])
      .map(parseValue)
      .filter(Boolean);
    if (!candidates.length) return [];
    const newestReset = candidates.reduce(function(max, value) {
      return Math.max(max, resetAt(value));
    }, 0);
    return candidates.filter(function(value) {
      return resetAt(value) === newestReset;
    });
  }

  function historyTimestamp(entry) {
    const time = entry && entry.date ? new Date(entry.date).getTime() : 0;
    return Number.isFinite(time) ? time : 0;
  }

  function mergeHistoryArrays(a, b, cap) {
    const seen = new Set();
    const out = [];
    const combined = (Array.isArray(a) ? a : []).concat(Array.isArray(b) ? b : []);
    combined.forEach(function(entry) {
      if (!entry || typeof entry !== 'object') return;
      const id = entry.date || JSON.stringify(entry);
      if (seen.has(id)) return;
      seen.add(id);
      out.push(entry);
    });
    out.sort(function(aEntry, bEntry) {
      return historyTimestamp(bEntry) - historyTimestamp(aEntry);
    });
    return cap && out.length > cap ? out.slice(0, cap) : out;
  }

  // Deleting a hand-logged session must outlive a stale copy that still has it.
  // handRemoved lists the dates of removed sessions. dayMarks holds, per day,
  // numbered marks ending in x (stopped counting) or o (counts again); the
  // last mark for a day decides.
  function applyHandRemovals(out) {
    const removed = new Set(out.handRemoved || []);
    if (removed.size) out.handSessions = (out.handSessions || []).filter(function(entry) { return !removed.has(entry.date); });
    const last = {};
    (out.dayMarks || []).slice().sort().forEach(function(mark) { last[mark.slice(0, 10)] = mark.slice(-1); });
    out.practicedDates = (out.practicedDates || []).filter(function(day) { return last[day] !== 'x'; });
  }

  // Union two lists of plain day-key strings ('YYYY-MM-DD'), deduped and
  // sorted ascending, keeping only the most recent `cap` entries.
  function mergeStringArrays(a, b, cap) {
    const seen = new Set();
    (Array.isArray(a) ? a : []).forEach(function(d) { if (typeof d === 'string' && d) seen.add(d); });
    (Array.isArray(b) ? b : []).forEach(function(d) { if (typeof d === 'string' && d) seen.add(d); });
    const out = Array.from(seen).sort();
    return cap && out.length > cap ? out.slice(-cap) : out;
  }

  function isHistoryKey(key) {
    return Object.prototype.hasOwnProperty.call(HISTORY_MERGE, key);
  }

  // Values are ordered by preference. Progress score selects the base object;
  // an equal score keeps the earlier value so browser cloud and server recency
  // preferences remain explicit without changing the monotonic merge fields.
  function mergeHistoryValues(key, values) {
    const spec = HISTORY_MERGE[key];
    if (!spec) return null;
    const candidates = candidatesAtNewestReset(values);
    if (!candidates.length) return null;

    let base = candidates[0];
    let baseScore = progressScore(base);
    candidates.slice(1).forEach(function(candidate) {
      const score = progressScore(candidate);
      if (score > baseScore) {
        base = candidate;
        baseScore = score;
      }
    });

    const out = cloneValue(base);
    candidates.forEach(function(candidate) {
      spec.arrays.forEach(function(field) {
        out[field] = mergeHistoryArrays(out[field], candidate[field], 100);
      });
      (spec.stringArrays || []).forEach(function(field) {
        out[field] = mergeStringArrays(out[field], candidate[field], 365);
      });
      spec.maxNums.forEach(function(field) {
        if (out[field] != null || candidate[field] != null) {
          out[field] = Math.max(Number(out[field]) || 0, Number(candidate[field]) || 0);
        }
      });
      if (key === 'presence_conc_v1' && !out.clockTheme && candidate.clockTheme) {
        out.clockTheme = candidate.clockTheme;
      }
    });
    if (key === 'presence_v3') applyHandRemovals(out);
    (spec.minDayKeys || []).forEach(function(field) {
      const days = candidates.map(function(candidate) { return candidate[field]; })
        .filter(function(value) { return /^\d{4}-\d{2}-\d{2}$/.test(String(value || '')); })
        .sort();
      if (days.length) out[field] = days[0];
    });
    return out;
  }

  function mergeGiftPathValues(values, options) {
    const candidates = candidatesAtNewestReset(values);
    if (!candidates.length) return null;

    const cleared = [];
    const clearedSeen = new Set();
    let month = null;
    let started = false;
    candidates.forEach(function(candidate) {
      (Array.isArray(candidate.cleared) ? candidate.cleared : []).forEach(function(value) {
        if (!value || clearedSeen.has(value)) return;
        clearedSeen.add(value);
        cleared.push(value);
      });
      if (candidate.month && String(candidate.month) > String(month || '')) month = candidate.month;
      started = started || !!candidate.started;
    });
    cleared.sort();

    const out = {
      cleared,
      month,
      started,
      startDate: null,
      claimed: [false, false, false, false, false, false, false],
      done: {}
    };
    candidates.forEach(function(candidate) {
      if ((candidate.month || null) !== month) return;
      if (candidate.startDate && (!out.startDate || candidate.startDate < out.startDate)) {
        out.startDate = candidate.startDate;
      }
      const claimed = Array.isArray(candidate.claimed) ? candidate.claimed : [];
      for (let i = 0; i < 7; i += 1) out.claimed[i] = out.claimed[i] || !!claimed[i];
      const done = candidate.done || {};
      Object.keys(done).forEach(function(key) {
        if (done[key]) out.done[key] = true;
      });
    });

    if (!out.startDate && month && options && options.inferStartDate) {
      out.startDate = month + '-01';
    }
    // Always assign these (not just when truthy) so a value of 0 round-trips
    // identically instead of silently vanishing from the output — a merge of
    // byte-identical inputs must produce byte-identical output, or every pull
    // looks "changed" and forces a reload even when nothing actually happened.
    out._resetAt = resetAt(candidates[0]);
    out._testResetVersion = candidates.reduce(function(max, candidate) {
      return Math.max(max, Number(candidate._testResetVersion) || 0);
    }, 0);
    return out;
  }

  // Practice Review keeps compact, immutable session facts grouped by local
  // day. Merge by event id so two devices can both contribute sessions on the
  // same day without double-counting or letting a stale snapshot erase either.
  function mergePracticeReviewValues(values) {
    const candidates = candidatesAtNewestReset(values);
    if (!candidates.length) return null;
    const out = { version: 1, days: {}, _updatedAt: 0 };
    const archived = candidates.map(function(candidate) { return candidate.archive; }).filter(Boolean).sort(function(a, b) {
      const through = String(b.through || '').localeCompare(String(a.through || ''));
      if (through) return through;
      return (Number(b.sessions) || 0) - (Number(a.sessions) || 0);
    });
    if (archived.length) out.archive = cloneValue(archived[0]);
    candidates.forEach(function(candidate) {
      Object.keys(candidate.days || {}).forEach(function(dayKey) {
        const sourceDay = candidate.days[dayKey] || {};
        const targetDay = out.days[dayKey] || (out.days[dayKey] = { events: {} });
        Object.keys(sourceDay.events || {}).forEach(function(eventId) {
          const incoming = sourceDay.events[eventId];
          const current = targetDay.events[eventId];
          if (!current || JSON.stringify(incoming).length > JSON.stringify(current).length) {
            targetDay.events[eventId] = cloneValue(incoming);
          }
        });
        if (sourceDay.plan) {
          const assigned = new Set([].concat((targetDay.plan && targetDay.plan.assigned) || [], sourceDay.plan.assigned || []));
          const completed = new Set([].concat((targetDay.plan && targetDay.plan.completed) || [], sourceDay.plan.completed || []));
          targetDay.plan = { assigned: Array.from(assigned).sort(), completed: Array.from(completed).sort() };
        }
      });
      out._updatedAt = Math.max(out._updatedAt, Number(candidate._updatedAt) || 0);
    });
    if (out.archive && out.archive.through) {
      Object.keys(out.days).forEach(function(key) {
        if (key <= out.archive.through) delete out.days[key];
      });
    }
    const keys = Object.keys(out.days).sort();
    if (keys.length > 1095) keys.slice(0, keys.length - 1095).forEach(function(key) { delete out.days[key]; });
    const newestReset = resetAt(candidates[0]);
    if (newestReset) out._resetAt = newestReset;
    return out;
  }

  function guideUpdatedAt(value) {
    return Math.max(0, Number(value && value._updatedAt) || 0);
  }

  function guideHasCadence(value) {
    if (!value || typeof value !== 'object') return false;
    return Object.prototype.hasOwnProperty.call(value, '_twoADayV1')
      || Object.prototype.hasOwnProperty.call(value, '_exRounds')
      || Object.prototype.hasOwnProperty.call(value, 'poreRounds');
  }

  function guideCadenceUpdatedAt(value) {
    const stamped = Math.max(0, Number(value && value._cadenceUpdatedAt) || 0);
    if (stamped) return stamped;
    // Compatibility for cadence choices saved before the dedicated stamp
    // existed. A snapshot with no cadence fields is only the default and
    // should not outrank an older explicit per-exercise choice.
    return guideHasCadence(value) ? guideUpdatedAt(value) : 0;
  }

  function applyGuideCadence(target, source) {
    ['_twoADayV1', '_exRounds', 'poreRounds'].forEach(function(field) {
      if (Object.prototype.hasOwnProperty.call(source, field)) target[field] = cloneValue(source[field]);
      else delete target[field];
    });
    const cadenceUpdatedAt = guideCadenceUpdatedAt(source);
    if (cadenceUpdatedAt) target._cadenceUpdatedAt = cadenceUpdatedAt;
    else delete target._cadenceUpdatedAt;
  }

  // Guide combines routine mutable state (daily picks, quest counters, notes)
  // with user cadence preferences. Select those independently so activity on a
  // stale second device cannot make its old 2x/day choice look newer than an
  // explicit 1x/day choice made elsewhere.
  function mergeGuideValues(values) {
    const candidates = candidatesAtNewestReset(values);
    if (!candidates.length) return null;

    let base = candidates[0];
    let baseUpdatedAt = guideUpdatedAt(base);
    let cadence = candidates[0];
    let cadenceUpdatedAt = guideCadenceUpdatedAt(cadence);
    candidates.slice(1).forEach(function(candidate) {
      const updatedAt = guideUpdatedAt(candidate);
      if (updatedAt > baseUpdatedAt) {
        base = candidate;
        baseUpdatedAt = updatedAt;
      }
      const candidateCadenceUpdatedAt = guideCadenceUpdatedAt(candidate);
      if (candidateCadenceUpdatedAt > cadenceUpdatedAt) {
        cadence = candidate;
        cadenceUpdatedAt = candidateCadenceUpdatedAt;
      }
    });

    const out = cloneValue(base);
    applyGuideCadence(out, cadence);
    return out;
  }

  return Object.freeze({
    HISTORY_MERGE,
    isHistoryKey,
    mergeHistoryValues,
    mergeGiftPathValues,
    mergePracticeReviewValues,
    mergeGuideValues
  });
});
