# GoatCounter — local & test-traffic ignore rules

This is a **manual dashboard task**, not a repository change. GoatCounter keeps
its ignore rules server-side, so nothing here can be committed or applied by an
agent. Open your dashboard's settings (typically
`https://<your-site-code>.goatcounter.com/settings/`) and find the **ignore
visits** section. Exact wording and layout vary by GoatCounter version — treat
the field names below as descriptions, not literal labels.

## What is already handled in code

`assets/js/analytics.js` short-circuits on local hosts *before* `count.js` is
ever fetched. Verified by executing the real loader against mocked browser
globals — 16/16 cases pass, including:

- `localhost`, `localhost:8000`
- `127.0.0.1`, `127.0.1.1` (any `127.*`)
- `[::1]`, `0.0.0.0`
- `*.local` (mDNS)
- RFC1918 LAN ranges: `192.168.*`, `10.*`, `172.16–31.*`
- `file://` origins
- Do Not Track and Global Privacy Control

Notably `172.32.0.1` (public, outside the private range) is **allowed**, so the
subnet matching is correctly bounded.

This client guard cannot be bypassed by normal use, but it *can* be bypassed by
a tool that ignores the script, and it does nothing about traffic whose
hostname is not local — a tunnel, a staging domain, or your own browser on
production. That is what the dashboard rules below are for.

## Rules to add in the dashboard

1. **Ignore by IP** — add `127.0.0.1`, `::1`, and `::ffff:127.0.0.1`. This
   matters less than you might expect: GoatCounter sees the *visitor's* IP, not
   yours, so this only helps if you browse through an unusual route.

2. **Skip yourself per browser** (most reliable) - visit `https://infomity.github.io/#toggle-goatcounter` once in each browser you use. count.js then sets `localStorage.skipgc` and stops counting that browser. Visit it again to re-enable. Do **not** rely on a `?nocount` path rule: `analytics.js` reports only the bucketed path (the query string is dropped from it), so such a rule can never match.

3. **Ignore by user-agent** — optional, only useful if you test from a
   dedicated browser profile with a distinctive UA.

4. **Ignore by country or referrer** — rarely worth it on a personal site;
   mentioned only because it is an option.

## How to verify (do this yourself — I could not)

I verified the client-side guard conclusively, and verified that the six pages
load correctly from a local server (`python -m http.server`, all returning 200,
loader referenced once per page). I did **not** verify the dashboard side,
because that requires your account.

To confirm no count request is sent locally:

1. Run `python -m http.server 8000` in the repo root and open
   `http://localhost:8000/`.
2. Open DevTools → Network, filter for `count.js` (or `zgo.at`).
3. Expect **no request**. The loader returns before appending the script tag.
4. Confirm the dashboard shows no new visit within ~30 seconds.

If a request *does* appear, the hostname escaped `isLocalHost()` — add it there
and re-run the harness.

To confirm the dashboard rules work independently of the client guard,
temporarily disable the `isLocalHost()` early-return, load the site through a
tunnel, and check the visit is still dropped server-side. Revert afterwards.

## Known gaps

- **Redirect responses are not followed by `sendBeacon`.** GoatCounter replies
  with a 204 to the beacon, which is fine, but note that the image fallback is
  the only path that surfaces failures at all.
- **The CSP `img-src` directive must include `https://infomity.goatcounter.com`.** When
  `navigator.sendBeacon` is unavailable or blocked, `count.js` falls back to
  creating a 1×1 `<img>` whose `src` is the count endpoint. If `img-src` does
  not allow that host, the fallback is silently blocked and the visit is lost.
  The initial policy omitted this; it has since been corrected.
- **Test visits are permanent.** Unlike a code change, a counted visit cannot be
  reverted. Add the ignore rules before browsing the site in testing.
- **JavaScript disabled means no count at all**, ignore rules included. Numbers
  are a relative undercount, not an absolute.

## CSP note

The pages carry a `Content-Security-Policy` in a `<meta>` tag, not a headers
file. GitHub Pages cannot serve custom response headers, so a `_headers` file
would be silently ignored. See the comment block in each page's `<head>`.