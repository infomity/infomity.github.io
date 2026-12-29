# Project Continuity & Working State: Infomity Studio Website (`infomity.github.io`)

## Project Overview
- **Domain & Repository**: `https://infomity.github.io/` hosted at `E:\hissain\github\infomity.github.io` (branch `main`).
- **Purpose**: Official corporate studio and product showcase website for Infomity. Features live flagship Google Play applications, privacy policies, open-source AI tooling, scientific libraries, and threat intelligence systems.
- **Brand Identity**: Obsidian dark aesthetic, zero telemetry, edge-native compute, complete user sovereignty, zero ads/trackers.

## Current Status
- **Bengal Keyboard**: Live on Google Play (`com.infomity.banglakeyboard`, v1.0.97 per owner 2026-12-28; page, tutorial and What's new updated 2026-12-28).
  - Play Store URL: `https://play.google.com/store/apps/details?id=com.infomity.banglakeyboard`
  - Showcase: `https://infomity.github.io/bangla-keyboard/`
  - Privacy Policy: `https://infomity.github.io/bangla-keyboard/privacy/`
- **Airgap Keyboard**: Live on Google Play (`io.github.infomity.airgapkeyboard`, v0.1.18 per owner 2026-12-28; page and What's new updated 2026-12-28).
  - Play Store URL: `https://play.google.com/store/apps/details?id=io.github.infomity.airgapkeyboard`
  - Showcase: `https://infomity.github.io/airgap-keyboard/`
  - Privacy Policy: `https://infomity.github.io/airgap-keyboard/privacy/` (synced 2026-12-20 with the app's `PRIVACY_POLICY.md`: adaptive-touch text removed, next-word list added, button name is "Reset learned words")
- **Remogent**: Live on Google Play (`io.github.infomity.remogent`, v0.2.37 Production; v0.2.39 on Play Internal; Companion `0.2.48` on npm `@latest` and `@beta`).
  - Play Store URL: `https://play.google.com/store/apps/details?id=io.github.infomity.remogent`
  - Showcase: `https://infomity.github.io/remogent/`
  - Privacy Policy: `https://infomity.github.io/remogent/privacy/`
- **PassHint**: NOT yet live on Google Play (v0.1.0 on Play Internal testing, package `io.github.infomity.passhint`). Page and privacy policy published 2026-12-20 (checked only by tag balance, sitemap XML parse and headless Edge screenshots at 1440px; phone widths unchecked). Home catalog card (badge "coming soon"), filter counts (All 9, Mobile 3), home footer link and home top-nav link (after Airgap Keyboard) added the same day.
  - Showcase: `https://infomity.github.io/passhint/` (status pill says coming soon; no Play button until the app is public)
  - Privacy Policy: `https://infomity.github.io/passhint/privacy/` (mirrors `E:\hissain\github\MyPassManager\PRIVACY_POLICY.md`, which is the source copy)
- **Deployment State**: Deployed to GitHub Pages (`origin/main`).

## Important Decisions & Constraints
- **Alignment & Visual Harmony**: All pages (`index.html`, `bangla-keyboard/index.html`, `remogent/index.html`) follow 1:1 centered hero layouts (`max-width: 860px; margin: 2rem auto; text-align: center;`), centered status pills, centered CTAs, centered section headers (`max-width: 680px; margin: 0 auto 3rem auto;`), and centered card headers/icons-above-titles and descriptions (`.feature-card-header`, `.feature-card-icon`, `.feature-card-desc`, `.app-header-block`, `.metric-card`, setup & FAQ cards).
- **Bidirectional Scroll Fade & Focus**: `assets/js/scroll-focus.js` + `assets/css/style.css` apply symmetric center-band focus dimming (`opacity: 0.22`, `scale: 0.975`, `translate: 0 +/-16px` with `0ms` delay) on `requestAnimationFrame`-throttled scroll/resize/load: blocks focus when their vertical center enters `[15%, 85%]` of viewport height (or when tall blocks span `[28%, 72%]`), keeping up-scroll and down-scroll symmetric. Hero, navbar, `.screenshot-card` items, `.phone-mockup-frame.is-fullscreen`, and `prefers-reduced-motion: reduce` remain crisp/unshifted. `filterCatalog()` in `index.html` calls `window.refreshScrollFocus()` on filter/search changes.
- **Direct Play Store Links**: Both showcase pages (`bangla-keyboard/index.html` and `remogent/index.html`) feature direct "Get it on Google Play" glow buttons with official SVG play icons pointing to verified app package IDs.
- **Cross-App Navigation**: Unified top navbar and footer links cross-reference between Home, Apps Catalog, Bangla Keyboard, and Remogent across all pages.
- **Compliance & Store URLs**: Both product pages serve as the official Play Console Support / App Website URLs and contain direct links to their dedicated, compliant privacy policies.
- **Static & Dependency-Free**: Pure HTML5/CSS3/Vanilla JS. Only third-party script is cookie-free GoatCounter page-view counting (`assets/js/analytics.js` -> `gc.zgo.at/count.js`, site code `infomity`, DNT/GPC honoured, disclosed in `privacy/index.html` section 3). Theme preference saved in `localStorage`.
- **Light Theme & Large-Display Type (2026-12-07)**: Semantic per-theme tokens in `assets/css/style.css` (`--btn-primary-*`, `--btn-secondary-*`, `--control-*`, `--accent-solid`, `--status-pill-*`, `--badge-*-*`, `--kick-*`) replace dark-only hardcoded brights (`#34d399`/`#22d3ee`/`#fbbf24`... were 1.5-2.5:1 on light). Light uses 700/800-shade hues on white/tints (all text pairings >=4.5:1), solid white cards, glassy translucent navbar kept intentional in light (`rgba(255,255,255,.62)` + `blur(18px) saturate(160%)`; readability carried by border/text tokens, not opacity — per owner 2026-12-07); dark primary is bright emerald with dark text `#052e22` (white on `#10b981` was 2.54:1). Always-dark phone/terminal mockups intentionally keep pinned bright colors. Typography is fluid (`clamp()` h1/h2/lead) plus capped large-viewport steps at 1440px/1900px for card/metric text inside the fixed 1160px measure — keyed to viewport width, NOT pointer modality; `@media (hover:none),(pointer:coarse)` only suppresses hover-lift and buttons carry 44px min-height. Standalone privacy pages mirror the light token values.
- **Navbar collapse**: hamburger menu engages at `max-width: 1160px` (9-link pages overflowed between 769-1100px); pill/padding rules stay at 768px. Verified in headless Edge at 1440/1200/1170 (inline nav) and 1150/1100/900 (hamburger). Phone widths (<500px) not verifiable with headless Edge (min window width); the <=768px rules were only moved, not changed.

## Technical Context & Code Map
- `index.html`: Studio hub page with interactive software catalog, hero showcase buttons, and telemetry metrics.
- `bangla-keyboard/index.html`: Bengali phonetic keyboard product showcase with interactive simulated QWERTY input, Play Store screenshots, and Google Play link.
- `bangla-keyboard/privacy/index.html` & `privacy.txt`: Standalone privacy policy satisfying Google Play requirements.
- `airgap-keyboard/index.html`: English offline keyboard showcase (Play button, 5 screenshots, feature cards, "What's new" section for the current Play version, availability text). Screenshots in `airgap-keyboard/screenshots/`.
- `airgap-keyboard/privacy/index.html` & `privacy.txt`: Standalone privacy policy; must mirror `E:\hissain\github\airgap_keyboard\PRIVACY_POLICY.md` (the app repo copy is the source).
- `passhint/index.html`: password-hint lookup app showcase (5 screenshots in `passhint/screenshots/`, `icon-512.png`, feature cards, "is / is not" section, availability text). `passhint/privacy/index.html` & `privacy.txt`: standalone policy; mirror `MyPassManager\PRIVACY_POLICY.md`. Both were generated from the Airgap pages as templates. Sitemap has both URLs.
- `remogent/index.html`: AI terminal agent client showcase with 3-step setup guide, Play Store screenshots, Google Play link, optimized SEO title/description, and `SoftwareApplication` JSON-LD schema.
- `remogent/privacy/index.html` & `privacy.txt`: Standalone privacy policy detailing zero telemetry, direct P2P connection, and push notifications.
- `privacy/index.html`: Studio-wide privacy charter linking to both application-specific disclosures.
- `sitemap.xml` & `robots.txt`: Root crawl directives and canonical URL sitemap for GitHub Pages (`https://infomity.github.io/sitemap.xml`).
- `assets/css/style.css`: Unified ZeBeyond / Obsidian dark theme styling and bidirectional scroll-focus transitions (`?v=20261207a`).
- `assets/js/scroll-focus.js`: Shared dependency-free symmetric center-band scroll-focus controller (`?v=20261204d`).

## Validation
- Verified `assets/js/scroll-focus.js` with `node --check` (exit 0).
- Verified HTML markup integrity and `<link rel="canonical">` presence across all 6 HTML pages (`index.html`, `remogent/index.html`, `bangla-keyboard/index.html`, `privacy/index.html`, `remogent/privacy/index.html`, `bangla-keyboard/privacy/index.html`), JSON-LD `SoftwareApplication` parsing in `remogent/index.html`, and XML validity of `sitemap.xml` (2026-12-10, exit 0).
- Light/dark contrast rework (2026-12-07): all shipped-token text pairings computed >=4.5:1 in light (pill 6.78, primary 5.48-7.68, badges 6.37-8.06, muted 5.19-5.43) and dark primary 5.83-7.69; CSS braces balanced (257); verified visually via headless Edge screenshots at 1600px in both themes (light catalog cards/badges/filter pills readable; phone widths <500px remain unverifiable headless, as before).

## Next Actions / Open Items
2026-12-29: Bangla 1.0.98 promoted, but the public Play page still showed 1.0.97. The page lists 1.0.98 as "rolling out". Once live: badge and tutorial to v1.0.98, drop that wording.
2026-12-28 (owner approved): `.hero-cta` phone layout published (css `?v=20261228a`); Bangla privacy no longer claims a generated sound file; tutorial lost the "Open Source" badge, source-build steps and GitHub repo/issue links because `infomity/bangla-keyboard` is private.
PassHint Sync Play button + coming-soon toast (`.play-soon`, `#soonToast`; showcase and home card) pushed with owner approval and verified live 2026-12-25 (02408df). When public, swap both for real Play links.
PassHint Sync menu/footer links + desktop menu wrap (css `?v=20261225a`) pushed and live 2026-12-25 (owner approved).
PassHint Sync (2026-12-25): `passhintsync/` (showcase, privacy html + txt, screenshots), home card and counts (All 10, Mobile 4), home footer link and sitemap entries published (pushed with owner approval). Policy source: `E:\hissain\github\PassHintSync\PRIVACY_POLICY.md`. Viewed in headless Edge at 1280px only; no top-nav link added.
PassHint follow-ups (2026-12-20): `passhint/`, its sitemap entries and the home catalog card were pushed selectively; another session's uncommitted hero-cta/cache-buster edits (index.html, style.css, showcase pages, handoff item 4) were deliberately left out, so do not assume they are live. PassHint nav and footer links were added 2026-12-20 on the home page, Bangla (index + tutorial), Airgap, Remogent and studio `privacy/index.html` (the app-specific privacy subpages have no cross-app nav, so none there). To do: when the app is public add the Play button on `passhint/index.html`, replace the card's "coming soon" badge (`badge-status-beta`) with a live one plus Play link, and flip the pill and status line above.
0. **Owner action (cannot be done by an agent):** open `https://infomity.github.io/#toggle-goatcounter` once in each of your own browsers so your visits are not counted, then check stats at `https://infomity.goatcounter.com` (login required). Unverified: dashboard actually receiving hits.
1. Keep `remogent/index.html` badges/capabilities synced when future Android Production or `@infomity/remogent@latest` releases ship (next candidate: Companion `0.2.49` and Android `0.2.39`).
2. On each Airgap Keyboard Play release: update the status pill version and the "What's new" list in `airgap-keyboard/index.html`, and re-sync `airgap-keyboard/privacy/` (html + txt, effective date) with the app repo's `PRIVACY_POLICY.md`. Not yet done: the Airgap page lacks `og:image` and `SoftwareApplication` JSON-LD (Remogent has both); the page uses 5 Play screenshots that predate 0.1.7 (still accurate, no new UI shown).
3. 2026-12-20 Airgap changes (live-state update, privacy sync, sitemap lastmod) were checked only by sitemap XML parse and open/close tag balance; not viewed in a browser. Same day (`9d36d55`): home page got an Airgap hero button, metric/principles text naming both keyboards, corrected catalog filter counts (All 8, Mobile 2; keep these in sync with the `.app-card` count and categories whenever a card is added), and Airgap links in the Bangla tutorial nav/footer. Unchecked in a browser: whether the 4th hero button wraps cleanly on phone widths.
4. Hero button rows (`.hero-cta` in `assets/css/style.css`, class on the CTA container of `index.html` and the three showcase pages): one button per line at `max-width: 600px`, wrapping row above that. Added after the owner's phone screenshots showed Remogent stacked but Airgap two-up (layout had depended on label length). Any new showcase page should use the same class.  Verified only by diff and grep; owner should re-check on the phone.
