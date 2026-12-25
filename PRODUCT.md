# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (with Starlight for the guides), static output, in its own repository. Self-hosted on the maintainer's NAS
behind Cloudflare Tunnel. The guides are rendered at build time from `docs/guide/` in the app repository
(halid-app/halid), so the app repo stays their one source.

## Users

- **Primary: hobbyist film photographers who digitise with a digital camera.** They shoot a roll, photograph each
  negative over a light, and end up with a folder of orange, back-to-front RAW files; each frame is an evening's
  work. Not developers: GitHub puts them off. Many find tools through forums, Reddit and search, often on a phone,
  and most likely convert today with Negative Lab Pro inside Lightroom.
- **Returning users** looking up one task in the guides.
- **Secondary: small labs**, drawn by the lab-scanner workflow; custom builds are possible by agreement.

## Product Purpose

The website gets these photographers to find Halid, decide it's right for their scans, install it past the beta's
first-run warning, and get through their first roll; then brings them back for the guides.

The visitor's decision: "Will Halid give me better, more consistent results with less work than what I use now, and is
it safe to install?"

Success: page visits and search traffic (a cookie-free counter, Search Console), downloads (GitHub's release counts),
and continued use, roughly, from update downloads. The first roll itself isn't tracked.

## Positioning

Halid is a free, open-source desktop app (macOS, Windows, Linux) that converts a whole roll of camera-scanned
negatives with **a lab scanner's workflow**: a strip of auto-corrected frames, a key for each correction in fixed print-
density steps, Enter, next. Every rival found works with sliders. The story, in order:

1. The lab scanner's workflow (the lead).
2. The result: a roll that looks like one roll (the film base from the film's edge, levels from every frame together).
3. Your work lives with your scans: edits saved beside the RAW files, so scans on a NAS open on any computer.
4. Safe and free: open source, no account, no Lightroom, the beta's warning explained.

"Free, standalone, no Lightroom" is not distinctive on its own (several free and standalone tools exist); it's the
ticket to be considered.

## Operating Context

Visitors arrive from a forum thread, a review or a search, decide in seconds, download on a computer (phones send the
link onward), meet the macOS or Windows warning, open the app, and follow "Your first roll" with the guide open beside
it. The app is keyboard-first: `?` shows its keys, `F1` (or `⌘?`) opens Help.

## Capabilities and Constraints

- Pages at launch: home, download (with install steps per system), the guides (Get started, Correct a roll, Finish and
  keep), privacy, 404. No blog, gallery, newsletter, accounts, comparison table or testimonials.
- Downloads link only to official GitHub Releases (TRADEMARKS.md). macOS 13 or later (Apple silicon and Intel, a
  universal dmg, or an install script); Windows 10 and 11 (unsigned installer in the beta, SmartScreen asks); Linux
  x86-64 (AppImage or .deb, WebKitGTK 4.1).
- Navigation: Guides, Download, GitHub; on phones a bottom bar (Guides, Get it, Search, More). A keyboard layer (`?`,
  `/`, `D`, `G`) that can be turned off and pauses while typing.
- Home hero (decided): the pitch on a panel over a full-screen, muted, looping video, readable from the first second,
  with a pause control; a still image under reduced motion or data saving.
- Search runs in the browser (Pagefind); no third-party requests beyond the cookie-free counter.
- Today's limits to state honestly: one computer at a time on a roll; each computer has its own library.
- English only. Terminology from the app's glossary: roll, scan, frame, flat-field, recipe, Lab mode.
- Undecided: the domain; the lab contact address (no contact at launch).

## Brand Commitments

- Name: Halid. Logo and icon: `app/icons/icon.svg` in the app repo (a film strip in a dark tile).
- The app's identity: near-black interface, IBM Plex Sans and IBM Plex Mono, an amber accent; tokens in the app repo's
  `ui/src/styles/design-tokens.json`.
- Voice: an experienced lab operator. Precise, calm, plain; never salesy, cute or vague. Headlines short and confident.
  The home page pitches in order (problem, promise, proof, call to action), honestly: no hype words, no exclamation
  marks, no invented urgency. British spelling.
- Quality bar: a top brand agency's polish (reference: Verve, verveagency.com), applied to Halid's own identity.
- "Frontier" is Fujifilm's trademark: at most once in an explanation, never in a heading.

## Evidence on Hand

- The app, its README, user guide (`docs/guide/`, 9 pages) and supported cameras list (`docs/cameras.md`).
- Fujifilm's Frontier manual confirms the C, M, Y and density keys in fixed steps (sources in
  `docs/strategy-brief.md`).
- One friend's positive feedback; nothing quotable.
- **Absent, not to fabricate:** before-and-after images (the maintainer's own negatives will supply them), the hero
  video and screen recordings (to be made), testimonials, download numbers, any measured speed ("a roll in minutes"
  stays off until a real session is timed).

## Product Principles

1. Show, don't claim: every promise backed by a real image, a real key or a link to the guide.
2. Trust is designed: the beta's state and the warning are explained before they surprise anyone.
3. Small and finished: launch what the decision needs, made to the quality bar.
4. One source: guides and facts come from the app repo, so the site never contradicts the app.
5. Privacy matches the app: nothing tracked that the app wouldn't track.

## Accessibility & Inclusion

WCAG 2.2 AA. Reduced motion honoured everywhere (no autoplay, still images); a pause on any motion over five seconds;
single-key shortcuts can be turned off; 48 px targets on phones; the site works by keyboard alone.
