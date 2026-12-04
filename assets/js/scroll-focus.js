(function () {
  'use strict';

  var root = document.documentElement;
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!('IntersectionObserver' in window) || reducedMotion) {
    root.classList.remove('has-scroll-focus');
    return;
  }

  root.classList.add('has-scroll-focus');

  var main = document.querySelector('main');
  var hero = main ? main.querySelector('section:first-of-type') : null;
  var headerExcludeSelector = '.metric-card, .app-card, .card, .phone-mockup-frame, .screenshot-showcase-shell, .bento-grid, .app-grid';

  function collectTargets() {
    var seen = new Set();
    var list = [];

    function addEl(el) {
      if (!el || seen.has(el)) return;
      if (hero && hero.contains(el)) return;
      if (el.getAttribute('data-scroll-focus') === 'off') return;
      seen.add(el);
      list.push(el);
    }

    if (main) {
      main.querySelectorAll('.metric-card, .app-card, .card, .phone-mockup-frame, .screenshot-showcase-shell').forEach(addEl);

      main.querySelectorAll('section > div:first-child, main > div > div:first-child').forEach(function (el) {
        if (el.matches(headerExcludeSelector)) return;
        if (el.querySelector('.card, .metric-card, .app-card')) return;
        addEl(el);
      });
    }

    var footer = document.querySelector('.site-footer');
    if (footer) addEl(footer);

    return list;
  }

  var targets = collectTargets();
  if (!targets.length) return;

  targets.forEach(function (el) {
    if (!el.hasAttribute('data-scroll-focus')) {
      el.setAttribute('data-scroll-focus', 'below');
    }
  });

  function isAtTop() {
    return window.scrollY <= 8;
  }

  function isAtBottom() {
    return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 16;
  }

  function setFocusState(el, inView, blockCenter, midY) {
    var nextPos = inView ? 'in' : (blockCenter < midY ? 'above' : 'below');
    var currentPos = el.getAttribute('data-scroll-focus');
    var currentInView = el.classList.contains('is-in-view');

    if (inView === currentInView && nextPos === currentPos) return;

    if (inView) {
      el.classList.add('is-in-view');
      el.setAttribute('data-scroll-focus', 'in');
    } else {
      el.classList.remove('is-in-view');
      el.setAttribute('data-scroll-focus', nextPos);
    }
  }

  function evaluateAll() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var midY = vh * 0.5;
    var zoneTop = vh * 0.15;
    var zoneBottom = vh * 0.85;
    var spanTop = vh * 0.28;
    var spanBottom = vh * 0.72;
    var atTop = isAtTop();
    var atBottom = isAtBottom();

    targets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) {
        setFocusState(el, false, vh, midY);
        return;
      }

      var blockCenter = (rect.top + rect.bottom) * 0.5;
      var centerInBand = blockCenter >= zoneTop && blockCenter <= zoneBottom;
      var spansCenter = rect.top <= spanTop && rect.bottom >= spanBottom;
      var inView = centerInBand || spansCenter;

      if (!inView && atTop && rect.top >= 0 && blockCenter < zoneTop) {
        inView = true;
      } else if (!inView && atBottom && rect.bottom <= vh + 2 && rect.top < vh - 20 && rect.bottom > zoneTop) {
        inView = true;
      }

      setFocusState(el, inView, blockCenter, midY);
    });
  }

  var ticking = false;
  function scheduleEvaluate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      evaluateAll();
    });
  }

  window.addEventListener('scroll', scheduleEvaluate, { passive: true });
  window.addEventListener('resize', scheduleEvaluate, { passive: true });
  window.addEventListener('load', evaluateAll);
  window.refreshScrollFocus = evaluateAll;

  // Initial synchronous pass based strictly on center focus zone.
  evaluateAll();
})();
