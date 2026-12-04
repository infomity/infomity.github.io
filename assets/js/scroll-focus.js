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
    return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
  }

  function setFocusState(el, inView, rect, topBound, delayMs) {
    var nextPos = inView ? 'in' : (rect.top < topBound ? 'above' : 'below');
    var currentPos = el.getAttribute('data-scroll-focus');
    var currentInView = el.classList.contains('is-in-view');

    if (inView === currentInView && nextPos === currentPos) return;

    if (inView) {
      el.style.setProperty('--scroll-delay', delayMs + 'ms');
      el.classList.add('is-in-view');
      el.setAttribute('data-scroll-focus', 'in');
    } else {
      el.style.setProperty('--scroll-delay', '0ms');
      el.classList.remove('is-in-view');
      el.setAttribute('data-scroll-focus', nextPos);
    }
  }

  function evaluateAll() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var atTop = isAtTop();
    var atBottom = isAtBottom();
    var enteringIndex = 0;

    targets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) {
        setFocusState(el, false, { top: vh }, 0, 0);
        return;
      }

      var wasInView = el.classList.contains('is-in-view');
      var topBound = atTop ? 0 : (wasInView ? vh * 0.04 : vh * 0.05);
      var bottomBound = atBottom ? vh : (wasInView ? vh * 0.92 : vh * 0.88);
      var overlap = Math.min(rect.bottom, bottomBound) - Math.max(rect.top, topBound);

      var inView;
      if (atBottom && rect.top < vh - 12 && rect.bottom > topBound) {
        inView = true;
      } else if (wasInView) {
        inView = overlap >= Math.min(rect.height * 0.16, 48);
      } else {
        // Require the block to be substantially inside the visible viewport before focusing.
        var enterThreshold = Math.min(rect.height * 0.5, vh * 0.34);
        inView = overlap >= enterThreshold && rect.top <= vh * 0.82;
      }

      var delay = (inView && !wasInView) ? Math.min(enteringIndex++ * 55, 165) : 0;
      setFocusState(el, inView, rect, topBound, delay);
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

  // Initial synchronous pass so genuinely visible blocks start focused.
  evaluateAll();
})();
