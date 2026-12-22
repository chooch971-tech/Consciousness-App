// Gift a charge.
//
// A practitioner spends Akasha to leave a friend a generator charge. It waits
// until the friend practices: their next session of five minutes or more opens
// it, and their generators run one level higher for twelve hours. A gift that
// charged generators outright would let a friend skip the practice the
// generators are meant to run on.
//
// The server holds the gift and hands it over once (/api/social/charges). The
// limits live there too: one sent a day, one waiting per friend, three days.

var CHARGE_GIFT_COST_HOURS = 3; // of the sender's own full-power output

var _heldCharge = null;     // { id, fromUsername, createdAt, expiresAt }
var _chargeSentToday = false;
var _chargeOpening = false;

function chargeGiftCost() {
  var perHour = 0;
  for (var i = 0; i < omniaGenUnlockedCount(); i++) perHour += omniaGenContribution(i);
  return Math.max(1, Math.round(perHour * CHARGE_GIFT_COST_HOURS));
}

function chargeGiftSend(friendId, username, btn) {
  var cost = chargeGiftCost();
  if ((omniaState.akasha || 0) < cost) {
    showToast('A charge costs ' + cost.toLocaleString() + ' Akasha. You have ' + Math.floor(omniaState.akasha || 0).toLocaleString() + '.', 3000);
    return;
  }
  showConfirm('Gift a charge', 'Spend ' + cost.toLocaleString() + ' Akasha to leave @' + username
    + ' a charge? It waits up to three days for their next session, then runs their generators higher for 12 hours. You can send one a day.', function() {
    btn.disabled = true;
    vigilApi('/charges', 'POST', { userId: friendId, day: presenceDayKey() }).then(function() {
      omniaSpendAkasha(cost, 'charge-gift', {});
      saveOmniaState();
      _chargeSentToday = true;
      chargeGiftSyncButtons();
      showToast('You left @' + username + ' a charge', 2800);
    }).catch(function(err) {
      btn.disabled = false;
      showToast(err.message, 3000);
    });
  }, null, 'Send');
}

// Every friend's button reads the same way, since the daily limit is shared.
function chargeGiftSyncButtons() {
  document.querySelectorAll('[data-charge]').forEach(function(btn) {
    btn.disabled = _chargeSentToday;
    btn.textContent = _chargeSentToday ? 'Charge sent today' : 'Gift a charge';
  });
}

// Has a long enough session finished since the gift arrived?
function chargeGiftEarned(gift) {
  var since = new Date(gift.createdAt).getTime();
  return omniaSessionTimes().some(function(t) { return t > since; });
}

function chargeGiftRefresh() {
  return vigilApi('/charges?day=' + presenceDayKey()).then(function(data) {
    _heldCharge = data.held || null;
    _chargeSentToday = !!data.sentToday;
    chargeGiftSyncButtons();
    return chargeGiftOpen();
  }).catch(function() {});
}

// Checked on every refresh, so a session finished offline still opens it.
function chargeGiftOpen() {
  var gift = _heldCharge;
  if (!gift || _chargeOpening || !chargeGiftEarned(gift)) return;
  _chargeOpening = true;
  return vigilApi('/charges/' + gift.id + '/open', 'POST').then(function(data) {
    _heldCharge = null;
    if (!data.opened) return; // another device opened it
    omniaAccrue(); // settle income up to now at the old charge
    omniaState.giftCharges = (omniaState.giftCharges || []).concat(Date.now()).slice(-10);
    saveOmniaState();
    if (typeof syncPushData === 'function' && syncEnabled && authToken) syncPushData();
    renderOmniaCharge();
    showToast('@' + gift.fromUsername + '’s charge opened · generators at ' + Math.round(omniaChargeNow().mult * 100) + '% ', 4200);
  }).catch(function() {}).then(function() { _chargeOpening = false; });
}

function chargeGiftLineHtml() {
  return _heldCharge
    ? '<div class="vg-vigil"><div class="vg-text">@' + escHtml(_heldCharge.fromUsername) + ' left you a charge. Practice five minutes to open it.</div></div>'
    : '';
}
