# Project Continuity & Working State: Infomity Studio Website (`infomity.github.io`)

## Project Overview
- **Domain & Repository**: `https://infomity.github.io/` hosted at `E:\hissain\github\infomity.github.io` (branch `main`).
- **Purpose**: Official corporate studio and product showcase website for Infomity. Features live flagship Google Play applications, privacy policies, open-source AI tooling, scientific libraries, and threat intelligence systems.
- **Brand Identity**: Obsidian dark aesthetic, zero telemetry, edge-native compute, complete user sovereignty, zero ads/trackers.

## Current Status
- **Bengal Keyboard**: Live on Google Play (`com.infomity.banglakeyboard`, v1.0.51).
  - Play Store URL: `https://play.google.com/store/apps/details?id=com.infomity.banglakeyboard`
  - Showcase: `https://infomity.github.io/bangla-keyboard/`
  - Privacy Policy: `https://infomity.github.io/bangla-keyboard/privacy/`
- **Remogent**: Live on Google Play (`io.github.infomity.remogent`, v0.2.1 Production; v0.2.18 in Play Store Production review; Companion `0.2.42` on npm `@latest` and `@beta`).
  - Play Store URL: `https://play.google.com/store/apps/details?id=io.github.infomity.remogent`
  - Showcase: `https://infomity.github.io/remogent/`
  - Privacy Policy: `https://infomity.github.io/remogent/privacy/`
- **Deployment State**: Deployed to GitHub Pages (`origin/main`).

## Important Decisions & Constraints
- **Alignment & Visual Harmony**: All pages (`index.html`, `bangla-keyboard/index.html`, `remogent/index.html`) follow 1:1 centered hero layouts (`max-width: 860px; margin: 2rem auto; text-align: center;`), centered status pills, centered CTAs, centered section headers (`max-width: 680px; margin: 0 auto 3rem auto;`), and centered card headers/icons-above-titles and descriptions (`.feature-card-header`, `.feature-card-icon`, `.feature-card-desc`, `.app-header-block`, `.metric-card`, setup & FAQ cards).
- **Bidirectional Scroll Fade & Focus**: `assets/js/scroll-focus.js` + `assets/css/style.css` apply progressive focus dimming (`opacity: 0.22`, `scale: 0.982`, directional `translate`) using `requestAnimationFrame`-throttled geometric visibility with hysteresis: blocks focus only once substantially inside the visible area (`overlap >= min(height * 0.5, vh * 0.34)` and `top <= vh * 0.82` inside `[5%, 88%]`), and stay focused until mostly scrolled out (`[4%, 92%]`). Hero, navbar, `.screenshot-card` items, `.phone-mockup-frame.is-fullscreen`, and `prefers-reduced-motion: reduce` remain crisp/unshifted. `filterCatalog()` in `index.html` calls `window.refreshScrollFocus()` on filter/search changes.
- **Direct Play Store Links**: Both showcase pages (`bangla-keyboard/index.html` and `remogent/index.html`) feature direct "Get it on Google Play" glow buttons with official SVG play icons pointing to verified app package IDs.
- **Cross-App Navigation**: Unified top navbar and footer links cross-reference between Home, Apps Catalog, Bangla Keyboard, and Remogent across all pages.
- **Compliance & Store URLs**: Both product pages serve as the official Play Console Support / App Website URLs and contain direct links to their dedicated, compliant privacy policies.
- **Static & Dependency-Free**: Pure HTML5/CSS3/Vanilla JS with zero external tracking SDKs. Theme preference saved in `localStorage`.

## Technical Context & Code Map
- `index.html`: Studio hub page with interactive software catalog, hero showcase buttons, and telemetry metrics.
- `bangla-keyboard/index.html`: Bengali phonetic keyboard product showcase with interactive simulated QWERTY input, Play Store screenshots, and Google Play link.
- `bangla-keyboard/privacy/index.html` & `privacy.txt`: Standalone privacy policy satisfying Google Play requirements.
- `remogent/index.html`: AI terminal agent client showcase with 3-step setup guide, Play Store screenshots, and Google Play link.
- `remogent/privacy/index.html` & `privacy.txt`: Standalone privacy policy detailing zero telemetry, direct P2P connection, and push notifications.
- `privacy/index.html`: Studio-wide privacy charter linking to both application-specific disclosures.
- `assets/css/style.css`: Unified ZeBeyond / Obsidian dark theme styling and bidirectional scroll-focus transitions (`?v=20261204a`).
- `assets/js/scroll-focus.js`: Shared dependency-free viewport-overlap scroll-focus controller (`?v=20261204b`).

## Validation
- Verified `assets/js/scroll-focus.js` with `node --check` (exit 0).
- Verified HTML markup integrity across `index.html`, `bangla-keyboard/index.html`, and `remogent/index.html` with Python `HTMLParser` (exit 0).

## Next Actions / Open Items
1. Once `v0.2.18` passes Google Play Production review, update `remogent/index.html` status pill to `v0.2.18 LIVE` and update live capability details if needed.
