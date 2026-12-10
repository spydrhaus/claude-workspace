// Floating header on the home page: hidden until the hero scrolls away.
(function () {
  // Scroll reveal: stagger siblings, show each as it enters the screen, then hand back to the normal hover styles.
  var items = document.querySelectorAll('.reveal');
  var show = function (el) {
    el.classList.add('in');
    var d = parseFloat(el.style.getPropertyValue('--d')) || 0;
    setTimeout(function () { el.classList.remove('reveal', 'in'); el.style.removeProperty('--d'); }, 900 + d * 1000);
  };
  items.forEach(function (el) {
    var sib = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.classList.contains('reveal'); });
    var i = sib.indexOf(el);
    if (i > 0) el.style.setProperty('--d', Math.min(i * 0.08, 0.4) + 's');
  });
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); show(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(show); }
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
