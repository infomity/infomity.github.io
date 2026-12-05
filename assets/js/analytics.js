/*
 * Cookie-free, privacy-first page-view counting via GoatCounter.
 *
 * Shared by every page on infomity.github.io. Configure once below.
 * No cookies, no fingerprinting, no personal data — only an aggregate
 * page-view counter. Visitors who send Do Not Track or Global Privacy
 * Control are not counted at all.
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
   * CONFIG — change this to your own GoatCounter subdomain.
   * A site code of "infomity" counts to https://infomity.goatcounter.com
   * ------------------------------------------------------------------ */
  var SITE_CODE = 'infomity';

  /* Canonical buckets reported to GoatCounter. */
  var BUCKETS = {
    '/': '/',
    '/remogent/': '/remogent/',
    '/bangla-keyboard/': '/bangla-keyboard/'
  };

  /* Strip "index.html" and normalise to a trailing slash. */
  function normalize(path) {
    var p = String(path || '/').replace(/index\.html?$/i, '');
    if (p.charAt(0) !== '/') { p = '/' + p; }
    if (p.charAt(p.length - 1) !== '/') { p += '/'; }
    return p;
  }

  /*
   * Decide which bucket the current page belongs to.
   * Privacy pages roll up into their product section, so the three
   * landing pages stay the three reported paths. Any future page that
   * does not match falls through to its own real path, so nothing is
   * ever silently merged into a wrong bucket.
   */
  function bucketFor(pathname) {
    var p = normalize(pathname);

    if (BUCKETS[p]) { return BUCKETS[p]; }

    var section = p.match(/^\/([^\/]+)\/privacy\/$/);
    if (section && BUCKETS['/' + section[1] + '/']) {
      return BUCKETS['/' + section[1] + '/'];
    }

    if (p === '/privacy/') { return BUCKETS['/']; }

    return p;
  }

  /* Honour Do Not Track / Global Privacy Control. */
  function optedOut() {
    var dnt = navigator.doNotTrack || window.doNotTrack || navigator.msDoNotTrack;
    if (dnt === '1' || dnt === 'yes') { return true; }
    if (navigator.globalPrivacyControl === true) { return true; }
    return false;
  }

  /*
   * Skip local/dev hosts so previewing the site never pollutes the
   * dashboard. count.js performs its own equivalent filter (localhost,
   * 127.*, 10.*, 172.16-31.*, 192.168.*, 0.0.0.0, file:), so this is
   * belt-and-braces; ours additionally covers IPv6 loopback and *.local,
   * and bails before count.js is even fetched.
   */
  function isLocalHost(hostname) {
    var h = String(hostname || '').toLowerCase();
    if (h === 'localhost' || h === '127.0.0.1' || h === '[::1]' || h === '::1') { return true; }
    if (h === '0.0.0.0') { return true; }
    if (/^127\./.test(h)) { return true; }
    if (/\.local$/.test(h)) { return true; }
    if (/^192\.168\./.test(h) || /^10\./.test(h) || /^172\.(1[6-9]|2\d|3[01])\./.test(h)) { return true; }
    return false;
  }

  if (!SITE_CODE || SITE_CODE === 'YOURCODE') { return; }
  if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') { return; }
  if (isLocalHost(window.location.hostname)) { return; }
  if (optedOut()) { return; }

  /* Config must exist before count.js runs. */
  window.goatcounter = window.goatcounter || {};
  window.goatcounter.path = function () {
    return bucketFor(window.location.pathname);
  };

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://gc.zgo.at/count.js';
  script.setAttribute('data-goatcounter', 'https://' + SITE_CODE + '.goatcounter.com/count');
  document.head.appendChild(script);
})();