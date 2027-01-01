/* Son 7 günde "Sitede" duyurusu varsa menüdeki "Duyurular" bağlantısına küçük kırmızı nokta koyar.
   Duyuruların kendisi yalnızca /duyurular/ sayfasında gösterilir. */
(function () {
  var me = document.currentScript, API = me && me.getAttribute('data-api'), KEY = 'bil_site_duyuru';
  if (!API) return;
  function mark(list) {
    var lim = Date.now() - 7 * 864e5;
    var yeni = (list || []).some(function (a) {
      if (!a || a.hedef !== 'site') return false;
      var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(a.tarih || '');
      return m && new Date(+m[1], +m[2] - 1, +m[3]).getTime() >= lim;
    });
    if (!yeni) return;
    document.querySelectorAll('a[data-dy]').forEach(function (el) {
      if (!el.querySelector('.dy-dot')) {
        var d = document.createElement('span'); d.className = 'dy-dot'; d.setAttribute('aria-label', 'yeni duyuru'); el.appendChild(d);
      }
    });
  }
  try { var c = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (c && Date.now() - c.t < 300000) { mark(c.d); return; } } catch (e) {}
  fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'getPublicAds' }) })
    .then(function (r) { return r.json(); })
    .then(function (j) { if (!j || !j.ok) return; var d = j.ads || []; try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {} mark(d); })
    .catch(function () {});
})();
