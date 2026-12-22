// ═══════════════════════════════════════
// PROMPTS
// ═══════════════════════════════════════
const PROMPTS = [
  "Are you here right now?", "Feel the weight of your body.", "What sounds surround you?",
  "Notice your breath — don't change it.", "Where has your mind just been?", "Return. You are here.",
  "Soften your jaw. Your shoulders.", "What is real in this exact moment?", "The mind drifts. Come back.",
  "Sense your feet on the ground.", "Notice without labeling.", "This moment will not come again.",
  "What are you actually doing right now?", "Let the thought pass. Stay.", "Feel the air on your skin.",
  "You drifted. That's fine. Return.", "Presence is not forced — it is remembered.",
  "What is the quality of your awareness right now?", "Drop the inner monologue. Just sense.",
  "Be here. Completely.",
];

const QUESTIONS = [
  { id:'drift',     text:'How often did you catch yourself drifting away from the present?', low:'rarely',         high:'constantly' },
  { id:'return',    text:'How difficult was it to return to awareness after drifting?',       low:'effortless',     high:'very hard' },
  { id:'redundant', text:'Did the reminders feel necessary, or were you already present?',   low:'already present', high:'very necessary' },
];

// ═══════════════════════════════════════
// RANK SYSTEM — 250 LEVELS
// ═══════════════════════════════════════

// 111 base ranks, each spanning seven levels as grades I–VII (111 × 7 = 777).
// These are the curated Awakening ladder — a single escalating progression,
// legible at every step — rather than 777 one-off esoteric names most players
// never distinguish. getRankTitle turns a 1–777 level into "<name> <grade>".
const RANK_TITLES = [
  '',  // index 0 unused
  'Initiate','Observer','Novice','Seeker','Aspirant','Student','Practitioner','Apprentice','Disciple','Attendant',
  'Watcher','Listener','Perceiver','Witness','Sentinel','Contemplator','Examiner','Reflector','Inquirer','Meditator',
  'Stillpoint','Anchor','Groundkeeper','Steadfast','Resolute','Awakener','Luminary','Torchbearer','Pathfinder','Wayfarer',
  'Pilgrim','Journeyman','Voyager','Ranger','Strider','Tracker','Trailblazer','Cartographer','Navigator','Guide',
  'Keeper','Guardian','Warden','Protector','Shieldbearer','Steward','Custodian','Overseer','Watchkeeper','Sage',
  'Seer','Oracle','Visionary','Prophet','Mystic','Alchemist','Channeler','Diviner','Elementalist','Hierophant',
  'Ascendant','Transcendent','Ethereal','Celestial','Astral','Cosmic','Infinite','Boundless','Timeless','Eternal',
  'Illumined','Radiant','Luminous','Incandescent','Brilliant','Sovereign','Emperor','Monarch','Ruler','Dominion',
  'Zenith','Apex','Pinnacle','Summit','Paragon','Exemplar','Archon','Magus','Adept','Master',
  'Grandmaster','Elder','High Seer','Awakened Mind','Silent Flame','Living Presence','Unbroken Witness','Absolute','The Conscious','Turiya',
  'Integrated','Embodied','Rooted Flame','Still River','Open Sky','Deep Field','Iron Lotus','Clear Mirror','Unshaken','Vast','Daykeeper',
];
const RANK_GRADES = ['I','II','III','IV','V','VI','VII'];
const RANK_GRADE_SPAN = 7; // levels per base name (777 / 111)

function getRankTitle(level) {
  if (level <= 0) return RANK_TITLES[1] + ' ' + RANK_GRADES[0];
  if (level > 777) level = 777;
  var name = RANK_TITLES[Math.ceil(level / RANK_GRADE_SPAN)] || RANK_TITLES[RANK_TITLES.length - 1];
  var grade = RANK_GRADES[(level - 1) % RANK_GRADE_SPAN];
  return name + ' ' + grade;
}
function getTierColor(level) {
  if (level <= 111) return '#c8a96e'; // amber — Awakening
  if (level <= 222) return '#7eb8a4'; // teal — Perception
  if (level <= 333) return '#7899d4'; // blue — Stillness
  if (level <= 444) return '#a47eb8'; // violet — Expansion
  if (level <= 555) return '#d4b87a'; // gold — Integration
  if (level <= 666) return '#b87a7a'; // rose — Dissolution
  return '#e8e4dc';                   // white — Absolute
}

function getTierName(level) {
  if (level <= 111) return 'Awakening';
  if (level <= 222) return 'Perception';
  if (level <= 333) return 'Stillness';
  if (level <= 444) return 'Expansion';
  if (level <= 555) return 'Integration';
  if (level <= 666) return 'Dissolution';
  return 'Absolute';
}

// Session params — smooth linear interpolation across 777 levels
// L1: 30min / 90s → L777: 480min / 600s
function getSessionParams(level) {
  var t = Math.min(1, Math.max(0, (level - 1) / 776));
  var dur = Math.round((30 + t * 450) / 5) * 5;
  var interval = Math.round((90 + t * 510) / 30) * 30;
  return { durationMin: Math.max(30, Math.min(480, dur)), intervalSec: Math.max(90, Math.min(600, interval)) };
}

// XP needed to advance from level N to N+1
// Exponential curve: 25 XP at L1, ~3,950 XP at L776
// Total XP for L1→777 ≈ 600,000 = 10,000 hours of practice
function xpForLevel(level) {
  if (level >= 777) return Infinity;
  return Math.max(1, Math.round(25 * Math.pow(1.006546, level - 1)));
}

function sumXpToLevel(l) {
  // Geometric series: sum of round(25 * 1.006546^(i-1)) for i=1 to l-1
  // Use formula for speed at high levels
  if (l <= 1) return 0;
  var r = 1.006546, a = 25;
  var exact = a * (Math.pow(r, l - 1) - 1) / (r - 1);
  return Math.round(exact);
}

// ═══════════════════════════════════════
// SYMBOL SYSTEM
// ═══════════════════════════════════════

var SYMBOL_DESCRIPTIONS = {
  taoist:   "The Tao · Levels 1–55 · The primordial unity from which all things arise. Awareness begins with the recognition of duality: self and world, observer and observed. You are learning to watch.",
  eye:      "The Eye · Levels 56–110 · The witness awakens. You begin to see yourself seeing. The inner observer is no longer hidden — it is the ground you practice from.",
  lotus:    "The Lotus · Levels 111–165 · Unfolding from the depths. Perception clarifies as the mind learns to rest on the surface of experience without grasping or pushing away.",
  flame:    "The Flame · Levels 166–220 · The inner light kindles. Awareness becomes a living force, brightening with each session. Presence is no longer effort — it is heat.",
  infinity: "The Infinity · Levels 221–275 · Boundlessness begins. The sense of a fixed, separate self softens into open, continuous presence. The edges of the watcher grow indistinct.",
  hexagram: "The Hexagram · Levels 276–330 · Above and below in balance. Inner and outer worlds are recognized as reflections of one another. What you observe, you become.",
  spiral:   "The Spiral · Levels 331–385 · The journey inward. Each revolution returns to the same point, but deeper. Practice reveals its own depth — the ground is always further down.",
  ouroboros:"The Ouroboros · Levels 386–440 · The self-sustaining circle. The practice feeds itself; presence generates the energy to be present. You no longer need to remember to return.",
  thirdeye: "The Third Eye · Levels 441–495 · Subtle vision opens. What was once background becomes foreground: the texture of bare experience, unmediated by concept or interpretation.",
  sun:      "The Sun · Levels 496–550 · Radiance and transcendence. Awareness shines steadily, no longer dimmed by thought or distraction. The light is not yours — it shines through you.",
  crystal:  "The Crystal · Levels 551–605 · Clarity and mastery. The mind becomes transparent, refracting experience without distortion. You are both the light and the medium it passes through.",
  moon:     "The Moon · Levels 606–660 · Integration over time. What was achieved in session begins to permeate ordinary waking life. The practice and the life are becoming one thing.",
  merkaba:  "The Merkaba · Levels 661–720 · Geometric perfection. Consciousness and form unite. Awareness is no longer an achievement — it is the ground beneath achievement and failure both.",
  void:     "The Void · Levels 721–777 · Sunyata. The empty circle that contains all. You have arrived at the beginning. There is no difference between presence and absence, between practice and rest.",
};

// Hidden tiger — Connor's easter egg. The original 108-level cadence remains,
// with a handful of deliberately irregular early sightings.
var TIGER_LEVELS = [11, 32, 67, 69, 92, 108, 216, 324, 432, 540, 648, 756];

function isTigerLevel(level) {
  return TIGER_LEVELS.indexOf(parseInt(level, 10)) !== -1;
}

// One code-native illustration is shared by rank details and both level-up
// flows. Keeping the tiger in SVG makes the tiny facial details and the
// yin-yang crisp at every phone/text scale while CSS can animate individual
// pieces without introducing a heavyweight video or sprite sheet.
function renderTigerYinYang() {
  return [
    '<svg class="tiger-yinyang-art" viewBox="0 0 220 210" xmlns="http://www.w3.org/2000/svg">',
    '<title>Tiger holding a yin-yang symbol</title>',
    '<g class="tiger-spark tiger-spark--one"><path d="M28 55v12M22 61h12"/></g>',
    '<g class="tiger-spark tiger-spark--two"><path d="M190 84v10M185 89h10"/></g>',
    '<g class="tiger-spark tiger-spark--three"><path d="M177 31v8M173 35h8"/></g>',
    '<g class="tiger-tail">',
    '<path class="tiger-tail-base" d="M65 150C38 172 14 154 22 126c4-15 17-24 29-17 10 6 7 20-2 22-7 2-12-4-9-9"/>',
    '<path class="tiger-tail-light" d="M63 149C39 165 21 151 28 128"/>',
    '<path class="tiger-stripe" d="M33 151l9-10M22 136l13-3M34 111l10 9"/>',
    '</g>',
    '<ellipse class="tiger-ground" cx="111" cy="194" rx="72" ry="8"/>',
    '<g class="tiger-breathe">',
    '<ellipse class="tiger-body" cx="110" cy="145" rx="58" ry="52"/>',
    '<ellipse class="tiger-belly" cx="110" cy="151" rx="34" ry="38"/>',
    '<ellipse class="tiger-foot" cx="71" cy="181" rx="24" ry="15" transform="rotate(-9 71 181)"/>',
    '<ellipse class="tiger-foot" cx="149" cy="181" rx="24" ry="15" transform="rotate(9 149 181)"/>',
    '<path class="tiger-toes" d="M61 181q5 5 10 0M139 181q5 5 10 0"/>',
    '<path class="tiger-arm" d="M72 112c-18 9-20 34-4 49 6 6 16 5 20-3 4-7-2-13-7-18-5-5-4-14 3-20z"/>',
    '<path class="tiger-arm" d="M148 112c18 9 20 34 4 49-6 6-16 5-20-3-4-7 2-13 7-18 5-5 4-14-3-20z"/>',
    '<g class="tiger-head">',
    '<path class="tiger-ear" d="M76 50C66 34 55 28 45 31c-1 15 7 27 22 33z"/>',
    '<path class="tiger-ear" d="M144 50c10-16 21-22 31-19 1 15-7 27-22 33z"/>',
    '<path class="tiger-ear-inner" d="M68 49c-6-8-11-11-16-11 1 8 5 14 12 18z"/>',
    '<path class="tiger-ear-inner" d="M152 49c6-8 11-11 16-11-1 8-5 14-12 18z"/>',
    '<path class="tiger-face" d="M61 75c0-29 20-48 49-48s49 19 49 48c0 31-18 49-49 49S61 106 61 75z"/>',
    '<path class="tiger-face-light" d="M75 91c8 4 18 8 35 8s27-4 35-8c-3 22-16 31-35 31S78 113 75 91z"/>',
    '<path class="tiger-stripe tiger-stripe--face" d="M110 30v18M95 33l7 17M125 33l-7 17M67 62l18 7M153 62l-18 7M66 83l18-2M154 83l-18-2"/>',
    '<g class="tiger-eyes"><path class="tiger-eye" d="M78 76q10-9 20 0-10 8-20 0z"/><path class="tiger-eye" d="M122 76q10-9 20 0-10 8-20 0z"/></g>',
    '<circle class="tiger-eye-glint" cx="90" cy="74" r="2"/><circle class="tiger-eye-glint" cx="134" cy="74" r="2"/>',
    '<ellipse class="tiger-muzzle" cx="97" cy="95" rx="18" ry="14"/><ellipse class="tiger-muzzle" cx="123" cy="95" rx="18" ry="14"/>',
    '<path class="tiger-nose" d="M102 89q8-6 16 0l-8 8z"/>',
    '<path class="tiger-mouth" d="M110 97v6m0 0q-8 8-15 1m15-1q8 8 15 1"/>',
    '<path class="tiger-whisker" d="M91 97L55 91M91 103l-38 5M129 97l36-6M129 103l38 5"/>',
    '</g>',
    '<g class="tiger-yin-yang-disc">',
    '<circle class="tiger-yin-rim" cx="110" cy="150" r="39"/>',
    '<circle class="tiger-yin-light" cx="110" cy="150" r="34"/>',
    '<path class="tiger-yin-dark" d="M110 116a34 34 0 0 1 0 68 17 17 0 0 1 0-34 17 17 0 0 0 0-34z"/>',
    '<circle class="tiger-yin-dark" cx="110" cy="133" r="5"/>',
    '<circle class="tiger-yin-light" cx="110" cy="167" r="5"/>',
    '<circle class="tiger-yin-shine" cx="97" cy="129" r="3"/>',
    '</g>',
    '<g class="tiger-paws">',
    '<ellipse class="tiger-paw" cx="77" cy="150" rx="16" ry="13" transform="rotate(-18 77 150)"/>',
    '<ellipse class="tiger-paw" cx="143" cy="150" rx="16" ry="13" transform="rotate(18 143 150)"/>',
    '<path class="tiger-claw" d="M72 147l-1 7M79 146v7M148 147l1 7M141 146v7"/>',
    '</g>',
    '</g></svg>'
  ].join('');
}

function updateTigerEasterEgg(element, level) {
  if (!element) return false;
  var visible = isTigerLevel(level);
  element.classList.toggle('is-visible', visible);
  element.setAttribute('aria-hidden', visible ? 'false' : 'true');
  element.innerHTML = visible ? renderTigerYinYang() : '';
  return visible;
}

function getSymbolDescription(symbolId) {
  return SYMBOL_DESCRIPTIONS[symbolId] || '';
}

function getHoursFromXP(xp) {
  return xp / 60; // XP = minutes practiced, return as decimal hours
}

function showRankModal(level, xp, mode) {
  // mode: 'awareness' or 'concentration'
  var group = getSymbolGroup(level);
  var color = mode === 'concentration' ? '#d4956e' : getTierColor(level);
  var rank = mode === 'concentration' ? getConcRank(level) : getRankTitle(level);
  var fill = getSymbolLevelRoman(level);
  var desc = getSymbolDescription(group.id);
  var hours = mode === 'concentration'
    ? xp / 3600  // conc XP = seconds → decimal hours
    : getHoursFromXP(xp);   // awareness XP = minutes

  var modal = document.getElementById('rankModal');
  var symEl = document.getElementById('rankModalSymbol');
  var numEl = document.getElementById('rankModalNum');
  var titleEl = document.getElementById('rankModalTitle');
  var fillEl = document.getElementById('rankModalFill');
  var descEl = document.getElementById('rankModalDesc');
  var hoursEl = document.getElementById('rankModalHours');

  if (symEl) symEl.innerHTML = renderSymbolSVG(group.id, color, 64);
  if (numEl) { numEl.textContent = 'Level ' + level; numEl.style.color = color; }
  if (titleEl) { titleEl.textContent = rank; titleEl.style.color = color; }
  if (fillEl) { fillEl.textContent = group.name + ' · ' + fill; fillEl.style.color = color; }
  if (descEl) descEl.textContent = desc;

  var tigerEl = document.getElementById('rankModalTiger');
  var tigerVisible = updateTigerEasterEgg(tigerEl, level);
  if (modal) modal.classList.toggle('tiger-level', tigerVisible);
  if (hoursEl) {
    if (mode === 'awareness') {
      var hoursLeft = Math.max(0, 10000 - hours);
      hoursEl.textContent = hours.toFixed(1) + ' hrs practiced · ' + hoursLeft.toFixed(1) + ' to rank 777';
    } else {
      var concHoursLeft = Math.max(0, 10000 - hours);
      hoursEl.textContent = hours.toFixed(1) + ' hrs focused · ' + concHoursLeft.toFixed(1) + ' to rank 777';
    }
  }

  if (modal) { modal.style.display = 'flex'; }
}

function getSymbolGroup(level) {
  // 14 symbols, each covering ~55 levels across 777
  if (level <= 55)  return { id: 'taoist',   name: 'Tao',         start: 1   };
  if (level <= 110) return { id: 'eye',       name: 'The Eye',     start: 56  };
  if (level <= 165) return { id: 'lotus',     name: 'Lotus',       start: 111 };
  if (level <= 220) return { id: 'flame',     name: 'Flame',       start: 166 };
  if (level <= 275) return { id: 'infinity',  name: 'Infinity',    start: 221 };
  if (level <= 330) return { id: 'hexagram',  name: 'Hexagram',    start: 276 };
  if (level <= 385) return { id: 'spiral',    name: 'Spiral',      start: 331 };
  if (level <= 440) return { id: 'ouroboros', name: 'Ouroboros',   start: 386 };
  if (level <= 495) return { id: 'thirdeye',  name: 'Third Eye',   start: 441 };
  if (level <= 550) return { id: 'sun',       name: 'The Sun',     start: 496 };
  if (level <= 605) return { id: 'crystal',   name: 'Crystal',     start: 551 };
  if (level <= 660) return { id: 'moon',      name: 'Moon',        start: 606 };
  if (level <= 720) return { id: 'merkaba',   name: 'Merkaba',     start: 661 };
  return                   { id: 'void',      name: 'The Void',    start: 721 };
}

function getSymbolFill(level) {
  // Returns Roman numerals I-V for position within each 55-level symbol group
  var group = getSymbolGroup(level);
  var pos = level - group.start + 1;
  var groupSize = 55;
  var fills = Math.ceil((pos / groupSize) * 5);
  fills = Math.max(1, Math.min(5, fills));
  var roman = ['I','II','III','IV','V'];
  return roman[fills - 1];
}

function toLevelRoman(n) {
  // Convert integer 1-57 to Roman numeral string
  if (n <= 0) return 'I';
  var vals = [50,40,10,9,5,4,1];
  var syms = ['L','XL','X','IX','V','IV','I'];
  var result = '';
  for (var i = 0; i < vals.length; i++) {
    while (n >= vals[i]) { result += syms[i]; n -= vals[i]; }
  }
  return result;
}

function getSymbolLevelRoman(level) {
  // Returns the Roman numeral position within the current symbol group (1-55 → I-LV)
  var group = getSymbolGroup(level);
  var pos = level - group.start + 1;
  return toLevelRoman(pos);
}

function renderSymbolSVG(symbolId, color, size) {
  size = size || 80;
  var c = color || '#7eb8a4';
  var s = size;
  var half = s / 2;
  var sw = s * 0.025; // stroke width

  var svgs = {
    taoist: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">'
      + '<circle cx="50" cy="50" r="46" stroke="' + c + '" stroke-width="' + (sw*40) + '" fill="none" opacity="0.3"/>'
      + '<path d="M50 4 A46 46 0 0 1 50 96 A23 23 0 0 1 50 50 A23 23 0 0 0 50 4" fill="' + c + '" opacity="0.8"/>'
      + '<circle cx="50" cy="27" r="8" fill="' + c + '" opacity="0.9"/>'
      + '<circle cx="50" cy="73" r="8" fill="#07080d" opacity="0.9"/>'
      + '<circle cx="50" cy="27" r="3" fill="#07080d"/>'
      + '<circle cx="50" cy="73" r="3" fill="' + c + '"/>'
      + '</svg>',

        eye: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">'
      + '<path d="M10 50 Q50 10 90 50 Q50 90 10 50Z" stroke="' + c + '" stroke-width="2.5" fill="none" opacity="0.8"/>'
      + '<circle cx="50" cy="50" r="14" stroke="' + c + '" stroke-width="2" fill="none"/>'
      + '<circle cx="50" cy="50" r="6" fill="' + c + '" opacity="0.9"/>'
      + '<circle cx="47" cy="47" r="2" fill="#07080d"/>'
      + '<line x1="50" y1="12" x2="50" y2="4" stroke="' + c + '" stroke-width="1.5" opacity="0.5"/>'
      + '<line x1="50" y1="88" x2="50" y2="96" stroke="' + c + '" stroke-width="1.5" opacity="0.5"/>'
      + '</svg>',

    lotus: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">'
      + '<path d="M50 80 Q30 60 30 45 Q30 25 50 30 Q70 25 70 45 Q70 60 50 80Z" stroke="' + c + '" stroke-width="2" fill="none" opacity="0.8"/>'
      + '<path d="M50 80 Q20 65 15 45 Q12 28 35 35" stroke="' + c + '" stroke-width="1.5" fill="none" opacity="0.6"/>'
      + '<path d="M50 80 Q80 65 85 45 Q88 28 65 35" stroke="' + c + '" stroke-width="1.5" fill="none" opacity="0.6"/>'
      + '<path d="M50 80 Q10 70 5 50 Q3 32 28 40" stroke="' + c + '" stroke-width="1" fill="none" opacity="0.35"/>'
      + '<path d="M50 80 Q90 70 95 50 Q97 32 72 40" stroke="' + c + '" stroke-width="1" fill="none" opacity="0.35"/>'
      + '<line x1="50" y1="80" x2="50" y2="95" stroke="' + c + '" stroke-width="1.5" opacity="0.4"/>'
      + '<circle cx="50" cy="45" r="5" fill="' + c + '" opacity="0.7"/>'
      + '</svg>',

    flame: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">'
      + '<path d="M50 8 C50 8 65 28 65 42 C65 52 58 58 58 58 C58 48 52 42 50 38 C48 42 42 48 42 58 C42 58 35 52 35 42 C35 28 50 8 50 8Z" stroke="' + c + '" stroke-width="1.5" fill="none" opacity="0.9"/>'
      + '<path d="M50 40 C50 40 58 50 58 60 C58 70 54 76 50 78 C46 76 42 70 42 60 C42 50 50 40 50 40Z" stroke="' + c + '" stroke-width="1.5" fill="none" opacity="0.6"/>'
      + '<circle cx="50" cy="72" r="5" fill="' + c + '" opacity="0.8"/>'
      + '<line x1="50" y1="78" x2="50" y2="94" stroke="' + c + '" stroke-width="1.5" opacity="0.3"/>'
      + '</svg>',

    infinity: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">'
      + '<path d="M50 50 C50 50 35 28 22 28 C10 28 4 38 4 50 C4 62 10 72 22 72 C35 72 50 50 50 50 C50 50 65 28 78 28 C90 28 96 38 96 50 C96 62 90 72 78 72 C65 72 50 50 50 50Z" stroke="' + c + '" stroke-width="2.5" fill="none" opacity="0.85"/>'
      + '<circle cx="50" cy="50" r="3" fill="' + c + '"/>'
      + '</svg>',

    hexagram: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">'
      + '<polygon points="50,8 91,32 91,68 50,92 9,68 9,32" stroke="' + c + '" stroke-width="1" fill="none" opacity="0.2"/>'
      + '<polygon points="50,14 86,36 86,66 50,88 14,66 14,36" stroke="' + c + '" stroke-width="0.5" fill="none" opacity="0.15"/>'
      + '<path d="M50 18 L79 64 L21 64 Z" stroke="' + c + '" stroke-width="2" fill="none" opacity="0.8"/>'
      + '<path d="M50 82 L21 36 L79 36 Z" stroke="' + c + '" stroke-width="2" fill="none" opacity="0.8"/>'
      + '<circle cx="50" cy="50" r="5" fill="' + c + '" opacity="0.7"/>'
      + '</svg>',

    spiral: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">'
      + '<path d="M50 50 C50 50 54 46 58 50 C64 56 60 66 50 68 C38 70 28 60 30 48 C32 34 44 24 58 26 C74 28 84 42 82 58 C80 76 64 88 46 86 C26 84 12 66 14 46 C16 24 36 8 58 10" stroke="' + c + '" stroke-width="2" fill="none" opacity="0.85"/>'
      + '<circle cx="50" cy="50" r="3" fill="' + c + '"/>'
      + '</svg>',

    ouroboros: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">'
      + '<circle cx="50" cy="50" r="36" stroke="' + c + '" stroke-width="7" fill="none" opacity="0.7"/>'
      + '<circle cx="50" cy="50" r="36" stroke="' + c + '" stroke-width="3" stroke-dasharray="8 220" fill="none" opacity="0.9"/>'
      + '<polygon points="86,44 80,50 86,56" fill="' + c + '" opacity="0.9"/>'
      + '<circle cx="50" cy="50" r="10" stroke="' + c + '" stroke-width="1.5" fill="none" opacity="0.5"/>'
      + '<circle cx="50" cy="50" r="3" fill="' + c + '" opacity="0.7"/>'
      + '</svg>',

    thirdeye: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">'
      + '<polygon points="50,12 90,78 10,78" stroke="' + c + '" stroke-width="2" fill="none" opacity="0.85"/>'
      + '<polygon points="50,28 76,72 24,72" stroke="' + c + '" stroke-width="1" fill="none" opacity="0.4"/>'
      + '<circle cx="50" cy="58" r="9" stroke="' + c + '" stroke-width="2" fill="none" opacity="0.8"/>'
      + '<circle cx="50" cy="58" r="4" fill="' + c + '" opacity="0.9"/>'
      + '<line x1="50" y1="12" x2="50" y2="4" stroke="' + c + '" stroke-width="1.5" opacity="0.5"/>'
      + '</svg>',

    sun: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">'
      + '<circle cx="50" cy="50" r="20" stroke="' + c + '" stroke-width="2.5" fill="none" opacity="0.9"/>'
      + '<circle cx="50" cy="50" r="8" fill="' + c + '" opacity="0.8"/>'
      + '<line x1="50" y1="6" x2="50" y2="18" stroke="' + c + '" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>'
      + '<line x1="50" y1="82" x2="50" y2="94" stroke="' + c + '" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>'
      + '<line x1="6" y1="50" x2="18" y2="50" stroke="' + c + '" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>'
      + '<line x1="82" y1="50" x2="94" y2="50" stroke="' + c + '" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>'
      + '<line x1="18" y1="18" x2="26" y2="26" stroke="' + c + '" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>'
      + '<line x1="74" y1="74" x2="82" y2="82" stroke="' + c + '" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>'
      + '<line x1="82" y1="18" x2="74" y2="26" stroke="' + c + '" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>'
      + '<line x1="18" y1="82" x2="26" y2="74" stroke="' + c + '" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>'
      + '</svg>',

    crystal: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">'
      + '<polygon points="50,10 76,30 76,70 50,90 24,70 24,30" stroke="' + c + '" stroke-width="2" fill="none" opacity="0.85"/>'
      + '<line x1="50" y1="10" x2="24" y2="70" stroke="' + c + '" stroke-width="0.8" opacity="0.3"/>'
      + '<line x1="50" y1="10" x2="76" y2="70" stroke="' + c + '" stroke-width="0.8" opacity="0.3"/>'
      + '<line x1="24" y1="30" x2="76" y2="30" stroke="' + c + '" stroke-width="0.8" opacity="0.3"/>'
      + '<line x1="24" y1="70" x2="76" y2="70" stroke="' + c + '" stroke-width="0.8" opacity="0.3"/>'
      + '<line x1="24" y1="30" x2="50" y2="90" stroke="' + c + '" stroke-width="0.8" opacity="0.3"/>'
      + '<line x1="76" y1="30" x2="50" y2="90" stroke="' + c + '" stroke-width="0.8" opacity="0.3"/>'
      + '<circle cx="50" cy="50" r="4" fill="' + c + '" opacity="0.9"/>'
      + '</svg>',

    moon: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">'
      + '<circle cx="50" cy="50" r="38" stroke="' + c + '" stroke-width="2" fill="none" opacity="0.3"/>'
      + '<path d="M50 12 A38 38 0 1 0 50 88 A24 24 0 1 1 50 12Z" stroke="' + c + '" stroke-width="2" fill="none" opacity="0.85"/>'
      + '<circle cx="38" cy="38" r="4" stroke="' + c + '" stroke-width="1" fill="none" opacity="0.4"/>'
      + '<circle cx="58" cy="62" r="6" stroke="' + c + '" stroke-width="1" fill="none" opacity="0.4"/>'
      + '<circle cx="44" cy="60" r="2.5" stroke="' + c + '" stroke-width="1" fill="none" opacity="0.3"/>'
      + '</svg>',

    merkaba: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">'
      + '<polygon points="50,10 86,70 14,70" stroke="' + c + '" stroke-width="2" fill="none" opacity="0.85"/>'
      + '<polygon points="50,90 86,30 14,30" stroke="' + c + '" stroke-width="2" fill="none" opacity="0.85"/>'
      + '<circle cx="50" cy="50" r="18" stroke="' + c + '" stroke-width="1" fill="none" opacity="0.3"/>'
      + '<circle cx="50" cy="50" r="4" fill="' + c + '" opacity="0.8"/>'
      + '</svg>',

    void: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">'
      + '<circle cx="50" cy="50" r="42" stroke="' + c + '" stroke-width="1.5" fill="none" opacity="0.5"/>'
      + '<circle cx="50" cy="50" r="30" stroke="' + c + '" stroke-width="0.8" fill="none" opacity="0.3"/>'
      + '<circle cx="50" cy="50" r="18" stroke="' + c + '" stroke-width="0.5" fill="none" opacity="0.2"/>'
      + '<circle cx="50" cy="50" r="2" fill="' + c + '" opacity="0.6"/>'
      + '</svg>',
  };

  return svgs[symbolId] || svgs.void;
}

// ═══════════════════════════════════════
// STATE
// ═══════════════════════════════════════

const DEFAULT_STATE = {
  level: 1, xp: 0, totalSessions: 0,
  streak: 0, lastSessionDate: null,
  history: [], weeklyScores: [],
  intervalOffset: 0, // seconds added to level-based interval (+/- 120s cap)
  durationOverride: null, // null = use level-based default; number = user-set minutes
  // ── Idle game fields ──
  residue: 0,           // pending passive XP waiting to be collected
  residueGeneratedAt: null, // timestamp when last session ended (for residue decay)
  lastSessionClarity: 0,    // XP earned last session (residue cap basis)
  chainSessionsToday: 0,    // sessions today for chain bonus
  chainDate: null,           // date string for chain reset
  momentum: 1.0,             // Discipline multiplier (1.0 baseline, max 1.5)
  stillness: 0,              // stat: fed by awareness sessions
  focus: 0,                  // stat: fed by concentration sessions (updated separately)
  depth: 1,                  // unified depth level
  // ── Streak v2 (freezes + calendar) ──
  streakFreezes: 0,          // available freezes (0-3)
  streakFreezesEverEarned: 0, // lifetime count (for "earned N freezes" toast)
  freezesUsed: 0,            // lifetime freezes consumed
  practicedDates: [],        // array of 'YYYY-MM-DD' strings
  frozenDates: [],           // days a freeze covered (keep the chain unbroken)
  rekindleMonths: [],        // 'YYYY-MM' months whose one rekindle was used
  handSessions: [],          // practice logged by hand (hand-log-client.js); never read by rewards
  handRemoved: [],           // dates of deleted hand logs, so a stale copy can't restore them
  handRefundDays: [],        // days whose freeze a hand log gave back
  dayMarks: [],              // days that stopped (x) or resumed (o) counting; see markPracticed
  brokenRun: null,           // milestone run a break reset, in case a hand log shows it never broke
  lastFreezeSpend: null,     // {dates} a freeze last covered, refundable by a hand log
  rekindle: null,            // pending same-day offer to relight a just-broken streak
  streakCalendarStartDate: null, // earliest reachable month in the streak calendar
  streakStartDate: null,     // 'YYYY-MM-DD' of current streak's day 1
  streakCommit: 7,           // current absolute commitment milestone (7–180)
  streakGoalBaseDays: 0,     // retired additive baseline; retained as zero for old synced saves
  streakMilestoneRunKey: null, // streakStartDate whose milestone rewards are tracked below
  streakMilestonesAwarded: [], // absolute milestone days already rewarded in this streak
  streakMilestonesAbsoluteV1: false,
  endedStreakInfo: null,     // {days, date} stashed when streak ends, cleared after modal shown
  streakEndedPromptShown: false,
  frozenStreakInfo: null,    // {missed, freezes} stashed when a freeze saves the streak, cleared after modal shown
  frozenPromptShown: false,
  lastFrozenPromptKey: null, // durable event identity: one animation per set of frozen calendar days
};

function normalizeLevel(value) {
  var level = Number(value);
  if (!Number.isFinite(level)) return 1;
  return Math.min(777, Math.max(1, Math.floor(level)));
}

function loadState() {
  try {
    const s = localStorage.getItem('presence_v3');
    var loaded = s ? { ...DEFAULT_STATE, ...JSON.parse(s) } : { ...DEFAULT_STATE };
    loaded.level = normalizeLevel(loaded.level);
    return loaded;
  } catch { return { ...DEFAULT_STATE }; }
}

function saveState() {
  // Guard: never overwrite real data with a default/empty state
  // If we have 0 XP and 0 sessions but cloud might have data, skip save until pull confirms
  if (state.xp === 0 && state.totalSessions === 0 && window._syncPullPending) return;
  localStorage.setItem('presence_v3', JSON.stringify(state));
}

let state = loadState();

// ═══════════════════════════════════════
// IDLE GAME ENGINE
// ═══════════════════════════════════════

// Depth = floor(sqrt(totalClarity / 100))
// Depth 10 ≈ 10,000 XP (~167 hrs), Depth 30 ≈ 90,000 XP
function calcDepth(xp) {
  return Math.max(1, Math.floor(Math.sqrt(Math.max(0, xp) / 100)));
}

// Residue: accumulates at 2% of last session's clarity per hour, cap 50%
// Decays (lost) if not collected within 36 hours
function calcResidueAccrued() {
  if (!state.residueGeneratedAt || !state.lastSessionClarity) return 0;
  var elapsed = (Date.now() - state.residueGeneratedAt) / 3600000; // hours
  if (elapsed > 36) return 0; // expired
  var cap = Math.floor(state.lastSessionClarity * 0.5);
  return Math.min(cap, Math.floor(state.lastSessionClarity * 0.02 * elapsed));
}

// Chain bonus: +20% first chain, +35% second+
function chainMultiplier() {
  var today = new Date().toDateString();
  var chains = (state.chainDate === today) ? state.chainSessionsToday : 0;
  if (chains <= 0) return 1.0;
  if (chains === 1) return 1.20;
  return 1.35;
}

// Momentum: streak-based multiplier, decays 0.1/missed day, floors at 0.7
function calcMomentum(streak) {
  return Math.min(1.5, Math.max(0.7, 1.0 + streak * 0.05));
}

// ── Shared helpers ────────────────────────────────────────────────────────
// Consume pending XP into level-ups. Both XP curves share the same loop —
// pass the matching cumulative-XP and next-level-cost functions
// (awareness: sumXpToLevel/xpForLevel · concentration: concSumXpToLevel/
// concXpForLevel). Returns true if at least one level was gained.
function awardLevelUps(st, sumFn, forFn) {
  var prev = st.level;
  while (st.level < 777) {
    if (st.xp - sumFn(st.level) >= forFn(st.level)) { st.level++; } else { break; }
  }
  return st.level > prev;
}

// Escape user-supplied text for safe insertion into innerHTML strings.
function escHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Prepend an entry to a history array and truncate in place to the cap.
function pushHistory(arr, entry, cap) {
  arr.unshift(entry);
  var max = cap || 100;
  if (arr.length > max) arr.length = max;
}

function capturePracticeReviewPlan() {
  if (!window.PresencePracticeReview || typeof buildGuideRegimentItems !== 'function') return;
  try { PresencePracticeReview.capturePlan(localStorage, new Date(), buildGuideRegimentItems()); } catch(e) {}
}

function recordPracticeReviewEntry(kind, entry) {
  if (!window.PresencePracticeReview || !entry) return;
  try {
    PresencePracticeReview.record(localStorage, kind, entry);
    capturePracticeReviewPlan();
  } catch(e) {}
}

// ── Shared exercise-completion pipeline ─────────────────────────────────────
// Every exercise ends the same way: record the session in concState.history,
// persist, sync, count the practice (streak + daily quests), then award Omnia
// akasha/body progress. Keeping this in ONE place means a completion-time
// feature is a single edit here — not a hand-threaded change across eight
// sites (which is exactly how pore breathing and multi-sense once missed
// quest counting).
// opts:
//   entry        history entry object (required)
//   exId         Omnia exercise id ('clock', 'visual', …); omit to skip award
//   omniaSeconds seconds/XP figure passed to awardOmniaForExercise
//   reachedRec   optional early-end flag (see awardOmniaForExercise)
//   skipOmnia    record + count only, no Omnia award (capped clock, multi-sense)
// Returns the akasha gained by the award (0 when skipped), for the legend.
function recordExerciseCompletion(opts) {
  if (typeof completionFlowBegin === 'function') completionFlowBegin();
  // Compare with past sessions before this one joins the history.
  if (typeof pbOnCompletion === 'function') pbOnCompletion(opts.entry);
  pushHistory(concState.history, opts.entry, 100);
  recordPracticeReviewEntry('concentration', opts.entry);
  var _pe = opts.entry || {};
  window._pendingPower = typeof omniaPracticePower === 'function'
    ? omniaPracticePower(Math.max(_pe.durationSec || 0, _pe.sessionDurationSec || 0, _pe.seconds || 0)) : null;
  if (typeof vigilOnSessionComplete === 'function') {
    var _e = opts.entry || {};
    vigilOnSessionComplete(Math.max(_e.durationSec || 0, _e.sessionDurationSec || 0, _e.seconds || 0, opts.omniaSeconds || 0));
  }
  saveConcState();
  if (syncEnabled && authToken) syncPushData();
  touchPracticeStreak();
  // Reset per-completion bonus so a bonus from an earlier session (e.g. a
  // multi-sense drill that ends with a toast, not the full result screen)
  // can never leak into a later session's banner.
  window._pendingCompletionBonus = null;
  var hasOmnia = (typeof omniaState !== 'undefined' && omniaState);
  var pre = hasOmnia ? omniaState.akasha : 0;
  if (opts.exId && !opts.skipOmnia) {
    awardOmniaForExercise(opts.exId, opts.omniaSeconds, opts.reachedRec);
  }
  // The session's OWN reward stops here. Anything credited past this point is a
  // one-time bonus — newly-earned Achievements, a Gift Path milestone — which
  // must be surfaced separately, so a milestone session doesn't read as if the
  // exercise itself paid thousands of Akasha (which confused players).
  var afterExercise = hasOmnia ? omniaState.akasha : 0;
  var exerciseGain = Math.round(afterExercise - pre);
  window._lastAchievementBatch = null;
  if (typeof achOnCompletion === 'function') achOnCompletion(opts);
  var achBatch = window._lastAchievementBatch || null;
  var afterAch = hasOmnia ? omniaState.akasha : 0;
  var achGain = Math.round(afterAch - afterExercise);
  if (typeof evaluateGiftPath === 'function') { evaluateGiftPath(); updateGiftPathButton(); }
  var giftGain = hasOmnia ? Math.round(omniaState.akasha - afterAch) : 0;
  if (achGain > 0 || giftGain > 0) {
    window._pendingCompletionBonus = {
      ach: achGain, gift: giftGain,
      achName: achBatch && achBatch.name, achCount: achBatch && achBatch.count
    };
  }
  // Return the session's own reward only — the bonus rides in _pendingCompletionBonus.
  return exerciseGain;
}

function touchPracticeStreak() {
  rekindleOnSession();
  if (typeof intentionOnSession === 'function') intentionOnSession();
  var today = new Date().toDateString();
  var todayISO = presenceDayKey();
  if (state.lastSessionDate !== today) {
    var prevStreak = state.streak || 0;
    // Record today's practice first, then derive the streak from the calendar so
    // the number can never drift from what the user sees.
    if (!state.practicedDates) state.practicedDates = [];
    if (state.practicedDates.indexOf(todayISO) === -1) {
      markPracticed(todayISO);
      if (state.practicedDates.length > 365) state.practicedDates = state.practicedDates.slice(-365);
    }
    if (!state.streakCalendarStartDate || todayISO < state.streakCalendarStartDate) {
      state.streakCalendarStartDate = todayISO;
    }
    state.lastSessionDate = today;
    syncStreakFromCalendar();
    // Freeze gifts, keyed off the calendar-derived streak:
    if (state.streak === 1) {
      // Fresh streak — top up to 3 freezes and begin a new absolute milestone run.
      state.streakGoalBaseDays = 0;
      state.streakMilestoneRunKey = state.streakStartDate || todayISO;
      state.streakMilestonesAwarded = [];
      state.streakMilestonesAbsoluteV1 = true;
      var fGift = Math.min(3, 3 - (state.streakFreezes || 0));
      if (fGift > 0) {
        state.streakFreezes = (state.streakFreezes || 0) + fGift;
        state.streakFreezesEverEarned = (state.streakFreezesEverEarned || 0) + fGift;
      }
    } else if (state.streak === prevStreak + 1 && state.streak % 7 === 0 && (state.streakFreezes || 0) < 3) {
      // Reached another clean week of practice — +1 freeze (capped at 3).
      state.streakFreezes = Math.min(3, (state.streakFreezes || 0) + 1);
      state.streakFreezesEverEarned = (state.streakFreezesEverEarned || 0) + 1;
    }
    // Absolute milestones reward the live streak, independently of which future
    // target the player selected. Choosing 45 days therefore still pays 7, 14,
    // and 30 on the way, and the first ladder finishes on day 45—not day 96.
    var reachedMilestones = streakUnawardedMilestones(state.streak, state.streakMilestonesAwarded);
    if (reachedMilestones.length) {
      var milestoneXp = 0;
      var milestoneAkasha = 0;
      var milestoneDays = 0;
      var milestoneLeveled = false;
      reachedMilestones.forEach(function(commitDef) {
        var reward = streakMilestoneReward(commitDef);
        milestoneDays = commitDef.days;
        milestoneXp += reward.xp;
        milestoneAkasha += reward.akasha;
        state.xp += reward.xp;
        if (!Array.isArray(state.streakMilestonesAwarded)) state.streakMilestonesAwarded = [];
        state.streakMilestonesAwarded.push(commitDef.days);
        if (typeof omniaState !== 'undefined' && omniaState) {
          omniaCreditAkasha(reward.akasha, 'streak-milestone', {
            days:commitDef.days,
            step:reward.step,
            prestige:reward.prestige,
            run:state.streakMilestoneRunKey || state.streakStartDate || 'legacy'
          });
        }
      });
      milestoneLeveled = awardLevelUps(state, sumXpToLevel, xpForLevel);
      if (typeof saveOmniaState === 'function') saveOmniaState();
      // Queue one combined notification so a restored/frozen calendar that
      // crosses more than one threshold never stacks several completion cards.
      window._pendingStreakBonus = {
        days:milestoneDays,
        xp:milestoneXp,
        akasha:milestoneAkasha,
        leveled:milestoneLeveled,
        level:state.level
      };
    }
    saveState();
    if (syncEnabled && authToken) syncPushData();
    var el = document.getElementById('streakCount');
    if (el) el.textContent = state.streak;
    // Show streak celebration if not in tutorial. NOTE: this checked the key
    // 'presence_tutorialVisited', which nothing ever sets (the tutorial writes
    // 'presence_visited') — so the celebration never fired for anyone.
    if (!window._tutorialFirstClock && localStorage.getItem('presence_visited')) {
      if (typeof completionFlowQueue === 'function') {
        completionFlowQueue('streak-celebration', 10, function(done) {
          if (typeof showStreakCelebration === 'function') showStreakCelebration(done);
          else done();
        });
      } else {
        setTimeout(function() {
          if (typeof showStreakCelebration === 'function') showStreakCelebration();
        }, 1400);
      }
    }
  }
  if (typeof pathQuestRecordCompletion === 'function') pathQuestRecordCompletion();
}

// Record a practiced day. If deleting a hand log had taken the day off the
// calendar, practice puts it back, and says so to other devices.
function markPracticed(dayKey) {
  state.practicedDates.push(dayKey);
  if (dayMarkLast(dayKey).slice(-1) === 'x') dayMarkAdd(dayKey, 'o');
}

function dayMarkLast(dayKey) {
  return (state.dayMarks || []).filter(function(m) { return m.indexOf(dayKey) === 0; }).sort().pop() || '';
}

function dayMarkAdd(dayKey, kind) {
  var n = (parseInt(dayMarkLast(dayKey).slice(11), 10) || 0) + 1;
  state.dayMarks = (state.dayMarks || []).concat(dayKey + '#' + String(n).padStart(3, '0') + kind);
}

function backfillPracticedDates() {
  if (!state.practicedDates) state.practicedDates = [];
  var seen = {};
  state.practicedDates.forEach(function(d) { seen[d] = true; });
  var added = false;
  function add(dateLike) {
    if (!dateLike) return;
    var iso;
    try { iso = presenceDayKey(dateLike); } catch(e) { return; }
    if (!iso || seen[iso]) return;
    seen[iso] = true;
    markPracticed(iso);
    added = true;
  }
  (state.history || []).forEach(function(h) { add(h.date); });
  if (typeof concState !== 'undefined' && concState && concState.history) {
    concState.history.forEach(function(h) { add(h.date); });
  }
  if (state.lastSessionDate) {
    try { add(state.lastSessionDate); } catch(e) {}
  }
  if (added) {
    state.practicedDates.sort();
    if (state.practicedDates.length > 365) state.practicedDates = state.practicedDates.slice(-365);
    saveState();
  }
}

// Earlier builds grouped timestamped sessions by their UTC date. Reconcile the
// recent keys against the actual local dates represented by those timestamps;
// untouched older keys remain intact because capped history cannot reconstruct
// them safely.
function migratePracticedDatesToLocal() {
  if (state.practicedDatesLocalV1) return;
  state.practicedDatesLocalV1 = true;
  var replacements = {};
  function mapEntry(entry) {
    if (!entry || !entry.date || typeof entry.date !== 'string' || entry.date.indexOf('T') === -1) return;
    var legacy = entry.date.slice(0, 10);
    var local = presenceDayKey(entry.date);
    if (!local || local === legacy) return;
    replacements[legacy] = replacements[legacy] || {};
    replacements[legacy][local] = true;
  }
  (state.history || []).forEach(mapEntry);
  if (typeof concState !== 'undefined' && concState && concState.history) concState.history.forEach(mapEntry);
  var migrated = {};
  (state.practicedDates || []).forEach(function(key) {
    var mapped = replacements[key];
    if (mapped) Object.keys(mapped).forEach(function(local) { migrated[local] = true; });
    else if (key) migrated[key] = true;
  });
  state.practicedDates = Object.keys(migrated).sort().slice(-365);
  saveState();
}

// Shared vigil between two practice calendars: consecutive days, ending today
// or yesterday, on which BOTH practiced. Today is a grace day — a pending
// partner doesn't break the run until the day is over.
function calcSharedStreak(mine, theirs, todayISO) {
  var mineSet = {}; (mine || []).forEach(function(d) { mineSet[d] = true; });
  var theirSet = {}; (theirs || []).forEach(function(d) { theirSet[d] = true; });
  var day = todayISO || presenceDayKey();
  var todayMine = !!mineSet[day];
  var todayTheirs = !!theirSet[day];
  var bothToday = todayMine && todayTheirs;
  var cursor = day;
  // If the pair hasn't both practiced today, the still-alive run ends yesterday.
  if (!bothToday) {
    cursor = presenceAddDays(cursor, -1);
  }
  var streak = 0;
  while (mineSet[cursor] && theirSet[cursor]) {
    streak++;
    cursor = presenceAddDays(cursor, -1);
  }
  return { streak: streak, todayMine: todayMine, todayTheirs: todayTheirs, bothToday: bothToday };
}

// ── Calendar-derived streak ──────────────────────────────────────────────
// The streak NUMBER is always recomputed from the practiced-days calendar (plus
// any days a freeze covered) so it can never drift away from what the user sees
// on the calendar. A day counts toward the streak if it was practiced or frozen.
function _streakISO(d) { return presenceDayKey(d); }

var STREAK_FREEZE_CAP = 3;

// Return only genuinely uncovered calendar days between the last practice and
// today. Reopening the app must not spend another freeze for a date already
// present in frozenDates; one freeze permanently covers one missed day.
function streakUncoveredMissedDates(last, today) {
  var practiced = {}; (state.practicedDates || []).forEach(function(d) { practiced[d] = true; });
  var frozen = {}; (state.frozenDates || []).forEach(function(d) { frozen[d] = true; });
  var dates = [];
  var cursor = new Date(last);
  cursor.setHours(0, 0, 0, 0);
  cursor.setDate(cursor.getDate() + 1);
  while (cursor < today) {
    var key = _streakISO(cursor);
    if (!practiced[key] && !frozen[key]) dates.push(key);
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}

// Pure: walk backwards from today (or yesterday, since the streak is still alive
// until midnight) over consecutive practiced-or-frozen days. A frozen day is one
// a freeze covered, so it keeps the chain unbroken and counts toward the span.
// Returns the run length and its first day. Stops at the first uncovered miss.
function computeStreakRun() {
  var practiced = {}; (state.practicedDates || []).forEach(function(d) { practiced[d] = true; });
  var frozen = {}; (state.frozenDates || []).forEach(function(d) { frozen[d] = true; });
  function has(key) { return practiced[key] || frozen[key]; }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var cursor = new Date(today);
  if (!has(_streakISO(today))) cursor.setDate(cursor.getDate() - 1);
  var count = 0;
  var start = null;
  while (has(_streakISO(cursor))) {
    count++;
    start = _streakISO(cursor);
    cursor.setDate(cursor.getDate() - 1);
  }
  return { count: count, start: start };
}

// One-time repair for streaks created before the calendar-derived model: their
// missed days were never recorded as frozen, so the run would break at the first
// old gap. Seed frozenDates for already-passed ISOLATED single-day gaps in the
// trailing run (the kind a freeze covers), up to the freeze cap, so the streak
// number reflects the user's real, near-continuous practice. Runs exactly once.
function reconcileLegacyStreak() {
  if (state.streakReconciledV2) return;
  state.streakReconciledV2 = true;
  if (!state.frozenDates) state.frozenDates = [];
  var practiced = {}; (state.practicedDates || []).forEach(function(d) { practiced[d] = true; });
  var frozen = {}; state.frozenDates.forEach(function(d) { frozen[d] = true; });
  function has(key) { return practiced[key] || frozen[key]; }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var cursor = new Date(today);
  if (!has(_streakISO(today))) cursor.setDate(cursor.getDate() - 1);
  var bridgesLeft = STREAK_FREEZE_CAP;
  while (true) {
    var key = _streakISO(cursor);
    if (has(key)) { cursor.setDate(cursor.getDate() - 1); continue; }
    // Uncovered miss. Forgive it only if it's isolated (day before was practiced)
    // and we still have legacy bridges left; otherwise the chain genuinely ends.
    var prev = new Date(cursor); prev.setDate(prev.getDate() - 1);
    if (has(_streakISO(prev)) && bridgesLeft > 0) {
      bridgesLeft--;
      frozen[key] = true;
      if (state.frozenDates.indexOf(key) === -1) state.frozenDates.push(key);
      cursor.setDate(cursor.getDate() - 1);
      continue;
    }
    break;
  }
  saveState();
}

// Convert additive goals to absolute day-from-start milestones. Existing runs
// are marked through their current day without paying retroactive rewards; all
// future thresholds use the new reward list and each new streak starts clean.
function migrateAbsoluteStreakMilestones() {
  if (state.streakMilestonesAbsoluteV1) return;
  state.streakMilestonesAbsoluteV1 = true;
  state.streakGoalBaseDays = 0;
  state.streakMilestoneRunKey = state.streakStartDate || null;
  state.streakMilestonesAwarded = STREAK_COMMITS.filter(function(c) {
    return c.days <= (state.streak || 0);
  }).map(function(c) { return c.days; });
  saveState();
}

// Recompute state.streak from the calendar. Returns the previous value so
// callers can detect a break (prev > 0, now 0) or growth.
function syncStreakFromCalendar() {
  var run = computeStreakRun();
  var prev = state.streak || 0;
  state.streak = run.count;
  state.streakStartDate = run.count > 0 ? run.start : null;
  var el = document.getElementById('streakCount');
  if (el) el.textContent = state.streak;
  return prev;
}

// ── Rekindle ──────────────────────────────────────────────────────────────
// Losing a long streak is where most people give up on a practice. When a
// streak of REKINDLE_MIN_DAYS+ breaks over at most REKINDLE_MAX_MISSED days,
// the player may relight it by completing REKINDLE_SESSIONS sessions on the
// day they return — once per calendar month. The missed days are then covered
// exactly as a freeze covers them (frozenDates), so the calendar-derived
// streak needs no special case, and the milestone run is restored so a
// break-and-rekindle can never pay the same milestones twice.
var REKINDLE_MIN_DAYS = 3;
var REKINDLE_MAX_MISSED = 2;
var REKINDLE_SESSIONS = 2;

function rekindleMonthKey(dayKey) { return String(dayKey || '').slice(0, 7); }

// Pure: the offer to stash when a streak breaks, or null when none is due.
function rekindleOffer(prevStreak, missedDates, todayKey, freezesKept) {
  if ((prevStreak || 0) < REKINDLE_MIN_DAYS) return null;
  if (!missedDates || !missedDates.length || missedDates.length > REKINDLE_MAX_MISSED) return null;
  if ((state.rekindleMonths || []).indexOf(rekindleMonthKey(todayKey)) !== -1) return null;
  return {
    day: todayKey,
    dates: missedDates.slice(),
    prevDays: prevStreak,
    need: REKINDLE_SESSIONS,
    done: 0,
    freezes: freezesKept || 0,
    runKey: state.streakMilestoneRunKey || null,
    awarded: Array.isArray(state.streakMilestonesAwarded) ? state.streakMilestonesAwarded.slice() : [],
    goalBase: state.streakGoalBaseDays || 0
  };
}

function rekindleOnSession() {
  window._pendingRekindle = null;
  var r = state.rekindle;
  if (!r) return;
  var todayKey = presenceDayKey();
  if (r.day !== todayKey) { state.rekindle = null; return; }
  r.done = (r.done || 0) + 1;
  if (r.done < r.need) {
    window._pendingRekindle = { done: r.done, need: r.need, prevDays: r.prevDays };
    saveState();
    return;
  }
  if (!state.frozenDates) state.frozenDates = [];
  r.dates.forEach(function(key) {
    if (state.frozenDates.indexOf(key) === -1) state.frozenDates.push(key);
  });
  if (!state.rekindleMonths) state.rekindleMonths = [];
  state.rekindleMonths.push(rekindleMonthKey(todayKey));
  // Undo what the break and the fresh day-one session reset.
  state.streakMilestoneRunKey = r.runKey;
  state.streakMilestonesAwarded = r.awarded;
  state.streakGoalBaseDays = r.goalBase;
  state.streakFreezes = r.freezes;
  state.endedStreakInfo = null;
  state.rekindle = null;
  state.brokenRun = null;
  syncStreakFromCalendar();
  window._pendingRekindle = { rekindled: true, days: state.streak, prevDays: r.prevDays };
  saveState();
}

function checkStreakStatus() {
  backfillPracticedDates();
  migratePracticedDatesToLocal();
  reconcileLegacyStreak();
  // A rekindle must be finished on the day it was offered.
  if (state.rekindle && state.rekindle.day !== presenceDayKey()) { state.rekindle = null; saveState(); }
  if (!state.lastSessionDate) { syncStreakFromCalendar(); return; }
  var today = new Date(); today.setHours(0,0,0,0);
  var last = new Date(state.lastSessionDate); last.setHours(0,0,0,0);
  var diffDays = Math.round((today - last) / 86400000);
  var prevStreak = state.streak || 0;
  var missedDates = diffDays > 1 ? streakUncoveredMissedDates(last, today) : [];
  if (diffDays > 1 && prevStreak > 0 && missedDates.length > 0) {
    var missed = missedDates.length;
    var available = state.streakFreezes || 0;
    if (missed <= available) {
      // Freezes can fully bridge the gap — spend exactly one per missed day and
      // record those days as frozen so the calendar-derived streak stays intact.
      missedDates.forEach(function(key) {
        if (!state.frozenDates) state.frozenDates = [];
        if (state.frozenDates.indexOf(key) === -1) state.frozenDates.push(key);
      });
      state.streakFreezes = available - missed;
      state.freezesUsed = (state.freezesUsed || 0) + missed;
      state.endedStreakInfo = null;
      // Stash the save so the overlay can name the real streak number, which is
      // only recomputed from the calendar further down. Mirrors endedStreakInfo:
      // the "shown" flag is set inside the overlay itself, so a reload before it
      // renders gets another chance rather than losing the moment silently.
      state.frozenStreakInfo = {
        missed: missed,
        freezes: state.streakFreezes,
        dates: missedDates.slice(),
        eventKey: 'freeze:' + missedDates.join('|')
      };
      state.frozenPromptShown = false;
      state.lastFreezeSpend = { dates: missedDates.slice() };
    } else {
      // Not enough freezes to save the streak — break it, but DON'T waste the
      // freezes you did have (they carry into the next streak). Stash the miss/
      // freeze numbers so the Streak Ended popup can explain why it broke.
      state.endedStreakInfo = { days: prevStreak, date: state.lastSessionDate, missed: missed, freezes: available };
      state.streakEndedPromptShown = false;
      // Captured before the milestone run is reset below, so a rekindle can
      // restore it instead of paying the same milestones a second time.
      state.rekindle = rekindleOffer(prevStreak, missedDates, presenceDayKey(), available);
      state.brokenRun = {
        dates: missedDates.slice(),
        freezes: available,
        runKey: state.streakMilestoneRunKey || null,
        awarded: (state.streakMilestonesAwarded || []).slice(),
        goalBase: state.streakGoalBaseDays || 0
      };
      state.streakGoalBaseDays = 0;
      state.streakMilestoneRunKey = null;
      state.streakMilestonesAwarded = [];
    }
    saveState();
  } else if (diffDays > 1 && prevStreak > 0 && missedDates.length === 0
      && state.endedStreakInfo) {
    // Repair the bad state produced by older builds: if every missed calendar
    // day is already practiced or frozen, the streak never ended.
    state.endedStreakInfo = null;
    state.streakEndedPromptShown = false;
    saveState();
  }
  // The streak number always reflects the calendar (never a stale counter).
  syncStreakFromCalendar();
  if (typeof migrateAbsoluteStreakMilestones === 'function') migrateAbsoluteStreakMilestones();
  saveState();
  // Surface a pending "Streak Ended" popup — even if the streak is already 0
  // (e.g. the app reloaded before the prompt could render last time). The
  // "shown" flag is only set once the overlay actually appears, inside
  // showStreakEndedPrompt, so a missed render gets another chance.
  if (state.endedStreakInfo && !state.streakEndedPromptShown) {
    setTimeout(showStreakEndedPrompt, 1600);
  }
  // Same deferred surface for a streak a freeze just rescued.
  if (state.frozenStreakInfo && !state.frozenPromptShown
    && typeof showStreakFrozenPrompt === 'function') {
    setTimeout(showStreakFrozenPrompt, 1400);
  }
}

// Re-check whenever the app is resumed from the background (the standalone
// PWA isn't reloaded on reopen, so the load-time check alone left a stale
// streak count — and a delayed "Streak Ended" prompt — until the next launch).
document.addEventListener('visibilitychange', function() {
  if (document.visibilityState === 'visible' && typeof state !== 'undefined') {
    try { checkStreakStatus(); } catch(e) {}
  }
});

// Collect pending residue into XP
function collectResidue() {
  var pending = calcResidueAccrued();
  if (pending <= 0) return 0;
  state.xp += pending;
  state.residue = 0;
  state.residueGeneratedAt = null;
  state.depth = calcDepth(state.xp);
  var didLevelUp = awardLevelUps(state, sumXpToLevel, xpForLevel);
  saveState();
  if (syncEnabled && authToken) syncPushData();
  if (didLevelUp) setTimeout(function() { showLevelUp(state.level); }, 600);
  return pending;
}

// Called at session end — awards XP with all multipliers applied
function awardSessionClarity(rawMinutes) {
  var today = new Date().toDateString();
  // Chain tracking
  if (state.chainDate !== today) {
    state.chainSessionsToday = 0;
    state.chainDate = today;
  }
  var chainMult = chainMultiplier();
  var momentumMult = calcMomentum(state.streak);
  var finalXP = Math.round(rawMinutes * chainMult * momentumMult);
  state.xp += finalXP;
  state.chainSessionsToday++;
  state.lastSessionClarity = finalXP;
  state.residueGeneratedAt = Date.now();
  state.residue = 0; // resets; new residue starts accruing now
  state.momentum = momentumMult;
  state.stillness = (state.stillness || 0) + rawMinutes * 0.1;
  state.depth = calcDepth(state.xp);
  return { finalXP, chainMult, momentumMult };
}

// NBA (Next Best Action) string
function getNextBestAction() {
  var residue = calcResidueAccrued();
  var today = new Date().toDateString();
  var chainsToday = (state.chainDate === today) ? state.chainSessionsToday : 0;

  if (residue > 0) {
    return '<span>' + residue + ' XP</span> waiting — tap the ring to collect';
  }
  if (state.streak >= 3) {
    var nextDepth = state.depth + 1;
    var clarityNeeded = nextDepth * nextDepth * 100;
    var remaining = Math.max(0, clarityNeeded - state.xp);
    if (remaining < state.xp * 0.3) {
      return '<span>' + remaining + ' XP</span> from Depth ' + nextDepth;
    }
  }
  if (state.streak === 0 && state.totalSessions > 0) {
    return 'Return today to restore your <span>momentum</span>';
  }
  return '';
}

// ── Startup migration: recalculate level from raw XP ──────────────────────
// Runs whenever XP and level are out of sync (e.g. after leveling system change)
(function migrateLevel() {
  if (!state.xp) return;
  var correct = 1;
  while (correct < 777 && state.xp >= sumXpToLevel(correct + 1)) {
    correct++;
  }
  if (correct !== state.level) {
    console.log('[Presence] Level migrated: ' + state.level + ' → ' + correct + ' (xp=' + state.xp + ')');
    state.level = correct;
    saveState();
  }
})();

// ── Startup: decay momentum for missed days, sync depth ──────────────────
(function initIdleState() {
  // Decay momentum for days missed since last session
  if (state.lastSessionDate) {
    // Calendar days, not elapsed 24-hour blocks. Comparing raw timestamps made
    // this depend on the hour of day: a session at 23:00 Monday followed by an
    // app open at 01:00 Wednesday is 26 hours, so it scored nought days missed
    // when Tuesday plainly was. Normalising both ends to midnight and rounding
    // also absorbs the 23- and 25-hour days either side of a daylight-saving
    // change — the same shape checkStreakStatus already uses.
    var last = new Date(state.lastSessionDate); last.setHours(0, 0, 0, 0);
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var daysMissed = Math.round((now - last) / 86400000) - 1;
    if (daysMissed > 0) {
      state.momentum = Math.max(0.7, (state.momentum || 1.0) - 0.1 * daysMissed);
    }
  }
  // Sync depth from current XP
  state.depth = calcDepth(state.xp);
  saveState();
})();

// Derived session params — base from level, fine-tuned by offsets
function currentParams() {
  var base = getSessionParams(state.level);
  var offset = state.intervalOffset || 0;
  var adjustedInterval = Math.min(600, Math.max(30, base.intervalSec + offset));
  var dur = state.durationOverride != null ? state.durationOverride : base.durationMin;
  return { durationMin: Math.max(5, Math.min(480, dur)), intervalSec: adjustedInterval };
}

// ═══════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════

function fmt(sec) {
  if (sec >= 3600) {
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return h + ':' + String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
  }
  const m = Math.floor(sec / 60), s = sec % 60;
  return String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
}

function fmtDuration(min) {
  if (min >= 60) {
    const h = Math.floor(min / 60), m = min % 60;
    return m ? h + 'h ' + m + 'm' : h + 'h';
  }
  return min + 'm';
}

function fmtInterval(sec) {
  if (sec < 60) return sec + 's';
  const m = Math.floor(sec / 60), s = sec % 60;
  return s ? m + 'm ' + s + 's' : m + 'm';
}

function showToast(msg, dur, variant) {
  dur = dur || 2400;
  const t = document.getElementById('toast');
  t.textContent = msg;
  // Reward toasts glow gold automatically; explicit variant overrides.
  var v = variant || (/\+\d[\d,]*\s*(XP|xp|akasha|Akasha|◆)/.test(msg) ? 'gold' : '');
  t.className = 'toast show' + (v ? ' toast--' + v : '');
  setTimeout(function() { t.classList.remove('show'); }, dur);
}
function clearStaleInteractionLocks() {
  var cap = document.getElementById('tutDrawerCapture');
  var tut = document.getElementById('tutOverlay');
  var float = document.getElementById('tutDrawerFloat');
  var drawer = document.getElementById('drawerOverlay');
  document.body.classList.remove('tut-live');
  if (cap) cap.classList.remove('tut-cap-on');
  if (tut) { tut.style.display = 'none'; tut.style.opacity = '0'; tut.style.pointerEvents = 'none'; }
  if (float) float.classList.remove('tut-float-on');
  if (drawer) drawer.classList.remove('show');
}
function suppressTutorialForExerciseEntry() {
  // Only mark the tutorial complete when it is NOT currently running.
  // During the tutorial's own clock-launch sequence __tutInProgress is true,
  // so we skip setting the flag here — VISITED is set only when end() fires.
  if (!window.__tutInProgress) {
    try { localStorage.setItem('presence_visited', '1'); } catch(e) {}
  }
  window.__tutBoot = null;
  clearStaleInteractionLocks();
}
// Auto-reopen the drawer when backing out of a menu opened from it. (The
// reported "lag"/"not loading" was actually a leftover drawerAbout handler
// throwing and unbinding later drawer handlers — not this feature.)
var DRAWER_REOPEN_ON_BACK = true;
// ── Concentration "quiet hours" ────────────────────────────────────────────
// Suppress Practice Reminder notifications (the optional "time to train"
// nudge, in-app toast and push alike) from popping while the player is
// genuinely mid-exercise in a Concentration session — Clock, Visualization,
// Auditory, Thought Control, Asana, Senses. These are deep-focus sessions;
// a notification banner breaks concentration. Awareness's own periodic
// check-in pushes are untouched — that feature depends on firing during a
// live Awareness session, which is a different screen (sessionScreen) and
// deliberately excluded here, as is Prayer (prayerSessionScreen).
//
// The flag is written to IndexedDB, not localStorage: the service worker
// decides whether to show an incoming push, and it runs in a separate
// context that cannot read localStorage — only IndexedDB is shared between
// a page and its service worker.
var CONC_ONLY_SESSION_SCREENS = { concSessionScreen:1, visSessionScreen:1, audSessionScreen:1, tcSessionScreen:1, asanaSessionScreen:1, senseSessionScreen:1 };
var PRESENCE_SESSION_FLAG_DB = 'presence_session_flags';
var PRESENCE_SESSION_FLAG_STORE = 'flags';
var PRESENCE_SESSION_FLAG_KEY = 'inConcentrationSession';
// Safety ceiling: a crash or force-quit mid-session must not wedge Practice
// Reminders silent forever. No Concentration exercise runs anywhere near
// this long, so anything still "active" past it is a stale flag, not a
// real session.
var PRESENCE_SESSION_FLAG_TTL_MS = 60 * 60 * 1000;
function _presenceSessionFlagDb() {
  return new Promise(function(resolve, reject) {
    if (!window.indexedDB) { reject(new Error('IndexedDB unavailable')); return; }
    var req = indexedDB.open(PRESENCE_SESSION_FLAG_DB, 1);
    req.onupgradeneeded = function() {
      var db = req.result;
      if (!db.objectStoreNames.contains(PRESENCE_SESSION_FLAG_STORE)) db.createObjectStore(PRESENCE_SESSION_FLAG_STORE);
    };
    req.onsuccess = function() { resolve(req.result); };
    req.onerror = function() { reject(req.error); };
  });
}
// Whether this device's Awareness session is running or was ended, for the
// service worker. If a reminder push arrives after the player ended the
// session — the server never heard the end — the worker reads 'ended' here
// and stops the session from the phone instead of showing another prompt.
// Absent means unknown, and the worker then behaves exactly as before.
var AWARENESS_PUSH_FLAG_KEY = 'awarenessSession';
function setAwarenessPushFlag(state) {
  _presenceSessionFlagDb().then(function(db) {
    var tx = db.transaction(PRESENCE_SESSION_FLAG_STORE, 'readwrite');
    tx.objectStore(PRESENCE_SESSION_FLAG_STORE).put({ state: state, at: Date.now() }, AWARENESS_PUSH_FLAG_KEY);
  }).catch(function() {}); // best-effort — never block a session on this
}

function setConcentrationSessionFlag(active) {
  _presenceSessionFlagDb().then(function(db) {
    var tx = db.transaction(PRESENCE_SESSION_FLAG_STORE, 'readwrite');
    var store = tx.objectStore(PRESENCE_SESSION_FLAG_STORE);
    if (active) store.put({ active: true, expiresAt: Date.now() + PRESENCE_SESSION_FLAG_TTL_MS }, PRESENCE_SESSION_FLAG_KEY);
    else store.delete(PRESENCE_SESSION_FLAG_KEY);
  }).catch(function() {}); // best-effort — never block navigation on this
}

function showScreen(id) {
  // Track entry/exit of a Concentration-only session screen on every
  // navigation — this is the single chokepoint every exercise's start,
  // completion, discard, and back-out path already funnels through.
  var wasInConcSession = !!window._inConcSession;
  var isInConcSession = !!CONC_ONLY_SESSION_SCREENS[id];
  if (isInConcSession !== wasInConcSession) {
    window._inConcSession = isInConcSession;
    setConcentrationSessionFlag(isInConcSession);
  }
  // Preserve the Guide's scroll position when leaving Home for a sub-screen, so
  // the return trip (e.g. hamburger → tab → swipe back) can restore it. The
  // renderHome/openGuide rebuild on return otherwise snaps the panel to the top.
  if (id !== 'homeScreen' && typeof currentMode !== 'undefined' && currentMode === 'guide') {
    var _leavingHome = document.getElementById('homeScreen');
    var _leavingGp = document.getElementById('guidePanel');
    if (_leavingHome && _leavingGp && _leavingHome.style.display !== 'none') {
      window._guideScrollRestore = _leavingGp.scrollTop;
    }
  }
  if (id === 'homeScreen') {
    // Backing out of a menu opened from the hamburger: raise the drawer FIRST,
    // while the menu screen is still up, so the drawer overlay masks the swap
    // to home underneath. Otherwise the bare home screen flashes for a frame
    // before the drawer appears.
    var _reopen = window._returnToDrawer && DRAWER_REOPEN_ON_BACK && typeof openDrawer === 'function';
    window._returnToDrawer = false;
    if (_reopen) openDrawer(true, !!window._preserveDrawerGuideAnimation);
    document.querySelectorAll('.screen').forEach(function(s) {
      s.classList.remove('active');
      s.classList.remove('swipe-back-arrival');
    });
    document.getElementById('homeScreen').style.display = 'flex';
    // Restore the Guide's scroll the instant Home reappears, not on the deferred
    // renderHome (which can lag ~500ms and made the panel visibly sit at the top
    // before snapping back). Force a reflow first so the just-shown panel has its
    // scrollHeight. The interactive-swipe path leaves the saved value for the
    // deferred renderHome to re-apply after its rebuild reset; the direct-back
    // path already ran renderHome while Home was hidden, so nothing else will
    // consume it — clear it here.
    if (typeof currentMode !== 'undefined' && currentMode === 'guide' && window._guideScrollRestore > 0) {
      var _homeGp = document.getElementById('guidePanel');
      if (_homeGp) {
        void _homeGp.offsetHeight;
        _homeGp.scrollTop = window._guideScrollRestore;
        if (!window._interactiveSwipeBackScreenId) window._guideScrollRestore = 0;
      }
    }
  } else {
    var el = document.getElementById(id);
    if (!el) { console.error('[showScreen] No element:', id); return; }
    // A drawer is only a destination when returning all the way to Home. If a
    // nested route (Message → Friend → Profile) is becoming active, guarantee
    // that no stale drawer handoff can remain above it and trap navigation.
    var drawer = document.getElementById('drawerOverlay');
    if (drawer) drawer.classList.remove('show', 'swipe-back-live');
    document.querySelectorAll('.screen').forEach(function(s) {
      s.classList.remove('active');
      s.classList.remove('swipe-back-arrival');
    });
    document.getElementById('homeScreen').style.display = 'none';
    // The interactive controller has already revealed this screen beneath the
    // departing one. Suppress the normal entry fade so it does not blink out
    // and back in at the end of the gesture.
    if (window._interactiveSwipeBackScreenId) el.classList.add('swipe-back-arrival');
    el.classList.add('active');
    // A screen shown right after the drawer closed was opened FROM the drawer.
    if (Date.now() - (window._drawerClosedAt || 0) < 500) window._returnToDrawer = true;
    if (window._omniaQuickDismiss) window._omniaQuickDismiss();
  }
}
window.addEventListener('load', function() {
  if (localStorage.getItem('presence_visited')) clearStaleInteractionLocks();
});
document.addEventListener('DOMContentLoaded', function() {
  clearStaleInteractionLocks();
  setTimeout(clearStaleInteractionLocks, 250);
  setTimeout(clearStaleInteractionLocks, 1000);
  if (typeof checkStreakStatus === 'function') checkStreakStatus();
  if (typeof updateOmniaGiftBtn === 'function') { try { updateOmniaGiftBtn(); } catch(e) {} }
  if (typeof updateGiftPathButton === 'function') { try { updateGiftPathButton(); } catch(e) {} }
  if (typeof checkRemindersOnLoad === 'function') checkRemindersOnLoad();
  // Apply saved entity/palette cosmetics to the guide banner and drawer icon
  // on every page load so Seraph/etc. show immediately without visiting Upgrade.
  if (typeof applyOmniaCosmetics === 'function') applyOmniaCosmetics();
  if (typeof applyOmniaStepVisuals === 'function') { try { applyOmniaStepVisuals(); } catch(e) {} }
  if (typeof applyOmniaMetaMarks === 'function') { try { applyOmniaMetaMarks(); } catch(e) {} }
  // If a body level was earned but never acknowledged (app closed first),
  // surface the acknowledgment screen on next launch.
  setTimeout(function() {
    if (typeof maybeShowBodyLevelAward === 'function') { try { maybeShowBodyLevelAward(); } catch(e) {} }
  }, 2800);
  // Warm eligible Practice Review checkpoints/finals in the background so the
  // screen opens with commentary ready. The policy no-ops below its evidence
  // threshold and for the current, deliberately local-only month.
  setTimeout(prefetchOmniaReport, 3500);
});

function prefetchOmniaReport() {
  try {
    if (typeof prewarmReviewOmnia !== 'function') return;
    // Only bother if there's any practice history to reflect on. The prewarm
    // targets the current week and any missing just-closed week/month finals,
    // and no-ops for cached or ineligible periods.
    var hasData = (state.history && state.history.length) ||
                  (concState.history && concState.history.length);
    if (!hasData) return;
    prewarmReviewOmnia();
  } catch (e) {}
}

function refreshGuidePathLayoutIfReady() {
  if (typeof scheduleGuidePathLayoutRefresh === 'function') {
    scheduleGuidePathLayoutRefresh(false);
  }
}
// A resize only moves the panel's box, so it re-measures rather than rebuilding
// the list — on a phone the collapsing URL bar fires resize all the way through
// a scroll, and rebuilding on each one churned the DOM under the finger.
// Restoring from the back/forward cache is different: the page may have been
// away long enough for the path itself to be stale, so that still rebuilds.
function relayoutGuidePathIfReady() {
  if (typeof scheduleGuidePathRelayout === 'function') scheduleGuidePathRelayout();
  else refreshGuidePathLayoutIfReady();
}
window.addEventListener('pageshow', refreshGuidePathLayoutIfReady);
window.addEventListener('resize', relayoutGuidePathIfReady);
window.addEventListener('orientationchange', relayoutGuidePathIfReady);
function randomPrompt(exclude) { var p; do { p = PROMPTS[Math.floor(Math.random() * PROMPTS.length)]; } while (p === exclude); return p; }

// ═══════════════════════════════════════
// HOME
// ═══════════════════════════════════════

function renderHome() {
  // If a session is active, don't let the user stay on the home screen
  if (sessionStartTime) {
    showScreen('sessionScreen');
    return;
  }
  var params = currentParams();
  var xpNeeded = xpForLevel(state.level);
  var xpThis = state.xp - sumXpToLevel(state.level);
  var prog = Math.min(xpThis / xpNeeded, 1);
  var circ = 2 * Math.PI * 60;
  document.getElementById('levelRingProg').style.strokeDashoffset = circ * (1 - prog);
  document.getElementById('levelNum').textContent = state.level;
  document.getElementById('levelTitle').textContent = getRankTitle(state.level);
  var awBannerGroup = document.getElementById('awBannerGroup');
  var awBannerLevel = document.getElementById('awBannerLevel');
  var awBannerSymbol = document.getElementById('awBannerSymbol');
  if (awBannerGroup) {
    var awBGroup = getSymbolGroup(state.level);
    awBannerGroup.textContent = awBGroup.name;
    awBannerLevel.textContent = state.level;
    awBannerSymbol.innerHTML = renderSymbolSVG(awBGroup.id, 'rgba(180,240,210,.75)', 16);
  }
  if (typeof renderAkashaBoostBadge === 'function') renderAkashaBoostBadge();
  if (typeof updateGuideQuestBadge === 'function') updateGuideQuestBadge();
  var awXPHint = document.getElementById('awXPHint');
  if (awXPHint) {
    if (state.level >= 777) {
      awXPHint.textContent = 'max level reached';
    } else {
      var awToNext = xpNeeded - xpThis;
      awXPHint.textContent = awToNext.toLocaleString() + ' xp to level ' + (state.level + 1);
    }
  }
  // Update home symbol if exists
  var homeSym = document.getElementById('homeSymbol');
  var homeSymFill = document.getElementById('homeSymbolFill');
  if (homeSym) {
    var hGroup = getSymbolGroup(state.level);
    var hColor = getTierColor(state.level);
    var hFill = getSymbolLevelRoman(state.level);
    homeSym.innerHTML = renderSymbolSVG(hGroup.id, hColor, 36);
    if (homeSymFill) homeSymFill.textContent = hFill;
  }
  document.getElementById('streakCount').textContent = state.streak;
  var xpStatEl = document.getElementById('statXP');
  if (xpStatEl) {
    xpStatEl.textContent = state.xp.toLocaleString();
    var totalHours = (state.xp / 60).toFixed(1);
    xpStatEl.title = totalHours + ' hrs practiced · ' + (10000 - parseFloat(totalHours)).toFixed(1) + ' hrs to rank 777';
  }
  var nextDurEl = document.getElementById('nextDuration');
  var nextIntEl = document.getElementById('nextInterval');
  if (nextDurEl) nextDurEl.textContent = fmtDuration(params.durationMin);
  if (nextIntEl) nextIntEl.textContent = fmtInterval(params.intervalSec);
  // Show/hide the active session banner
  var banner = document.getElementById('activeSessionBanner');
  if (banner) banner.style.display = sessionStartTime ? 'flex' : 'none';
  // Reflect any session running on another signed-in device
  refreshRemoteSessionBanner();

  // ── Idle game UI ──
  // Residue glow on ring
  var ringBtn = document.getElementById('awarenessRingBtn');
  var pendingResidue = calcResidueAccrued();
  if (pendingResidue > 0 && ringBtn) {
    ringBtn.classList.add('residue-glow');
    ringBtn.title = 'Collect ' + pendingResidue + ' XP';
  } else if (ringBtn) {
    ringBtn.classList.remove('residue-glow');
    ringBtn.title = 'Tap for rank details';
  }

  // Momentum bar (show if streak >= 3 or depth >= 8)
  var momentumBar = document.getElementById('momentumBar');
  var momentumFill = document.getElementById('momentumFill');
  if (momentumBar && momentumFill) {
    var mom = calcMomentum(state.streak);
    var showMom = state.streak >= 3 || (state.depth || 1) >= 8;
    momentumBar.style.display = showMom ? 'block' : 'none';
    var pct = Math.round(((mom - 0.7) / 0.8) * 100);
    momentumFill.style.width = pct + '%';
    momentumBar.title = 'Momentum ' + mom.toFixed(2) + '× · ' + state.streak + '-day streak';
  }

  // Next Best Action bar
  var nbaBar = document.getElementById('nbaBar');
  if (nbaBar) nbaBar.innerHTML = getNextBestAction();

  if (currentMode === 'guide' && typeof openGuide === 'function') {
    openGuide();
    refreshGuidePanelLayout(true);
    // Restore a scroll position saved when we left Home (see showScreen), so
    // returning to the Guide doesn't snap to the top. openGuide and the layout
    // refresh above reset scrollTop both synchronously and in a following rAF,
    // so re-apply at both points. Only consume it when Home is actually visible,
    // so an off-screen renderHome doesn't swallow the saved value.
    if (window._guideScrollRestore > 0) {
      var _homeVisNow = document.getElementById('homeScreen');
      var _restoreGp = document.getElementById('guidePanel');
      if (_homeVisNow && _restoreGp && _homeVisNow.style.display !== 'none') {
        var _restoreTo = window._guideScrollRestore;
        window._guideScrollRestore = 0;
        _restoreGp.scrollTop = _restoreTo;
        // The layout-refresh reset scrollTop in a rAF queued before this one, so
        // a single rAF re-applies in the same frame right after it — no flash.
        requestAnimationFrame(function() { _restoreGp.scrollTop = _restoreTo; });
      }
    }
  }
}

// Top-level menu screens normally refresh Home before returning to it. During
// an interactive edge swipe, doing that synchronous work in the animation's
// handoff frame can visibly stall the drawer. The already-painted Home remains
// correct beneath the gesture; refresh its dynamic values just after the
// compositor has finished the transition instead.
function renderHomeForNavigation() {
  if (!window._interactiveSwipeBackScreenId) {
    renderHome();
    return;
  }
  // Journal and Practice Review intentionally defer their Home refresh until
  // the interactive swipe has handed the live drawer back to its normal layer.
  // Keep that drawer's Guide artwork protected through this deferred work: if
  // renderHome() rebuilds it after the handoff, CSS/SVG animations visibly
  // restart even though the drawer never left the screen.
  var preserveDrawerGuide = !!window._preserveDrawerGuideAnimation;
  var refresh = function() {
    var home = document.getElementById('homeScreen');
    if (!home || home.style.display !== 'flex') return;
    if (preserveDrawerGuide) window._preserveDrawerGuideAnimation = true;
    try { renderHome(); }
    finally { if (preserveDrawerGuide) window._preserveDrawerGuideAnimation = false; }
  };
  if (typeof requestIdleCallback === 'function') {
    requestIdleCallback(refresh, { timeout: 500 });
  } else {
    setTimeout(refresh, 80);
  }
}

// ═══════════════════════════════════════
// SESSION
// ═══════════════════════════════════════

var sessionTimerHandle = null;
var customSessionParams = null; // set when user starts a custom session
var sessionReminderCount = 0;
var sessionRemindersBase = 0; // reminders banked before the current interval "epoch" (lets the interval change mid-session without losing the tally)
var sessionStartTime = null;
var reminderEpochStart = null; // anchor for reminder-cycle math; rebased when the interval changes mid-session (session duration accounting still uses sessionStartTime)
var sessionDurationSec = 0;
var sessionIntervalSec = 0;
var lastReminderCycle = -1;
var lastPavlokFiredCycle = -1;
var pavlokServerManaged = false;
var sessionEndedEarly = false;

function getSecondsRemaining() {
  if (!sessionStartTime) return 0;
  return Math.max(0, sessionDurationSec - Math.floor((Date.now() - sessionStartTime) / 1000));
}

function saveSessionState() {
  if (!sessionStartTime) return;
  try {
    localStorage.setItem('presence_session', JSON.stringify({
      startTime: sessionStartTime, durationSec: sessionDurationSec,
      intervalSec: sessionIntervalSec, reminderCount: sessionReminderCount,
      remindersBase: sessionRemindersBase, reminderEpochStart: reminderEpochStart
    }));
  } catch(e) {}
}

async function startSession() {
  // Hard cross-device lock: don't start if another device is mid-session.
  var _remote = remoteSessionActive();
  if (_remote) {
    showToast(remoteSessionLabel(_remote) + '. Finish it before starting another.', 4200);
    return;
  }
  var params = customSessionParams || currentParams();
  customSessionParams = null;
  localStorage.removeItem('presence_session');
  sessionStartTime = Date.now();
  reminderEpochStart = sessionStartTime;
  sessionDurationSec = params.durationMin * 60;
  sessionIntervalSec = params.intervalSec;
  sessionReminderCount = 0;
  sessionRemindersBase = 0;
  lastReminderCycle = -1;
  lastPavlokFiredCycle = -1;
  sessionEndedEarly = false;
  saveSessionState();
  startPresenceBeacon(currentMode === 'prayer' ? 'prayer' : 'awareness', '');

  // Show session screen immediately — don't block on push
  showScreen('sessionScreen');
  requestExerciseWakeLock();
  updateSessionPrompt(randomPrompt(''));
  document.getElementById('reminderCount').textContent = 0;
  initSessionPvkSlider();
  runLoop();

  // Tell server about the session (awaited so it happens before next tick)
  try { await notifyServerSessionStart(); } catch(e) { console.log('Server notify skipped:', e); }
}

async function resumeSession(sess) {
  sessionStartTime = sess.startTime;
  sessionDurationSec = sess.durationSec;
  sessionIntervalSec = sess.intervalSec;
  sessionReminderCount = sess.reminderCount || 0;
  sessionRemindersBase = sess.remindersBase || 0;
  reminderEpochStart = sess.reminderEpochStart || sess.startTime;
  var elapsed = Math.floor((Date.now() - reminderEpochStart) / 1000);
  lastReminderCycle = Math.floor(elapsed / sessionIntervalSec);
  lastPavlokFiredCycle = lastReminderCycle;
  sessionEndedEarly = false;

  // Server is the Pavlok authority when push is registered. Assume it's
  // managing (so the client stays suppressed during the uncertain window),
  // then confirm the real status with the server BEFORE the loop can fire —
  // guessing wrong here was a source of double/surprise zaps on reopen.
  var pvkR = getPavlokPrefs();
  pavlokServerManaged = !!(getPavlokToken() && pvkR.awareness.enabled);
  if (typeof setAwarenessPushFlag === 'function') setAwarenessPushFlag('active');
  startPresenceBeacon(currentMode === 'prayer' ? 'prayer' : 'awareness', '');

  showScreen('sessionScreen');
  requestExerciseWakeLock();
  document.getElementById('reminderCount').textContent = sessionReminderCount;
  // Paint the live remaining time straight away so a slow/unreachable server
  // call can never leave a stale 30:00 frozen on screen.
  document.getElementById('sessionTimer').textContent = fmt(getSecondsRemaining());
  updateSessionPrompt(randomPrompt(''));
  initSessionPvkSlider();
  // Start the loop immediately. pavlokServerManaged is already true (optimistic),
  // so this won't client-fire Pavlok before the server confirms ownership.
  runLoop();
  // Confirm Pavlok ownership in the background — correcting pavlokServerManaged
  // afterwards doesn't disturb the already-running loop, and never blocks the
  // timer from rendering (the old awaited call here was the cause of the stuck
  // counter on reopen).
  if (pavlokServerManaged) { try { notifyServerPavlokUpdate().catch(function() {}); } catch(e) {} }
  showToast('Session resumed');
}

function runLoop() {
  clearTimeout(sessionTimerHandle);
  var remaining = getSecondsRemaining();
  // Reminder cadence is measured from the reminder epoch (rebased on interval
  // change), kept separate from sessionStartTime so duration/XP accounting and
  // the remaining countdown always reflect the true, full session.
  if (!reminderEpochStart) reminderEpochStart = sessionStartTime;
  var elapsed = Math.floor((Date.now() - reminderEpochStart) / 1000);
  var untilReminder = sessionIntervalSec - (elapsed % sessionIntervalSec);

  document.getElementById('sessionTimer').textContent = fmt(remaining);
  document.getElementById('nextNotifLabel').textContent = 'next reminder in ' + fmtInterval(untilReminder);
  var sivEl = document.getElementById('sessionIntervalVal');
  if (sivEl) sivEl.textContent = fmtInterval(sessionIntervalSec);
  // Derive count from epoch-elapsed time so it stays accurate when the app was
  // backgrounded, then add any reminders banked before the last interval change.
  var cyclesThisEpoch = elapsed >= sessionIntervalSec ? Math.floor(elapsed / sessionIntervalSec) : 0;
  sessionReminderCount = (sessionRemindersBase || 0) + cyclesThisEpoch;
  document.getElementById('reminderCount').textContent = sessionReminderCount;

  if (remaining <= 0) { endSession(); return; }

  var currentCycle = Math.floor(elapsed / sessionIntervalSec);

  // Re-show Pavlok block if it was hidden by a page reload/resume
  if (getPavlokToken()) {
    var pvkBlock = document.getElementById('sessionPvkRow');
    if (pvkBlock && pvkBlock.style.display === 'none') initSessionPvkSlider();
  }

  // Pre-fire Pavlok up to 2 s before the bell — wider window handles iOS timer throttling.
  // Use lastPavlokFiredCycle so we never fire twice for the same cycle.
  // Skip entirely when the server is firing Pavlok (avoids double-zaps).
  if (!pavlokServerManaged && untilReminder <= 2 && remaining > 2 && getPavlokToken()) {
    var nextCycle = currentCycle + 1;
    if (lastPavlokFiredCycle < nextCycle) {
      lastPavlokFiredCycle = nextCycle;
      var pvkPre = getPavlokPrefs();
      if (pvkPre.awareness.enabled) sendPavlokStimulus(pvkPre.awareness.type || 'vibe', pvkPre.awareness.intensity);
    }
  }

  if (currentCycle > lastReminderCycle && elapsed >= sessionIntervalSec) {
    // A bell is "on time" only when exactly one cycle has turned over and we're
    // still within a few seconds of its boundary. If the app was backgrounded
    // across one or more cycles (iOS throttles JS timers), this loop reconciles
    // them on return — that's a catch-up, not a live bell, and must NOT fire
    // Pavlok: the stimulus would land late, with no matching notification, as a
    // surprise shock on app-open.
    var sinceBoundary = elapsed % sessionIntervalSec;
    var onTime = (currentCycle - lastReminderCycle === 1) && sinceBoundary <= 3;
    lastReminderCycle = currentCycle;
    fireReminder(onTime);
  }

  saveSessionState();
  sessionTimerHandle = setTimeout(runLoop, 1000);
}

// Re-registering the session with the server is debounced so holding the
// interval buttons doesn't fire a request on every repeat.
var _intervalServerSyncTimer = null;
function scheduleServerIntervalSync() {
  clearTimeout(_intervalServerSyncTimer);
  _intervalServerSyncTimer = setTimeout(function() {
    if (sessionStartTime) notifyServerSessionStart();
  }, 700);
}

// Change the live reminder cadence mid-session. Rebases the schedule so the
// next bell lands a full (new) interval from now, preserves the remaining
// countdown and the running "reminders sent" tally, and reschedules the
// server's push reminders to match.
function changeSessionInterval(deltaSec) {
  if (!sessionStartTime) return;
  var newInterval = Math.min(600, Math.max(30, sessionIntervalSec + deltaSec));
  if (newInterval === sessionIntervalSec) return;
  if (!reminderEpochStart) reminderEpochStart = sessionStartTime;
  var epElapsed = Math.floor((Date.now() - reminderEpochStart) / 1000);
  // Bank reminders already sent in the current epoch before rebasing it.
  var cyclesThisEpoch = epElapsed >= sessionIntervalSec ? Math.floor(epElapsed / sessionIntervalSec) : 0;
  sessionRemindersBase = (sessionRemindersBase || 0) + cyclesThisEpoch;
  sessionIntervalSec = newInterval;
  // Rebase only the reminder schedule — the next bell is a full new interval
  // from now. sessionStartTime / sessionDurationSec stay put so the countdown
  // and end-of-session duration/XP are unaffected.
  reminderEpochStart = Date.now();
  lastReminderCycle = 0;
  lastPavlokFiredCycle = 0;
  saveSessionState();
  runLoop();
  if (navigator.vibrate) { try { navigator.vibrate(8); } catch(e) {} }
  scheduleServerIntervalSync();
}

function playReminderBell() {
  if (typeof appSoundEnabled === 'function' && !appSoundEnabled()) return;
  try {
    // Independent AudioContext so the bell never interrupts Concentration audio
    var ctx = new (window.AudioContext || window.webkitAudioContext)();
    var when = ctx.currentTime + 0.05;
    [[528, 0.28, 2.8], [1056, 0.14, 2.2], [1584, 0.08, 1.6]].forEach(function(f) {
      var osc = ctx.createOscillator(); osc.type = 'sine'; osc.frequency.value = f[0];
      var gain = ctx.createGain();
      gain.gain.setValueAtTime(f[1], when);
      gain.gain.exponentialRampToValueAtTime(0.001, when + f[2]);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(when); osc.stop(when + f[2]);
    });
    setTimeout(function() { try { ctx.close(); } catch(e) {} }, 3500);
  } catch(e) {}
}

function fireReminder(onTime) {
  var p = randomPrompt(document.getElementById('sessionPrompt').textContent);
  updateSessionPrompt(p);
  playReminderBell();
  // Fallback: if the pre-fire window was skipped (iOS throttled timers while
  // briefly backgrounded), fire Pavlok now rather than silently missing it.
  // Only for an on-time bell — a catch-up after the app was backgrounded would
  // zap late, outside the notification, as a surprise shock. Also skip when the
  // server is managing Pavlok (avoids a double zap alongside the push).
  if (onTime && !pavlokServerManaged && getPavlokToken() && lastPavlokFiredCycle < lastReminderCycle) {
    lastPavlokFiredCycle = lastReminderCycle;
    var pvk = getPavlokPrefs();
    if (pvk.awareness.enabled) sendPavlokStimulus(pvk.awareness.type || 'vibe', pvk.awareness.intensity);
  }
}

function initSessionPvkSlider() {
  var block = document.getElementById('sessionPvkRow');
  var slider = document.getElementById('sessionPvkSlider');
  var valEl = document.getElementById('sessionPvkVal');
  var typesEl = document.getElementById('sessionPvkTypes');
  if (!block || !slider) return;
  if (!getPavlokToken()) { block.style.display = 'none'; return; }
  var p = getPavlokPrefs();
  var val = p.awareness.intensity || 50;
  var currentType = p.awareness.type || 'vibe';
  slider.value = val;
  slider.style.setProperty('--pct', val + '%');
  valEl.textContent = val;
  typesEl.innerHTML = [['vibe','Vibrate'],['beep','Beep'],['zap','⚡ Zap']].map(function(t) {
    return '<button class="session-pvk-type' + (currentType === t[0] ? ' sel' : '') + '" onclick="sessionPvkSetType(\'' + t[0] + '\')">' + t[1] + '</button>';
  }).join('');
  block.style.display = 'block';
}

function sessionPvkSetType(type) {
  var p = getPavlokPrefs();
  p.awareness.type = type;
  savePavlokPrefs(p);
  var btns = document.querySelectorAll('.session-pvk-type');
  var types = ['vibe','beep','zap'];
  btns.forEach(function(btn, i) {
    btn.classList.toggle('sel', types[i] === type);
  });
  notifyServerPavlokUpdate();
}

var sessionPvkUpdateTimer = null;
function sessionPvkInput(el) {
  var val = +el.value;
  el.style.setProperty('--pct', val + '%');
  var valEl = document.getElementById('sessionPvkVal');
  if (valEl) valEl.textContent = val;
  var p = getPavlokPrefs();
  p.awareness.intensity = val;
  savePavlokPrefs(p);
  // Debounce server update so dragging doesn't spam the endpoint
  clearTimeout(sessionPvkUpdateTimer);
  sessionPvkUpdateTimer = setTimeout(notifyServerPavlokUpdate, 400);
}

function updateSessionPrompt(text) {
  var el = document.getElementById('sessionPrompt');
  el.classList.add('fade');
  setTimeout(function() { el.textContent = text; el.classList.remove('fade'); }, 400);
}

// Lets the player check Guide or Prayer while an Awareness session keeps
// running in the background. The Return banner brings them back to the
// session screen; switchMode() handles all the panel/tab bookkeeping.
function openModeDuringSession(mode) {
  showScreen('homeScreen');
  switchMode(mode);
  var returnBanner = document.getElementById('sessionReturnBanner');
  if (returnBanner) returnBanner.style.display = 'block';
}

function returnToSessionFromPrayer() {
  var returnBanner = document.getElementById('sessionReturnBanner');
  if (returnBanner) returnBanner.style.display = 'none';
  showScreen('sessionScreen');
}

function endSession() {
  if (!sessionStartTime) return; // Guard against double-call
  releaseExerciseWakeLock();
  clearTimeout(sessionTimerHandle);
  localStorage.removeItem('presence_session');
  notifyServerSessionEnd();
  clearPresenceBeacon();
  var actualDuration = Math.max(1, Math.round((Date.now() - sessionStartTime) / 60000));
  var targetDuration = Math.round(sessionDurationSec / 60);
  // Clamp to a sane maximum (target duration + 5 min buffer)
  actualDuration = Math.min(actualDuration, targetDuration + 5);
  sessionEndedEarly = actualDuration < targetDuration;
  sessionStartTime = null;
  reminderEpochStart = null;
  sessionDurationSec = 0;
  showSurvey(actualDuration);
}

// ═══════════════════════════════════════
// SURVEY
// ═══════════════════════════════════════

var surveyAnswers = {};
var surveyDurationMin = 0;

function showSurvey(durationMin) {
  surveyDurationMin = durationMin;
  surveyAnswers = {};
  document.getElementById('surveyDuration').textContent = durationMin + ' min completed';
  document.getElementById('adaptCardWrap').innerHTML = '';
  document.getElementById('surveyNotes').value = '';
  var submitBtn = document.getElementById('submitSurveyBtn');
  submitBtn.textContent = 'Save & Adapt';
  submitBtn.onclick = submitSurvey;

  var wrap = document.getElementById('surveyQuestions');
  wrap.innerHTML = '';
  QUESTIONS.forEach(function(q) {
    var block = document.createElement('div');
    block.innerHTML = '<div class="q-text">' + q.text + '</div>'
      + '<div class="q-scale">'
      + [1,2,3,4,5].map(function(n) { return '<button class="q-scale-btn" data-q="' + q.id + '" data-v="' + n + '">' + n + '</button>'; }).join('')
      + '</div>'
      + '<div class="q-scale-labels"><span class="q-scale-label">' + q.low + '</span><span class="q-scale-label">' + q.high + '</span></div>';
    wrap.appendChild(block);
  });

  wrap.querySelectorAll('.q-scale-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var qid = btn.dataset.q, v = parseInt(btn.dataset.v);
      surveyAnswers[qid] = v;
      document.querySelectorAll('.q-scale-btn[data-q="' + qid + '"]').forEach(function(b) { b.classList.remove('selected'); });
      btn.classList.add('selected');
    });
  });

  showScreen('surveyScreen');
}

function submitSurvey() {
  if (Object.keys(surveyAnswers).length < QUESTIONS.length) {
    showToast('Answer all questions first'); return;
  }
  // The survey result is Awareness's completion screen. Hold the shared
  // ceremony sequence behind it until the player taps Done.
  if (typeof completionFlowSessionOpened === 'function') completionFlowSessionOpened();
  sessionStorage.removeItem('_sessionJustEnded');

  var driftScore = 6 - surveyAnswers.drift;
  var returnScore = 6 - surveyAnswers['return'];
  var redundantScore = 6 - surveyAnswers.redundant;
  var composite = (driftScore + returnScore + redundantScore) / 3;

  // Nudge interval based on how necessary the reminders felt
  // redundant score: 1=already present (ease off), 5=very necessary (remind more)
  var redundantRaw = surveyAnswers.redundant; // 1–5
  var nudge = 0;
  if (redundantRaw <= 2) nudge = +5;   // reminders felt redundant → increase interval
  if (redundantRaw >= 4) nudge = -5;   // reminders felt necessary → decrease interval
  state.intervalOffset = Math.max(-120, Math.min(120, (state.intervalOffset || 0) + nudge));

  // Clarity = minutes practiced, multiplied by chain + momentum bonuses
  var params = currentParams();
  var rawMinutes = Math.min(480, Math.round(surveyDurationMin));

  // Score reduction for early exits (proportional)
  var completionRatio = surveyDurationMin / (params.durationMin);
  var finalScore = composite;
  if (sessionEndedEarly) {
    finalScore = composite * Math.max(0.3, completionRatio);
  }

  state.weeklyScores.push({ date: new Date().toISOString(), score: finalScore, endedEarly: sessionEndedEarly });
  state.totalSessions++;

  if (typeof vigilOnSessionComplete === 'function') vigilOnSessionComplete(Math.round(surveyDurationMin * 60));
  // Streak (must be updated before awardSessionClarity so momentum uses fresh
  // streak). Use the shared calendar-backed path so Awareness joins the same
  // celebration queue as every Concentration exercise.
  touchPracticeStreak();

  // Award Clarity with idle game multipliers
  var clarityResult = awardSessionClarity(rawMinutes);
  var xpEarned = clarityResult.finalXP;

  // Level up (legacy rank system still uses cumulative XP)
  var didLevelUp = awardLevelUps(state, sumXpToLevel, xpForLevel);

  // Adapt
  var adaptation = adapt(finalScore, sessionEndedEarly);

  // Save notes
  var notes = document.getElementById('surveyNotes').value.trim();

  // History
  var awarenessHistoryEntry = {
    date: new Date().toISOString(), durationMin: surveyDurationMin,
    targetMin: params.durationMin, score: finalScore.toFixed(1),
    answers: { drift: surveyAnswers.drift, 'return': surveyAnswers['return'], redundant: surveyAnswers.redundant },
    intervalSec: params.intervalSec, endedEarly: sessionEndedEarly,
    xpEarned: xpEarned, notes: notes || '',
  };
  state.history.unshift(awarenessHistoryEntry);
  recordPracticeReviewEntry('awareness', awarenessHistoryEntry);
  if (state.history.length > 100) state.history.length = 100;
  saveState();
  var powerText = typeof omniaPracticePower === 'function' ? omniaPowerText(omniaPracticePower(surveyDurationMin * 60)) : '';
  if (typeof achOnAwarenessSession === 'function') achOnAwarenessSession(surveyDurationMin);
  if (typeof evaluateGiftPath === 'function') { evaluateGiftPath(); updateGiftPathButton(); }

  // Credit awareness quest minutes (awareness sessions are the main meditation sessions)
  if (typeof pathQuestRecordAwarenessMinutes === 'function' && typeof guideState !== 'undefined') {
    pathQuestRecordAwarenessMinutes(surveyDurationMin);
  }

  // Push to cloud if logged in
  if (syncEnabled && authToken) syncPushData();

  // Show results
  var rankTitle = getRankTitle(state.level);
  var newParams = currentParams();
  var offsetStr = state.intervalOffset === 0 ? 'baseline'
    : (state.intervalOffset > 0 ? '+' + state.intervalOffset + 's' : state.intervalOffset + 's');
  var nudgeMsg = nudge > 0 ? '↑ Interval nudged up 5s — reminders felt redundant.'
    : nudge < 0 ? '↓ Interval nudged down 5s — reminders felt necessary.'
    : 'Interval unchanged.';
  var div = document.getElementById('adaptCardWrap');
  div.innerHTML = '<div class="adapt-card">'
    + '<div class="adapt-title">session results</div>'
    + '<div class="adapt-text">+' + xpEarned + ' XP earned · ' + surveyDurationMin + ' min practiced'
    + (clarityResult.chainMult > 1 ? ' · <span style="color:#d4b08e;">chain ×' + clarityResult.chainMult.toFixed(2) + '</span>' : '')
    + (clarityResult.momentumMult > 1 ? ' · <span style="color:var(--accent);">momentum ×' + clarityResult.momentumMult.toFixed(2) + '</span>' : '')
    + '</div>'
    + (powerText ? '<div class="adapt-text" style="margin-top:8px; color:#8ecce0;">' + powerText + '</div>' : '')
    + '<div class="adapt-text" style="margin-top:8px">Rank ' + state.level + ': ' + rankTitle + '</div>'
    + '<div class="adapt-text" style="margin-top:8px; color:var(--accent);">' + nudgeMsg + '</div>'
    + '<div class="adapt-text" style="margin-top:4px; opacity:.6;">Next interval: ' + fmtInterval(newParams.intervalSec) + ' (' + offsetStr + ' from base)</div>'
    + '<div class="adapt-text" style="margin-top:12px">' + adaptation.message + '</div>'
    + '</div>';

  var submitBtn = document.getElementById('submitSurveyBtn');
  submitBtn.textContent = 'Done';
  submitBtn.onclick = function() {
    // Hide the "return to session" banner left over from Guide/Prayer-during-session
    var returnBanner = document.getElementById('sessionReturnBanner');
    if (returnBanner) returnBanner.style.display = 'none';
    renderHome(); showScreen('homeScreen');
    if (typeof completionFlowSessionDone === 'function') completionFlowSessionDone();
  };

  // Show level up overlay if leveled up
  if (didLevelUp) {
    if (typeof completionFlowQueueLevelUp === 'function') {
      completionFlowQueueLevelUp(state.level, 'awareness');
    } else {
      setTimeout(function() { showLevelUp(state.level); }, 600);
    }
  }
}

function adapt(score, endedEarly) {
  var message = '';

  if (endedEarly) {
    message = 'You ended early. Every minute still counts — keep showing up.';
    return { message: message };
  }

  var weekly = state.weeklyScores.slice(-7);
  var weeklyAvg = weekly.length ? weekly.reduce(function(a, b) { return a + b.score; }, 0) / weekly.length : score;
  var isWeeklyCheck = weekly.length >= 7 && weekly.length % 7 === 0;

  if (isWeeklyCheck) {
    if (weeklyAvg >= 4.2) {
      message = 'Strong week. Your awareness is deepening — next level milestone will bring new parameters.';
    } else if (weeklyAvg >= 3.0) {
      message = 'Solid consistency. The practice is taking root.';
    } else {
      message = 'Challenging week. Stay with it — difficulty is part of the process.';
    }
  } else {
    if (score >= 4.5) {
      message = 'Excellent session. Presence came naturally today.';
    } else if (score >= 3.5) {
      message = 'Good session. Consistency builds the practice.';
    } else if (score >= 2.5) {
      message = 'Awareness was scattered. That awareness of scattering is itself progress.';
    } else {
      message = 'Difficult session. Showing up is what matters most.';
    }
  }

  return { message: message };
}

// ═══════════════════════════════════════
// LEVEL UP
// ═══════════════════════════════════════

function showLevelUp(level, completionDone) {
  var overlay = document.getElementById('levelupOverlay');
  var bg = document.getElementById('levelupBg');
  var particles = document.getElementById('levelupParticles');
  var color = getTierColor(level);
  var tierName = getTierName(level);
  var title = getRankTitle(level);

  var group = getSymbolGroup(level);
  var fillRoman = getSymbolLevelRoman(level);
  document.getElementById('levelupNum').textContent = level;
  document.getElementById('levelupTitle').textContent = title;
  document.getElementById('levelupTier').textContent = tierName + ' · ' + group.name;
  document.getElementById('levelupFill').textContent = fillRoman;
  document.getElementById('levelupSymbol').innerHTML = renderSymbolSVG(group.id, color, 80);
  document.getElementById('levelupNum').style.color = color;
  document.getElementById('levelupTitle').style.color = color;
  document.getElementById('levelupTier').style.color = color;
  document.getElementById('levelupFill').style.color = color;
  document.getElementById('levelupContinue').style.borderColor = color + '44';
  document.getElementById('levelupContinue').style.color = color;
  document.getElementById('levelupSub').textContent = 'awareness level reached';

  // Background gradient
  bg.style.background = 'radial-gradient(ellipse 80% 60% at 50% 40%, ' + color + '18 0%, #07080d 70%)';

  // Spawn particles
  particles.innerHTML = '';
  for (var i = 0; i < 18; i++) {
    var p = document.createElement('div');
    p.className = 'particle';
    var size = Math.random() * 6 + 3;
    p.style.cssText = 'width:' + size + 'px;height:' + size + 'px;'
      + 'left:' + (Math.random() * 100) + '%;'
      + 'top:' + (40 + Math.random() * 40) + '%;'
      + 'background:' + color + ';'
      + 'animation-delay:' + (Math.random() * 1.2) + 's;'
      + 'animation-duration:' + (1.5 + Math.random()) + 's;';
    particles.appendChild(p);
  }

  var levelupTiger = document.getElementById('levelupTiger');
  var tigerVisible = updateTigerEasterEgg(levelupTiger, level);
  overlay.classList.toggle('tiger-level', tigerVisible);

  overlay._completionFlowDone = typeof completionDone === 'function' ? completionDone : null;
  overlay.classList.add('show');
}

document.getElementById('levelupContinue').addEventListener('click', function() {
  var overlay = document.getElementById('levelupOverlay');
  var done = overlay._completionFlowDone;
  overlay._completionFlowDone = null;
  // Hide this level before advancing so two level-ups can reuse the same
  // overlay in a single completion sequence without the first close hiding the
  // second one.
  overlay.classList.remove('show');
  if (done) done();
});

// ═══════════════════════════════════════
// HISTORY
// ═══════════════════════════════════════

function deleteSession(index, _c) {
  var h = state.history[index];
  if (!h) return;
  var xpLost = h.xpEarned || 0;
  var newXP = Math.max(0, state.xp - xpLost);
  // Recalculate level from new XP
  var newLevel = 1;
  while (newLevel < 777) {
    if (newXP >= sumXpToLevel(newLevel + 1)) { newLevel++; } else { break; }
  }
  var rankWillDrop = newLevel < state.level;
  var msg = 'Delete this session?\n\n'
    + 'This will remove ' + xpLost + ' XP from your total.';
  if (rankWillDrop) {
    msg += '\n\nWarning: your rank will drop from '
      + getRankTitle(state.level) + ' (level ' + state.level + ') to '
      + getRankTitle(newLevel) + ' (level ' + newLevel + ').';
  }
  if (!_c) { showConfirm('Delete Session', msg.replace('Delete this session?\n\n',''), function(){ deleteSession(index, true); }); return; }
  // Apply deletion
  state.history.splice(index, 1);
  state.xp = newXP;
  state.level = newLevel;
  saveState();
  if (syncEnabled && authToken) syncPushData();
  renderHistory();
  renderHome();
  showToast('Session deleted');
}

// Returns "Today", "Yesterday", or "Mon, May 12" for a given Date object
function dateGroupLabel(d) {
  var today = new Date(); today.setHours(0,0,0,0);
  var yesterday = new Date(today); yesterday.setDate(today.getDate() - 1);
  var check = new Date(d); check.setHours(0,0,0,0);
  if (check.getTime() === today.getTime()) return 'Today';
  if (check.getTime() === yesterday.getTime()) return 'Yesterday';
  return d.toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric' });
}

function renderHistory() {
  var list = document.getElementById('historyList');
  // Hand logs carry no index: they are shown here but not part of the history.
  var rows = state.history.map(function(h, idx) { return { h: h, idx: idx }; })
    .concat(handSessions('awareness').map(function(h) { return { h: h, idx: -1 }; }))
    .sort(function(a, b) { return new Date(b.h.date) - new Date(a.h.date); });
  if (!rows.length) {
    list.innerHTML = '<div class="history-empty">No sessions yet.<br>Begin your practice.</div>';
    return;
  }

  // Group by calendar date
  var groups = []; // [{label, entries:[{h,idx}]}]
  var groupMap = {};
  rows.forEach(function(row) {
    var h = row.h, idx = row.idx;
    var d = new Date(h.date);
    var key = new Date(d); key.setHours(0,0,0,0);
    var keyStr = key.getTime().toString();
    if (!groupMap[keyStr]) {
      var g = { label: dateGroupLabel(d), entries: [] };
      groups.push(g);
      groupMap[keyStr] = g;
    }
    groupMap[keyStr].entries.push({ h: h, idx: idx });
  });

  list.innerHTML = groups.map(function(group) {
    var itemsHtml = group.entries.map(function(e) {
      var h = e.h; var idx = e.idx;
      if (h.manual) return handHistoryItemHtml(h);
      var d = new Date(h.date);
      var timeStr = d.toLocaleTimeString('en-US', { hour:'numeric', minute:'2-digit' });
      var durStr = h.durationMin + ' min' + (h.targetMin && h.targetMin !== h.durationMin ? ' (target: ' + h.targetMin + ')' : '');
      var earlyStr = h.endedEarly ? ' · early' : '';
      var xpStr = h.xpEarned ? '+' + h.xpEarned + 'xp' : '';
      var notesHtml = h.notes ? '<div class="history-notes">' + escHtml(h.notes) + '</div>' : '';
      return '<div class="history-item">'
        + '<button class="history-delete-btn" onclick="deleteSession(' + idx + ')">✕</button>'
        + '<div class="history-item-top">'
        + '<span class="history-date">' + timeStr + '</span>'
        + '<span class="history-duration">' + durStr + ' · ' + fmtInterval(h.intervalSec) + earlyStr + '</span>'
        + '</div>'
        + '<div class="history-scores">'
        + '<span class="history-score">score <span>' + h.score + '/5</span></span>'
        + '<span class="history-score">drift <span>' + h.answers.drift + '</span></span>'
        + '<span class="history-score">return <span>' + h.answers["return"] + '</span></span>'
        + '<span class="history-score">needed <span>' + h.answers.redundant + '</span></span>'
        + (xpStr ? '<span class="history-score" style="color:var(--accent)">' + xpStr + '</span>' : '')
        + '</div>'
        + notesHtml
        + '</div>';
    }).join('');
    return '<div class="history-date-group">' + group.label + '</div>' + itemsHtml;
  }).join('');
}
