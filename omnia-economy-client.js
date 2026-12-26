function omniaBodyTotal() {
  return (omniaState.bodies.physical || 0) + (omniaState.bodies.astral || 0) + (omniaState.bodies.mental || 0);
}

// Autonomous hourly output. Step only unlocks pumps and deeper upgrade bands;
// it never changes an already-running pump's rate. Pump I starts lower but has
// the strongest per-level Current so all three remain distinct and worthwhile.
var OMNIA_GEN_BASE_HOUR = [22, 28, 34];
var OMNIA_GEN_PER_LEVEL_HOUR = [12, 10, 10];

// Production is read from the level shown on the card (1–20 within the current
// band), not the lifetime level, so tiering a generator genuinely returns it to
// Level 1. The tier multiplier makes that reset worth taking: the new Level 1
// out-produces the old Level 1 several times over, and the band's ceiling
// clears the previous ceiling by the same factor.
function omniaGeneratorContributionCurve(level, idx) {
  var lvl = Math.max(1, Number(level) || 1);
  var genId = (typeof OMNIA_GEN_META !== 'undefined' && OMNIA_GEN_META[idx]) ? OMNIA_GEN_META[idx].id : 'current';
  var band = omniaUpgradeDisplayLevel(genId, lvl);
  return ((OMNIA_GEN_BASE_HOUR[idx] || 34) + (band - 1) * (OMNIA_GEN_PER_LEVEL_HOUR[idx] || 10))
    * omniaCurrentMasteryMult(genId)
    * (1 + OMNIA_MILESTONE_BONUS * omniaMilestonesReached(band));
}

// Every fifth level of a band is a milestone worth +5% output. Without them the
// last level of a band took about 95 days to repay its cost; now it is about
// 44. They are read from the band, so they start over with each tier.
var OMNIA_MILESTONE_EVERY = 5;
var OMNIA_MILESTONE_BONUS = 0.05;
function omniaMilestonesReached(band) { return Math.floor(band / OMNIA_MILESTONE_EVERY); }

var OMNIA_MASTERY_SPAN = 20;
var OMNIA_MASTERY_CAP = 3;
// How many of a band's levels each tier uses, so the first tier-ups come early:
// about 17 days of a generator's own income instead of 180. The curves still
// span twenty levels, and raw levels still step by OMNIA_MASTERY_SPAN per tier,
// so a level is worth the same as before and existing saves need no migration.
var OMNIA_TIER_TOPS = [5, 10, 15, 20];
// How far a branch is through its own tier, 0 at level 1 and 1 at the top.
function omniaTierProgress(upgId, rawLevel) {
  return Math.min(1, (omniaUpgradeDisplayLevel(upgId, rawLevel) - 1) / (omniaTierTop(omniaTierForUpgrade(upgId)) - 1));
}
function omniaTierTop(tier) { return OMNIA_TIER_TOPS[Math.max(0, Math.min(OMNIA_MASTERY_CAP, tier || 0))]; }
var OMNIA_UPGRADE_FINAL_LEVEL = 80;

// ── Generator tiers ──────────────────────────────────────────────────────────
// A generator tiers up as a whole, only once all four of its tracks have been
// carried to the top of the current band. Tiering used to be per track, which
// made it a free action on three of them: cost is read from the band while
// reservoir capacity, the cost discount, and build speed are read from the
// lifetime level, so resetting Deep Vessel / Attunement / Quickening collapsed
// their price ~50x and left the reward untouched or better. Requiring all four
// removes the cherry-pick and makes the four branches develop together.
//
// The tier is stored rather than derived because levels are monotonic — cloud
// sync max-merges them, which is why the bands are presentational — so the tier
// is a counter that also only ever climbs.
// Which four tracks belong to which generator. Declared here rather than read
// from the engine's OMNIA_GEN_META so the economy stays free of that dependency
// — tiers are an economy concept, and the engine only draws them.
// Built from the groups declared in omnia-state-client.js (which loads first
// and needs them for the save migration), so the two can never drift apart.
var OMNIA_GENERATOR_TRACKS = (function() {
  var groups = (typeof OMNIA_TIER_TRACK_GROUPS !== 'undefined') ? OMNIA_TIER_TRACK_GROUPS : [
    ['current', 'vessel', 'attunement', 'quickening'],
    ['gen2', 'vessel2', 'attune2', 'quick2'],
    ['gen3', 'vessel3', 'attune3', 'quick3']
  ];
  var out = {};
  groups.forEach(function(g) { out[g[0]] = g.slice(); });
  return out;
})();
var OMNIA_TRACK_GENERATOR = (function() {
  var out = {};
  Object.keys(OMNIA_GENERATOR_TRACKS).forEach(function(gen) {
    OMNIA_GENERATOR_TRACKS[gen].forEach(function(track) { out[track] = gen; });
  });
  return out;
})();
function omniaGeneratorOfTrack(upgId) { return OMNIA_TRACK_GENERATOR[upgId] || null; }

function omniaGenTier(genId) {
  var tiers = (omniaState && omniaState.genTiers) || {};
  return Math.max(0, Math.min(OMNIA_MASTERY_CAP, Number(tiers[genId]) || 0));
}

// The tier governing one upgrade track, via the generator that owns it.
function omniaTierForUpgrade(upgId) {
  var gen = omniaGeneratorOfTrack(upgId);
  return gen ? omniaGenTier(gen) : 0;
}

// The level shown on the card: where this track stands inside its current band.
function omniaUpgradeDisplayLevel(upgId, rawLevel) {
  var lvl = Math.max(1, Number(rawLevel == null ? ((omniaState.upgrades || {})[upgId] || 1) : rawLevel) || 1);
  var band = lvl - omniaTierForUpgrade(upgId) * OMNIA_MASTERY_SPAN;
  return Math.max(1, Math.min(OMNIA_MASTERY_SPAN, band));
}

// Kept under its original name: everything that scaled by "mastery rank" now
// scales by the owning generator's tier.
function omniaUpgradeMasteryRank(upgId, rawLevel) {
  return omniaTierForUpgrade(upgId);
}

// The top of a track's current band — the level it may not be bought past
// until the whole generator tiers up.
function omniaUpgradeBandTop(upgId) {
  var tier = omniaTierForUpgrade(upgId);
  return tier * OMNIA_MASTERY_SPAN + omniaTierTop(tier);
}
function omniaUpgradeAtBandTop(upgId) {
  return (Math.max(1, Number((omniaState.upgrades || {})[upgId]) || 1)) >= omniaUpgradeBandTop(upgId);
}

// A generator may tier up only when every one of its four tracks sits at the
// top of the band, and only while it has tiers left to climb.
function omniaGenTierReady(genId) {
  var gen = omniaGeneratorOfTrack(genId);
  if (!gen) return false;
  if (omniaGenTier(gen) >= OMNIA_MASTERY_CAP) return false;
  return OMNIA_GENERATOR_TRACKS[gen].every(omniaUpgradeAtBandTop);
}

// How many of the four are still short, for the button's own label.
function omniaGenTracksRemaining(genId) {
  var gen = omniaGeneratorOfTrack(genId);
  if (!gen) return 4;
  return OMNIA_GENERATOR_TRACKS[gen].filter(function(id) { return !omniaUpgradeAtBandTop(id); }).length;
}

// Total branch levels still owed before this generator can tier up, counted in
// the band levels the cards actually display. "4 of 4 branches short" reads the
// same at the very start of a band as it does one level from the end, which
// made it impossible to tell progress — or to tell whether anything had moved
// at all. This gives the panel a number that changes with every purchase.
function omniaGenLevelsRemaining(genId) {
  var gen = omniaGeneratorOfTrack(genId);
  if (!gen) return 0;
  return OMNIA_GENERATOR_TRACKS[gen].reduce(function(sum, id) {
    return sum + Math.max(0, omniaTierTop(omniaGenTier(gen)) - omniaUpgradeDisplayLevel(id));
  }, 0);
}

function omniaMasteryRoman(rank) { return ['', 'I', 'II', 'III'][Math.max(0, Math.min(3, rank || 0))] || ''; }
// What one mastery band is worth. Both production and upgrade cost are read
// from the band level and then scaled by this, so a mastery drops the pump back
// to Level 1 on a curve that is this much stronger than the one before it.
var OMNIA_MASTERY_BAND_MULT = 1.5;
function omniaMasteryScale(rank) {
  return 1 + OMNIA_MASTERY_BAND_MULT * Math.max(0, Math.min(OMNIA_MASTERY_CAP, rank || 0));
}
// The inline badge sits directly beside names that already carry a roman
// numeral ("Generator I"), where a second one reads as part of the name rather
// than as a mastery tier. Pips carry the same count without the collision; the
// explicit "Mastery II" buttons keep their numerals, where they are unambiguous.
function omniaMasteryPips(rank) {
  return new Array(Math.max(0, Math.min(OMNIA_MASTERY_CAP, rank || 0)) + 1).join('\u2726');
}
function omniaCurrentMasteryMult(genId) { return omniaMasteryScale(omniaGenTier(genId)); }
function omniaAttunementDiscountMult(level, attuneId) {
  var id = attuneId || 'attunement';
  var lvl = Math.max(1, Number(level) || 1);
  var tier = omniaTierForUpgrade(id);
  // Read from the band, spread across all twenty of its levels, with the tier
  // deepening where the band ends: 50% off at the foot of Tier 0, 65% at the
  // foot of Tier III — exactly the caps the mastery blurb already promises.
  //
  // It used to read the LIFETIME level on a 5%-per-level slope that hit its
  // floor at level 11. Every level after that changed nothing, at a price that
  // kept climbing about 52x across a band, and the tier-up gate still required
  // buying twenty of them. Measured on a real save, the 6,321 upgrade on the
  // card moved the cost of an Akashic Current upgrade by exactly zero.
  //
  // The band resets deliberately. A tier up should land you worse off than the
  // tier you just maxed and then climb past it — that arc is the point of
  // tiering, and it only works if every level of the new band is worth buying.
  // An earlier version of this kept the old value as a floor so nobody lost
  // ground; that protected the balance but pinned the whole band flat, which is
  // the very dead zone this was meant to end.
  var band = omniaUpgradeDisplayLevel(id, lvl);
  var depth = 0.50 + tier * 0.05;
  return 1 - ((band - 1) / (OMNIA_MASTERY_SPAN - 1)) * depth;
}

// ── Practice charge ──────────────────────────────────────────────────────────
// The generators run on practice. A session of five minutes or more charges
// them for 24 hours; up to three within the window add together. Uncharged,
// they keep a low hum. The charge used to be absent altogether, which made a
// day of idling worth 12 to 22 sessions, so checking the app beat practicing.
//
// It is read from the session histories rather than stored: they already sync,
// and hand-logged sessions, which must pay nothing, are not in them.
var OMNIA_CHARGE_MULTS = [0.35, 1.05, 1.15, 1.25]; // by sessions in the window
var OMNIA_CHARGE_MS = 24 * 3600000;
var OMNIA_CHARGE_MIN_SEC = 300;
var OMNIA_BUILD_HELP_RATE = 3;     // build minutes saved per minute practiced
var OMNIA_BUILD_HELP_DAILY = 90;   // most build minutes saved in a day

var OMNIA_GIFT_CHARGE_MS = 12 * 3600000; // a friend's gift lasts half as long

// When each session long enough to charge the generators ended.
function omniaSessionTimes() {
  var times = [];
  function add(h, sec) {
    var t = sec >= OMNIA_CHARGE_MIN_SEC ? new Date(h.date).getTime() : NaN;
    if (t) times.push(t);
  }
  if (typeof concState !== 'undefined' && concState) (concState.history || []).forEach(function(h) {
    add(h, Math.max(h.durationSec || 0, h.sessionDurationSec || 0, h.seconds || 0));
  });
  if (typeof state !== 'undefined' && state) (state.history || []).forEach(function(h) { add(h, (h.durationMin || 0) * 60); });
  return times;
}

// Every charge as { from, to }. The launch gift counts as one session, and a
// friend's gift as a shorter one.
function omniaChargeWindows() {
  var out = omniaSessionTimes().concat(omniaState.chargeGiftMs || []).map(function(t) { return { from: t, to: t + OMNIA_CHARGE_MS }; });
  (omniaState.giftCharges || []).forEach(function(t) { out.push({ from: t, to: t + OMNIA_GIFT_CHARGE_MS }); });
  return out;
}

function omniaChargeMultAt(t, windows) {
  // Time before this rule existed is paid as it was then.
  if (omniaState.chargeGiftMs && t < omniaState.chargeGiftMs) return 1;
  var n = windows.filter(function(w) { return w.from <= t && t < w.to; }).length;
  return OMNIA_CHARGE_MULTS[Math.min(n, OMNIA_CHARGE_MULTS.length - 1)];
}

// Hours between two moments, each weighted by the charge in force at the time.
function omniaChargedHours(from, to) {
  var windows = omniaChargeWindows();
  var cuts = [from, to];
  windows.forEach(function(w) {
    [w.from, w.to].forEach(function(c) { if (c > from && c < to) cuts.push(c); });
  });
  cuts.sort(function(a, b) { return a - b; });
  var sum = 0;
  for (var i = 1; i < cuts.length; i++) sum += (cuts[i] - cuts[i - 1]) * omniaChargeMultAt(cuts[i - 1], windows);
  return sum / 3600000;
}

// The charge now, and how long until it next drops.
function omniaChargeNow() {
  omniaGiveLaunchCharge();
  var now = Date.now();
  var ends = omniaChargeWindows().filter(function(w) { return w.from <= now && now < w.to; })
    .map(function(w) { return w.to; }).sort(function(a, b) { return a - b; });
  var level = Math.min(ends.length, OMNIA_CHARGE_MULTS.length - 1);
  return {
    mult: OMNIA_CHARGE_MULTS[level],
    level: level,
    msLeft: level ? ends[ends.length - level] - now : 0
  };
}

// Everyone starts with one free charge, so nobody opens the update to slower
// generators. Synced as the earliest value, so it is given once per account.
function omniaGiveLaunchCharge() {
  if (!omniaState.chargeGiftMs) omniaState.chargeGiftMs = Date.now();
}

// Called once per finished session, after it has joined the history. Shortens
// running Akasha upgrades and reports what the session did for the generators.
// Dark Matter builds are left alone: that current cannot be hurried.
function omniaPracticePower(seconds) {
  if (typeof omniaState === 'undefined' || !omniaState) return null;
  omniaAccrue(); // settle the time a generator spent offline before its build moves
  var now = Date.now();
  var day = presenceDayKey();
  if (omniaState.buildHelpDay !== day) { omniaState.buildHelpDay = day; omniaState.buildHelpMin = 0; }
  var help = Math.min(Math.floor((seconds || 0) / 60) * OMNIA_BUILD_HELP_RATE, OMNIA_BUILD_HELP_DAILY - (omniaState.buildHelpMin || 0));
  var builds = omniaState.upgradeBuilds || {};
  var saved = 0;
  Object.keys(builds).forEach(function(id) {
    if (/^dm/.test(id) || !(builds[id] > now)) return;
    var end = Math.max(now, builds[id] - help * 60000);
    saved = Math.max(saved, Math.ceil((builds[id] - end) / 60000));
    builds[id] = end;
  });
  if (saved > 0) omniaState.buildHelpMin = (omniaState.buildHelpMin || 0) + saved;
  saveOmniaState();
  return { charged: (seconds || 0) >= OMNIA_CHARGE_MIN_SEC, pct: Math.round(omniaChargeNow().mult * 100), buildMin: saved };
}

function omniaPowerText(p) {
  if (!p) return '';
  return [
    p.charged ? 'Generators charged for 24h · ' + p.pct + '%' : '',
    p.buildMin > 0 ? 'Upgrade ' + p.buildMin + ' min closer' : ''
  ].filter(Boolean).join(' · ');
}

// Each Akasha pump owns an additive hourly rate at full power. Step and body
// levels do not participate: Current/mastery, paired Resonance, and that pump's
// construction state are its entire formula. The practice charge above scales
// all pumps alike, and is applied where this rate is shown or accrued. Explicit Akasha boosts
// remain rewards, while prestige/devotion apply later at accrual time.
function omniaPumpRatesPerHour() {
  var rates = {};
  var pumpCount = (typeof darkMatterUnlocked === 'function' && darkMatterUnlocked())
    ? 3
    : 1 + ((omniaState.bardonStep || 1) >= 5 ? 1 : 0) + ((omniaState.bardonStep || 1) >= 9 ? 1 : 0);
  var boost = (typeof getActiveAkashaBoost === 'function' && typeof omniaState !== 'undefined' && omniaState) ? getActiveAkashaBoost() : 1;
  for (var i = 0; i < pumpCount; i++) {
    var gid = OMNIA_GEN_META[i].id;
    var buildMult = (typeof omniaPumpProductionWhileBuilding === 'function') ? omniaPumpProductionWhileBuilding(i) : 1;
    rates[gid] = Math.max(0, omniaGenContribution(i) * boost * buildMult);
  }
  return rates;
}

function omniaRatePerHour() {
  var rates = omniaPumpRatesPerHour();
  return Math.floor(Object.keys(rates).reduce(function(sum, gid) { return sum + (rates[gid] || 0); }, 0) * omniaChargeNow().mult);
}

// Reservoir capacity is autonomous: only this pump's own Deep Vessel matters.
// The wallet itself remains intentionally uncapped.
//
// Read from the BAND level, and scaled by the same tier multiplier as output.
// It used to read the lifetime level with a weaker multiplier of its own, so a
// tier-up dropped production back to the bottom of the new band while the
// vessel kept its full lifetime size. The reservoir then took eleven days to
// fill instead of forty-four hours — thirty-four days by Tier II — and the
// pump stopped ever needing to be collected. Because the tier now scales
// capacity and output by the same factor, fill time depends only on how far
// through a band the pump is, so the rhythm learned at Tier 0 holds at every
// tier: roughly eight hours at band level 1, forty-four at band level 20.
function omniaVesselReservoirCap(vesselId, rawLevel) {
  var raw = Math.max(1, Number(rawLevel) || 1);
  var band = omniaUpgradeDisplayLevel(vesselId, raw);
  var gen = omniaGeneratorOfTrack(vesselId);
  var tierMult = omniaMasteryScale(gen ? omniaGenTier(gen) : 0);
  return Math.floor((180 + Math.pow(band - 1, 2) * 30) * tierMult);
}
function omniaReservoirCap() {
  return omniaVesselReservoirCap('vessel', omniaState.upgrades.vessel || 1);
}

function omniaUpgradeStepMax(upgId) {
  // Dark Matter pumps keep their own finite cap even in Book II. They have no
  // tier bands, so they return before the band clamp below.
  if (typeof dmUpgradeLevelCap === 'function' && dmUpgradeLevelCap(upgId)) return dmUpgradeLevelCap(upgId);
  // A track can never be bought past the top of its band: the generator has to
  // tier up first, and that needs all four of its tracks standing there.
  // The band top is the only ceiling on an Akasha generator branch. There used
  // to be a second one: a per-Bardon-step cap table, which meant a branch could
  // read "Step Max" and refuse every purchase at any price until the player
  // advanced the practice path. Those caps lagged the band tops badly — a Step
  // 6 player was held at Attunement 22 while Tier I's band runs to 40 — so a
  // generator could sit in a band it had no way to finish for three more steps.
  // Progress inside a band is now paced by the cost curve alone (roughly a 52x
  // climb from band level 1 to 20), and the one real gate is Tier Up, which
  // still needs all four branches standing at the top of the band.
  return Math.min(OMNIA_UPGRADE_FINAL_LEVEL, omniaUpgradeBandTop(upgId));
}

function omniaUpgradeAtMax(upgId) {
  return (omniaState.upgrades[upgId] || 1) >= omniaUpgradeStepMax(upgId);
}

// When this pump's just-finished build ended, if it has not been applied yet.
function omniaPumpBuiltAt(meta, now) {
  var builds = omniaState.upgradeBuilds || {};
  return [meta.id, meta.vessel, meta.attune, meta.quick].reduce(function(last, id) {
    var t = builds[id];
    return typeof t === 'number' && t <= now ? Math.max(last, t) : last;
  }, 0);
}

function omniaAccrue() {
  var now = Date.now();
  var elapsedHours = Math.max(0, (now - (omniaState.lastTick || now)) / 3600000);
  omniaGiveLaunchCharge();
  if (elapsedHours > 0) {
    if (!omniaState.reservoirs || typeof omniaState.reservoirs !== 'object') omniaState.reservoirs = {};
    var mult = omniaPrestigeMult() * omniaDevotionMult();
    var rates = omniaPumpRatesPerHour();
    var chargedHours = omniaChargedHours(omniaState.lastTick || now, now);
    var n = omniaGenUnlockedCount(), earned = 0;
    for (var i = 0; i < n; i++) {
      var gid = OMNIA_GEN_META[i].id;
      // Keep the gain fractional: flooring here would throw away any sub-unit
      // remainder every call, so frequent accrual (the once-a-second live tick)
      // would never move slowly-filling pumps. Reservoirs hold floats; the UI
      // floors them only for display.
      // A build that finished since the last tick kept this pump offline until
      // then, so only the time after it counts.
      var builtAt = omniaPumpBuiltAt(OMNIA_GEN_META[i], now);
      var hours = builtAt > (omniaState.lastTick || now) ? omniaChargedHours(builtAt, now) : chargedHours;
      var gain = hours * (rates[gid] || 0) * mult;
      if (gain <= 0) continue;
      var cap = omniaPumpReservoirCap(i);
      var before = omniaState.reservoirs[gid] || 0;
      omniaState.reservoirs[gid] = Math.min(cap, before + gain);
      earned += Math.max(0, omniaState.reservoirs[gid] - before);
    }
    if (earned > 0) omniaMintAkasha(earned, 'generator-accrual', { generators: n }, false);
    // Dark Matter pumps drip in the same pass. No prestige/devotion/boost
    // multipliers apply — ◆ stays scarce by design. A pump that is upgrading
    // is offline, like the akasha pumps.
    var dn = (typeof dmGenUnlockedCount === 'function') ? dmGenUnlockedCount() : 0;
    for (var di = 0; di < dn; di++) {
      var dgid = DM_GEN_META[di].id;
      var dmBuildMult = (typeof dmStabilizationMult === 'function') ? dmStabilizationMult(di) : 1;
      if (dmBuildMult <= 0) continue;
      var dcap = dmPumpReservoirCap(di);
      omniaState.reservoirs[dgid] = Math.min(dcap, (omniaState.reservoirs[dgid] || 0) + elapsedHours * dmGenRatePerDay(di) * dmBuildMult / 24);
    }
  }
  omniaState.lastTick = now;
  saveOmniaState();
}

function omniaStage() {
  // Book II: the stage tells the Evocation story instead of the body total.
  if (typeof darkMatterUnlocked === 'function' && darkMatterUnlocked()) {
    if (bookIICurrentToolIdx() < BOOK2_TOOLS.length) return { name:'Forge', sub:'The instruments of the art take shape.' };
    if (bookIISphereCount() < BOOK2_SPHERES.length) return { name:'Wanderer', sub:'Omnia walks the planetary spheres.' };
    return { name:'Sovereign', sub:'All spheres traversed. The next Evocation awaits.' };
  }
  var total = omniaBodyTotal();
  if (total >= 210) return { name:'Gate', sub:'Omnia can hold a complete triadic current.' };
  if (total >= 150) return { name:'Star', sub:'The three bodies are beginning to harmonize.' };
  if (total >= 105) return { name:'Voice', sub:'Omnia speaks more clearly through repeated practice.' };
  if (total >= 75) return { name:'Mirror', sub:'The astral and mental forms are becoming distinct.' };
  if (total >= 54) return { name:'Vessel', sub:'Omnia is learning to take form through your practice.' };
  return { name:'Seed', sub:'A small center of light waits for nourishment.' };
}

function omniaBodyRawCost(body) {
  var lvl = Math.max(1, omniaState.bodies[body] || 1);
  var built = Math.max(0, lvl - 1);
  var stepNum = omniaState.bardonStep || 1;
  // Tuned so buying levels stays the primary akasha sink at every rank instead
  // of akasha piling up faster than it can be spent. Costs run ~2-2.5x the old
  // flattened curve (linear 1.5→4, exp coef 0.48→1.2, exp 1.12→1.18, step tax
  // 11%→13%) so each level is a real commitment without outrunning income.
  var base = 78 + built * 4 + Math.floor(Math.pow(built, 1.18) * 1.2);
  var stepMult = 1 + Math.max(0, stepNum - 1) * 0.13;
  return Math.floor(base * stepMult);
}

// Rewards and generator targets follow the body-cost curve, but use a stable
// reference discount so buying Attunement can never reduce future income.
function omniaEconomyReferenceBodyCost(body) {
  return Math.max(1, Math.floor(omniaBodyRawCost(body) * 0.72));
}

function omniaBodyCost(body) {
  return Math.floor(omniaBodyRawCost(body) * omniaDiscountMult());
}

function omniaDiscountMult() {
  var att = (omniaState.upgrades && omniaState.upgrades.attunement) || 1;
  return omniaAttunementDiscountMult(att);
}
function omniaCosmeticCost(item) {
  // Dark Current items are ◆-priced and flat — like the pumps, the dark
  // current cannot be hurried, so Attunement's discount doesn't apply.
  if (item && item.dm) {
    if (typeof DARK_CURRENT_PREVIEW !== 'undefined' && DARK_CURRENT_PREVIEW) return 0; // temp: free while previewing
    return item.cost || 0;
  }
  return Math.floor((item.cost || 0) * omniaDiscountMult());
}
function omniaUpgradeCost(upg) {
  var lvl = omniaState.upgrades[upg.id] || 1;
  // Price the level the card is actually showing. Charging against the lifetime
  // level meant a track that had just attained a mastery displayed "Level 1"
  // while quoting the level-21 price — 78,612 where Level 1 costs 520, and over
  // two million after the second mastery. The band multiplier keeps each band's
  // cost curve proportional to the production it now yields.
  var band = omniaUpgradeDisplayLevel(upg.id, lvl);
  var raw = Math.floor((upg.base + (band - 1) * upg.step)
    * Math.pow(1.14, Math.max(0, band - 1))
    * omniaMasteryScale(omniaUpgradeMasteryRank(upg.id, lvl)));
  // A pump upgrade is cheapened by that pump's own Attunement; anything else
  // uses the global Attunement (Generator I's).
  var pump = _pumpOfUpgrade(upg.id);
  var attId = pump ? pump.attune : 'attunement';
  var att = omniaState.upgrades[attId] || 1;
  return Math.floor(raw * omniaAttunementDiscountMult(att, attId));
}

// ── Prestige (Magical Evocation) ─────────────────────────────────
// Completing Bardon Step X lets the practitioner begin the path again, deeper.
// A prestige resets ONLY the path position (step + bodies + recommended count);
// akasha, upgrades, cosmetics, streaks, history and level are all preserved.
// Each prestige grants a permanent +25% akasha and cuts the step requirements
// (see omniaReqFactor): the first re-walk is halved, then 0.4, then the 0.3
// floor as Book II opens — so re-walking is genuinely faster each turning.
// +25% akasha per prestige, capped at +75% (P3). Akasha retires as the gate
// when Dark Matter / Book II opens at the 3rd Prestige, so the bonus stops
// climbing there — the reward past P3 is Book II depth, not more akasha.
function omniaPrestigeMult() { return 1 + 0.25 * Math.min(PRESTIGE_BOOK2, omniaState.prestige || 0); }
// ── Dark Matter (Book II currency) ─────────────────────────────
// A second current that only awakens at the 3rd Prestige, minted by the advanced
// exercises. Book II upgrades (tools, spheres) will spend it alongside akasha.
var PRESTIGE_BOOK2 = 3;            // prestiges required before Dark Matter awakens
var DARK_MATTER_PER_ADVANCED = 30; // sized so total Book II sinks (~11k ◆) ≈ months, not years
function darkMatterUnlocked() { return (omniaState.prestige || 0) >= PRESTIGE_BOOK2; }
function mintDarkMatter(amount) {
  if (!darkMatterUnlocked() || amount <= 0) return 0;
  // Dark Current cosmetics (and Seraph) raise every mint. Applied here so
  // pumps and practice drills both benefit without touching their call sites.
  if (typeof getOmniaDmBoost === 'function') amount = Math.round(amount * getOmniaDmBoost());
  omniaState.darkMatter = (omniaState.darkMatter || 0) + amount;
  omniaState.totalDarkMatterEarned = (omniaState.totalDarkMatterEarned || 0) + amount;
  saveOmniaState(); // completion pipeline already pushes the sync
  return amount;
}
// Practice-minted ◆ (advanced drills) is clamped like akasha awards: mints
// must be ≥60s apart and cap at 10 per day, so quick-tapping through drill
// completions can't out-earn genuine practice. Pump collection bypasses this
// (it's already rate-limited by the pumps' own drip).
var DM_MINT_DAILY_CAP = 10;
function mintDarkMatterFromPractice(amount) {
  if (!darkMatterUnlocked() || amount <= 0) return 0;
  var now = Date.now();
  if (now - (omniaState.lastDmMintMs || 0) < 60000) return 0;
  var todayStr = presenceDayKey();
  if (omniaState.dmMintDate !== todayStr) { omniaState.dmMintDate = todayStr; omniaState.dmMintCount = 0; }
  if ((omniaState.dmMintCount || 0) >= DM_MINT_DAILY_CAP) return 0;
  omniaState.dmMintCount = (omniaState.dmMintCount || 0) + 1;
  omniaState.lastDmMintMs = now;
  return mintDarkMatter(amount);
}
