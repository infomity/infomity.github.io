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

  function setFocusState(el, inView, rect, rootTop, delayMs) {
    if (inView) {
      el.style.setProperty('--scroll-delay', delayMs + 'ms');
      el.classList.add('is-in-view');
      el.setAttribute('data-scroll-focus', 'in');
    } else {
      el.style.setProperty('--scroll-delay', '0ms');
      el.classList.remove('is-in-view');
      el.setAttribute('data-scroll-focus', rect.top < rootTop ? 'above' : 'below');
    }
  }

  function evaluateAll() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var atTop = isAtTop();
    var atBottom = isAtBottom();
    var topBound = atTop ? 0 : vh * 0.05;
    var bottomBound = atBottom ? vh : vh * 0.94;
    var enteringIndex = 0;

    targets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) {
        el.style.setProperty('--scroll-delay', '0ms');
        el.classList.remove('is-in-view');
        el.setAttribute('data-scroll-focus', 'below');
        return;
      }

      var overlap = Math.min(rect.bottom, bottomBound) - Math.max(rect.top, topBound);
      var minOverlap = (atTop || atBottom) ? 1 : Math.min(rect.height * 0.02, 8);
      var inView = overlap >= minOverlap;
      var wasInView = el.classList.contains('is-in-view');
      var delay = (inView && !wasInView) ? Math.min(enteringIndex++ * 55, 165) : 0;
      setFocusState(el, inView, rect, topBound, delay);
    });
  }

  var observer = new IntersectionObserver(function (entries) {
    var atTop = isAtTop();
    var atBottom = isAtBottom();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var enteringIndex = 0;

    entries.forEach(function (entry) {
      var el = entry.target;
      var rect = entry.boundingClientRect;
      if (rect.width === 0 && rect.height === 0) return;

      var rootTop = entry.rootBounds ? entry.rootBounds.top : vh * 0.05;
      var inView = entry.isIntersecting;

      if (!inView && (atTop || atBottom)) {
        var topBound = atTop ? 0 : vh * 0.05;
        var bottomBound = atBottom ? vh : vh * 0.94;
        if (Math.min(rect.bottom, bottomBound) - Math.max(rect.top, topBound) >= 1) {
          inView = true;
        }
      }

      var wasInView = el.classList.contains('is-in-view');
      var delay = (inView && !wasInView) ? Math.min(enteringIndex++ * 55, 165) : 0;
      setFocusState(el, inView, rect, rootTop, delay);
    });
  }, {
    root: null,
    rootMargin: '-5% 0px -6% 0px',
    threshold: [0, 0.02]
  });

  targets.forEach(function (el) {
    observer.observe(el);
  });

  // Ensure elements at the extreme top/bottom of scroll are focused cleanly.
  var boundaryTicking = false;
  var wasAtBoundary = isAtTop() || isAtBottom();
  window.addEventListener('scroll', function () {
    var nowAtBoundary = isAtTop() || isAtBottom();
    if (!nowAtBoundary && !wasAtBoundary) return;
    wasAtBoundary = nowAtBoundary;
    if (boundaryTicking) return;
    boundaryTicking = true;
    window.requestAnimationFrame(function () {
      boundaryTicking = false;
      evaluateAll();
    });
  }, { passive: true });

  window.addEventListener('resize', evaluateAll, { passive: true });
  window.refreshScrollFocus = evaluateAll;

  // Initial synchronous pass so above-the-fold items never stall.
  evaluateAll();
})();
