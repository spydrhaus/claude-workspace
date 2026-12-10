// Floating header on the home page: hidden until the hero scrolls away.
(function () {
  var head = document.querySelector('.site-head.is-floating');
  var hero = document.getElementById('top');
  if (head && hero) {
    var tick = function () { head.classList.toggle('show', hero.getBoundingClientRect().top < -80); };
    window.addEventListener('scroll', tick, { passive: true }); tick();
  }
  // Gallery filter chips
  var chips = document.querySelectorAll('.chip[data-f]');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var f = c.getAttribute('data-f');
      chips.forEach(function (o) { o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
      document.querySelectorAll('.gal [data-occ]').forEach(function (p) { p.hidden = !(f === 'all' || p.getAttribute('data-occ') === f); });
    });
  });
  // Enquiry: remember the first name for the thank-you page
  var form = document.querySelector('form[name=enquiry]');
  if (form) form.addEventListener('submit', function () {
    try { sessionStorage.setItem('maie-name', (form.elements.name.value || '').trim().split(' ')[0]); } catch (e) {}
  });
  var t = document.querySelector('[data-thanks-name]');
  if (t) { try { var n = sessionStorage.getItem('maie-name'); if (n) t.textContent = 'Thank you, ' + n + '!'; } catch (e) {} }
})();
