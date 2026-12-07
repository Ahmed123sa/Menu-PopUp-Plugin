/**
 * Pages are kept by page caches (LiteSpeed and others) for days, while the
 * security codes printed in them expire after about a day. This asks the
 * server for current codes when the page opens, so ordering, payment,
 * delivery checks and reservations keep working on a cached page.
 */
(function () {
  "use strict";
  if (!window.mpFreshNonce || !window.mpFreshNonce.url || !window.fetch) {
    return;
  }
  var body = new URLSearchParams();
  body.append("action", "mp_fresh_nonces");
  fetch(window.mpFreshNonce.url, {
    method: "POST",
    body: body,
    credentials: "same-origin",
    cache: "no-store",
  })
    .then(function (r) {
      return r.ok ? r.json() : null;
    })
    .then(function (res) {
      if (!res || !res.success || !res.data) {
        return;
      }
      var d = res.data;
      if (window.menuPopupAjax) {
        if (d.menu) window.menuPopupAjax.nonce = d.menu;
        if (d.zone) window.menuPopupAjax.geoZoneNonce = d.zone;
      }
      if (window.menuPopupPayment && d.payment) {
        window.menuPopupPayment.nonce = d.payment;
      }
      if (window.menuPopupReservation && d.reservation) {
        window.menuPopupReservation.nonce = d.reservation;
      }
    })
    .catch(function () {});
})();
