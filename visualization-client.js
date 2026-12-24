// ═══════════════════════════════════════
// VISUAL CONCENTRATION EXERCISE
// ═══════════════════════════════════════

var VIS_SHAPES = [
  // Basic shapes
  { shape:'circle',   color:'#e05555', label:'Red Circle'          },
  { shape:'triangle', color:'#55a855', label:'Green Triangle'       },
  { shape:'square',   color:'#d4c455', label:'Yellow Square'        },
  { shape:'circle',   color:'#5588d4', label:'Blue Circle'          },
  { shape:'triangle', color:'#d455a8', label:'Pink Triangle'        },
  { shape:'square',   color:'#d48855', label:'Orange Square'        },
  { shape:'circle',   color:'#a855d4', label:'Purple Circle'        },
  { shape:'triangle', color:'#55c8d4', label:'Cyan Triangle'        },
  { shape:'square',   color:'#d45555', label:'Red Square'           },
  { shape:'circle',   color:'#55d488', label:'Mint Circle'          },
  { shape:'circle',   color:'#ffffff', label:'White Circle'         },
  { shape:'square',   color:'#ffffff', label:'White Square'         },
  { shape:'triangle', color:'#ffffff', label:'White Triangle'       },
  { shape:'circle',   color:'#8855d4', label:'Indigo Circle'        },
  { shape:'square',   color:'#55c8c8', label:'Teal Square'          },
  // Lines & symbols
  { shape:'vline',    color:'#e05555', label:'Red Vertical Line'    },
  { shape:'hline',    color:'#55a855', label:'Green Horiz. Line'    },
  { shape:'vline',    color:'#5588d4', label:'Blue Vertical Line'   },
  { shape:'hline',    color:'#d4c455', label:'Yellow Horiz. Line'   },
  { shape:'plus',     color:'#e05555', label:'Red Cross'            },
  { shape:'plus',     color:'#55a855', label:'Green Cross'          },
  { shape:'plus',     color:'#5588d4', label:'Blue Cross'           },
  { shape:'times',    color:'#a855d4', label:'Purple X'             },
  { shape:'times',    color:'#d48855', label:'Orange X'             },
  { shape:'minus',    color:'#5588d4', label:'Blue Line'            },
  { shape:'minus',    color:'#d4c455', label:'Yellow Line'          },
  { shape:'hash',     color:'#55a855', label:'Green Grid'           },
  { shape:'hash',     color:'#d455a8', label:'Pink Grid'            },
  { shape:'percent',  color:'#d4c455', label:'Yellow Percent'       },
  { shape:'percent',  color:'#a855d4', label:'Purple Percent'       },
  // Pentagrams & esoteric
  { shape:'pentagram',color:'#e05555', label:'Red Pentagram'        },
  { shape:'pentagram',color:'#5588d4', label:'Blue Pentagram'       },
  { shape:'pentagram',color:'#d4c455', label:'Yellow Pentagram'     },
  { shape:'pentagram',color:'#55a855', label:'Green Pentagram'      },
  { shape:'pentagram',color:'#a855d4', label:'Violet Pentagram'     },
  { shape:'hexagram', color:'#d4c455', label:'Yellow Hexagram'      },
  { shape:'hexagram', color:'#5588d4', label:'Blue Hexagram'        },
  { shape:'hexagram', color:'#e05555', label:'Red Hexagram'         },
  { shape:'diamond',  color:'#e05555', label:'Red Diamond'          },
  { shape:'diamond',  color:'#5588d4', label:'Blue Diamond'         },
  { shape:'diamond',  color:'#d4c455', label:'Yellow Diamond'       },
];

// Complex objects — SVG-drawn real-world items
var VIS_COMPLEX = [
  { shape:'svg_candle',    label:'Candle'          },
  { shape:'svg_rose',      label:'Rose'            },
  { shape:'svg_eye',       label:'Eye'             },
  { shape:'svg_flame',     label:'Flame'           },
  { shape:'svg_moon',      label:'Crescent Moon'   },
  { shape:'svg_sun',       label:'Sun'             },
  { shape:'svg_star',      label:'Star'            },
  { shape:'svg_key',       label:'Key'             },
  { shape:'svg_hourglass', label:'Hourglass'       },
  { shape:'svg_compass',   label:'Compass'         },
  { shape:'svg_tree',      label:'Tree'            },
  { shape:'svg_mountain',  label:'Mountain'        },
  { shape:'svg_wave',      label:'Wave'            },
  { shape:'svg_crystal',   label:'Crystal'         },
  { shape:'svg_hand',      label:'Open Hand'       },
  { shape:'svg_spiral',    label:'Spiral'          },
  { shape:'svg_lotus',     label:'Lotus'           },
  { shape:'svg_anchor',    label:'Anchor'          },
  { shape:'svg_lantern',   label:'Lantern'         },
  { shape:'svg_chalice',   label:'Chalice'         },
  { shape:'svg_sphere',    label:'Sphere'          },
  { shape:'svg_infinity',  label:'Infinity'        },
  { shape:'svg_cross',     label:'Cross'           },
  { shape:'svg_crescent',  label:'Crescent & Star' },
  { shape:'svg_alchemy',   label:'Alchemical Sun'  },
  { shape:'svg_trident',   label:'Trident'         },
  { shape:'svg_ouroboros', label:'Ouroboros'       },
  { shape:'svg_vesica',    label:'Vesica Piscis'   },
];

var VIS_HOUSEHOLD = [
  { shape:'emoji', emoji:'🍎', label:'Apple'      },
  { shape:'emoji', emoji:'🍊', label:'Orange'     },
  { shape:'emoji', emoji:'🍋', label:'Lemon'      },
  { shape:'emoji', emoji:'🍇', label:'Grapes'     },
  { shape:'emoji', emoji:'🍓', label:'Strawberry' },
  { shape:'emoji', emoji:'🍌', label:'Banana'     },
  { shape:'emoji', emoji:'🥝', label:'Kiwi'       },
  { shape:'emoji', emoji:'🍑', label:'Peach'      },
  { shape:'emoji', emoji:'🥦', label:'Broccoli'   },
  { shape:'emoji', emoji:'🥕', label:'Carrot'     },
  { shape:'emoji', emoji:'🍄', label:'Mushroom'   },
  { shape:'emoji', emoji:'🌽', label:'Corn'       },
  { shape:'emoji', emoji:'🍴', label:'Fork'       },
  { shape:'emoji', emoji:'🥄', label:'Spoon'      },
  { shape:'emoji', emoji:'🔪', label:'Knife'      },
  { shape:'emoji', emoji:'☕', label:'Cup'        },
  { shape:'emoji', emoji:'🍵', label:'Tea Cup'    },
  { shape:'emoji', emoji:'🥛', label:'Glass'      },
  { shape:'emoji', emoji:'🪴', label:'Plant'      },
  { shape:'emoji', emoji:'📚', label:'Books'      },
  { shape:'emoji', emoji:'🕯️', label:'Candle'    },
  { shape:'emoji', emoji:'🪞', label:'Mirror'     },
  { shape:'emoji', emoji:'🪑', label:'Chair'      },
  { shape:'emoji', emoji:'🛋️', label:'Couch'     },
  { shape:'emoji', emoji:'🧲', label:'Magnet'     },
  { shape:'emoji', emoji:'🔑', label:'Key'        },
  { shape:'emoji', emoji:'⌚', label:'Watch'      },
  { shape:'emoji', emoji:'📿', label:'Beads'      },
  { shape:'emoji', emoji:'🪬', label:'Amulet'     },
  { shape:'emoji', emoji:'🕌', label:'Tower'      },
  { shape:'emoji', emoji:'🌙', label:'Moon'        },
  { shape:'emoji', emoji:'⭐', label:'Star'        },
  { shape:'emoji', emoji:'🌊', label:'Wave'        },
  { shape:'emoji', emoji:'🔥', label:'Flame'       },
  { shape:'emoji', emoji:'💎', label:'Diamond'     },
  { shape:'emoji', emoji:'🪨', label:'Stone'       },
  { shape:'emoji', emoji:'🌸', label:'Blossom'     },
  { shape:'emoji', emoji:'🍂', label:'Leaf'        },
  { shape:'emoji', emoji:'🪶', label:'Feather'     },
  { shape:'emoji', emoji:'🐚', label:'Shell'       },
];

// ── Custom Visualization Images ──────────────────────────
// Uploaded audio blobs live in IndexedDB (localStorage is too small for
// real-length tracks). Only lightweight metadata stays in localStorage so
// the synchronous sound-grid/label code keeps working unchanged.
var AUD_DB_NAME = 'presence_audio';
var AUD_DB_STORE = 'sounds';
var _audDbPromise = null;
function audDb() {
  if (_audDbPromise) return _audDbPromise;
  _audDbPromise = new Promise(function(resolve, reject) {
    if (!window.indexedDB) { reject(new Error('IndexedDB unavailable')); return; }
    var req = indexedDB.open(AUD_DB_NAME, 1);
    req.onupgradeneeded = function() {
      var db = req.result;
      if (!db.objectStoreNames.contains(AUD_DB_STORE)) db.createObjectStore(AUD_DB_STORE);
    };
    req.onsuccess = function() { resolve(req.result); };
    req.onerror = function() { reject(req.error); };
  });
  return _audDbPromise;
}
function audDbPut(id, blob) {
  return audDb().then(function(db) {
    return new Promise(function(resolve, reject) {
      var tx = db.transaction(AUD_DB_STORE, 'readwrite');
      tx.objectStore(AUD_DB_STORE).put(blob, id);
      tx.oncomplete = function() { resolve(); };
      tx.onerror = function() { reject(tx.error); };
      tx.onabort = function() { reject(tx.error || new Error('aborted')); };
    });
  });
}
function audDbGet(id) {
  return audDb().then(function(db) {
    return new Promise(function(resolve, reject) {
      var tx = db.transaction(AUD_DB_STORE, 'readonly');
      var rq = tx.objectStore(AUD_DB_STORE).get(id);
      rq.onsuccess = function() { resolve(rq.result || null); };
      rq.onerror = function() { reject(rq.error); };
    });
  });
}
function audDbDelete(id) {
  return audDb().then(function(db) {
    return new Promise(function(resolve) {
      var tx = db.transaction(AUD_DB_STORE, 'readwrite');
      tx.objectStore(AUD_DB_STORE).delete(id);
      tx.oncomplete = function() { resolve(); };
      tx.onerror = function() { resolve(); };
    });
  }).catch(function() {});
}
function loadCustomAudSounds() {
  try { var s = localStorage.getItem('presence_custom_aud'); return s ? JSON.parse(s) : []; } catch(e) { return []; }
}
function saveCustomAudSounds(sounds) {
  try { localStorage.setItem('presence_custom_aud', JSON.stringify(sounds)); } catch(e) { showToast('Storage full — try deleting some sounds.', 3000); }
}
function deleteCustomAudSound(id) {
  saveCustomAudSounds(loadCustomAudSounds().filter(function(s) { return s.id !== id; }));
  audDbDelete(id);
  renderCustomAudSoundList();
  if (document.getElementById('soundGrid')) buildSoundGrid();
}
function renderCustomAudSoundList() {
  var list = document.getElementById('customAudSoundList');
  if (!list) return;
  var sounds = loadCustomAudSounds();
  // Prune stale YouTube entries from the dropped YouTube feature.
  var cleaned = sounds.filter(function(s) { return s.kind !== 'youtube'; });
  if (cleaned.length !== sounds.length) { saveCustomAudSounds(cleaned); sounds = cleaned; }
  if (!sounds.length) {
    list.innerHTML = '<div style="font-size:0.625rem;color:var(--muted);text-align:center;padding:4px 0;opacity:.6;">No sounds uploaded yet.</div>';
    return;
  }
  list.innerHTML = sounds.map(function(s) {
    var icon = s.kind === 'url' ? '<span style="color:#6eb8a4;">&#128279;</span>' : '&#127911;';
    return '<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border);">'
      + '<span style="font-size:1.125rem;flex-shrink:0;">' + icon + '</span>'
      + '<span style="flex:1;font-size:0.625rem;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + escHtml(s.name) + '</span>'
      + '<button onclick="deleteCustomAudSound(\'' + s.id + '\')" style="background:none;border:none;color:var(--muted);font-size:0.875rem;cursor:pointer;padding:4px 6px;flex-shrink:0;">✕</button>'
      + '</div>';
  }).join('');
}
function getAudSoundLabel(id) {
  var s = SOUNDS.find(function(x) { return x.id === id; });
  if (s) return s.label;
  var c = loadCustomAudSounds().find(function(x) { return x.id === id; });
  return c ? c.name : id;
}
function loadCustomVisImages() {
  try { var s = localStorage.getItem('presence_custom_vis'); return s ? JSON.parse(s) : []; } catch(e) { return []; }
}
function saveCustomVisImages(imgs) {
  try { localStorage.setItem('presence_custom_vis', JSON.stringify(imgs)); } catch(e) { showToast('Storage full — try deleting some images.', 3000); }
}
function deleteCustomVisImage(id) {
  saveCustomVisImages(loadCustomVisImages().filter(function(img) { return img.id !== id; }));
  renderCustomVisImageList();
}
function renderCustomVisImageList() {
  var list = document.getElementById('customVisImageList');
  if (!list) return;
  var imgs = loadCustomVisImages();
  if (!imgs.length) {
    list.innerHTML = '<div style="font-size:0.625rem;color:var(--muted);text-align:center;padding:4px 0;opacity:.6;">No images uploaded yet.</div>';
    return;
  }
  list.innerHTML = imgs.map(function(img) {
    return '<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border);">'
      + '<img src="' + img.dataUrl + '" style="width:40px;height:40px;object-fit:cover;border-radius:4px;flex-shrink:0;">'
      + '<span style="flex:1;font-size:0.625rem;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + escHtml(img.name) + '</span>'
      + '<button onclick="deleteCustomVisImage(\'' + img.id + '\')" style="background:none;border:none;color:var(--muted);font-size:0.875rem;cursor:pointer;padding:4px 6px;flex-shrink:0;">✕</button>'
      + '</div>';
  }).join('');
}
// Resize image to max 800px before storing (keeps localStorage manageable)
function resizeImageForStorage(dataUrl, callback) {
  var img = new Image();
  img.onload = function() {
    var max = 800, w = img.width, h = img.height;
    if (w > max || h > max) {
      var scale = max / Math.max(w, h);
      w = Math.round(w * scale); h = Math.round(h * scale);
    }
    var canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    canvas.getContext('2d').drawImage(img, 0, 0, w, h);
    callback(canvas.toDataURL('image/jpeg', 0.85));
  };
  img.src = dataUrl;
}

var VIS_REALLIFE = [
  // Local study photographs stay available offline and cannot disappear when
  // a third-party image host changes a filename or refuses a mobile request.
  { shape:'photo', src:'assets/visualization/blue-mug.jpg',    label:'Blue Mug'         },
  { shape:'photo', src:'assets/visualization/brass-keys.jpg', label:'Brass Keys'       },
  { shape:'photo', src:'assets/visualization/yellow-lamp.jpg',label:'Yellow Lamp'       },
  { shape:'photo', src:'assets/visualization/houseplant.jpg', label:'Potted Houseplant'},
  { shape:'photo', src:'assets/visualization/apple.jpg', label:'Apple' },
  { shape:'photo', src:'assets/visualization/cactus.jpg', label:'Cactus' },
  { shape:'photo', src:'assets/visualization/succulent.jpg', label:'Succulent' },
  { shape:'photo', src:'assets/visualization/sunflower.jpg', label:'Sunflower' },
  { shape:'photo', src:'assets/visualization/headphones.jpg', label:'Headphones' },
  { shape:'photo', src:'assets/visualization/desk-lamp.jpg', label:'Grey Desk Lamp' },
  { shape:'photo', src:'assets/visualization/hanging-lamp.jpg', label:'Hanging Lamp' },
  { shape:'photo', src:'assets/visualization/pocket-watch.jpg', label:'Pocket Watch' },
  { shape:'photo', src:'assets/visualization/pink-rose.jpg', label:'Pink Rose' },
  { shape:'photo', src:'assets/visualization/coffee-cup.jpg', label:'Coffee Cup' },
  { shape:'photo', src:'assets/visualization/open-book.jpg', label:'Open Book' },
  { shape:'photo', src:'assets/visualization/oranges.jpg', label:'Oranges' },
  { shape:'photo', src:'assets/visualization/mango.jpg', label:'Mango' },
  { shape:'photo', src:'assets/visualization/cherries.jpg', label:'Cherries' },
  { shape:'photo', src:'assets/visualization/teapot.jpg', label:'Teapot' },
  { shape:'photo', src:'assets/visualization/bananas.jpg', label:'Bananas' },
  { shape:'photo', src:'assets/visualization/bowl-of-eggs.jpg', label:'Bowl of Eggs' },
  { shape:'photo', src:'assets/visualization/watermelon.jpg', label:'Watermelon' },
  { shape:'photo', src:'assets/visualization/candle.jpg', label:'Candle' },
  { shape:'photo', src:'assets/visualization/seedling.jpg', label:'Seedling' },
  { shape:'photo', src:'assets/visualization/castle.jpg', label:'Castle' },
  { shape:'photo', src:'assets/visualization/red-rose.jpg', label:'Red Rose' },
  { shape:'photo', src:'assets/visualization/fountain-pen.jpg', label:'Fountain Pen' },
  { shape:'photo', src:'assets/visualization/acorns.jpg', label:'Acorns' },
  { shape:'photo', src:'assets/visualization/glass-vase.jpg', label:'Blue Glass Vase' },
  { shape:'photo', src:'assets/visualization/magnifying-glass.jpg', label:'Magnifying Glass' },
  { shape:'photo', src:'notepad.jpg',       label:'Notepad'         },
  { shape:'photo', src:'ghost_sticker.jpg', label:'Ghost Sticker'   },
];

var VIS_OBJECTS = VIS_SHAPES; // default
var currentVisCategory = 'shapes';
var _visCategoryByMode = { visual: 'shapes', multisense: 'ms_objects' };

// Switch the engine between Visualization and Multi-Sense, keeping each
// mode's own last scene type.
function setVisMode(multi) {
  _visCategoryByMode[visMultiSense ? 'multisense' : 'visual'] = currentVisCategory;
  visMultiSense = !!multi;
  currentVisCategory = normalizeVisCategory(_visCategoryByMode[visMultiSense ? 'multisense' : 'visual']);
}

// ── Multi-Sense (Step III) ─────────────────────────────
// Multi-Sense is Visualization with a second sense: instead of a still image
// the practitioner studies a short clip with its sound, then holds sight and
// sound together, eyes closed (then open), exactly as in Visualization. The
// scene types follow Bardon's Step III order: objects that make a sound,
// places, living creatures, people.
//
// A clip whose src is empty shows a "coming soon" card in its place. To add
// one, put the file in assets/multisense/, set its src, list it in that
// folder's SOURCES.md, and give it a credit if its license asks for one.
var visMultiSense = false; // true while the Visualization engine runs Multi-Sense

var MS_VIDEO_TYPE_DEFS = [
  { id: 'ms_objects', label: 'Objects', accent: '--sn-card-rgb:212,184,110; --sn-card-light:#e8cf8a;',
    glyph: '<svg viewBox="0 0 24 22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="11" r="6"/><path d="M9 8v3l2 1.5"/><path d="M18 7.5a5 5 0 0 1 0 7M20.5 5a8.5 8.5 0 0 1 0 12"/></svg>' },
  { id: 'ms_places', label: 'Places', accent: '--sn-card-rgb:126,184,164; --sn-card-light:#9ed8c4;',
    glyph: '<svg viewBox="0 0 24 22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M2 19 9 8l4 6 3-4 6 9Z"/><circle cx="17" cy="5" r="2"/></svg>' },
  { id: 'ms_animals', label: 'Animals', accent: '--sn-card-rgb:212,149,110; --sn-card-light:#e8b08e;',
    glyph: '<svg viewBox="0 0 24 22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 18c0-4 3-7 7-7s7 3 7 7"/><path d="M8 11 6 5l4 3M16 11l2-6-4 3"/><circle cx="10" cy="14" r=".6" fill="currentColor"/><circle cx="14" cy="14" r=".6" fill="currentColor"/></svg>' },
  { id: 'ms_people', label: 'People', accent: '--sn-card-rgb:178,143,207; --sn-card-light:#c8a8e0;',
    glyph: '<svg viewBox="0 0 24 22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="7" r="3.5"/><path d="M5 20c.8-4 3.6-6.5 7-6.5s6.2 2.5 7 6.5"/></svg>' }
];

// src: '' until the clip is supplied (see above).
var MS_VIDEO_CLIPS = {
  ms_objects: [
    { shape:'video', id:'tower_clock', label:'An old tower clock ticking', src:'assets/multisense/tower-clock.mp4',
      credit:{ by:'Dimitǎr Boevski', page:'https://commons.wikimedia.org/wiki/File:Clockwork_of_the_Botevgrad_Clock_Tower.webm', license:'CC BY-SA 4.0', licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/' } },
    { shape:'video', id:'gong', label:'A gong and drum being struck', src:'assets/multisense/gong.mp4',
      credit:{ by:'Dragfyre', page:'https://commons.wikimedia.org/wiki/File:Gong_and_Drum.ogv', license:'CC BY-SA 3.0', licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/' } },
    { shape:'video', id:'brook', label:'A murmuring brook', src:'assets/multisense/brook.mp4',
      credit:{ by:'Lukas Beck', page:'https://commons.wikimedia.org/wiki/File:Naturschutzgebiet_Kleiner_Wagenberg_lub_2025-04-14_mov01_Strenge.webm', license:'CC BY 4.0', licenseUrl:'https://creativecommons.org/licenses/by/4.0/' } },
    { shape:'video', id:'wheat_field', label:'Wheat swaying in the wind', src:'' },
    { shape:'video', id:'church_bell', label:'A church bell ringing', src:'assets/multisense/church-bell.mp4',
      credit:{ by:'Draceane', page:'https://commons.wikimedia.org/wiki/File:Dobr%C5%A1,_zvon,_20210529_190521.webm', license:'CC BY-SA 4.0', licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/' } },
    { shape:'video', id:'fireplace', label:'A crackling fireplace', src:'assets/multisense/fireplace.mp4' },
    { shape:'video', id:'rain_window', label:'Rain on a window', src:'assets/multisense/rain-window.mp4',
      credit:{ by:'Frank Vincentz', page:'https://commons.wikimedia.org/wiki/File:Radevormwald_-_Raindrops_on_a_window_08_(1)_ies.webm', license:'CC BY-SA 3.0', licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/' } },
    { shape:'video', id:'singing_bowl', label:'A singing bowl', src:'assets/multisense/singing-bowl.mp4' }
  ],
  ms_places: [
    { shape:'video', id:'forest_birds', label:'A forest full of birdsong', src:'assets/multisense/forest-birds.mp4',
      credit:{ by:'Im Fokus', page:'https://commons.wikimedia.org/wiki/File:Wuppertal,_Hohlweg_n%C3%B6rdl._Hohenhagen,_bergan,_der_Klang_der_Natur.webm', license:'CC BY-SA 4.0', licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/' } },
    { shape:'video', id:'garden_bees', label:'Bees humming on garden flowers', src:'assets/multisense/garden-bees.mp4',
      credit:{ by:'idioterna', page:'https://commons.wikimedia.org/wiki/File:Jesenske_%C4%8Debele_-_Autumn_Bees.webm', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' } },
    { shape:'video', id:'town_fountain', label:'A fountain in a town square', src:'assets/multisense/town-fountain.mp4',
      credit:{ by:'NaIzletuSi ™', page:'https://commons.wikimedia.org/wiki/File:2022-09-02_LJUBLJANA_Novi_trg_VODNJAK.webm', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' } },
    { shape:'video', id:'meadow_wind', label:'A meadow in the wind', src:'' },
    { shape:'video', id:'seashore', label:'Waves on a shore', src:'assets/multisense/seashore.mp4' },
    { shape:'video', id:'city_street', label:'A busy city crossing', src:'assets/multisense/city-crossing.mp4',
      credit:{ by:'ProtoplasmaKid', page:'https://commons.wikimedia.org/wiki/File:Cruce_peatonal_de_Eje_Central_L%C3%A1zaro_C%C3%A1rdenas_y_Avenida_Madero,_Ciudad_de_M%C3%A9xico.webm', license:'CC BY-SA 4.0', licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/' } }
  ],
  ms_animals: [
    { shape:'video', id:'cat_cleaning', label:'A cat cleaning herself and purring', src:'assets/multisense/cat-cleaning.mp4',
      credit:{ by:'Brion VIBBER', page:'https://commons.wikimedia.org/wiki/File:Orange_tabby_cat_grooming_and_purring_close-up.webm', license:'CC BY-SA 3.0', licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/' } },
    { shape:'video', id:'cat_drinking', label:'A cat drinking water', src:'assets/multisense/cat-drinking.mp4',
      credit:{ by:'Luis García (Zaqarbal)', page:'https://commons.wikimedia.org/wiki/File:Drinking_cat_(Madrid,_Spain)_01.webm', license:'CC BY-SA 3.0 ES', licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/es/' } },
    { shape:'video', id:'dog_water', label:'A dog wading in the water', src:'assets/multisense/dog-water.mp4',
      credit:{ by:'NaIzletuSi ™', page:'https://commons.wikimedia.org/wiki/File:2022-07-14_PANCAN_CARNIVORA_Canis_lupus_familiaris_DOMA%C4%8CI_PES.webm', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' } },
    { shape:'video', id:'bird_flight', label:'Gulls in flight', src:'assets/multisense/gulls-flying.mp4',
      credit:{ by:'Subhashish Panigrahi', page:'https://commons.wikimedia.org/wiki/File:Birds_flying_behind_a_ferry.webm', license:'CC BY-SA 3.0', licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/' } },
    { shape:'video', id:'horse_grazing', label:'Horses grazing', src:'assets/multisense/horses-grazing.mp4',
      credit:{ by:'NaIzletuSi ™', page:'https://commons.wikimedia.org/wiki/File:2022-05-21_IZLIV_SO%C4%8CE_PERISSODACTYLA_kamar%C5%A1ki_konji.webm', license:'CC BY 3.0', licenseUrl:'https://creativecommons.org/licenses/by/3.0/' } },
    { shape:'video', id:'hens', label:'Hens and a rooster pecking the ground', src:'assets/multisense/hens.mp4',
      credit:{ by:'Thamizhpparithi Maari', page:'https://commons.wikimedia.org/wiki/File:A_Hen_and_rooster.ogv', license:'CC BY-SA 3.0', licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/' } }
  ],
  ms_people: [
    { shape:'video', id:'person_walking', label:'Someone walking', src:'' },
    { shape:'video', id:'person_working', label:'Someone at work', src:'' },
    { shape:'video', id:'person_speaking', label:'Someone speaking', src:'' },
    { shape:'video', id:'child_laughing', label:'A child laughing', src:'' }
  ]
};

// Leaving a screen must silence any clip on it.
function pauseVisVideos() {
  document.querySelectorAll('video.vis-video').forEach(function(v) { try { v.pause(); } catch (e) {} });
}

var VIS_IMAGE_TYPE_DEFS = [
  {
    id: 'shapes', label: 'Shapes', accent: '--sn-card-rgb:110,159,212; --sn-card-light:#8ab8e0;',
    glyph: '<svg viewBox="0 0 24 22" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">'
      + '<circle cx="7" cy="8" r="3.5"/><path d="M14 12.5 18.5 5l4.5 7.5Z"/><rect x="5" y="14.5" width="7" height="6" rx="1"/></svg>'
  },
  {
    id: 'objects', label: 'Objects', accent: '--sn-card-rgb:130,151,211; --sn-card-light:#a8b9e8;',
    glyph: '<svg viewBox="0 0 24 22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">'
      + '<path d="M6 7.5h10v11H6z"/><path d="M16 10h2.2a2.8 2.8 0 0 1 0 5.6H16"/><path d="M8.5 4.5c0 1 1 1.2 1 2.2m3-2.2c0 1 1 1.2 1 2.2"/></svg>'
  },
  {
    id: 'reallife', label: 'Photos', accent: '--sn-card-rgb:110,184,164; --sn-card-light:#8eccc0;',
    glyph: '<svg viewBox="0 0 24 22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">'
      + '<rect x="2.5" y="3" width="19" height="16" rx="2"/><circle cx="8" cy="8" r="2"/><path d="m4.5 17 5-5 3.5 3 2.5-2.5 4 4.5"/></svg>'
  },
  {
    id: 'custom', label: 'Custom', accent: '--sn-card-rgb:178,143,207; --sn-card-light:#c8a8e0;',
    glyph: '<svg viewBox="0 0 24 22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">'
      + '<rect x="3" y="3" width="18" height="16" rx="2"/><path d="M12 7v8M8 11h8"/></svg>'
  }
];

function availableVisImageTypes() {
  if (visMultiSense) return MS_VIDEO_TYPE_DEFS;
  return VIS_IMAGE_TYPE_DEFS.filter(function(type) {
    return type.id !== 'custom' || loadCustomVisImages().length > 0;
  });
}

function normalizeVisCategory(category) {
  var types = availableVisImageTypes();
  return types.some(function(type) { return type.id === category; }) ? category : types[0].id;
}

var VIS_OBJECTS = [
  { shape:'circle',   color:'#e05555', label:'Red Circle'       },
  { shape:'triangle', color:'#55a855', label:'Green Triangle'    },
  { shape:'square',   color:'#d4c455', label:'Yellow Square'     },
  { shape:'circle',   color:'#5588d4', label:'Blue Circle'       },
  { shape:'triangle', color:'#d455a8', label:'Pink Triangle'     },
  { shape:'square',   color:'#d48855', label:'Orange Square'     },
  { shape:'circle',   color:'#a855d4', label:'Purple Circle'     },
  { shape:'triangle', color:'#55c8d4', label:'Cyan Triangle'     },
  { shape:'square',   color:'#d45555', label:'Red Square'        },
  { shape:'circle',   color:'#55d488', label:'Mint Circle'       },
  { shape:'vline',    color:'#e05555', label:'Red Vertical Line' },
  { shape:'hline',    color:'#55a855', label:'Green Horiz. Line' },
  { shape:'vline',    color:'#5588d4', label:'Blue Vertical Line'},
  { shape:'hline',    color:'#d4c455', label:'Yellow Horiz. Line'},
  { shape:'plus',     color:'#e05555', label:'Red Plus'          },
  { shape:'plus',     color:'#55a855', label:'Green Plus'        },
  { shape:'minus',    color:'#5588d4', label:'Blue Minus'        },
  { shape:'minus',    color:'#d4c455', label:'Yellow Minus'      },
  { shape:'times',    color:'#a855d4', label:'Purple Times'      },
  { shape:'times',    color:'#d48855', label:'Orange Times'      },
  { shape:'divide',   color:'#e05555', label:'Red Divide'        },
  { shape:'divide',   color:'#55c8d4', label:'Cyan Divide'       },
  { shape:'hash',     color:'#55a855', label:'Green Hash'        },
  { shape:'hash',     color:'#d455a8', label:'Pink Hash'         },
  { shape:'percent',  color:'#d4c455', label:'Yellow Percent'    },
  { shape:'percent',  color:'#a855d4', label:'Purple Percent'    },
];

var currentVisObject = null;
var visSessionStartTime = null;  // start of entire session
var visRepStartTime = null;      // start of current rep
var visOpenEyesMode = false;     // open eyes vs closed eyes mode
var visTimerHandle = null;
var visObjFadeTimeout = null;
var visReps = [];                // array of {seconds, object}
var visTotalXP = 0;
var visRepActive = false;        // true only when user has closed eyes and started a rep

function renderComplexVisObject(obj, s) {
  var c = '#d4b08e'; // warm default color
  var h = s/2;
  var svgs = {
    svg_rose: '<circle cx="'+h+'" cy="'+h+'" r="'+(s*0.14)+'" fill="'+c+'"/><circle cx="'+h+'" cy="'+(h-s*0.22)+'" r="'+(s*0.18)+'" fill="'+c+'" opacity=".7"/><circle cx="'+(h-s*0.18)+'" cy="'+(h-s*0.12)+'" r="'+(s*0.15)+'" fill="'+c+'" opacity=".65"/><circle cx="'+(h+s*0.18)+'" cy="'+(h-s*0.12)+'" r="'+(s*0.15)+'" fill="'+c+'" opacity=".65"/><circle cx="'+(h+s*0.18)+'" cy="'+(h+s*0.08)+'" r="'+(s*0.13)+'" fill="'+c+'" opacity=".6"/><circle cx="'+(h-s*0.18)+'" cy="'+(h+s*0.08)+'" r="'+(s*0.13)+'" fill="'+c+'" opacity=".6"/><line x1="'+h+'" y1="'+(h+s*0.14)+'" x2="'+h+'" y2="'+(h+s*0.42)+'" stroke="'+c+'" stroke-width="'+(s*0.04)+'"/>',
    svg_candle: '<rect x="'+(h-s*0.07)+'" y="'+(h-s*0.25)+'" width="'+(s*0.14)+'" height="'+(s*0.35)+'" rx="'+(s*0.02)+'" fill="'+c+'"/><ellipse cx="'+h+'" cy="'+(h-s*0.25)+'" rx="'+(s*0.07)+'" ry="'+(s*0.03)+'" fill="'+c+'" opacity=".5"/><path d="M'+h+','+(h-s*0.28)+' Q'+(h+s*0.06)+','+(h-s*0.38)+' '+h+','+(h-s*0.42)+' Q'+(h-s*0.06)+','+(h-s*0.38)+' '+h+','+(h-s*0.28)+'z" fill="#f5c842"/>',
    svg_flame: '<path d="M'+h+','+(h+s*0.32)+' Q'+(h-s*0.28)+','+(h+s*0.1)+' '+(h-s*0.18)+','+(h-s*0.05)+' Q'+(h-s*0.08)+','+(h-s*0.3)+' '+h+','+(h-s*0.38)+' Q'+(h+s*0.08)+','+(h-s*0.3)+' '+(h+s*0.18)+','+(h-s*0.05)+' Q'+(h+s*0.28)+','+(h+s*0.1)+' '+h+','+(h+s*0.32)+'z" fill="#e05555"/><path d="M'+h+','+(h+s*0.18)+' Q'+(h-s*0.12)+','+(h+s*0.05)+' '+h+','+(h-s*0.18)+' Q'+(h+s*0.12)+','+(h+s*0.05)+' '+h+','+(h+s*0.18)+'z" fill="#f5c842"/>',
    svg_eye: '<ellipse cx="'+h+'" cy="'+h+'" rx="'+(s*0.38)+'" ry="'+(s*0.22)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.03)+'"/><circle cx="'+h+'" cy="'+h+'" r="'+(s*0.14)+'" fill="'+c+'"/><circle cx="'+h+'" cy="'+h+'" r="'+(s*0.07)+'" fill="var(--bg)"/>',
    svg_moon: '<path d="M'+(h+s*0.08)+','+(h-s*0.35)+' A'+(s*0.35)+','+(s*0.35)+' 0 1 0 '+(h+s*0.08)+','+(h+s*0.35)+' A'+(s*0.22)+','+(s*0.22)+' 0 1 1 '+(h+s*0.08)+','+(h-s*0.35)+'z" fill="'+c+'"/>',
    svg_sun: '<circle cx="'+h+'" cy="'+h+'" r="'+(s*0.2)+'" fill="'+c+'"/>'+(function(){var rays='';for(var i=0;i<12;i++){var a=i*30*Math.PI/180;var x1=h+Math.cos(a)*s*0.25;var y1=h+Math.sin(a)*s*0.25;var x2=h+Math.cos(a)*s*0.38;var y2=h+Math.sin(a)*s*0.38;rays+='<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+(s*0.025)+'" stroke-linecap="round"/>';}return rays;})(),
    svg_star: (function(){var pts='';for(var i=0;i<5;i++){var ao=i*72-90;var ai=ao+36;var ox=h+Math.cos(ao*Math.PI/180)*s*0.38;var oy=h+Math.sin(ao*Math.PI/180)*s*0.38;var ix=h+Math.cos(ai*Math.PI/180)*s*0.16;var iy=h+Math.sin(ai*Math.PI/180)*s*0.16;pts+=ox+','+oy+' '+ix+','+iy+' ';}return '<polygon points="'+pts+'" fill="'+c+'"/>';}()),
    svg_key: '<rect x="'+(h-s*0.04)+'" y="'+(h-s*0.05)+'" width="'+(s*0.3)+'" height="'+(s*0.08)+'" rx="'+(s*0.02)+'" fill="'+c+'"/><rect x="'+(h+s*0.12)+'" y="'+(h-s*0.05)+'" width="'+(s*0.06)+'" height="'+(s*0.14)+'" rx="'+(s*0.01)+'" fill="'+c+'"/><rect x="'+(h+s*0.2)+'" y="'+(h-s*0.05)+'" width="'+(s*0.06)+'" height="'+(s*0.1)+'" rx="'+(s*0.01)+'" fill="'+c+'"/><circle cx="'+(h-s*0.16)+'" cy="'+h+'" r="'+(s*0.16)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.06)+'"/>',
    svg_hourglass: '<path d="M'+(h-s*0.28)+','+(h-s*0.35)+' L'+(h+s*0.28)+','+(h-s*0.35)+' L'+h+','+(h)+' L'+(h+s*0.28)+','+(h+s*0.35)+' L'+(h-s*0.28)+','+(h+s*0.35)+' L'+h+','+h+'z" fill="'+c+'" opacity=".7"/><line x1="'+(h-s*0.28)+'" y1="'+(h-s*0.35)+'" x2="'+(h+s*0.28)+'" y2="'+(h-s*0.35)+'" stroke="'+c+'" stroke-width="'+(s*0.04)+'"/><line x1="'+(h-s*0.28)+'" y1="'+(h+s*0.35)+'" x2="'+(h+s*0.28)+'" y2="'+(h+s*0.35)+'" stroke="'+c+'" stroke-width="'+(s*0.04)+'"/>',
    svg_compass: '<circle cx="'+h+'" cy="'+h+'" r="'+(s*0.38)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.025)+'"/><polygon points="'+h+','+(h-s*0.3)+' '+(h+s*0.06)+','+h+' '+h+','+(h+s*0.1)+' '+(h-s*0.06)+','+h+'" fill="'+c+'"/><polygon points="'+h+','+(h+s*0.3)+' '+(h+s*0.06)+','+h+' '+h+','+(h-s*0.1)+' '+(h-s*0.06)+','+h+'" fill="'+c+'" opacity=".35"/>',
    svg_tree: '<polygon points="'+h+','+(h-s*0.38)+' '+(h-s*0.3)+','+(h+s*0.05)+' '+(h+s*0.3)+','+(h+s*0.05)+'" fill="'+c+'"/><polygon points="'+h+','+(h-s*0.22)+' '+(h-s*0.34)+','+(h+s*0.16)+' '+(h+s*0.34)+','+(h+s*0.16)+'" fill="'+c+'"/><rect x="'+(h-s*0.07)+'" y="'+(h+s*0.15)+'" width="'+(s*0.14)+'" height="'+(s*0.18)+'" fill="'+c+'" opacity=".7"/>',
    svg_mountain: '<polygon points="'+h+','+(h-s*0.36)+' '+(h-s*0.38)+','+(h+s*0.3)+' '+(h+s*0.38)+','+(h+s*0.3)+'" fill="'+c+'" opacity=".55"/><polygon points="'+(h-s*0.14)+','+(h-s*0.08)+' '+(h-s*0.34)+','+(h+s*0.3)+' '+h+','+(h+s*0.3)+'" fill="'+c+'"/>',
    svg_wave: (function(){var p='M'+(h-s*0.42)+','+h;for(var i=0;i<=8;i++){var x=(h-s*0.42)+i*s*0.105;var y=h+Math.sin(i*Math.PI/2)*s*0.18;p+=(i===0?' ':'L')+x+','+y;}return '<path d="'+p+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.04)+'" stroke-linecap="round"/>';}()),
    svg_crystal: '<polygon points="'+h+','+(h-s*0.38)+' '+(h+s*0.22)+','+(h-s*0.08)+' '+(h+s*0.22)+','+(h+s*0.22)+' '+h+','+(h+s*0.38)+' '+(h-s*0.22)+','+(h+s*0.22)+' '+(h-s*0.22)+','+(h-s*0.08)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.025)+'"/><line x1="'+h+'" y1="'+(h-s*0.38)+'" x2="'+h+'" y2="'+(h+s*0.38)+'" stroke="'+c+'" stroke-width="'+(s*0.015)+'" opacity=".4"/><line x1="'+(h-s*0.22)+'" y1="'+(h-s*0.08)+'" x2="'+(h+s*0.22)+'" y2="'+(h+s*0.22)+'" stroke="'+c+'" stroke-width="'+(s*0.015)+'" opacity=".4"/>',
    svg_hand: '<path d="M'+(h)+','+(h+s*0.35)+' L'+(h)+','+(h-s*0.1)+' Q'+(h)+','+(h-s*0.18)+' '+(h+s*0.06)+','+(h-s*0.18)+' Q'+(h+s*0.12)+','+(h-s*0.18)+' '+(h+s*0.12)+','+(h-s*0.1)+' L'+(h+s*0.12)+','+(h-s*0.25)+' Q'+(h+s*0.12)+','+(h-s*0.33)+' '+(h+s*0.18)+','+(h-s*0.33)+' Q'+(h+s*0.24)+','+(h-s*0.33)+' '+(h+s*0.24)+','+(h-s*0.25)+' L'+(h+s*0.24)+','+(h-s*0.1)+' L'+(h+s*0.3)+','+(h-s*0.1)+' Q'+(h+s*0.3)+','+(h-s*0.25)+' '+(h+s*0.24)+','+(h-s*0.28)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.04)+'" stroke-linejoin="round"/><line x1="'+(h-s*0.12)+'" y1="'+(h)+'" x2="'+(h-s*0.12)+'" y2="'+(h-s*0.22)+'" stroke="'+c+'" stroke-width="'+(s*0.04)+'" stroke-linecap="round"/>',
    svg_spiral: (function(){var p='';var steps=80;for(var i=0;i<=steps;i++){var a=i*0.22;var r=s*0.04+a*s*0.006;var x=h+Math.cos(a)*r;var y=h+Math.sin(a)*r;p+=(i===0?'M':'L')+x.toFixed(1)+','+y.toFixed(1);}return '<path d="'+p+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.025)+'" stroke-linecap="round"/>';}()),
    svg_lotus: (function(){var petals='';for(var i=0;i<8;i++){var a=i*45*Math.PI/180;var x1=h+Math.cos(a)*s*0.12;var y1=h+Math.sin(a)*s*0.12;var x2=h+Math.cos(a)*s*0.36;var y2=h+Math.sin(a)*s*0.36;var cx1=h+Math.cos(a-0.5)*s*0.3;var cy1=h+Math.sin(a-0.5)*s*0.3;var cx2=h+Math.cos(a+0.5)*s*0.3;var cy2=h+Math.sin(a+0.5)*s*0.3;petals+='<path d="M'+x1+','+y1+' Q'+cx1+','+cy1+' '+x2+','+y2+' Q'+cx2+','+cy2+' '+x1+','+y1+'z" fill="'+c+'" opacity=".7"/>';}return petals+'<circle cx="'+h+'" cy="'+h+'" r="'+(s*0.1)+'" fill="'+c+'"/>';}()),
    svg_anchor: '<circle cx="'+h+'" cy="'+(h-s*0.22)+'" r="'+(s*0.1)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.04)+'"/><line x1="'+h+'" y1="'+(h-s*0.12)+'" x2="'+h+'" y2="'+(h+s*0.35)+'" stroke="'+c+'" stroke-width="'+(s*0.04)+'"/><line x1="'+(h-s*0.24)+'" y1="'+(h-s*0.22)+'" x2="'+(h+s*0.24)+'" y2="'+(h-s*0.22)+'" stroke="'+c+'" stroke-width="'+(s*0.04)+'"/><path d="M'+(h-s*0.22)+','+(h+s*0.22)+' Q'+(h-s*0.3)+','+(h+s*0.35)+' '+h+','+(h+s*0.35)+' Q'+(h+s*0.3)+','+(h+s*0.35)+' '+(h+s*0.22)+','+(h+s*0.22)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.04)+'"/>',
    svg_lantern: '<rect x="'+(h-s*0.18)+'" y="'+(h-s*0.22)+'" width="'+(s*0.36)+'" height="'+(s*0.38)+'" rx="'+(s*0.04)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.03)+'"/><line x1="'+h+'" y1="'+(h-s*0.38)+'" x2="'+h+'" y2="'+(h-s*0.22)+'" stroke="'+c+'" stroke-width="'+(s*0.03)+'"/><line x1="'+(h-s*0.18)+'" y1="'+(h-s*0.1)+'" x2="'+(h+s*0.18)+'" y2="'+(h-s*0.1)+'" stroke="'+c+'" stroke-width="'+(s*0.025)+'" opacity=".5"/><line x1="'+(h-s*0.18)+'" y1="'+h+'" x2="'+(h+s*0.18)+'" y2="'+h+'" stroke="'+c+'" stroke-width="'+(s*0.025)+'" opacity=".5"/><ellipse cx="'+h+'" cy="'+(h-s*0.02)+'" rx="'+(s*0.08)+'" ry="'+(s*0.1)+'" fill="'+c+'" opacity=".6"/><path d="M'+(h-s*0.08)+','+(h+s*0.16)+' Q'+h+','+(h+s*0.28)+' '+(h+s*0.08)+','+(h+s*0.16)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.03)+'"/>',
    svg_chalice: '<path d="M'+(h-s*0.28)+','+(h-s*0.3)+' Q'+(h-s*0.32)+','+(h+s*0.02)+' '+h+','+(h+s*0.1)+' Q'+(h+s*0.32)+','+(h+s*0.02)+' '+(h+s*0.28)+','+(h-s*0.3)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.04)+'"/><line x1="'+h+'" y1="'+(h+s*0.1)+'" x2="'+h+'" y2="'+(h+s*0.3)+'" stroke="'+c+'" stroke-width="'+(s*0.04)+'"/><line x1="'+(h-s*0.2)+'" y1="'+(h+s*0.3)+'" x2="'+(h+s*0.2)+'" y2="'+(h+s*0.3)+'" stroke="'+c+'" stroke-width="'+(s*0.04)+'"/><line x1="'+(h-s*0.28)+'" y1="'+(h-s*0.3)+'" x2="'+(h+s*0.28)+'" y2="'+(h-s*0.3)+'" stroke="'+c+'" stroke-width="'+(s*0.03)+'" opacity=".6"/>',
    svg_sphere: '<circle cx="'+h+'" cy="'+h+'" r="'+(s*0.36)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.03)+'"/><ellipse cx="'+h+'" cy="'+h+'" rx="'+(s*0.36)+'" ry="'+(s*0.14)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.02)+'" opacity=".5"/><line x1="'+h+'" y1="'+(h-s*0.36)+'" x2="'+h+'" y2="'+(h+s*0.36)+'" stroke="'+c+'" stroke-width="'+(s*0.02)+'" opacity=".4"/>',
    svg_infinity: '<path d="M'+(h-s*0.02)+','+h+' C'+(h-s*0.1)+','+(h-s*0.2)+' '+(h-s*0.38)+','+(h-s*0.2)+' '+(h-s*0.38)+','+h+' C'+(h-s*0.38)+','+(h+s*0.2)+' '+(h-s*0.1)+','+(h+s*0.2)+' '+(h-s*0.02)+','+h+' C'+(h+s*0.1)+','+(h-s*0.2)+' '+(h+s*0.38)+','+(h-s*0.2)+' '+(h+s*0.38)+','+h+' C'+(h+s*0.38)+','+(h+s*0.2)+' '+(h+s*0.1)+','+(h+s*0.2)+' '+(h-s*0.02)+','+h+'z" fill="none" stroke="'+c+'" stroke-width="'+(s*0.05)+'"/>',
    svg_cross: '<line x1="'+h+'" y1="'+(h-s*0.38)+'" x2="'+h+'" y2="'+(h+s*0.38)+'" stroke="'+c+'" stroke-width="'+(s*0.09)+'" stroke-linecap="round"/><line x1="'+(h-s*0.3)+'" y1="'+(h-s*0.1)+'" x2="'+(h+s*0.3)+'" y2="'+(h-s*0.1)+'" stroke="'+c+'" stroke-width="'+(s*0.09)+'" stroke-linecap="round"/>',
    svg_crescent: '<path d="M'+h+','+(h-s*0.36)+' A'+(s*0.36)+','+(s*0.36)+' 0 1 0 '+h+','+(h+s*0.36)+' A'+(s*0.24)+','+(s*0.3)+' 0 1 1 '+h+','+(h-s*0.36)+'z" fill="'+c+'"/><polygon points="'+(h+s*0.2)+','+(h-s*0.3)+' '+(h+s*0.42)+','+h+' '+(h+s*0.2)+','+(h+s*0.3)+' '+(h+s*0.3)+','+h+'" fill="'+c+'"/>',
    svg_alchemy: '<circle cx="'+h+'" cy="'+h+'" r="'+(s*0.3)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.03)+'"/>'+(function(){var r='';for(var i=0;i<8;i++){var a=i*45*Math.PI/180;r+='<line x1="'+(h+Math.cos(a)*s*0.14)+'" y1="'+(h+Math.sin(a)*s*0.14)+'" x2="'+(h+Math.cos(a)*s*0.3)+'" y2="'+(h+Math.sin(a)*s*0.3)+'" stroke="'+c+'" stroke-width="'+(s*0.03)+'"/>';}return r;})()+'<circle cx="'+h+'" cy="'+h+'" r="'+(s*0.08)+'" fill="'+c+'"/>',
    svg_trident: '<line x1="'+h+'" y1="'+(h-s*0.38)+'" x2="'+h+'" y2="'+(h+s*0.38)+'" stroke="'+c+'" stroke-width="'+(s*0.05)+'"/><path d="M'+(h-s*0.22)+','+(h-s*0.38)+' C'+(h-s*0.22)+','+(h-s*0.18)+' '+(h-s*0.04)+','+(h-s*0.1)+' '+h+','+(h-s*0.1)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.04)+'"/><path d="M'+(h+s*0.22)+','+(h-s*0.38)+' C'+(h+s*0.22)+','+(h-s*0.18)+' '+(h+s*0.04)+','+(h-s*0.1)+' '+h+','+(h-s*0.1)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.04)+'"/><line x1="'+(h-s*0.22)+'" y1="'+(h-s*0.38)+'" x2="'+(h-s*0.22)+'" y2="'+(h-s*0.24)+'" stroke="'+c+'" stroke-width="'+(s*0.04)+'"/><line x1="'+(h+s*0.22)+'" y1="'+(h-s*0.38)+'" x2="'+(h+s*0.22)+'" y2="'+(h-s*0.24)+'" stroke="'+c+'" stroke-width="'+(s*0.04)+'"/>',
    svg_ouroboros: '<circle cx="'+h+'" cy="'+h+'" r="'+(s*0.32)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.08)+'"/><path d="M'+(h)+','+(h-s*0.32)+' L'+(h+s*0.08)+','+(h-s*0.42)+' L'+(h-s*0.08)+','+(h-s*0.42)+'Z" fill="'+c+'"/>',
    svg_vesica: '<ellipse cx="'+(h-s*0.14)+'" cy="'+h+'" rx="'+(s*0.28)+'" ry="'+(s*0.38)+'" fill="'+c+'" fill-opacity=".12" stroke="'+c+'" stroke-width="'+(s*0.05)+'"/><ellipse cx="'+(h+s*0.14)+'" cy="'+h+'" rx="'+(s*0.28)+'" ry="'+(s*0.38)+'" fill="'+c+'" fill-opacity=".12" stroke="'+c+'" stroke-width="'+(s*0.05)+'"/>',
  };
  // Pentagram & hexagram in main shapes — handle here too
  if (obj.shape === 'pentagram') {
    var col = obj.color || c;
    var pts='';for(var i=0;i<5;i++){var ao=i*72-90;var ai=ao+36;pts+=(h+Math.cos(ao*Math.PI/180)*s*0.4)+','+(h+Math.sin(ao*Math.PI/180)*s*0.4)+' '+(h+Math.cos(ai*Math.PI/180)*s*0.16)+','+(h+Math.sin(ai*Math.PI/180)*s*0.16)+' ';}
    return '<svg viewBox="0 0 '+s+' '+s+'" width="'+s+'" height="'+s+'"><polygon points="'+pts+'" fill="'+col+'"/></svg>';
  }
  if (obj.shape === 'hexagram') {
    var col = obj.color || c;
    var up='',dn='';for(var i=0;i<3;i++){var a=i*120-90;up+=(h+Math.cos(a*Math.PI/180)*s*0.4)+','+(h+Math.sin(a*Math.PI/180)*s*0.4)+' ';}for(var i=0;i<3;i++){var a=i*120+90;dn+=(h+Math.cos(a*Math.PI/180)*s*0.4)+','+(h+Math.sin(a*Math.PI/180)*s*0.4)+' ';}
    return '<svg viewBox="0 0 '+s+' '+s+'" width="'+s+'" height="'+s+'"><polygon points="'+up+'" fill="none" stroke="'+col+'" stroke-width="'+(s*0.03)+'"/><polygon points="'+dn+'" fill="none" stroke="'+col+'" stroke-width="'+(s*0.03)+'"/></svg>';
  }
  if (obj.shape === 'diamond') {
    var col = obj.color || c;
    return '<svg viewBox="0 0 '+s+' '+s+'" width="'+s+'" height="'+s+'"><polygon points="'+h+','+(h-s*0.4)+' '+(h+s*0.32)+','+h+' '+h+','+(h+s*0.4)+' '+(h-s*0.32)+','+h+'" fill="'+col+'"/></svg>';
  }
  var inner = svgs[obj.shape] || '';
  return '<svg viewBox="0 0 '+s+' '+s+'" width="'+s+'" height="'+s+'">'+inner+'</svg>';
}

// ── INTERMEDIATE VISUALIZATION ────────────────────────
window.visCurrentDifficulty = 'beginner';
window.visIntermediateExercise = null;

function startVisIntermediateSession(type) {
  window.visIntermediateExercise = type;
  // Pick an object to use as the base
  currentVisObject = pickVisObject();
  showScreen('visIntermediateScreen');
  renderVisIntermediateSession(type);
}

// ── SCENE AUDIO ENGINE ───────────────────────────────
var sceneAudioCtx = null;
var sceneAudioNodes = [];
var sceneAudioElement = null;

function stopSceneAudio() {
  if (sceneAudioElement) {
    try { sceneAudioElement.pause(); sceneAudioElement.currentTime = 0; } catch(e) {}
    sceneAudioElement = null;
  }
  sceneAudioNodes.forEach(function(n) { try { n.stop(); } catch(e) {} });
  sceneAudioNodes = [];
  if (sceneAudioCtx) { try { sceneAudioCtx.close(); } catch(e) {} sceneAudioCtx = null; }
}

function startSceneAudio(soundType, scene) {
  stopSceneAudio();
  try {
    if (scene && scene.audio) {
      sceneAudioElement = document.getElementById('multiSenseAudio') || new Audio(scene.audio);
      sceneAudioElement.loop = true;
      sceneAudioElement.volume = scene.volume || 0.55;
      var playPromise = sceneAudioElement.play();
      if (playPromise && playPromise.catch) playPromise.catch(function() {});
      return;
    }

    sceneAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    var ctx = sceneAudioCtx;
    var master = ctx.createGain();
    master.gain.setValueAtTime(0.18, ctx.currentTime);
    master.connect(ctx.destination);

    if (soundType === 'clock') {
      function tick(time, isPrimary) {
        var buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.06), ctx.sampleRate);
        var d = buf.getChannelData(0);
        for (var i = 0; i < d.length; i++) {
          var t = i / ctx.sampleRate;
          d[i] = Math.sin(2 * Math.PI * (isPrimary ? 380 : 300) * t) * Math.exp(-t * 60) * 0.8;
        }
        var src = ctx.createBufferSource(); src.buffer = buf;
        var g = ctx.createGain(); g.gain.setValueAtTime(1, time);
        src.connect(g); g.connect(master); src.start(time);
        sceneAudioNodes.push(src);
      }
      var now = ctx.currentTime + 0.3;
      for (var i = 0; i < 120; i++) tick(now + i * 0.9, i % 2 === 0);

    } else if (soundType === 'fire') {
      var buf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1);
      var src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      var filt = ctx.createBiquadFilter(); filt.type = 'bandpass'; filt.frequency.value = 800; filt.Q.value = 0.5;
      var filt2 = ctx.createBiquadFilter(); filt2.type = 'lowpass'; filt2.frequency.value = 1200;
      src.connect(filt); filt.connect(filt2); filt2.connect(master); src.start(); sceneAudioNodes.push(src);
      function pop(time) {
        var pb = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.04), ctx.sampleRate);
        var pd = pb.getChannelData(0);
        for (var i = 0; i < pd.length; i++) pd[i] = (Math.random()*2-1)*Math.exp(-i/(ctx.sampleRate*0.005));
        var ps = ctx.createBufferSource(); ps.buffer = pb;
        var pg = ctx.createGain(); pg.gain.setValueAtTime(0.6, time);
        ps.connect(pg); pg.connect(master); ps.start(time); sceneAudioNodes.push(ps);
      }
      var now = ctx.currentTime + 0.5;
      for (var i = 0; i < 40; i++) { now += 0.8 + Math.random() * 3.5; pop(now); }

    } else if (soundType === 'rain') {
      var buf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
      var d = buf.getChannelData(0);
      var b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;
      for (var i = 0; i < d.length; i++) {
        var w = Math.random()*2-1;
        b0=0.99886*b0+w*0.0555179; b1=0.99332*b1+w*0.0750759;
        b2=0.96900*b2+w*0.1538520; b3=0.86650*b3+w*0.3104856;
        b4=0.55000*b4+w*0.5329522; b5=-0.7616*b5-w*0.0168980;
        d[i]=(b0+b1+b2+b3+b4+b5+b6+w*0.5362)*0.11; b6=w*0.115926;
      }
      var src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      var filt = ctx.createBiquadFilter(); filt.type = 'highpass'; filt.frequency.value = 600;
      src.connect(filt); filt.connect(master); src.start(); sceneAudioNodes.push(src);

    } else if (soundType === 'water') {
      var buf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = (Math.random()*2-1)*0.3;
      var src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      var filt = ctx.createBiquadFilter(); filt.type = 'bandpass'; filt.frequency.value = 2000; filt.Q.value = 0.3;
      src.connect(filt); filt.connect(master); src.start(); sceneAudioNodes.push(src);

    } else if (soundType === 'bell') {
      function bellTone(freq, amp, decay, time) {
        var osc = ctx.createOscillator(); var g = ctx.createGain();
        osc.frequency.setValueAtTime(freq, time); osc.type = 'sine';
        g.gain.setValueAtTime(amp, time);
        g.gain.exponentialRampToValueAtTime(0.001, time + decay);
        osc.connect(g); g.connect(master); osc.start(time); osc.stop(time + decay);
        sceneAudioNodes.push(osc);
      }
      var now = ctx.currentTime + 0.4;
      function ring(t) { bellTone(220,0.4,8,t); bellTone(440,0.25,6,t); bellTone(660,0.15,4,t); bellTone(880,0.08,3,t); }
      ring(now); ring(now+12); ring(now+26); ring(now+42);

    } else {
      // Near-silence: very faint hum
      var osc = ctx.createOscillator(); var g = ctx.createGain();
      osc.frequency.value = 60; osc.type = 'sine';
      g.gain.setValueAtTime(0.012, ctx.currentTime);
      osc.connect(g); g.connect(master); osc.start(); sceneAudioNodes.push(osc);
    }
  } catch(e) { console.warn('Scene audio failed:', e); }
}

function getSceneIllustration(sceneId, size) {
  size = size || 220; var h = size / 2; var c = '#c8b49a';
  var illustrations = {
    grandfather_clock:
      '<rect x="'+(h-size*0.22)+'" y="'+(h-size*0.44)+'" width="'+(size*0.44)+'" height="'+(size*0.88)+'" rx="'+(size*0.03)+'" fill="none" stroke="'+c+'" stroke-width="'+(size*0.025)+'"/>'
      +'<rect x="'+(h-size*0.16)+'" y="'+(h-size*0.38)+'" width="'+(size*0.32)+'" height="'+(size*0.28)+'" rx="'+(size*0.02)+'" fill="none" stroke="'+c+'" stroke-width="'+(size*0.018)+'"/>'
      +'<circle cx="'+h+'" cy="'+(h-size*0.24)+'" r="'+(size*0.11)+'" fill="none" stroke="'+c+'" stroke-width="'+(size*0.018)+'"/>'
      +'<line x1="'+h+'" y1="'+(h-size*0.24)+'" x2="'+h+'" y2="'+(h-size*0.35)+'" stroke="'+c+'" stroke-width="'+(size*0.022)+'" stroke-linecap="round"/>'
      +'<line x1="'+h+'" y1="'+(h-size*0.24)+'" x2="'+(h+size*0.07)+'" y2="'+(h-size*0.2)+'" stroke="'+c+'" stroke-width="'+(size*0.016)+'" stroke-linecap="round"/>'
      +'<ellipse cx="'+h+'" cy="'+(h+size*0.08)+'" rx="'+(size*0.04)+'" ry="'+(size*0.13)+'" fill="'+c+'" opacity=".7"/>'
      +'<rect x="'+(h-size*0.2)+'" y="'+(h+size*0.28)+'" width="'+(size*0.4)+'" height="'+(size*0.1)+'" rx="'+(size*0.02)+'" fill="none" stroke="'+c+'" stroke-width="'+(size*0.018)+'"/>',
    candle_dark_room:
      '<rect x="'+(h-size*0.06)+'" y="'+(h-size*0.1)+'" width="'+(size*0.12)+'" height="'+(size*0.38)+'" rx="'+(size*0.015)+'" fill="'+c+'" opacity=".8"/>'
      +'<ellipse cx="'+h+'" cy="'+(h-size*0.1)+'" rx="'+(size*0.06)+'" ry="'+(size*0.025)+'" fill="'+c+'" opacity=".4"/>'
      +'<path d="M'+h+','+(h-size*0.13)+' Q'+(h+size*0.05)+','+(h-size*0.24)+' '+h+','+(h-size*0.3)+' Q'+(h-size*0.05)+','+(h-size*0.24)+' '+h+','+(h-size*0.13)+'z" fill="#f5c842"/>'
      +'<path d="M'+h+','+(h-size*0.15)+' Q'+(h+size*0.025)+','+(h-size*0.22)+' '+h+','+(h-size*0.26)+' Q'+(h-size*0.025)+','+(h-size*0.22)+' '+h+','+(h-size*0.15)+'z" fill="#fff" opacity=".6"/>'
      +'<ellipse cx="'+h+'" cy="'+(h+size*0.3)+'" rx="'+(size*0.3)+'" ry="'+(size*0.04)+'" fill="'+c+'" opacity=".15"/>'
      +'<rect x="'+(h-size*0.42)+'" y="'+(h+size*0.26)+'" width="'+(size*0.84)+'" height="'+(size*0.025)+'" fill="'+c+'" opacity=".3"/>',
    forest_stream:
      (function(){var s='<path d="M'+(h-size*0.42)+','+(h+size*0.15)+' Q'+(h-size*0.1)+','+(h+size*0.05)+' '+h+','+(h+size*0.15)+' Q'+(h+size*0.1)+','+(h+size*0.25)+' '+(h+size*0.42)+','+(h+size*0.12)+'" fill="none" stroke="'+c+'" stroke-width="'+(size*0.03)+'" opacity=".6"/>';for(var i=0;i<5;i++){var x=h-size*0.35+i*size*0.17;var y=h+size*0.1+Math.sin(i*1.3)*size*0.04;s+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(size*0.07)+'" ry="'+(size*0.045)+'" fill="'+c+'" opacity="'+(0.35+i*0.04)+'"/>';}s+='<line x1="'+(h-size*0.18)+'" y1="'+(h-size*0.4)+'" x2="'+(h-size*0.1)+'" y2="'+(h+size*0.06)+'" stroke="'+c+'" stroke-width="'+(size*0.03)+'" opacity=".45"/><line x1="'+(h+size*0.14)+'" y1="'+(h-size*0.44)+'" x2="'+(h+size*0.08)+'" y2="'+(h+size*0.04)+'" stroke="'+c+'" stroke-width="'+(size*0.025)+'" opacity=".4"/>';return s;})(),
    iron_bell:
      '<line x1="'+(h-size*0.22)+'" y1="'+(h-size*0.42)+'" x2="'+(h+size*0.22)+'" y2="'+(h-size*0.42)+'" stroke="'+c+'" stroke-width="'+(size*0.035)+'" stroke-linecap="round"/>'
      +'<line x1="'+h+'" y1="'+(h-size*0.42)+'" x2="'+h+'" y2="'+(h-size*0.28)+'" stroke="'+c+'" stroke-width="'+(size*0.025)+'"/>'
      +'<path d="M'+(h-size*0.22)+','+(h-size*0.28)+' Q'+(h-size*0.3)+','+(h-size*0.05)+' '+(h-size*0.26)+','+(h+size*0.18)+' L'+(h+size*0.26)+','+(h+size*0.18)+' Q'+(h+size*0.3)+','+(h-size*0.05)+' '+(h+size*0.22)+','+(h-size*0.28)+'z" fill="none" stroke="'+c+'" stroke-width="'+(size*0.032)+'"/>'
      +'<line x1="'+(h-size*0.28)+'" y1="'+(h+size*0.18)+'" x2="'+(h+size*0.28)+'" y2="'+(h+size*0.18)+'" stroke="'+c+'" stroke-width="'+(size*0.032)+'" stroke-linecap="round"/>'
      +'<circle cx="'+h+'" cy="'+(h+size*0.24)+'" r="'+(size*0.04)+'" fill="'+c+'"/>'
      +'<line x1="'+h+'" y1="'+(h+size*0.18)+'" x2="'+h+'" y2="'+(h+size*0.24)+'" stroke="'+c+'" stroke-width="'+(size*0.022)+'"/>',
    stone_fireplace:
      '<rect x="'+(h-size*0.44)+'" y="'+(h-size*0.44)+'" width="'+(size*0.88)+'" height="'+(size*0.88)+'" rx="0" fill="none" stroke="'+c+'" stroke-width="'+(size*0.02)+'" opacity=".3"/>'
      +'<rect x="'+(h-size*0.3)+'" y="'+(h-size*0.1)+'" width="'+(size*0.6)+'" height="'+(size*0.54)+'" fill="'+c+'" opacity=".08"/>'
      +(function(){var s='';var cols=['#c04020','#d4762a','#e8b430','#d4762a','#c04020'];for(var i=0;i<5;i++){var x=h-size*0.24+i*size*0.12;var fh=size*(0.2+Math.sin(i*1.9)*0.07);s+='<path d="M'+x+','+(h+size*0.4)+' Q'+(x-size*0.035)+','+(h+size*0.4-fh*0.5)+' '+x+','+(h+size*0.4-fh)+' Q'+(x+size*0.035)+','+(h+size*0.4-fh*0.5)+' '+x+','+(h+size*0.4)+'z" fill="'+cols[i]+'" opacity=".8"/>';}return s;})()
      +'<rect x="'+(h-size*0.26)+'" y="'+(h+size*0.16)+'" width="'+(size*0.18)+'" height="'+(size*0.1)+'" rx="'+(size*0.01)+'" fill="'+c+'" opacity=".4"/>'
      +'<rect x="'+(h+size*0.04)+'" y="'+(h+size*0.18)+'" width="'+(size*0.2)+'" height="'+(size*0.08)+'" rx="'+(size*0.01)+'" fill="'+c+'" opacity=".35"/>',
    rain_on_window:
      '<rect x="'+(h-size*0.38)+'" y="'+(h-size*0.44)+'" width="'+(size*0.76)+'" height="'+(size*0.88)+'" rx="'+(size*0.02)+'" fill="none" stroke="'+c+'" stroke-width="'+(size*0.025)+'"/>'
      +'<line x1="'+h+'" y1="'+(h-size*0.44)+'" x2="'+h+'" y2="'+(h+size*0.44)+'" stroke="'+c+'" stroke-width="'+(size*0.015)+'" opacity=".35"/>'
      +'<line x1="'+(h-size*0.38)+'" y1="'+h+'" x2="'+(h+size*0.38)+'" y2="'+h+'" stroke="'+c+'" stroke-width="'+(size*0.015)+'" opacity=".35"/>'
      +(function(){var s='';var drops=[[h-size*0.24,h-size*0.32,h-size*0.2,h-size*0.08],[h-size*0.04,h-size*0.4,h-size*0.07,h+size*0.08],[h+size*0.18,h-size*0.24,h+size*0.14,h+size*0.18],[h+size*0.28,h-size*0.36,h+size*0.24,h-size*0.02],[h-size*0.3,h-size*0.12,h-size*0.32,h+size*0.22],[h+size*0.06,h-size*0.18,h+size*0.03,h+size*0.3]];drops.forEach(function(d){s+='<path d="M'+d[0]+','+d[1]+' Q'+(d[0]+size*0.012)+','+(d[1]+size*0.05)+' '+d[2]+','+d[3]+'" fill="none" stroke="'+c+'" stroke-width="'+(size*0.013)+'" opacity=".55"/>';});return s;})(),
    singing_bowl:
      '<ellipse cx="'+h+'" cy="'+(h+size*0.18)+'" rx="'+(size*0.34)+'" ry="'+(size*0.1)+'" fill="none" stroke="'+c+'" stroke-width="'+(size*0.03)+'"/>'
      +'<path d="M'+(h-size*0.34)+','+(h+size*0.18)+' Q'+(h-size*0.4)+','+(h-size*0.06)+' '+(h-size*0.28)+','+(h-size*0.2)+' Q'+(h-size*0.1)+','+(h-size*0.28)+' '+h+','+(h-size*0.28)+' Q'+(h+size*0.1)+','+(h-size*0.28)+' '+(h+size*0.28)+','+(h-size*0.2)+' Q'+(h+size*0.4)+','+(h-size*0.06)+' '+(h+size*0.34)+','+(h+size*0.18)+'" fill="none" stroke="'+c+'" stroke-width="'+(size*0.03)+'"/>'
      +'<ellipse cx="'+h+'" cy="'+(h+size*0.26)+'" rx="'+(size*0.36)+'" ry="'+(size*0.06)+'" fill="'+c+'" opacity=".12"/>'
      +'<line x1="'+(h+size*0.36)+'" y1="'+(h+size*0.04)+'" x2="'+(h+size*0.48)+'" y2="'+(h-size*0.32)+'" stroke="'+c+'" stroke-width="'+(size*0.022)+'" stroke-linecap="round"/>',
    old_library:
      (function(){var s='';var cols=[0.28,0.35,0.25,0.38,0.3,0.32,0.26,0.36];for(var i=0;i<8;i++){var bx=h-size*0.44+i*size*0.12;var bh=size*(0.32+Math.sin(i*0.8)*0.06);s+='<rect x="'+bx+'" y="'+(h-size*0.44)+'" width="'+(size*0.1)+'" height="'+bh+'" rx="'+(size*0.008)+'" fill="'+c+'" opacity="'+(0.3+Math.sin(i*1.3)*0.2)+'"/>';}return s;})()
      +'<rect x="'+(h-size*0.24)+'" y="'+(h+size*0.04)+'" width="'+(size*0.48)+'" height="'+(size*0.34)+'" rx="'+(size*0.02)+'" fill="none" stroke="'+c+'" stroke-width="'+(size*0.02)+'" opacity=".5"/>'
      +'<circle cx="'+(h-size*0.06)+'" cy="'+(h+size*0.02)+'" r="'+(size*0.07)+'" fill="none" stroke="#d4b08e" stroke-width="'+(size*0.02)+'" opacity=".7"/>'
      +'<line x1="'+(h-size*0.06)+'" y1="'+(h-size*0.05)+'" x2="'+(h-size*0.06)+'" y2="'+(h+size*0.02)+'" stroke="#d4b08e" stroke-width="'+(size*0.018)+'" opacity=".7"/>',
  };
  var inner = illustrations[sceneId] || ('<text x="'+h+'" y="'+(h+size*0.2)+'" text-anchor="middle" font-size="'+(size*0.55)+'">'+(currentMultiSenseScene?currentMultiSenseScene.icon:'')+'</text>');
  return '<svg viewBox="0 0 '+size+' '+size+'" width="'+size+'" height="'+size+'" style="overflow:visible;">'+inner+'</svg>';
}

// ── MULTI-SENSE SCENES ────────────────────────────────
var MULTI_SENSE_SCENES = [
  {id:'grandfather_clock',name:'Grandfather Clock',icon:'🕰',
   sight:'A tall dark mahogany case. Brass pendulum swinging behind the glass. Roman numerals on an ivory face. The hands are ornate, slightly tarnished.',
   sound_desc:'A steady resonant tick — not sharp but full. The tick and the tock are not the same. The tick is heavier. The whole room breathes with it.',
   touch:'The wood is smooth and slightly cool. The glass door has a small brass latch. The pendulum is heavier than expected.',
   smell:'Old wood, linseed oil, faint dust. A smell of permanence.',
   instruction:'Close your eyes. Build the clock completely. Then let it tick. Hold the sound and the image together without losing either.'},
  {id:'candle_dark_room',name:'Candle in a Dark Room',icon:'🕯',
   sight:'A single white candle on a wooden table. The flame is alive — it breathes, tilts, recovers. The light it casts is warm and circular. Everything beyond its reach is dark.',
   sound_desc:'Near-silence. A faint crackle from the wick. Occasionally the flame flickers and the crackle changes pitch. The silence around it has weight.',
   touch:'The wax is warm near the flame, cool further down. The table beneath your hand is solid. The air close to the flame is noticeably warmer.',
   smell:'Melting wax, a faint smokiness. The scent of something burning cleanly.',
   instruction:'Close your eyes. Light the candle in your mind. Hold the flame — its movement, its sound, its warmth. When it goes out, tap.'},
  {id:'forest_stream',name:'Forest Stream',icon:'🌿',
   sight:'A narrow stream between moss-covered stones. The water is clear and fast. Light filters through trees in shifting columns. The stones are dark with moisture.',
   sound_desc:'Constant moving water — not one sound but many. High notes over small stones, a lower murmur in deeper channels. Birds above. Wind in leaves.',
   touch:'Cold water over your hand. The stones are slick. The moss is soft and damp. The air carries moisture.',
   smell:'Earth, wet stone, green growing things. Something clean and ancient.',
   instruction:'Close your eyes. Step to the edge of the stream. Build the sound first, then the sight, then the cold. Hold all three.'},
  {id:'iron_bell',name:'Iron Bell',icon:'🔔',
   sight:'A large iron bell hanging from a wooden beam. The surface is dark grey, slightly pitted with age. A rope hangs from the clapper. The beam above is thick and old.',
   sound_desc:'A single strike fills the air and does not stop immediately. The tone blooms outward, sustains, then slowly diminishes. The silence after is different from the silence before.',
   touch:'Iron is cold and slightly rough. The bell is much heavier than it appears. After the strike, the vibration can be felt in a hand that touches it.',
   smell:'Old metal, old rope, the faint smell of the wood above.',
   instruction:'Close your eyes. Build the bell. Then strike it once in your mind. Hold the ringing as it fades. Tap when the sound is completely gone.'},
  {id:'stone_fireplace',name:'Stone Fireplace',icon:'🔥',
   sight:'A wide fireplace built of grey stone. A large fire, well established. The logs are split hardwood. The flames are complex: yellow at the tips, orange in the body, blue at the base.',
   sound_desc:'Crackling and popping as the wood expands. A deeper hiss from sap. Occasional loud snaps. Beneath all of it, a low roar you feel as much as hear.',
   touch:'Radiant heat on your face and hands. The stone surround is warm even at the sides. The floor in front is hot.',
   smell:'Wood smoke, burning sap, something sweet from the birch. Heat carries the smell forward.',
   instruction:'Close your eyes. Build the fire. Let it make sound. Feel the heat on your face. Hold the whole scene until it collapses.'},
  {id:'rain_on_window',name:'Rain on a Window',icon:'🌧',
   sight:'A single large window. Outside, steady rain. The drops hit the glass and run in irregular lines downward. The world beyond is grey and indistinct. You are dry, inside.',
   sound_desc:'Rain on glass is not uniform. Individual drops, streams, the soft roar of it collectively. Occasionally a heavier drop taps distinctly.',
   touch:'The glass is cold if you press your hand to it. The contrast with the warmth of the room is sharp.',
   smell:'Petrichor. The particular smell of rain arriving, then the smell of it ongoing. Something earthy and clean.',
   instruction:'Close your eyes. Stand at the window. Build the sound of rain first. Then see the drops. Hold inside and outside simultaneously.'},
  {id:'singing_bowl',name:'Tibetan Singing Bowl',icon:'🎵',
   sight:'A brass bowl resting on a folded cloth. The surface shows fine concentric lines from its making. A wooden striker rests beside it.',
   sound_desc:'When struck, a tone emerges and builds. Run the striker around the rim and the sound rises, sustains, becomes almost physical. Complex overtones appear above the fundamental.',
   touch:'The bowl is smooth and cool. When the tone sounds, it vibrates subtly under your fingers. The striker is light wood, slightly rough.',
   smell:'Old brass. The cloth beneath carries a faint incense smell from many years of use.',
   instruction:'Close your eyes. Build the bowl. Strike it once. Let the tone rise and sustain. Hold the sound, the vibration, and the image together until all three fade.'},
  {id:'old_library',name:'Old Library',icon:'📚',
   sight:'A room lined floor-to-ceiling with books. Dark wood shelves, a reading table, a lamp with a green glass shade. Afternoon light through tall windows. Dust visible in the light.',
   sound_desc:'Deep quiet. Occasionally the settling of the building. A clock somewhere, barely audible. The silence is active, not empty.',
   touch:'The leather of the chair is cool and smooth. The books are slightly rough. The table is solid oak.',
   smell:'Old paper. The particular smell of books aging — slightly sweet, slightly musty. Leather. Wood polish.',
   instruction:'Close your eyes. Enter the library. Hear the silence. Smell the books. Sit at the table and hold the entire room in your mind.'}
];

var currentMultiSenseScene = null;

var MULTI_SENSE_MEDIA = {
  grandfather_clock: {
    image: 'grandfather_clock.jpg',
    imagePage: '',
    audio: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/f/ff/Grandfather_Clock_Ticking.ogg/Grandfather_Clock_Ticking.ogg.mp3',
    audioOgg: 'https://commons.wikimedia.org/wiki/Special:FilePath/Grandfather_Clock_Ticking.ogg',
    audioPage: 'https://commons.wikimedia.org/wiki/File:Grandfather_Clock_Ticking.ogg',
    volume: 0.62
  },
  candle_dark_room: {
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Candle_flame.JPG?width=900',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Candle_flame.JPG',
    audio: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b1/Campfire_sound_ambience.ogg/Campfire_sound_ambience.ogg.mp3',
    audioOgg: 'https://commons.wikimedia.org/wiki/Special:FilePath/Campfire_sound_ambience.ogg',
    audioPage: 'https://commons.wikimedia.org/wiki/File:Campfire_sound_ambience.ogg',
    volume: 0.22
  },
  forest_stream: {
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Forest_stream.jpg?width=900',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Forest_stream.jpg',
    audio: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f2/Sound_Effects_-_The_sound_of_a_small_stream.ogg/Sound_Effects_-_The_sound_of_a_small_stream.ogg.mp3',
    audioOgg: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sound_Effects_-_The_sound_of_a_small_stream.ogg',
    audioPage: 'https://commons.wikimedia.org/wiki/File:Sound_Effects_-_The_sound_of_a_small_stream.ogg',
    volume: 0.45
  },
  iron_bell: {
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Iron_bells.JPG?width=900',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Iron_bells.JPG',
    audio: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2c/Striking_a_bell_15cm_large.ogg/Striking_a_bell_15cm_large.ogg.mp3',
    audioOgg: 'https://commons.wikimedia.org/wiki/Special:FilePath/Striking_a_bell_15cm_large.ogg',
    audioPage: 'https://commons.wikimedia.org/wiki/File:Striking_a_bell_15cm_large.ogg',
    volume: 0.42
  },
  stone_fireplace: {
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fireplace.jpg?width=900',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Fireplace.jpg',
    audio: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b1/Campfire_sound_ambience.ogg/Campfire_sound_ambience.ogg.mp3',
    audioOgg: 'https://commons.wikimedia.org/wiki/Special:FilePath/Campfire_sound_ambience.ogg',
    audioPage: 'https://commons.wikimedia.org/wiki/File:Campfire_sound_ambience.ogg',
    volume: 0.42
  },
  rain_on_window: {
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rain_on_a_window.jpg?width=900',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Rain_on_a_window.jpg',
    audio: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/4/41/Rain_against_the_window.ogg/Rain_against_the_window.ogg.mp3',
    audioOgg: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rain_against_the_window.ogg',
    audioPage: 'https://commons.wikimedia.org/wiki/File:Rain_against_the_window.ogg',
    volume: 0.5
  },
  singing_bowl: {
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tibetan_singing_bowl.jpg?width=900',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Tibetan_singing_bowl.jpg',
    audio: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/2/25/SingingBowl1.ogg/SingingBowl1.ogg.mp3',
    audioOgg: 'https://commons.wikimedia.org/wiki/Special:FilePath/SingingBowl1.ogg',
    audioPage: 'https://commons.wikimedia.org/wiki/File:SingingBowl1.ogg',
    volume: 0.48
  },
  old_library: {
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Austria_-_Admont_Abbey_Library_-_1277.jpg?width=900',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Austria_-_Admont_Abbey_Library_-_1277.jpg',
    audio: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/5/56/Clock_ticking.ogg/Clock_ticking.ogg.mp3',
    audioOgg: 'https://commons.wikimedia.org/wiki/Special:FilePath/Clock_ticking.ogg',
    audioPage: 'https://commons.wikimedia.org/wiki/File:Clock_ticking.ogg',
    volume: 0.18
  }
};

MULTI_SENSE_SCENES.forEach(function(scene) {
  var media = MULTI_SENSE_MEDIA[scene.id];
  if (media) Object.assign(scene, media);
});

function pickMultiSenseScene() {
  var idx = Math.floor(Math.random() * MULTI_SENSE_SCENES.length);
  if (currentMultiSenseScene && MULTI_SENSE_SCENES.length > 1) {
    while (MULTI_SENSE_SCENES[idx].id === currentMultiSenseScene.id) {
      idx = Math.floor(Math.random() * MULTI_SENSE_SCENES.length);
    }
  }
  currentMultiSenseScene = MULTI_SENSE_SCENES[idx];
  return currentMultiSenseScene;
}

function escapeMediaText(value) {
  return String(value || '').replace(/[&<>"']/g, function(ch) {
    return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch];
  });
}

// Multi-Sense sessions are logged flat (type 'multi-sense', no duration), so
// the landing counts scenes held rather than showing a time record.
function multiSenseScenesHeld() {
  return (concState.history || []).filter(function(entry) {
    return entry && entry.type === 'multi-sense';
  }).length;
}

// Opening line only — the full sense descriptions belong in the session, not
// on the landing, which is meant to be scannable.
function multiSenseLead(text) {
  var clean = String(text || '').trim();
  var firstStop = clean.indexOf('. ');
  return firstStop > 0 ? clean.slice(0, firstStop + 1) : clean;
}

var MULTI_SENSE_CHANNEL_GLYPHS = {
  Sight: '<svg viewBox="0 0 22 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M1 8s3.6-6 10-6 10 6 10 6-3.6 6-10 6S1 8 1 8Z"/><circle cx="11" cy="8" r="2.6"/></svg>',
  Sound: '<svg viewBox="0 0 22 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M2 8h3l4-4v8l-4-4"/><path d="M13 5.2a4 4 0 0 1 0 5.6"/><path d="M16 3a7.4 7.4 0 0 1 0 10"/></svg>',
  Touch: '<svg viewBox="0 0 22 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="12" r="1.8" fill="currentColor" stroke="none"/><path d="M7.2 8.4a5.4 5.4 0 0 1 7.6 0"/><path d="M4.6 5.2a9 9 0 0 1 12.8 0"/></svg>',
  Smell: '<svg viewBox="0 0 22 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6 14c1.3-2-1.3-3.4 0-5.5C7.1 6.6 6.1 5.5 6.4 3.8"/><path d="M11 14.3c1.3-2.2-1.3-3.8 0-6C12.2 6.2 11.1 5 11.4 3.2"/><path d="M16 14c1.3-2-1.3-3.4 0-5.5C17.1 6.6 16.1 5.5 16.4 3.8"/></svg>'
};

function buildMultiSenseSetupHTML() {
  var scene = currentMultiSenseScene || pickMultiSenseScene();
  var channels = [
    { label: 'Sight', text: scene.sight },
    { label: 'Sound', text: scene.sound_desc },
    { label: 'Touch', text: scene.touch },
    { label: 'Smell', text: scene.smell }
  ].map(function(channel) {
    return '<div class="ms-channel"><div class="ms-channel__head">'
      + '<span class="ms-channel__glyph">' + MULTI_SENSE_CHANNEL_GLYPHS[channel.label] + '</span>'
      + '<span class="ms-channel__label">' + channel.label + '</span></div>'
      + '<div class="ms-channel__lead">' + escapeMediaText(multiSenseLead(channel.text)) + '</div></div>';
  }).join('');

  var held = multiSenseScenesHeld();
  var heldLabel = held ? held + ' scene' + (held === 1 ? '' : 's') + ' held' : 'No scenes held yet';
  // Most scene photos are remote (Wikimedia). If one fails to load, drop the
  // element so the card falls back to its gold tint instead of showing a
  // broken-image glyph over the scene name.
  var art = scene.image
    ? '<img class="ms-scene__img" src="' + escapeMediaText(scene.image) + '" alt="" loading="lazy" onerror="this.remove()"/>'
    : '';

  return '<div class="ms-setup">'
    + '<div class="ms-scene">' + art
    + '<div class="ms-scene__veil"></div>'
    + '<div class="ms-scene__copy"><span class="ms-scene__icon">' + escapeMediaText(scene.icon || '') + '</span>'
    + '<span class="ms-scene__name">' + escapeMediaText(scene.name) + '</span>'
    + '<span class="ms-scene__meta">' + heldLabel + '</span></div></div>'
    + '<div class="ms-channels">' + channels + '</div>'
    + '<div class="ms-instruction">' + escapeMediaText(scene.instruction) + '</div>'
    + '<button type="button" class="ms-swap" onclick="swapMultiSenseSetupScene()">Different scene</button>'
    + '</div>';
}

// Re-roll the scene from the landing, before committing to a session.
function swapMultiSenseSetupScene() {
  pickMultiSenseScene();
  var contentEl = document.getElementById('exSetupContent');
  if (contentEl) contentEl.innerHTML = buildMultiSenseSetupHTML();
}

function renderMultiSenseMedia(scene) {
  var html = '<div class="multi-sense-media">';
  if (scene.image) {
    html += '<img class="multi-sense-photo" src="' + escapeMediaText(scene.image) + '" alt="' + escapeMediaText(scene.name) + ' reference photo" loading="lazy"/>';
  } else {
    html += '<div style="text-align:center;">' + getSceneIllustration(scene.id, 220) + '</div>';
  }
  if (scene.audio) {
    html += '<audio class="multi-sense-audio" id="multiSenseAudio" controls loop preload="metadata">'
      + '<source src="' + escapeMediaText(scene.audio) + '" type="audio/mpeg">';
    if (scene.audioOgg) html += '<source src="' + escapeMediaText(scene.audioOgg) + '" type="audio/ogg">';
    html += '</audio>';
  }
  if (scene.imagePage || scene.audioPage) {
    html += '<div class="multi-sense-credit">Source: ';
    if (scene.imagePage) html += '<a href="' + escapeMediaText(scene.imagePage) + '" target="_blank" rel="noopener">image</a>';
    if (scene.imagePage && scene.audioPage) html += ' · ';
    if (scene.audioPage) html += '<a href="' + escapeMediaText(scene.audioPage) + '" target="_blank" rel="noopener">sound</a>';
    html += '</div>';
  }
  html += '</div>';
  return html;
}

function renderVisIntermediateSession(type) {
  var screen = document.getElementById('visIntermediateContent');
  if (!screen) return;
  if (type === 'multisense') {
    var scene = currentMultiSenseScene || pickMultiSenseScene();
    screen.innerHTML =
      renderMultiSenseMedia(scene)
      + '<div style="font-size:1.25rem; font-family:Cormorant Garamond,serif; font-weight:300; color:var(--text); margin-bottom:20px; letter-spacing:.02em;">' + scene.name + '</div>'
      + '<div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:18px; margin-bottom:12px;">'
      + '<div style="font-size:0.5625rem; letter-spacing:.2em; text-transform:uppercase; color:#d4956e; margin-bottom:8px;">Sight</div>'
      + '<div style="font-size:0.6875rem; color:var(--muted); line-height:1.75;">' + scene.sight + '</div>'
      + '</div>'
      + '<div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:18px; margin-bottom:12px;">'
      + '<div style="font-size:0.5625rem; letter-spacing:.2em; text-transform:uppercase; color:#d4956e; margin-bottom:8px;">Sound</div>'
      + '<div style="font-size:0.6875rem; color:var(--muted); line-height:1.75;">' + scene.sound_desc + '</div>'
      + '</div>'
      + '<div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:18px; margin-bottom:16px;">'
      + '<div style="font-size:0.5625rem; letter-spacing:.2em; text-transform:uppercase; color:#d4956e; margin-bottom:8px;">Touch &amp; Smell</div>'
      + '<div style="font-size:0.6875rem; color:var(--muted); line-height:1.75;">' + scene.touch + '<br><br>' + scene.smell + '</div>'
      + '</div>'
      + '<div style="font-size:0.6875rem; color:var(--text); line-height:1.75; font-style:italic; padding:0 4px; margin-bottom:24px;">' + scene.instruction + '</div>';
    startSceneAudio(scene.sound || 'silence', scene);
    var fadedBtn = document.getElementById('visIntermediateFadedBtn');
    if (fadedBtn) fadedBtn.textContent = 'Scene Collapsed';
    var switchBtn = document.getElementById('visIntermediateSwitchBtn');
    if (switchBtn) switchBtn.textContent = 'Different Scene';
  }
}

function switchVisDifficulty(diff) {
  window.visCurrentDifficulty = diff;
  var bBtn = document.getElementById('visDiffBeginner');
  var iBtn = document.getElementById('visDiffIntermediate');
  var bSec = document.getElementById('visBeginnerSection');
  var iSec = document.getElementById('visIntermediateSection');
  var beginBtn = document.getElementById('exSetupBeginBtn');
  if (diff === 'beginner') {
    if (bBtn) bBtn.classList.add('active');
    if (iBtn) iBtn.classList.remove('active');
    if (bSec) bSec.style.display = '';
    if (iSec) iSec.style.display = 'none';
    if (beginBtn) beginBtn.style.display = '';
    window.visIntermediateExercise = null;
  } else {
    if (bBtn) bBtn.classList.remove('active');
    if (iBtn) iBtn.classList.add('active');
    if (bSec) bSec.style.display = 'none';
    if (iSec) iSec.style.display = '';
    if (beginBtn) beginBtn.style.display = 'none'; // cards act as selectors
  }
}

function pickVisObject() {
  if (visMultiSense) {
    var clips = MS_VIDEO_CLIPS[currentVisCategory] || MS_VIDEO_CLIPS.ms_objects;
    var next = clips[Math.floor(Math.random() * clips.length)];
    if (clips.length > 1 && currentVisObject && next.id === currentVisObject.id) return pickVisObject();
    return next;
  }
  if (currentVisCategory === 'custom') {
    var customImgs = loadCustomVisImages();
    if (!customImgs.length) return VIS_SHAPES[0];
    var c = customImgs[Math.floor(Math.random() * customImgs.length)];
    return { shape: 'photo', src: c.dataUrl, label: c.name };
  }
  var pool = currentVisCategory === 'objects'  ? VIS_HOUSEHOLD
            : currentVisCategory === 'complex'  ? VIS_COMPLEX
            : currentVisCategory === 'reallife' ? VIS_REALLIFE
            : VIS_SHAPES;
  return pool[Math.floor(Math.random() * pool.length)];
}

function renderVisObject(obj, size) {
  if (!obj) return '';
  size = size || 120;
  var half = size / 2;
  if (obj.shape === 'video') {
    // Plays only while studying: during a rep the eyes are closed (or fixed
    // on one point) and the clip would be noise, so it shows as a still tile.
    var playable = obj.src && size >= 170 && !visRepActive;
    if (playable) {
      return '<div style="max-width:100%;"><video class="vis-video" src="' + obj.src + '" playsinline loop controls preload="metadata"'
        + ' style="width:' + Math.round(size * 1.25) + 'px;max-width:100%;max-height:' + size + 'px;border-radius:10px;display:block;background:#000;"></video>'
        + (obj.credit ? '<div class="vis-video-credit">Clip: <a href="' + obj.credit.page + '" target="_blank" rel="noopener">' + obj.credit.by + '</a>, '
          + '<a href="' + obj.credit.licenseUrl + '" target="_blank" rel="noopener">' + obj.credit.license + '</a>, edited</div>' : '') + '</div>';
    }
    var small = size < 60;
    return '<div class="vis-video-tile" style="width:' + (small ? size : Math.round(size * 1.25)) + 'px;max-width:100%;height:' + (small ? size : Math.round(size * 0.75)) + 'px;">'
      + '<svg viewBox="0 0 24 24" width="' + (small ? 14 : 30) + '" height="' + (small ? 14 : 30) + '" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="2.5" y="5" width="14" height="14" rx="2"/><path d="M16.5 10 21.5 7v10l-5-3"/></svg>'
      // The clip's name is already printed beneath it on every screen.
      + (small || obj.src ? '' : '<span class="vis-video-tile__soon">Clip coming soon</span>')
      + '</div>';
  }
  if (obj.shape === 'photo') {
    // Enlarges on tap while studying. Not during a rep, when a tap is a halt.
    var zoom = size >= 170 && !visRepActive;
    return '<div'+(zoom ? ' class="vis-zoomable" role="button" tabindex="0" aria-label="Enlarge photo"' : '')+' style="width:'+size+'px;height:'+size+'px;display:flex;align-items:center;justify-content:center;">'
      + '<img src="'+obj.src+'" alt="'+obj.label+'" style="max-width:'+size+'px;max-height:'+size+'px;object-fit:contain;border-radius:8px;display:block;">'
      + '</div>';
  }
  if (obj.shape === 'emoji') {
    var fontSize = Math.round(size * 0.72);
    return '<div style="width:' + size + 'px;height:' + size + 'px;display:flex;align-items:center;justify-content:center;font-size:' + fontSize + 'px;line-height:1;">' + obj.emoji + '</div>';
  }
  // Complex SVG objects
  if (obj.shape && obj.shape.startsWith('svg_')) {
    return renderComplexVisObject(obj, size);
  }
  var col = obj.color;
  if (obj.shape === 'circle') {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">'
      + '<circle cx="' + half + '" cy="' + half + '" r="' + (half * 0.85) + '" fill="' + col + '" opacity="0.9"/>'
      + '</svg>';
  } else if (obj.shape === 'triangle') {
    var h = size * 0.85;
    var margin = (size - h) / 2;
    var p1 = half + ',' + margin;
    var p2 = (size - margin) + ',' + (margin + h);
    var p3 = margin + ',' + (margin + h);
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">'
      + '<polygon points="' + p1 + ' ' + p2 + ' ' + p3 + '" fill="' + col + '" opacity="0.9"/>'
      + '</svg>';
  } else if (obj.shape === 'vline') {
    var cx = half;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">'
      + '<rect x="' + (cx - size*0.07) + '" y="' + size*0.08 + '" width="' + size*0.14 + '" height="' + size*0.84 + '" fill="' + col + '" opacity="0.9" rx="3"/>'
      + '</svg>';
  } else if (obj.shape === 'hline') {
    var cy = half;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">'
      + '<rect x="' + size*0.08 + '" y="' + (cy - size*0.07) + '" width="' + size*0.84 + '" height="' + size*0.14 + '" fill="' + col + '" opacity="0.9" rx="3"/>'
      + '</svg>';
  } else if (obj.shape === 'plus') {
    var t = size*0.14; var m2 = size*0.08;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">'
      + '<rect x="' + m2 + '" y="' + (half-t/2) + '" width="' + (size-m2*2) + '" height="' + t + '" fill="' + col + '" opacity="0.9" rx="3"/>'
      + '<rect x="' + (half-t/2) + '" y="' + m2 + '" width="' + t + '" height="' + (size-m2*2) + '" fill="' + col + '" opacity="0.9" rx="3"/>'
      + '</svg>';
  } else if (obj.shape === 'minus') {
    var t2 = size*0.14; var m3 = size*0.08;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">'
      + '<rect x="' + m3 + '" y="' + (half-t2/2) + '" width="' + (size-m3*2) + '" height="' + t2 + '" fill="' + col + '" opacity="0.9" rx="3"/>'
      + '</svg>';
  } else if (obj.shape === 'times') {
    var sw = size*0.12;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">'
      + '<line x1="' + size*0.15 + '" y1="' + size*0.15 + '" x2="' + size*0.85 + '" y2="' + size*0.85 + '" stroke="' + col + '" stroke-width="' + sw + '" stroke-linecap="round" opacity="0.9"/>'
      + '<line x1="' + size*0.85 + '" y1="' + size*0.15 + '" x2="' + size*0.15 + '" y2="' + size*0.85 + '" stroke="' + col + '" stroke-width="' + sw + '" stroke-linecap="round" opacity="0.9"/>'
      + '</svg>';
  } else if (obj.shape === 'divide') {
    var t3 = size*0.14; var m4 = size*0.08; var r2 = size*0.07;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">'
      + '<rect x="' + m4 + '" y="' + (half-t3/2) + '" width="' + (size-m4*2) + '" height="' + t3 + '" fill="' + col + '" opacity="0.9" rx="3"/>'
      + '<circle cx="' + half + '" cy="' + size*0.22 + '" r="' + r2 + '" fill="' + col + '" opacity="0.9"/>'
      + '<circle cx="' + half + '" cy="' + size*0.78 + '" r="' + r2 + '" fill="' + col + '" opacity="0.9"/>'
      + '</svg>';
  } else if (obj.shape === 'hash') {
    var sw2 = size*0.09; var g = size*0.3;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">'
      + '<line x1="' + (half-g/2) + '" y1="' + size*0.1 + '" x2="' + (half-g/2) + '" y2="' + size*0.9 + '" stroke="' + col + '" stroke-width="' + sw2 + '" stroke-linecap="round" opacity="0.9"/>'
      + '<line x1="' + (half+g/2) + '" y1="' + size*0.1 + '" x2="' + (half+g/2) + '" y2="' + size*0.9 + '" stroke="' + col + '" stroke-width="' + sw2 + '" stroke-linecap="round" opacity="0.9"/>'
      + '<line x1="' + size*0.1 + '" y1="' + (half-g/2) + '" x2="' + size*0.9 + '" y2="' + (half-g/2) + '" stroke="' + col + '" stroke-width="' + sw2 + '" stroke-linecap="round" opacity="0.9"/>'
      + '<line x1="' + size*0.1 + '" y1="' + (half+g/2) + '" x2="' + size*0.9 + '" y2="' + (half+g/2) + '" stroke="' + col + '" stroke-width="' + sw2 + '" stroke-linecap="round" opacity="0.9"/>'
      + '</svg>';
  } else if (obj.shape === 'percent') {
    var sw3 = size*0.1; var r3 = size*0.12;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">'
      + '<circle cx="' + size*0.28 + '" cy="' + size*0.28 + '" r="' + r3 + '" fill="none" stroke="' + col + '" stroke-width="' + sw3 + '" opacity="0.9"/>'
      + '<circle cx="' + size*0.72 + '" cy="' + size*0.72 + '" r="' + r3 + '" fill="none" stroke="' + col + '" stroke-width="' + sw3 + '" opacity="0.9"/>'
      + '<line x1="' + size*0.78 + '" y1="' + size*0.18 + '" x2="' + size*0.22 + '" y2="' + size*0.82 + '" stroke="' + col + '" stroke-width="' + sw3 + '" stroke-linecap="round" opacity="0.9"/>'
      + '</svg>';
  } else if (obj.shape === 'pentagram') {
    // Five-pointed star — these previously fell through to the square
    // fallback, so "Violet Pentagram" rendered as a violet square.
    var pR = half * 0.92, pr = pR * 0.382, pPts = [];
    for (var pi = 0; pi < 10; pi++) {
      var pa = -Math.PI / 2 + pi * Math.PI / 5;
      var prad = (pi % 2 === 0) ? pR : pr;
      pPts.push((half + Math.cos(pa) * prad).toFixed(1) + ',' + (half + Math.sin(pa) * prad).toFixed(1));
    }
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">'
      + '<polygon points="' + pPts.join(' ') + '" fill="' + col + '" opacity="0.9"/>'
      + '</svg>';
  } else if (obj.shape === 'hexagram') {
    var hR = half * 0.88;
    var triAt = function(rot) {
      var pts = [];
      for (var hi = 0; hi < 3; hi++) {
        var ha = rot + hi * 2 * Math.PI / 3;
        pts.push((half + Math.cos(ha) * hR).toFixed(1) + ',' + (half + Math.sin(ha) * hR).toFixed(1));
      }
      return pts.join(' ');
    };
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">'
      + '<polygon points="' + triAt(-Math.PI / 2) + '" fill="' + col + '" opacity="0.75"/>'
      + '<polygon points="' + triAt(Math.PI / 2) + '" fill="' + col + '" opacity="0.75"/>'
      + '</svg>';
  } else if (obj.shape === 'diamond') {
    var dm = size * 0.08;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">'
      + '<polygon points="' + half + ',' + dm + ' ' + (size - dm) + ',' + half + ' ' + half + ',' + (size - dm) + ' ' + dm + ',' + half + '" fill="' + col + '" opacity="0.9"/>'
      + '</svg>';
  } else {
    var m5 = size * 0.075;
    var w2 = size - m5 * 2;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">'
      + '<rect x="' + m5 + '" y="' + m5 + '" width="' + w2 + '" height="' + w2 + '" fill="' + col + '" opacity="0.9" rx="4"/>'
      + '</svg>';
  }
}

// The photo on its own, as large as the screen allows. Tap anywhere to close.
function openVisPhoto(img) {
  var overlay = document.createElement('div');
  overlay.className = 'vis-photo-full';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', img.alt || 'Photo');
  var big = document.createElement('img');
  big.src = img.src;
  big.alt = img.alt;
  overlay.appendChild(big);
  function close(e) {
    if (e.type === 'keydown' && e.key !== 'Escape') return;
    document.removeEventListener('keydown', close);
    overlay.classList.remove('show');
    setTimeout(function() { overlay.remove(); }, 200);
  }
  overlay.addEventListener('click', close);
  document.addEventListener('keydown', close);
  document.body.appendChild(overlay);
  requestAnimationFrame(function() { overlay.classList.add('show'); });
}

['click', 'keydown'].forEach(function(type) {
  document.addEventListener(type, function(e) {
    if (type === 'keydown' && e.key !== 'Enter') return;
    var photo = e.target.closest && e.target.closest('.vis-zoomable');
    if (photo) openVisPhoto(photo.querySelector('img'));
  });
});

function setupVisPreview() {
  currentVisCategory = normalizeVisCategory(currentVisCategory);
  currentVisObject = pickVisObject();
  var wrap = document.getElementById('visPreviewWrap');
  if (wrap) wrap.innerHTML = renderVisObject(currentVisObject, 230);
  var name = document.getElementById('visPreviewName');
  if (name) name.textContent = currentVisObject
    ? currentVisObject.label + (currentVisObject.shape === 'photo' ? ' · tap to enlarge' : '') : '';
}

// Visualization records follow the same standard as Senses: only a rep with
// no halts can set the record, and Closed/Open Eyes keep separate bests.
// Sessions saved before eye modes existed belong to the Closed Eyes foundation.
function getVisualizationBest(eyesMode) {
  var targetEyes = eyesMode === 'open' ? 'open' : 'closed';
  // Visualization and Multi-Sense share this engine but keep separate records.
  var recordType = (typeof visMultiSense !== 'undefined' && visMultiSense) ? 'multi-sense' : 'visualization';
  var history = (typeof concState !== 'undefined' && Array.isArray(concState.history)) ? concState.history : [];
  return history.reduce(function(best, session) {
    if (!session || session.type !== recordType) return best;
    var sessionEyes = session.eyesMode === 'open' ? 'open' : 'closed';
    if (sessionEyes !== targetEyes) return best;
    if (Object.prototype.hasOwnProperty.call(session, 'cleanSeconds')) {
      return Math.max(best, Math.max(0, Number(session.cleanSeconds) || 0));
    }
    if (Array.isArray(session.visualReps) && session.visualReps.length) {
      return session.visualReps.reduce(function(repBest, rep) {
        var seconds = Math.max(0, Number(rep.seconds) || 0);
        var halts = Math.max(0, Number(rep.halts) || 0);
        return halts === 0 && seconds > repBest ? seconds : repBest;
      }, best);
    }
    var seconds = Math.max(0, Number(session.seconds) || 0);
    var halts = Math.max(0, Number(session.halts) || 0);
    return halts === 0 && seconds > best ? seconds : best;
  }, 0);
}

function visualizationRecordHTML() {
  var eyesLabel = visOpenEyesMode ? 'Open Eyes' : 'Closed Eyes';
  var best = getVisualizationBest(visOpenEyesMode ? 'open' : 'closed');
  var value = '<div class="sn-record-none">Not set yet</div>';
  if (best > 0) {
    value = best >= 60
      ? '<div class="sn-record-time">' + Math.floor(best / 60) + '<small>m</small> ' + (best % 60) + '<small>s</small></div>'
      : '<div class="sn-record-time">' + best + '<small>s</small></div>';
  }
  return '<div class="sn-record vis-record"><div class="sn-record-label">' + eyesLabel + ' Record</div>' + value + '</div>';
}

function refreshVisualizationRecord() {
  var wrap = document.getElementById('visRecordWrap');
  if (wrap) wrap.innerHTML = visualizationRecordHTML();
}

function visImageTypeOptionsHTML() {
  currentVisCategory = normalizeVisCategory(currentVisCategory);
  return availableVisImageTypes().map(function(type) {
    return '<button type="button" class="sn-mode' + (type.id === currentVisCategory ? ' on' : '') + '"'
      + ' data-vis-category="' + type.id + '" style="' + type.accent + '" onclick="switchVisCategory(\'' + type.id + '\')">'
      + type.glyph + '<span class="sn-mode__lbl">' + type.label + '</span></button>';
  }).join('');
}

function visEyesOptionsHTML() {
  return '<button type="button" class="sense-eyes-option' + (!visOpenEyesMode ? ' on' : '') + '" onclick="setVisEyesMode(\'closed\')">'
    + '<span class="sense-eye-icon">◉</span><span><strong>Closed Eyes</strong><small>Foundation · default</small></span></button>'
    + '<button type="button" class="sense-eyes-option sense-eyes-option--advanced' + (visOpenEyesMode ? ' on' : '') + '" onclick="setVisEyesMode(\'open\')">'
    + '<span class="sense-eye-icon">◎</span><span><strong>Open Eyes</strong><small>Advanced</small></span></button>';
}

function setVisEyesMode(mode) {
  visOpenEyesMode = mode === 'open';
  var row = document.getElementById('visEyesRow');
  if (row) row.innerHTML = visEyesOptionsHTML();
  refreshVisualizationRecord();
}

function buildVisualizationSetupHTML() {
  var ms = visMultiSense;
  return '<div class="sn-setup vis-setup' + (ms ? ' vis-setup--ms' : '') + '">'
    + '<div class="sn-hero-card vis-hero-card">'
    + '<div class="sn-head"><div class="sn-head__label">' + (ms ? 'Hold sight and sound together' : 'Build an image') + '</div>'
    + (ms ? '' : '<button type="button" class="aud-omnia-peek" onclick="openExExplainer(\'visual\')" aria-label="How Visualization works">'
      + '<span class="clk-omnia-peek-head"><span class="clk-omnia-spin">' + omniaHeadOnlySVG(34, 32) + '</span></span></button>') + '</div>'
    + '<div class="sense-choice-label">' + (ms ? 'Scene type' : 'Image type') + '</div>'
    + '<div class="sn-modes vis-image-types" id="visImageTypeRow">' + visImageTypeOptionsHTML() + '</div>'
    + '<div class="sense-eyes-picker">'
    + '<div class="sense-choice-label">Practice mode</div>'
    + '<div class="sense-eyes-options" id="visEyesRow">' + visEyesOptionsHTML() + '</div></div>'
    + '<div class="vis-preview-card">'
    + '<div class="sense-choice-label vis-preview-kicker">' + (ms ? 'Watch and listen' : 'Memorize this image') + '</div>'
    + '<div class="vis-object-wrap" id="visPreviewWrap"></div>'
    + '<div class="vis-preview-name" id="visPreviewName"></div>'
    + '</div></div>'
    + '<div id="visRecordWrap">' + visualizationRecordHTML() + '</div>'
    + '</div>';
}

function fmtTimer(totalSec) {
  var m = Math.floor(totalSec / 60);
  var s = totalSec % 60;
  return m + ':' + String(s).padStart(2, '0');
}

function startVisSession() {
  if (!currentVisObject) currentVisObject = pickVisObject();
  var studyObj = document.getElementById('visStudyObject');
  var studyLabel = document.getElementById('visStudyLabel');
  var studyStartBtn = document.getElementById('visStudyStartBtn');
  if (studyObj) studyObj.innerHTML = renderVisObject(currentVisObject, 275);
  if (studyLabel) studyLabel.textContent = currentVisObject.label;
  if (studyStartBtn) studyStartBtn.textContent = visOpenEyesMode ? 'Start with Open Eyes' : 'Close Eyes & Start';
  var studyTitle = document.getElementById('visStudyTitle');
  if (studyTitle) studyTitle.textContent = visMultiSense ? 'watch and listen' : 'study the object';
  var studyHint = document.getElementById('visStudyHint');
  if (studyHint) studyHint.textContent = visMultiSense
    ? 'Take in every detail of the sight and the sound. Close your eyes when ready, then tap below.'
    : 'Memorize every detail. Close your eyes when ready, then tap below.';
  pauseVisVideos();
  showScreen('visStudyScreen');
}

var visHalts = 0; // halt taps this rep

function beginVisSession() {
  visSessionStartTime = Date.now();
  visRepStartTime = Date.now();
  visReps = [];
  visTotalXP = 0;
  visHalts = 0;
  visRepActive = false;

  // Update labels based on mode before showing session
  var beginRepBtn2 = document.getElementById('visBeginRepBtn');
  var holdLabel2 = document.getElementById('visHoldLabel');
  var lostBtn2 = document.getElementById('visLostBtn');
  if (lostBtn2) lostBtn2.textContent = visMultiSense ? 'Scene Faded' : 'Image Faded';
  var sessionTitle = document.getElementById('visSessionTitle');
  if (sessionTitle) sessionTitle.textContent = visMultiSense ? 'multi-sense' : 'visualization';
  pauseVisVideos();
  if (visOpenEyesMode) {
    if (beginRepBtn2) beginRepBtn2.textContent = 'Start with Open Eyes';
    if (holdLabel2) holdLabel2.textContent = visMultiSense ? 'Fix your gaze. See it and hear it.' : 'Fix your gaze. Hold awareness.';
  } else {
    if (beginRepBtn2) beginRepBtn2.textContent = 'Close Eyes & Start';
    if (holdLabel2) holdLabel2.textContent = visMultiSense ? 'Hold the scene: sight and sound together.' : 'Hold the image.';
  }

  showScreen('visSessionScreen');
  requestExerciseWakeLock();
  startVisRep();
  tickVisDualTimer();
}

function recordHalt() {
  visHalts++;
  // Flash "Halt." on screen
  var flash = document.getElementById('visHaltFlash');
  var countEl = document.getElementById('visHaltCount');
  if (flash) {
    flash.classList.remove('show');
    void flash.offsetWidth; // reflow to restart animation
    flash.classList.add('show');
  }
  if (countEl) countEl.textContent = visHalts + ' halt' + (visHalts !== 1 ? 's' : '') + ' this rep';
}

function startVisRep() {
  visHalts = 0;
  visRepActive = true;
  pauseVisVideos();
  visRepPausedMs = 0;
  visRefreshPauseStart = null;
  // Hide switch button once rep begins
  var switchBtn = document.getElementById('visSwitchObjectBtn');
  if (switchBtn) switchBtn.style.display = 'none';
  var countEl = document.getElementById('visHaltCount');
  if (countEl) countEl.textContent = '';
  visRepStartTime = Date.now();

  var sessionWrap = document.getElementById('visObjectSession');
  var repFlash = document.getElementById('visRepFlash');
  var stateLabel = document.getElementById('visStateLabel');
  var holdLabel = document.getElementById('visHoldLabel');
  var lostBtn = document.getElementById('visLostBtn');
  var beginRepBtn = document.getElementById('visBeginRepBtn');

  // Hide study elements, show active rep UI
  if (repFlash) repFlash.style.display = 'none';
  if (stateLabel) stateLabel.textContent = visOpenEyesMode ? 'Eyes open.' : 'Eyes closed.';
  if (holdLabel) holdLabel.style.display = '';
  if (lostBtn) lostBtn.style.display = '';
  if (beginRepBtn) beginRepBtn.style.display = 'none';
  var refreshBtn2 = document.getElementById('visRefreshBtn');
  if (refreshBtn2) refreshBtn2.style.display = '';

  // Show object — linger 5s then fade out in both modes
  if (sessionWrap) {
    sessionWrap.innerHTML = renderVisObject(currentVisObject, 260);
    sessionWrap.style.transition = '';
    sessionWrap.style.opacity = '1';
    visObjFadeTimeout = setTimeout(function() {
      sessionWrap.style.transition = 'opacity 1.2s ease';
      sessionWrap.style.opacity = '0';
      visObjFadeTimeout = setTimeout(function() {
        sessionWrap.innerHTML = '';
        sessionWrap.style.transition = '';
        sessionWrap.style.opacity = '1';
      }, 1200);
    }, 5000);
  }

  updateRepCount();
}

function tickVisDualTimer() {
  var now = Date.now();
  var sessionSec = Math.floor((now - visSessionStartTime) / 1000);
  var sessionEl = document.getElementById('visSessionTimer');
  var repEl = document.getElementById('visRepTimer');
  if (sessionEl) sessionEl.textContent = fmtTimer(sessionSec);
  if (repEl) {
    if (visRepActive) {
      var pauseOffset = visRefreshPauseStart ? (now - visRefreshPauseStart) : 0;
      var repSec = Math.floor((now - visRepStartTime - visRepPausedMs - pauseOffset) / 1000);
      repEl.textContent = fmtTimer(Math.max(0, repSec));
    } else {
      repEl.textContent = '—';
    }
  }
  visTimerHandle = requestAnimationFrame(tickVisDualTimer);
}

function updateRepCount() {
  var el = document.getElementById('visRepCount');
  if (!el) return;
  // Only show counter when a rep is actively running
  if (!visRepActive) {
    el.textContent = '';
  } else {
    el.textContent = visReps.length > 0
      ? 'rep ' + (visReps.length + 1) + '  ·  ' + visReps.length + ' completed'
      : 'rep 1';
  }
}

function imageFaded() {
  visRepActive = false;
  clearTimeout(visObjFadeTimeout);
  visObjFadeTimeout = null;
  var repSec = Math.floor((Date.now() - visRepStartTime - visRepPausedMs) / 1000);
  visReps.push({ seconds: repSec, object: currentVisObject, halts: visHalts });

  // Show rep result and new object to study
  var repFlash = document.getElementById('visRepFlash');
  var repTimeEl = document.getElementById('visRepTime');
  var stateLabel = document.getElementById('visStateLabel');
  var holdLabel = document.getElementById('visHoldLabel');
  var lostBtn = document.getElementById('visLostBtn');
  var beginRepBtn = document.getElementById('visBeginRepBtn');
  var sessionWrap = document.getElementById('visObjectSession');

  // Show how long they held it
  if (repTimeEl) repTimeEl.textContent = repSec;
  if (repFlash) repFlash.style.display = 'block';
  if (holdLabel) holdLabel.style.display = 'none';
  if (lostBtn) lostBtn.style.display = 'none';
  var refreshBtn = document.getElementById('visRefreshBtn');
  if (refreshBtn) refreshBtn.style.display = 'none';

  // Display same object for next rep
  if (stateLabel) stateLabel.textContent = '';
  if (sessionWrap) {
    sessionWrap.style.opacity = '1';
    sessionWrap.style.marginTop = '16px';
    sessionWrap.innerHTML = renderVisObject(currentVisObject, 260);
  }

  // Show switch object button between reps
  var switchBtn = document.getElementById('visSwitchObjectBtn');
  if (switchBtn) switchBtn.style.display = '';

  // Show begin rep button with next rep number
  if (beginRepBtn) {
    beginRepBtn.textContent = 'Begin Rep ' + (visReps.length + 1);
    beginRepBtn.style.display = '';
  }
  updateRepCount();
}

function endVisSession() {
  cancelAnimationFrame(visTimerHandle);
  hideVisRefresh();
  // Only record in-progress rep if user actually started it (not just studying)
  if (visRepActive && visRepStartTime) {
    var repSec = Math.floor((Date.now() - visRepStartTime - visRepPausedMs) / 1000);
    if (repSec > 2) visReps.push({ seconds: repSec, object: currentVisObject, halts: visHalts });
  }
  showVisSessionResult();
}

function showVisSessionResult() {
  var totalSec = Math.floor((Date.now() - visSessionStartTime) / 1000);
  var bestRep = visReps.reduce(function(a,b) { return b.seconds > a.seconds ? b : a; }, { seconds: 0 });

  document.getElementById('visResultSub').textContent =
    visReps.length + ' rep' + (visReps.length !== 1 ? 's' : '') + ' · session ' + fmtTimer(totalSec);
  document.getElementById('visNotes').value = '';
  document.getElementById('visAdaptWrap').innerHTML = '';

  // Render reps list
  var wrap = document.getElementById('visRepsWrap');
  if (wrap) {
    wrap.innerHTML = visReps.map(function(r, i) {
      var isBest = r.seconds === bestRep.seconds && i === visReps.indexOf(bestRep);
      var haltStr = r.halts ? r.halts + ' halt' + (r.halts !== 1 ? 's' : '') : '';
    return '<div style="display:flex; justify-content:space-between; align-items:center; padding:10px 14px; background:var(--surface); border:1px solid var(--border); border-radius:6px;">'
        + '<div style="display:flex; align-items:center; gap:10px;">'
        + renderVisObject(r.object, 28)
        + '<div><div style="font-size:0.625rem; letter-spacing:.1em; color:var(--muted);">Rep ' + (i+1) + ' · ' + r.object.label + '</div>'
        + (haltStr ? '<div style="font-size:0.5625rem; color:#d4956e; opacity:0.7;">' + haltStr + '</div>' : '')
        + '</div>'
        + '</div>'
        + '<div style="display:flex; align-items:center; gap:8px;">'
        + (isBest ? '<span style="font-size:0.5rem; letter-spacing:.1em; color:#d4956e;">best</span>' : '')
        + '<span style="font-family:serif; font-size:1.25rem; color:#d4b08e;">' + fmtTimer(r.seconds) + '</span>'
        + '</div>'
        + '</div>';
    }).join('');
  }

  saveVisSessionResult();
}

function saveVisSessionResult() {
  releaseExerciseWakeLock();
  var notes = document.getElementById('visNotes').value.trim();
  var totalXP = visReps.reduce(function(a,r) { return a + r.seconds; }, 0);
  var bestSec = visReps.reduce(function(a,r) { return r.seconds > a ? r.seconds : a; }, 0);
  var bestCleanSec = visReps.reduce(function(a,r) { return r.halts === 0 && r.seconds > a ? r.seconds : a; }, 0);
  var totalHalts = visReps.reduce(function(a,r) { return a + (r.halts || 0); }, 0);

  concState.xp += totalXP;
  if (isConcNewSession()) concState.totalSessions++;
  if (bestSec > concState.bestSeconds) concState.bestSeconds = bestSec;

  var concDidLevelUp2 = awardLevelUps(concState, concSumXpToLevel, concXpForLevel);

  var _visWallSec = visSessionStartTime ? Math.floor((Date.now() - visSessionStartTime) / 1000) : 0;
  var _akashaDeltaVis = recordExerciseCompletion({
    entry: {
      date: new Date().toISOString(),
      seconds: bestSec,
      cleanSeconds: bestCleanSec,
      halts: totalHalts,
      sessionDurationSec: _visWallSec,
      eyesMode: visOpenEyesMode ? 'open' : 'closed',
      xpEarned: totalXP,
      reps: visReps.length,
      visualReps: visReps.map(function(rep) {
        return { seconds:rep.seconds, halts:rep.halts || 0, object:rep.object && rep.object.label ? rep.object.label : '' };
      }),
      notes: notes,
      type: visMultiSense ? 'multi-sense' : 'visualization',
      object: visReps.length > 0 ? visReps[0].object.label : ''
    },
    exId: visMultiSense ? 'multisense' : 'visual',
    omniaSeconds: totalXP,
    reachedRec: omniaReachedRecommendation(visMultiSense ? 'multisense' : 'visual', _visWallSec)
  });
  // Multi-Sense is an advanced drill: Dark Matter on top from Prestige 3.
  var _visDm = visMultiSense && typeof mintDarkMatterFromPractice === 'function'
    ? mintDarkMatterFromPractice(DARK_MATTER_PER_ADVANCED) : 0;

  currentVisObject = pickVisObject();
  var wrap = document.getElementById('visPreviewWrap');
  if (wrap) wrap.innerHTML = renderVisObject(currentVisObject, 175);

  var _concDidLevelUpVis = concDidLevelUp2;
  var _visOriginMode = currentMode;
  var _totalSecVis = Math.floor((Date.now() - visSessionStartTime) / 1000);
  if (_concDidLevelUpVis && typeof completionFlowQueueLevelUp === 'function') {
    completionFlowQueueLevelUp(concState.level, 'concentration');
  }
  showSessionComplete({
    title: visMultiSense ? 'Scene held.' : 'Sharp as ever.',
    sub: visReps.length + ' rep' + (visReps.length !== 1 ? 's' : ''),
    xp: totalXP,
    akashaDelta: _akashaDeltaVis,
    stat3: { label: 'Session', color: 'blue', value: fmtTimer(_totalSecVis) },
    omniaMsg: _visDm ? '+' + _visDm + ' ◆ Dark Matter.' : null,
    onDone: function() {
      renderConcHome();
      showScreen('homeScreen');
      returnAfterExercise(_visOriginMode);
    }
  });
}

// ── Exercise tab switching ──
var currentExercise = 'clock';
var concHistoryFrom = 'home';
var concHistoryFilter = 'all';
// Which tab was active when the exercise setup screen was opened — 'guide'
// if launched from a Guide Path card, otherwise 'concentration'. Lets the
// setup screen's Back button return to wherever the user actually came
// from, the same way a completed session already does via returnAfterExercise.
var exSetupOriginMode = 'concentration';

var EXERCISE_DEFS = {
  clock: {
    icon: '&#9200;',
    name: 'Clock Exercise',
    desc: '',
    setupHTML: function() {
      var best = (concState.history || []).reduce(function(b, s) {
        return isClockSession(s) && s.seconds > b ? s.seconds : b;
      }, 0);
      var mastered = best >= 900;

      // ── Hero clock face (matches the in-session clock styling) ──
      var ticks = '';
      for (var t = 0; t < 12; t++) {
        var ang = t * 30 * Math.PI / 180;
        var x1 = (120 + Math.sin(ang) * 96).toFixed(1), y1 = (120 - Math.cos(ang) * 96).toFixed(1);
        var x2 = (120 + Math.sin(ang) * 104).toFixed(1), y2 = (120 - Math.cos(ang) * 104).toFixed(1);
        ticks += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
      }
      var _ct = getClockTheme();
      var _faceFill = (_ct.face && _ct.face !== 'none') ? _ct.face : 'rgba(224,124,58,.045)';
      var _heroBg = (_ct.bg && _ct.bg !== 'none') ? _ct.bg : '';
      var heroHtml = '<div class="clk-hero-card" id="clkHeroCard"' + (_heroBg ? ' style="background:' + _heroBg + ';"' : '') + '>'
        + '<div class="clk-hero" id="clkHero"><div class="clk-hero-glow"></div>'
        + '<svg viewBox="0 0 240 240" width="148" height="148" id="clkHeroSvg">'
        +   '<circle class="clk-face" cx="120" cy="120" r="112" fill="' + _faceFill + '"/>'
        +   '<circle class="clk-rim" cx="120" cy="120" r="112"/>'
        +   '<circle class="clk-rim-inner" cx="120" cy="120" r="104"/>'
        +   '<g class="clk-ticks" stroke="' + _ct.ticks + '">' + ticks + '</g>'
        +   '<line class="clk-hand" x1="120" y1="120" x2="120" y2="30" stroke="' + _ct.hand + '" style="animation:none;"/>'
        +   '<circle class="clk-hub" cx="120" cy="120" r="6" fill="' + _ct.hand + '"/>'
        + '</svg></div>'
        + '<button type="button" class="clk-customize-btn" onclick="openClockSettings(\'exSetupScreen\')">Customize in Settings &#8594;</button>'
        + '</div>';

      // ── Record ──
      var recordHtml = '<div class="clk-record"><div class="clk-record-label">Your Record</div>';
      if (best > 0) {
        var rTime = best >= 60
          ? Math.floor(best / 60) + '<small>m</small> ' + (best % 60) + '<small>s</small>'
          : best + '<small>s</small>';
        recordHtml += '<div class="clk-record-time">' + rTime + '</div>';
      } else {
        recordHtml += '<div class="clk-record-none">Not set yet</div>';
      }
      recordHtml += '</div>';

      // ── Progress track: a single 0 → 15 min arc with a 10 min waypoint ──
      var fillPct = Math.min(100, best / 900 * 100);
      var mark10 = 600 / 900 * 100; // 66.7%
      var trackHtml;
      if (mastered) {
        trackHtml = '<div class="clk-mastered">'
          + '<div class="clk-mastered-t">This exercise has been mastered</div>'
          + '<div class="clk-mastered-s">Fifteen minutes of unbroken focus</div>'
          + '</div>';
      } else {
        trackHtml = '<div class="clk-track-wrap">'
          + '<div class="clk-track-top"><span class="l">Progress</span><span class="r">Goal · 15 min</span></div>'
          + '<div class="clk-track">'
          +   '<div class="clk-track-fill" style="width:' + fillPct.toFixed(1) + '%;"></div>'
          +   '<div class="clk-track-mark" style="left:' + mark10.toFixed(1) + '%;"></div>'
          + '</div>'
          + '<div class="clk-track-foot">'
          +   '<span style="left:0; transform:none;">0</span>'
          +   '<span style="left:' + mark10.toFixed(1) + '%;">10 min</span>'
          +   '<span style="right:0; left:auto; transform:none;">15 min</span>'
          + '</div>'
          + '</div>';
      }

      // ── Omnia's head peeks over the top-right of the preview card and
      //    beckons a tap to open the full-screen tutorial. ──
      var omniaHtml = '<button type="button" class="clk-omnia-peek" onclick="openExExplainer(\'clock\')" aria-label="Open tutorial">'
        + '<span class="clk-omnia-peek-head"><span class="clk-omnia-spin">' + omniaHeadOnlySVG(34, 32) + '</span></span>'
        + '</button>';

      var historyHtml = '<button type="button" class="clk-history-link" onclick="concHistoryFrom=\'exSetupScreen\'; concHistoryFilter=\'clock\'; renderConcHistory(); showScreen(\'concHistoryScreen\');">View History</button>';

      return '<div class="clk-setup">' + omniaHtml + heroHtml + recordHtml + trackHtml + historyHtml + '</div>';
    },
    begin: function() { startConcentration(); }
  },
  visual: {
    icon: '&#128065;',
    name: 'Visualization',
    // No instruction block — Omnia's head above the picker opens the tutorial.
    desc: '',
    setupHTML: function() { setVisMode(false); return buildVisualizationSetupHTML(); },
    begin: function() {
      startVisSession();
    }
  },
  elements: {
    icon: '🜂',
    name: 'Elemental Work',
    desc: '',
    setupHTML: function() { return buildElementsSetupHTML(); },
    begin: function() { elBegin(); }
  },
  multisense: {
    icon: '🎵',
    name: 'Multi-Sense Visualization',
    // The landing carries the framing now, so the description block would just
    // repeat it above the scene card.
    desc: '',
    // Visualization's engine in Multi-Sense mode: video clips with sound.
    setupHTML: function() { setVisMode(true); return buildVisualizationSetupHTML(); },
    begin: function() { startVisSession(); }
  },
  auditory: {
    icon: '&#127911;',
    name: 'Auditory',
    // No instruction block — Omnia's head beside the grid opens the tutorial.
    desc: '',
    setupHTML: function() {
      // Reuses the Senses eyes picker markup; --sn-rgb re-tints it to Auditory.
      var audEyesHtml = (typeof audEyesOptionsHTML === 'function')
        ? '<div class="sense-eyes-picker" style="--sn-rgb:110,184,164;">'
          + '<div class="sense-choice-label">Practice mode</div>'
          + '<div class="sense-eyes-options" id="audEyesRow">' + audEyesOptionsHTML()
          + '</div></div>'
        : '';
      return '<div class="aud-setup">'
        + '<div class="aud-setup-head">'
        + '<div class="vis-object-label" style="margin:0;">Choose a sound</div>'
        + '<button type="button" class="aud-omnia-peek" onclick="openExExplainer(\'auditory\')" aria-label="How Auditory works">'
        + '<span class="clk-omnia-peek-head"><span class="clk-omnia-spin">' + omniaHeadOnlySVG(34, 32) + '</span></span>'
        + '</button>'
        + '</div>'
        + audEyesHtml
        + '<div class="sound-grid" id="soundGrid"></div></div>';
    },
    begin: function() { startAuditorySession(); }
  },
  sense: {
    icon: '&#10042;',
    name: 'Sense Concentration',
    // No instruction block — Omnia's head in the setup opens the tutorial.
    desc: '',
    setupHTML: function() { return buildSenseSetupHTML(); },
    begin: function() { startSenseSession(); }
  },
  thought: {
    icon: '&#9711;',
    name: 'Thought Control',
    // No instruction block — Omnia's head in the setup opens the tutorial.
    desc: '',
    setupHTML: function() { return buildTCSetupHTML(); },
    begin: function() { startThoughtControl(); }
  },
  asana: {
    icon: '&#129485;',
    name: 'Asana',
    desc: 'Sit completely motionless for the full duration. No fidgeting, no adjusting, no scratching. An alarm will sound when the session ends.',
    setupHTML: function() {
      var as = guideAsanaStats();
      var html = '<div style="margin-bottom:20px;">'
        + '<div style="font-size:0.5625rem; letter-spacing:.2em; text-transform:uppercase; color:var(--muted); margin-bottom:2px; font-family:\'DM Mono\',monospace;">Session Target</div>';
      if (as.showStepper) {
        var stepVal = as.qualTarget;
        var capNote = as.locked
          ? 'your chosen start · auto-advance off'
          : (as.cap || 30) + ' min reached · adjust freely';
        html += '<div class="asana-stepper">'
          + '<button class="asana-step-btn" onclick="adjustAsanaDuration(-1)">&#8722;</button>'
          + '<div class="asana-step-val" id="asanaStepperVal">' + stepVal + ' min</div>'
          + '<button class="asana-step-btn" onclick="adjustAsanaDuration(1)">&#43;</button>'
          + '</div>'
          + '<div style="text-align:center; font-size:0.5625rem; color:var(--muted); font-family:\'DM Mono\',monospace; letter-spacing:.08em; margin-top:6px;">' + capNote + '</div>';
      } else {
        var pct = Math.round((as.qualAtTier / as.tierRequired) * 100);
        var sessWord = as.tierRequired === 1 ? 'session' : 'sessions';
        var remaining = as.tierRequired - as.qualAtTier;
        var nextTier = as.qualTarget + 1;
        html += '<div class="asana-tier-block">'
          + '<div class="asana-tier-num">' + as.qualTarget + '</div>'
          + '<div class="asana-tier-unit">min</div>'
          + '</div>'
          + '<div class="asana-tier-bar"><div class="asana-tier-bar-fill" style="width:' + pct + '%;"></div></div>'
          + '<div class="asana-tier-prog" style="text-align:center; margin-top:8px;">' + as.qualAtTier + ' / ' + as.tierRequired + ' ' + sessWord + ' · ' + remaining + ' more to reach ' + nextTier + ' min</div>';
      }
      html += '</div>'
        + '<div style="text-align:center; padding:8px 0; font-size:0.6875rem; color:var(--muted); line-height:1.6; font-family:\'Cormorant Garamond\',serif; font-style:italic;">Settle into your posture before beginning.<br>An alarm will sound when the time is up.</div>';
      return html;
    },
    begin: function() { startAsana(); }
  }
};

// Per-exercise banner styling. `rgb` drives all the colour washes/glows via a
// CSS var; `light` is the title colour; `symInner` is rendered at two sizes
// (foreground symbol + faint background watermark) for depth.
var EX_BANNER_CONFIG = {
  // Gold, matching the Multi-Sense card's --conc-card-accent on the Concentration
  // home. Without an entry here the banner silently fell back to the Clock's.
  multisense: {
    rgb: '212,184,110', light: '#e8cf8a', label: 'Concentration · Advanced',
    title: 'Multi-Sense',
    tagline: 'Hold a whole scene at once.',
    symInner:
      '<circle cx="50" cy="50" r="34" stroke="#e8cf8a" stroke-width="2" opacity="0.5"/>'
      + '<circle cx="50" cy="50" r="7" fill="#e8cf8a" opacity="0.9"/>'
      + '<path d="M50 16v14M50 70v14M16 50h14M70 50h14" stroke="#e8cf8a" stroke-width="2.4" stroke-linecap="round" opacity="0.85"/>'
      + '<path d="M26 26l10 10M74 26L64 36M26 74l10-10M74 74L64 64" stroke="#e8cf8a" stroke-width="2" stroke-linecap="round" opacity="0.55"/>',
  },
  elements: {
    rgb: '212,128,90', light: '#e8a888', label: 'Soul · Step III',
    title: 'Elemental Work',
    tagline: 'Breathe in the element. Release it entirely.',
    symInner:
      '<path d="M50 14 L82 70 L18 70 Z" stroke="#e0603a" stroke-width="2.4" stroke-linejoin="round" opacity="0.9"/>'
      + '<path d="M50 86 L18 30 L82 30 Z" stroke="#4fb0a8" stroke-width="2" stroke-linejoin="round" opacity="0.6"/>'
      + '<path d="M28 50 L72 50" stroke="#6f9fe0" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>'
      + '<circle cx="50" cy="50" r="6" fill="#c8a24a" opacity="0.9"/>',
  },
  clock: {
    rgb: '224,124,58', light: '#e8a070', label: 'Concentration', title: 'Clock',
    tagline: 'Watch the seconds hand.',
    symInner:
      '<circle cx="50" cy="50" r="38" stroke="#e8a070" stroke-width="2.2" opacity="0.85"/>'
      + '<circle cx="50" cy="50" r="3.2" fill="#e8a070"/>'
      + '<line x1="50" y1="50" x2="50" y2="24" stroke="#e8a070" stroke-width="3" stroke-linecap="round"/>'
      + '<line x1="50" y1="50" x2="71" y2="50" stroke="#e8a070" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>'
      + '<line x1="50" y1="13" x2="50" y2="19" stroke="#e8a070" stroke-width="2.4" opacity="0.6"/>'
      + '<line x1="50" y1="81" x2="50" y2="87" stroke="#e8a070" stroke-width="2.4" opacity="0.6"/>'
      + '<line x1="13" y1="50" x2="19" y2="50" stroke="#e8a070" stroke-width="2.4" opacity="0.6"/>'
      + '<line x1="81" y1="50" x2="87" y2="50" stroke="#e8a070" stroke-width="2.4" opacity="0.6"/>',
  },
  visual: {
    rgb: '110,159,212', light: '#8ab8e0', label: 'Concentration · Visualization',
    tagline: 'Hold a still image without it fading.',
    symInner:
      '<path d="M9 50 Q50 18 91 50 Q50 82 9 50 Z" stroke="#8ab8e0" stroke-width="2.2" opacity="0.82"/>'
      + '<circle cx="50" cy="50" r="15" stroke="#8ab8e0" stroke-width="2.2" opacity="0.9"/>'
      + '<circle cx="50" cy="50" r="6" fill="#8ab8e0"/>',
  },
  auditory: {
    rgb: '110,184,164', light: '#8eccc0', label: 'Concentration · Auditory',
    tagline: 'Hold a single tone in the mind.',
    symInner:
      '<line x1="50" y1="18" x2="50" y2="82" stroke="#8eccc0" stroke-width="2.2" stroke-linecap="round" opacity="0.4"/>'
      + '<path d="M50 30 Q70 40 70 50 Q70 60 50 70" stroke="#8eccc0" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.85"/>'
      + '<path d="M50 20 Q84 36 84 50 Q84 64 50 80" stroke="#8eccc0" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.5"/>'
      + '<path d="M50 42 Q58 46 58 50 Q58 54 50 58" stroke="#8eccc0" stroke-width="2.4" stroke-linecap="round" fill="none"/>',
  },
  thought: {
    rgb: '120,152,184', light: '#98b4cc', label: 'Concentration · Thought Control',
    tagline: 'Still the stream. Fewer thoughts.',
    symInner:
      '<circle cx="50" cy="50" r="36" stroke="#98b4cc" stroke-width="2.2" opacity="0.85"/>'
      + '<circle cx="50" cy="50" r="22" stroke="#98b4cc" stroke-width="1.8" opacity="0.45"/>'
      + '<circle cx="50" cy="50" r="6" fill="#98b4cc" opacity="0.7"/>',
  },
  asana: {
    rgb: '196,120,120', light: '#d49898', label: 'Concentration · Asana',
    tagline: 'Sit motionless. Total stillness.',
    symInner:
      '<circle cx="50" cy="24" r="9" stroke="#d49898" stroke-width="2.2" opacity="0.88"/>'
      + '<path d="M50 33 L50 56" stroke="#d49898" stroke-width="2.4" stroke-linecap="round" opacity="0.72"/>'
      + '<path d="M28 48 L50 42 L72 48" stroke="#d49898" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.7"/>'
      + '<path d="M30 72 Q50 56 70 72" stroke="#d49898" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.78"/>',
  },
  sense: {
    rgb: '207,143,176', light: '#e0a8c4', label: 'Concentration · Senses', title: 'Senses',
    tagline: 'Hold an imagined sensation.',
    symInner:
      '<circle cx="50" cy="50" r="13" stroke="#e0a8c4" stroke-width="2.4" opacity="0.9"/>'
      + '<circle cx="50" cy="22" r="8" stroke="#e0a8c4" stroke-width="2.2" opacity="0.85"/>'
      + '<circle cx="26" cy="64" r="8" stroke="#e0a8c4" stroke-width="2.2" opacity="0.6"/>'
      + '<circle cx="74" cy="64" r="8" stroke="#e0a8c4" stroke-width="2.2" opacity="0.6"/>',
  },
};

function updateExSetupBanner(ex) {
  var cfg = EX_BANNER_CONFIG[ex] || EX_BANNER_CONFIG.clock;
  var banner = document.getElementById('exSetupBanner');
  if (!banner) return;
  banner.style.setProperty('--exb-rgb', cfg.rgb);
  banner.style.setProperty('--exb-light', cfg.light);
  banner.classList.toggle('ex-banner--no-ripple', ex === 'clock');
  var label = document.getElementById('exBannerLabel');
  var title = document.getElementById('exBannerTitle');
  var tag   = document.getElementById('exBannerTagline');
  var sym   = document.getElementById('exBannerSym');
  var wm    = document.getElementById('exBannerWatermark');
  if (label) label.textContent = cfg.label || 'Concentration';
  if (title) {
    title.textContent = cfg.title || (EXERCISE_DEFS[ex] && EXERCISE_DEFS[ex].name) || '';
    title.classList.toggle('clk-title-glow', ex === 'clock');
  }
  if (tag)   tag.textContent = cfg.tagline || '';
  if (sym)   sym.innerHTML = '<svg width="96" height="96" viewBox="0 0 100 100" fill="none">' + cfg.symInner + '</svg>';
  if (wm)    wm.innerHTML = '<svg width="220" height="220" viewBox="0 0 100 100" fill="none">' + cfg.symInner + '</svg>';
}

// Omnia's crystal — used as the clickable "explain this exercise" head.
// Just Omnia's crystalline head (the top diamond) — no body. Used where we
// want a large, clear head-only beacon (e.g. the Clock tutorial peek).
function omniaHeadOnlySVG(w, h) {
  return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 56 52" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<defs>'
    +   '<clipPath id="omniaHeadClip"><polygon points="28,3 53,24 28,49 3,24"/></clipPath>'
    +   '<linearGradient id="omniaShineGrad" x1="0" y1="0" x2="1" y2="0">'
    +     '<stop offset="0" stop-color="#ffffff" stop-opacity="0"/>'
    +     '<stop offset="0.5" stop-color="#ffffff" stop-opacity="0.9"/>'
    +     '<stop offset="1" stop-color="#ffffff" stop-opacity="0"/>'
    +   '</linearGradient>'
    + '</defs>'
    + '<polygon points="28,3 53,24 28,49 3,24" fill="#ceeaff" stroke="#90cce8" stroke-width="1" opacity=".95"/>'
    + '<polygon points="28,3 53,24 28,24" fill="#e8f8ff" opacity=".55"/>'
    + '<polygon points="28,3 3,24 28,24" fill="#b4daf5" opacity=".35"/>'
    + '<polygon points="28,49 53,24 28,24" fill="#a8d4f0" opacity=".42"/>'
    + '<polygon points="28,49 3,24 28,24" fill="#9ccdf0" opacity=".55"/>'
    + '<g clip-path="url(#omniaHeadClip)"><rect class="clk-omnia-shine" x="-4" y="-6" width="14" height="64" fill="url(#omniaShineGrad)"/></g>'
    + '</svg>';
}

function omniaHeadSVG(w, h) {
  return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 72 118" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<polygon points="36,2 50,14 36,26 22,14" fill="#ceeaff" stroke="#90cce8" stroke-width=".8" opacity=".95"/>'
    + '<polygon points="36,2 50,14 36,13" fill="#e8f8ff" opacity=".55"/>'
    + '<polygon points="36,2 22,14 36,13" fill="#b4daf5" opacity=".35"/>'
    + '<polygon points="36,26 56,37 60,59 36,70 12,59 16,37" fill="#b8dcf5" stroke="#88c4e0" stroke-width=".7" opacity=".88"/>'
    + '<polygon points="36,26 56,37 36,45" fill="#d4ecff" opacity=".44"/>'
    + '<polygon points="36,26 16,37 36,45" fill="#a8d4f0" opacity=".28"/>'
    + '<polygon points="36,70 60,59 52,88 36,100 20,88 12,59" fill="#a8d4f0" stroke="#88c4e0" stroke-width=".7" opacity=".82"/>'
    + '<polygon points="36,100 52,88 36,116" fill="#98c8e8" stroke="#88c4e0" stroke-width=".6" opacity=".7"/>'
    + '<polygon points="36,100 20,88 36,116" fill="#88c0e0" stroke="#88c4e0" stroke-width=".6" opacity=".52"/>'
    + '</svg>';
}

// Condensed, Omnia-voiced walkthroughs shown in the explainer modal.
var EX_EXPLAINERS = {
  clock: {
    title: 'Clock',
    steps: [
      'Watch the <strong>second hand</strong> and keep your eyes and attention fixed on its sweep.',
      'Let <strong>no other thought</strong> enter. The moving hand is the only thing in your mind.',
      'The instant a thought slips in, <strong>tap the screen</strong> — the session ends there.',
      'Your time is logged. Day by day, the gap before the first thought grows longer.'
    ]
  },
  visual: {
    title: 'Visualization',
    steps: [
      'Choose an <strong>image</strong> and study its shape, colour, edges, and proportions until you can recall it precisely.',
      'Begin with <strong>Closed Eyes</strong> and rebuild the image in imagination alone. <strong>Open Eyes</strong> is the advanced successor.',
      'Hold the image <strong>still and vivid</strong>. Tap the screen whenever concentration breaks; each tap records one honest halt.',
      'When the image disappears, tap <strong>Image Faded</strong> to finish the rep, then begin another.',
      'The central goal is a <strong>5:00 uninterrupted hold</strong> in each eye mode, even when the full practice session is longer.'
    ]
  },
  soulmirror: {
    title: 'Soul Mirror',
    steps: [
      'The Mirror holds two columns: <strong>traits to cultivate</strong> and <strong>traits to overcome</strong>.',
      'Work through them <strong>one at a time</strong>. Honesty here is the whole exercise — name what is truly yours.',
      'When a trait is genuinely transformed, mark it <strong>complete</strong> and it darkens. Tapped by mistake? Restore it with the <strong>↩</strong> button.',
      'Use <strong>Mirror Notes</strong> to record what you observe. This is the slow work that reshapes character.'
    ]
  },
  auditory: {
    title: 'Auditory',
    steps: [
      'Choose a <strong>sound</strong> and simply listen. Let it fill the mind completely — nothing else.',
      'When you are settled, tap <strong>Start</strong>. The sound falls silent and you hold it <strong>in imagination alone</strong>.',
      'Each time the mind wanders from the imagined sound, <strong>tap the screen</strong> to log the halt honestly.',
      'When the inner tone collapses, tap <strong>Lost Focus</strong> to end the rep. Rep by rep, the imagined sound grows steady.'
    ]
  },
  autosug: {
    title: 'Autosuggestion',
    steps: [
      'Pick <strong>one trait</strong> from your Soul Mirror to impress upon the subconscious.',
      'Repeat its phrase in the <strong>present tense</strong>, as if it is already true — <strong>tap once</strong> with each repetition.',
      'Reach the day\'s count to complete the session. Repetition, not force, is what <strong>influences the subconscious</strong>.',
      'Return <strong>daily</strong>. The mind accepts as real whatever it is told often enough.'
    ]
  },
  sense: {
    title: 'Senses',
    steps: [
      'Choose a <strong>Feeling</strong>, <strong>Smell</strong>, or <strong>Taste</strong>, then begin with <strong>Closed Eyes</strong> and summon it from imagination alone.',
      '<strong>Open Eyes</strong> is the advanced successor: keep a soft gaze while holding the imagined sensation against the visible world.',
      'Hold it <strong>vividly and unbroken</strong>. Tap the screen whenever concentration breaks; each tap records one honest halt.',
      'When the sensation disappears, tap <strong>Sensation Faded</strong> to finish the rep. Begin again with the same sense or switch to another.',
      'Only a full rep with <strong>no halts</strong> advances mastery: <strong>5:00</strong>, then <strong>7:30</strong>, then <strong>10:00</strong>.'
    ]
  },
  thought: {
    title: 'Thought Control',
    steps: [
      '<strong>Observation</strong>: watch thoughts arise and pass without following them. Tap when you get lost in one.',
      '<strong>Focus</strong>: hold one chosen thought exclusively. Tap the moment another intrudes.',
      '<strong>Vacancy</strong>: hold the mind completely empty — the hardest of the three. Tap at the first flicker of content.',
      'Set your minutes goal and sit until the bell. Each tap is honest bookkeeping — <strong>fewer taps each week</strong> is the progress.'
    ]
  },
  pore: {
    title: 'Pore Breathing',
    steps: [
      'Sit quietly and choose your number of <strong>breaths</strong>. Each breath is one full inhale and exhale.',
      'As you <strong>inhale</strong>, imagine drawing living light in through every pore of the skin.',
      'As you <strong>exhale</strong>, release darkness and fatigue back out through the same pores.',
      'The whole body breathes <strong>as one organ</strong>. With practice, vitality gathers and the breath grows still.'
    ]
  },
  achievements: {
    title: 'Achievements',
    steps: [
      'Every milestone you cross — streaks, sessions, hours held, bodies built — is <strong>recorded here</strong>.',
      'Tap any achievement to see <strong>what it asks</strong> and how close you already are.',
      'Locked ones show the <strong>path to earn them</strong>; earned ones keep the moment you crossed the threshold.',
      'They gather quietly as you practice. Return now and then to see <strong>how far you\'ve come</strong>.'
    ]
  },
  faq: {
    title: 'FAQ',
    steps: [
      'Common questions about practice, progress, and the path are <strong>answered here</strong>.',
      'Tap any question to <strong>expand its answer</strong>; tap again to fold it away.',
      'The answers cover <strong>sync, streaks, exercises, and Omnia</strong> — scroll to find your topic.',
      'This page grows as the practice deepens. Return whenever something is <strong>unclear</strong>.'
    ]
  },
  playground: {
    title: 'Playground',
    steps: [
      'The Playground is the <strong>Laboratory</strong> — a look at practices still brewing.',
      'Each card is an <strong>experiment</strong> in consciousness that isn\'t quite ready yet.',
      'Cards marked <strong>Soon</strong> are on the way, and will open right here once they\'re done.',
      'Check back as the work continues — <strong>new practices</strong> arrive over time.'
    ]
  },
  akasha: {
    title: 'Akasha',
    kind: 'Currency',
    steps: [
      'Akasha is Omnia\'s currency — the <strong>fuel</strong> that builds her bodies and carries her through each Step.',
      'Earn it by <strong>completing exercises</strong>: reaching or beating your recommendation pays the most.',
      'Collect Omnia\'s <strong>daily gift</strong> and claim gifts from the <strong>7x2 Challenge</strong> for a steady bonus on top.',
      'Spend it on <strong>generators, upgrades, and forms</strong>. Your wallet has no limit; each generator\'s reservoir fills until you return to collect it.'
    ]
  },
  meditation: {
    title: 'Meditation Sessions',
    kind: 'Step Progress',
    steps: [
      'A session counts here when you complete an exercise <strong>recommended by Omnia</strong> — normally one assigned on today\'s Guide Path.',
      'For a timed exercise, you must reach <strong>Omnia\'s recommended duration</strong>. Ending early can still save the practice, but it will not advance this Step counter.',
      'Up to <strong>three qualifying sessions per day</strong> count toward Step progress. They may be completed consecutively in the same practice block.',
      'Free-play or unassigned exercises, discarded sessions, and sessions beyond the daily limit <strong>do not advance this counter</strong>.'
    ]
  }
};

var _currentExExplainerKey = null;
function openExExplainer(ex) {
  var data = EX_EXPLAINERS[ex];
  if (!data) return;
  _currentExExplainerKey = ex;
  var omniaEl = document.getElementById('exExplainOmnia');
  var titleEl = document.getElementById('exExplainTitle');
  var kindEl = document.getElementById('exExplainKind');
  var stepsEl = document.getElementById('exExplainSteps');
  if (omniaEl) omniaEl.innerHTML = omniaHeadSVG(54, 88);
  if (titleEl) titleEl.textContent = data.title || 'How it works';
  if (kindEl) kindEl.textContent = data.kind || 'Tutorial';
  if (stepsEl) stepsEl.innerHTML = data.steps.map(function(s, i) {
    return '<div class="ex-explain-step"><div class="ex-explain-step-num">' + (i + 1) + '</div>'
      + '<div class="ex-explain-step-text">' + s + '</div></div>';
  }).join('');
  var overlay = document.getElementById('exExplainOverlay');
  if (overlay) overlay.classList.add('show');
}

function closeExExplainer() {
  var overlay = document.getElementById('exExplainOverlay');
  if (overlay) overlay.classList.remove('show');
}

// TEMPORARY (testing): swipe right off the Akasha explainer to reach a
// per-exercise Akasha breakdown screen. Remove alongside akashaStatsScreen
// and the local ledger entries in omnia-rewards-client.js once the economy's
// been evaluated.
(function() {
  var overlay = document.getElementById('exExplainOverlay');
  if (!overlay) return;
  var startX = 0, startY = 0, tracking = false;
  overlay.addEventListener('touchstart', function(e) {
    tracking = _currentExExplainerKey === 'akasha' && e.touches.length === 1;
    if (!tracking) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  overlay.addEventListener('touchend', function(e) {
    if (!tracking) return;
    tracking = false;
    var touch = e.changedTouches[0];
    var dx = touch.clientX - startX;
    var dy = touch.clientY - startY;
    if (dx > 70 && Math.abs(dy) < 60) {
      closeExExplainer();
      if (typeof renderAkashaStats === 'function') renderAkashaStats();
      showScreen('akashaStatsScreen');
    }
  }, { passive: true });
})();
document.getElementById('akashaStatsBack').addEventListener('click', function() {
  showScreen('homeScreen');
});

// Inline Omnia explainer on the Clock setup screen — expands the steps in place
// with a gentle crystal pop, rather than opening a modal.
function toggleClkOmnia() {
  var el = document.getElementById('clkOmnia');
  if (el) el.classList.toggle('open');
}

function openExerciseSetup(ex) {
  suppressTutorialForExerciseEntry();
  currentExercise = ex;
  exSetupOriginMode = (typeof currentMode !== 'undefined') ? currentMode : 'concentration';
  stopAllAudio();
  var def = EXERCISE_DEFS[ex];
  if (!def) return;
  updateExSetupBanner(ex);
  // Per-exercise ambience hook — CSS keys off data-ex for setup backdrops.
  var scr = document.getElementById('exSetupScreen');
  if (scr) scr.dataset.ex = ex;
  document.getElementById('exSetupIcon').innerHTML = def.icon;
  document.getElementById('exSetupName').textContent = def.name;
  var _descEl = document.getElementById('exSetupDesc');
  var _descHtml = typeof def.desc === 'function' ? def.desc() : (def.desc || '');
  _descEl.innerHTML = _descHtml;
  _descEl.style.display = _descHtml.trim() ? '' : 'none';
  _descEl.style.marginBottom = _descHtml.trim() ? '32px' : '0';
  var contentEl = document.getElementById('exSetupContent');
  var html = typeof def.setupHTML === 'function' ? def.setupHTML() : def.setupHTML;
  contentEl.innerHTML = html;
  showScreen('exSetupScreen');
  // Wire dynamic content AFTER screen is shown so elements are in visible DOM
  if (ex === 'visual' || ex === 'multisense') {
    setupVisPreview();
  }
  if (ex === 'auditory') { buildSoundGrid(); }
  if (ex === 'clock') { activeClockEditPart = null; applyHeroClockTheme(); }
  // Thought Control: seed the Minutes stepper from the auto-advancing
  // recommendation (per selected discipline) so it climbs with practice —
  // matching how Asana's setup seeds from its target. Rebuild the content so
  // the freshly-seeded value shows. Manual +/- still lets you deviate for the
  // session; the next open re-seeds to the current recommendation.
  if (ex === 'thought' && typeof guideThoughtTargetMinutes === 'function' && typeof guideThoughtStats === 'function') {
    try {
      tcDuration = guideThoughtTargetMinutes(tcMode, guideThoughtStats()) || tcDuration;
      contentEl.innerHTML = typeof def.setupHTML === 'function' ? def.setupHTML() : def.setupHTML;
    } catch (e) {}
  }
  // Give the Clock's Begin button a glowing copper treatment to match the
  // rest of its themed setup page; other exercises keep the plain style.
  var _beginBtn = document.getElementById('exSetupBeginBtn');
  if (_beginBtn) _beginBtn.classList.toggle('clk-begin-glow', ex === 'clock');
}

function setAsanaDuration(min) {
  localStorage.setItem('presence_asana_duration', min);
}

function adjustAsanaDuration(delta) {
  var next;
  var floor = (typeof guideFloorMin === 'function') ? guideFloorMin('asana') : 0;
  if (floor) {
    // Advanced override active → the stepper edits that starting floor.
    next = guideClamp(floor + delta, 1, GUIDE_FLOOR_CAP);
    if (!guideState._advancedFloors) guideState._advancedFloors = {};
    guideState._advancedFloors.asana = next;
    saveGuideState(guideState);
  } else {
    // Foundational ceiling → free manual duration.
    var current = parseInt(localStorage.getItem('presence_asana_duration'), 10) || 30;
    next = Math.max(1, Math.min(GUIDE_FLOOR_CAP, current + delta));
    localStorage.setItem('presence_asana_duration', next);
  }
  var el = document.getElementById('asanaStepperVal');
  if (el) el.textContent = next + ' min';
}

// Exercise card clicks. Every Step's grid shares one handler, so a card
// behaves the same whichever Step it sits under.
// Soul Mirror, Pore Breathing and Autosuggestion live on the Soul Mirror
// screen; their cards open it on the matching tab and mode.
function openSoulMirrorFromCard(tab, mode) {
  if (typeof _smOriginMode !== 'undefined') _smOriginMode = 'concentration';
  suppressTutorialForExerciseEntry();
  if (mode) soulMirrorMode = mode;
  var accent = tab === 'breathing' ? '#8ecce0' : '#c4a8d4';
  var underline = tab === 'breathing' ? '#6eaec4' : '#a47eb8';
  document.querySelectorAll('.soul-tab').forEach(function(t) {
    t.style.borderBottomColor = 'transparent';
    t.style.color = 'var(--muted)';
  });
  var activeTab = document.querySelector('.soul-tab[data-tab="' + tab + '"]');
  if (activeTab) { activeTab.style.borderBottomColor = underline; activeTab.style.color = accent; }
  var smDd = document.getElementById('soulMirrorDropdown');
  if (smDd) smDd.style.display = 'none';
  soulMirrorShowPanel(tab);
  if (tab === 'mirror' && soulMirrorMode === 'mirror') renderSoulMirrorTraits();
  showScreen('soulMirrorScreen');
}

function openConcCard(ex) {
  if (ex === 'soulmirror') openSoulMirrorFromCard('mirror', 'mirror');
  else if (ex === 'autosug') openSoulMirrorFromCard('mirror', 'autosug');
  else if (ex === 'pore') openSoulMirrorFromCard('breathing');
  else openExerciseSetup(ex);
}

// Multi-Sense once had no setup screen and its card went straight to
// def.begin(); every card now routes through openExerciseSetup so
// exSetupScreen's data-ex/content are always freshly set.
document.getElementById('concStepGrids').addEventListener('click', function(e) {
  var card = e.target.closest('.exercise-card[data-exercise]');
  if (card) openConcCard(card.dataset.exercise);
});

// ── Discard session (red X button on all session screens) ─
function discardSession(type, _c) {
  if (!_c) { showConfirm('Discard Session', 'No data will be saved.', function(){ discardSession(type, true); }); return; }
  switch (type) {
    case 'awareness':
      releaseExerciseWakeLock();
      clearTimeout(sessionTimerHandle);
      sessionStartTime = null;
      renderHome();
      showScreen('homeScreen');
      break;
    case 'clock':
      releaseExerciseWakeLock();
      if (concCountInterval) { clearInterval(concCountInterval); concCountInterval = null; }
      if (concAutoStopTimer) { clearTimeout(concAutoStopTimer); concAutoStopTimer = null; }
      cancelAnimationFrame(concTimerHandle);
      concStartTime = null;
      concPendingBegin = false;
      var cd = document.getElementById('clockCountdown');
      if (cd) { cd.classList.remove('show'); cd.textContent = ''; }
      showScreen('homeScreen');
      switchMode('concentration');
      break;
    case 'vis':
      releaseExerciseWakeLock();
      cancelAnimationFrame(visTimerHandle);
      visTimerHandle = null;
      visSessionStartTime = null;
      stopAllAudio();
      showScreen('homeScreen');
      switchMode('concentration');
      break;
    case 'auditory':
      releaseExerciseWakeLock();
      cancelAnimationFrame(audTimerHandle);
      stopAllAudio();
      stopWaveAnimation();
      audRepActive = false;
      audSessionStartTime = null;
      showScreen('homeScreen');
      switchMode('concentration');
      break;
    case 'tc':
      releaseExerciseWakeLock();
      cancelAnimationFrame(tcTimerHandle);
      clearInterval(_tcAlarmInterval);
      _tcAlarmInterval = null;
      // A discard mid pre-session-countdown must cancel the pending
      // interval/timer too, or the session silently begins in the
      // background after the user has already left the screen.
      clearInterval(_tcCountInterval);
      _tcCountInterval = null;
      clearTimeout(_tcCountBeginTimer);
      _tcCountBeginTimer = null;
      tcStartTime = null;
      var tco = document.getElementById('tcTimesUpOverlay');
      if (tco) tco.style.display = 'none';
      var tcc = document.getElementById('tcCountdownOverlay');
      if (tcc) tcc.style.display = 'none';
      showScreen('homeScreen');
      switchMode('concentration');
      break;
    case 'asana':
      clearTimeout(asanaTimerHandle);
      asanaTimerHandle = null;
      asanaStartTime = null;
      // A discard mid pre-session-countdown must cancel the pending
      // interval/timer too, or the session silently begins in the
      // background after the user has already left the screen.
      clearInterval(_asanaCountInterval);
      _asanaCountInterval = null;
      clearTimeout(_asanaCountBeginTimer);
      _asanaCountBeginTimer = null;
      var asc = document.getElementById('asanaCountdownOverlay');
      if (asc) asc.style.display = 'none';
      releaseExerciseWakeLock();
      showScreen('homeScreen');
      switchMode('concentration');
      break;
    case 'sense':
      clearInterval(senseTimerHandle);
      senseTimerHandle = null;
      senseSessionStartTime = null;
      senseRepStartTime = null;
      senseRepActive = false;
      releaseExerciseWakeLock();
      showScreen('homeScreen');
      switchMode('concentration');
      break;
    case 'prayer':
      releaseExerciseWakeLock();
      cancelAnimationFrame(prayerSessionTimerHandle);
      prayerSessionTimerHandle = null;
      prayerSessionStart = null;
      _pendingPrayer = null;
      showScreen('homeScreen');
      switchMode('prayer');
      break;
  }
}

// ── Step view ──────────────────────────────────────────
// The Concentration exercises are grouped by Bardon's Steps. Every Step is
// open to practice. The
// Step last viewed is remembered, and a first visit opens on Omnia's own
// Step (or the last one that has exercises yet).
var CONC_STEP_KEY = 'presence_conc_step';
var CONC_STEPS_WITH_EXERCISES = 3;

function concDefaultStep() {
  try {
    var saved = parseInt(localStorage.getItem(CONC_STEP_KEY), 10);
    if (saved >= 1 && saved <= 10) return saved;
  } catch (e) {}
  var reached = (typeof omniaState !== 'undefined' && omniaState && omniaState.bardonStep) || 1;
  return Math.max(1, Math.min(reached, CONC_STEPS_WITH_EXERCISES));
}

// The Steps are pages of one pager. The gesture is handled here rather than by
// native scroll-snap, which on iOS could stall between two pages. One number,
// _concPos (0 = Step I, 1.5 = halfway from II to III), places both the pages
// and the numerals, so the numeral lights up in step with the finger.
var CONC_STEP_COUNT = 10;
var _concPos = 0;
var _concAnim = null;
var _concStepShown = 1;

function concStepPages() {
  return Array.prototype.slice.call(document.querySelectorAll('#concStepGrids .conc-step-grid'));
}

function concPlace(pos) {
  _concPos = pos;
  var track = document.getElementById('concStepTrack');
  var rail = document.getElementById('concStepRail');
  if (track) track.style.transform = 'translate3d(calc(' + (-pos) + ' * (100% + 16px)),0,0)';
  if (rail) rail.style.transform = 'translate3d(calc(' + (-(pos + 0.5)) + ' * 5rem),0,0)';
  document.querySelectorAll('#concStepRow .conc-step-tab').forEach(function(btn, i) {
    var d = Math.abs(i - pos);
    // Only the current Step and its two neighbours are ever visible.
    btn.style.opacity = d >= 1.6 ? 0 : Math.max(0.22, 1 - d * 0.78);
    btn.style.transform = 'scale(' + (1 - Math.min(1, d) * 0.42).toFixed(3) + ')';
    btn.style.pointerEvents = d >= 1.6 ? 'none' : '';
  });
  var step = Math.max(1, Math.min(CONC_STEP_COUNT, Math.round(pos) + 1));
  concMarkStep(step);
}

function concMarkStep(step) {
  _concStepShown = step;
  document.querySelectorAll('#concStepRow .conc-step-tab').forEach(function(btn) {
    var on = Number(btn.dataset.step) === step;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  var nameEl = document.getElementById('concStepName');
  if (nameEl) {
    var def = typeof OMNIA_BARDON_STEPS !== 'undefined'
      ? OMNIA_BARDON_STEPS.find(function(s) { return s.step === step; }) : null;
    nameEl.textContent = def ? def.name : 'Step ' + step;
  }
}

// The pager is as tall as the pages in view: one at rest, neighbours included
// while moving so a taller page is not cropped as it slides in.
function concFitHeight(from, to) {
  var pager = document.getElementById('concStepGrids');
  var tallest = concStepPages().slice(Math.max(0, from), to + 1).reduce(function(h, page) {
    return Math.max(h, page.offsetHeight);
  }, 0);
  if (pager && tallest) pager.style.height = tallest + 'px';
}

function selectConcStep(step, remember, smooth) {
  step = Math.max(1, Math.min(CONC_STEP_COUNT, Number(step) || 1));
  if (remember) { try { localStorage.setItem(CONC_STEP_KEY, String(step)); } catch (e) {} }
  cancelAnimationFrame(_concAnim);
  _concAnim = null;
  var target = step - 1;
  var from = _concPos;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!smooth || reduce || from === target) {
    concPlace(target);
    concFitHeight(target, target);
    return;
  }
  concFitHeight(Math.floor(Math.min(from, target)), Math.ceil(Math.max(from, target)));
  var t0 = null;
  function frame(ts) {
    if (t0 === null) t0 = ts;
    var k = Math.min(1, (ts - t0) / 280);
    concPlace(k === 1 ? target : from + (target - from) * (1 - Math.pow(1 - k, 3)));
    if (k < 1) { _concAnim = requestAnimationFrame(frame); return; }
    _concAnim = null;
    concFitHeight(target, target);
  }
  _concAnim = requestAnimationFrame(frame);
}

// Pure: where a released swipe lands. A quick flick turns one page; otherwise
// the nearest page wins. Never more than one page from where it began.
function concSwipeTarget(startPos, pos, velocity) {
  var target = Math.abs(velocity) > 0.2 ? Math.round(startPos) + (velocity < 0 ? 1 : -1) : Math.round(pos);
  target = Math.max(Math.round(startPos) - 1, Math.min(Math.round(startPos) + 1, target));
  return Math.max(0, Math.min(CONC_STEP_COUNT - 1, target));
}

(function() {
  var pager = document.getElementById('concStepGrids');
  var row = document.getElementById('concStepRow');
  row.addEventListener('click', function(e) {
    var btn = e.target.closest('.conc-step-tab');
    if (btn) selectConcStep(btn.dataset.step, true, true);
  });

  var drag = null;
  var swallowClick = false;
  pager.addEventListener('pointerdown', function(e) {
    swallowClick = false;
    if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, start: _concPos, on: false, trail: [{ x: e.clientX, t: e.timeStamp }] };
  });
  pager.addEventListener('pointermove', function(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.on) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) { drag = null; return; } // a vertical scroll
      drag.on = true;
      drag.x = e.clientX; dx = 0;
      cancelAnimationFrame(_concAnim); _concAnim = null;
      drag.start = _concPos;
      try { pager.setPointerCapture(e.pointerId); } catch (err) {}
      concFitHeight(Math.floor(_concPos) - 1, Math.ceil(_concPos) + 1);
    }
    drag.trail.push({ x: e.clientX, t: e.timeStamp });
    if (drag.trail.length > 30) drag.trail.shift();
    var pos = drag.start - dx / (pager.clientWidth + 16);
    var max = CONC_STEP_COUNT - 1;
    if (pos < 0) pos *= 0.3; else if (pos > max) pos = max + (pos - max) * 0.3;
    concPlace(pos);
  });
  function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var d = drag;
    drag = null;
    if (!d.on) return;
    swallowClick = true;
    // Speed over the last 100ms; a finger that paused before lifting reads as 0.
    var recent = d.trail.filter(function(s) { return e.timeStamp - s.t <= 100; });
    var first = recent[0], last = recent[recent.length - 1];
    var v = recent.length > 1 && last.t > first.t ? (last.x - first.x) / (last.t - first.t) : 0;
    selectConcStep(concSwipeTarget(d.start, _concPos, v) + 1, true, true);
  }
  pager.addEventListener('pointerup', release);
  pager.addEventListener('pointercancel', release);
  // A swipe that ends on a card must not open it.
  pager.addEventListener('click', function(e) {
    if (swallowClick) { swallowClick = false; e.stopPropagation(); e.preventDefault(); }
  }, true);
})();

// Omnia's Step data loads after this file, so pick the opening Step once the
// whole page has parsed.
window.addEventListener('DOMContentLoaded', function() { selectConcStep(concDefaultStep(), false); });

// Setup screen back and begin
document.getElementById('exSetupBack').addEventListener('click', function() {
  stopAllAudio();
  pauseVisVideos();
  showScreen('homeScreen');
  if (typeof returnAfterExercise === 'function') returnAfterExercise(exSetupOriginMode);
  else switchMode('concentration');
});
document.getElementById('visTutorialBack').addEventListener('click', function() {
  showScreen('exSetupScreen');
});

document.getElementById('exSetupBeginBtn').addEventListener('click', function() {
  var def = EXERCISE_DEFS[currentExercise];
  if (def && def.begin) {
    suppressTutorialForExerciseEntry();
    def.begin();
  }
});

function switchVisCategory(cat) {
  currentVisCategory = normalizeVisCategory(cat);
  var row = document.getElementById('visImageTypeRow');
  if (row) {
    Array.prototype.forEach.call(row.children, function(button) {
      button.classList.toggle('on', button.getAttribute('data-vis-category') === currentVisCategory);
    });
  }
  setupVisPreview();
}

// Exercise routing now handled by exSetupBeginBtn

document.getElementById('visStudyStartBtn').addEventListener('click', beginVisSession);
document.getElementById('visStudyCancelBtn').addEventListener('click', function() {
  pauseVisVideos();
  showScreen('homeScreen');
  switchMode('concentration');
});
document.getElementById('visEndSessionBtn').addEventListener('click', function() {
  var _visElapsed = visSessionStartTime ? Math.floor((Date.now() - visSessionStartTime) / 1000) : 0;
  omniaConfirmEarlyEnd('visual', _visElapsed, endVisSession);
});
document.getElementById('visMainArea').addEventListener('click', function() {
  // Only register halts when actively concentrating (Image Faded button visible)
  var lostBtn = document.getElementById('visLostBtn');
  if (visRepActive && lostBtn && lostBtn.style.display !== 'none') {
    recordHalt();
  }
});

document.getElementById('visBeginRepBtn').addEventListener('click', function() {
  var rb = document.getElementById('visRefreshBtn');
  if (rb) rb.style.display = 'none';
  startVisRep();
});

// ── Refresh image overlay ──
var visRefreshTimer = null;

var visRefreshPauseStart = null; // timestamp when overlay opened
var visRepPausedMs = 0;           // total ms paused this rep

function showVisRefresh() {
  if (!currentVisObject) return;
  var overlay = document.getElementById('visRefreshOverlay');
  if (!overlay) return;
  document.getElementById('visRefreshObject').innerHTML = renderVisObject(currentVisObject, 320);
  document.getElementById('visRefreshLabel').textContent = currentVisObject.label;
  var remaining = 15;
  document.getElementById('visRefreshCountdown').textContent = remaining + 's';
  overlay.style.display = 'flex';
  // Pause the rep timer
  visRefreshPauseStart = Date.now();
  visRefreshTimer = setInterval(function() {
    remaining--;
    if (remaining <= 0) {
      hideVisRefresh();
    } else {
      var cd = document.getElementById('visRefreshCountdown');
      if (cd) cd.textContent = remaining + 's';
    }
  }, 1000);
}

function hideVisRefresh() {
  if (visRefreshTimer) { clearInterval(visRefreshTimer); visRefreshTimer = null; }
  // Resume rep timer — accumulate paused time
  if (visRefreshPauseStart) {
    visRepPausedMs += Date.now() - visRefreshPauseStart;
    visRefreshPauseStart = null;
  }
  var overlay = document.getElementById('visRefreshOverlay');
  if (overlay) overlay.style.display = 'none';
}

document.getElementById('visRefreshBtn').addEventListener('click', function(e) {
  e.stopPropagation();
  showVisRefresh();
});
document.getElementById('visSwitchObjectBtn').addEventListener('click', function(e) {
  e.stopPropagation();
  // Pick a new object and update the display between reps
  currentVisObject = pickVisObject();
  var sessionWrap = document.getElementById('visObjectSession');
  if (sessionWrap) {
    sessionWrap.style.opacity = '1';
    sessionWrap.style.marginTop = '16px';
    sessionWrap.innerHTML = renderVisObject(currentVisObject, 260);
  }
});
document.getElementById('visIntermediateFadedBtn').addEventListener('click', function() {
  stopSceneAudio();
  // Record this as a concentration session with the time spent
  var xpEarned = 50; // flat XP for completing an intermediate session
  concState.xp += xpEarned;
  if (isConcNewSession()) concState.totalSessions++;
  var didLevelUp = awardLevelUps(concState, concSumXpToLevel, concXpForLevel);
  recordExerciseCompletion({
    entry: {
      date: new Date().toISOString(),
      type: 'multi-sense',
      object: currentVisObject ? currentVisObject.label : '',
      xpEarned: xpEarned
    },
    skipOmnia: true // intermediate visual drills earn XP only, no Omnia award
  });
  var _dm = mintDarkMatterFromPractice(DARK_MATTER_PER_ADVANCED);
  showToast('+' + xpEarned + ' XP' + (_dm ? ' · +' + _dm + ' ◆ Dark Matter' : ''));
  if (didLevelUp && typeof completionFlowQueueLevelUp === 'function') {
    completionFlowQueueLevelUp(concState.level, 'concentration');
  }
  renderConcHome();
  showScreen('homeScreen');
  switchMode('concentration');
  if (typeof completionFlowShowNext === 'function') completionFlowShowNext();
});

document.getElementById('visIntermediateSwitchBtn').addEventListener('click', function() {
  if (window.visIntermediateExercise === 'multisense') {
    pickMultiSenseScene();
  } else {
    currentVisObject = pickVisObject();
  }
  renderVisIntermediateSession(window.visIntermediateExercise);
});

document.getElementById('visRefreshCancelBtn').addEventListener('click', function(e) {
  e.stopPropagation();
  hideVisRefresh();
});
document.getElementById('visLostBtn').addEventListener('click', imageFaded);
document.getElementById('visSaveBtn').addEventListener('click', saveVisSessionResult);
document.getElementById('visViewHistoryBtn').addEventListener('click', function() {
  concHistoryFrom='home'; concHistoryFilter='all'; renderConcHistory(); showScreen('concHistoryScreen');
});

// ── Concentration level-up overlay ──
function showConcLevelUp(level, completionDone) {
  var overlay = document.getElementById('levelupOverlay');
  var bg = document.getElementById('levelupBg');
  var particles = document.getElementById('levelupParticles');
  var color = '#d4956e'; // always orange for concentration
  var group = getSymbolGroup(level);
  var fillRoman = getSymbolLevelRoman(level);
  var title = getConcRank(level);
  var tierName = 'Concentration';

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
  document.getElementById('levelupSub').textContent = 'concentration level reached';

  bg.style.background = 'radial-gradient(ellipse 80% 60% at 50% 40%, ' + color + '18 0%, #07080d 70%)';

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
