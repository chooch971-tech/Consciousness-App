// Omnia's one-time note that the generators now run on practice.
//
// For people who were already practicing when the rule changed. Someone new
// meets the rule on the Upgrade screen, so for them nothing has changed.

var CHARGE_NOTE_KEY = 'presence_charge_note_v1';
var CHARGE_NOTE_DAYS = 14; // after this the change is no longer news

// 'show', 'wait' (not the moment yet) or 'never'.
function chargeNoteDecision() {
  try { if (localStorage.getItem(CHARGE_NOTE_KEY)) return 'never'; } catch (e) { return 'never'; }
  if (Date.now() - omniaState.chargeGiftMs > CHARGE_NOTE_DAYS * 86400000) return 'never';
  var practicedBefore = [state.history || [], concState.history || []].some(function(list) {
    return list.some(function(h) { return new Date(h.date).getTime() < omniaState.chargeGiftMs; });
  });
  if (!practicedBefore || sessionStartTime) return 'wait';
  // Only over a clear Home: not the splash, a prompt, a sheet or a session.
  var top = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
  return top && top.closest('#homeScreen') ? 'show' : 'wait';
}

function showChargeNote() {
  try { localStorage.setItem(CHARGE_NOTE_KEY, '1'); } catch (e) {}
  var overlay = document.createElement('div');
  overlay.className = 'in-overlay';
  overlay.innerHTML = '<div class="in-sheet cn-sheet" role="dialog" aria-labelledby="cnTitle">'
    + '<div class="cn-omnia">' + omniaHeadOnlySVG(52, 48) + '</div>'
    + '<div class="in-title" id="cnTitle">Your practice is my current now</div>'
    + '<p>The generators used to run whether or not you sat. From today they run on you.</p>'
    + '<p>Five minutes of practice charges them for a full day, a little faster than before. A second and third session add more. Without practice they fall to a low hum, about a third of their old speed.</p>'
    + '<p>Every minute you sit also brings your upgrades three minutes closer.</p>'
    + '<p class="cn-gift">The first day’s charge is my gift.</p>'
    + '<button type="button" class="in-set">I understand</button></div>';
  document.body.appendChild(overlay);
  overlay.querySelector('button').onclick = function() {
    overlay.classList.remove('in-vis');
    setTimeout(function() { overlay.remove(); }, 320);
  };
  requestAnimationFrame(function() { requestAnimationFrame(function() { overlay.classList.add('in-vis'); }); });
}

(function() {
  var timer = setInterval(function() {
    if (document.visibilityState !== 'visible') return;
    // An account still being restored may already have had its charge.
    if (window._syncPullPending) return;
    // The free charge starts when the updated app is opened, not when the
    // Upgrade screen happens to be.
    if (!omniaState.chargeGiftMs) { omniaGiveLaunchCharge(); saveOmniaState(); }
    var decision = chargeNoteDecision();
    if (decision === 'wait') return;
    clearInterval(timer);
    if (decision === 'show') showChargeNote();
  }, 2500);
})();
