# Halid website: project context

Set 2026-12-24 with Intent's context mode. Every later step (strategy, journeys, wireframes, visual design, build)
checks its decisions against this page. Change it here first when a decision changes.

## Goal

Get film photographers who don't use GitHub to find Halid through search, understand it, install it past the beta's
warnings, and get through their first roll. Then bring them back for the guides.

**Core decision a visitor makes:** "Will Halid give me better, more consistent results with less work than what I use
now, and is it safe to install?" (Sharpened from the first version by the research in
[strategy-brief.md](strategy-brief.md), 2026-12-24.)

**The story, in order:** a lab scanner's workflow (lead) → the result, a roll that matches (proof) → your work lives
with your scans, on a NAS, on any computer (support) → safe and free (close).

## Users

- **Primary: hobbyist film photographers who scan with a digital camera.** They end up with a folder of orange,
  back-to-front RAW files, and each frame is an evening's work. Not developers; GitHub puts them off.
  - Today they most likely convert with Negative Lab Pro, a paid Lightroom plugin, frame by frame.
  - So their first questions are likely "do I need Lightroom?" (no: Halid is a standalone app) and "is it free?"
    (yes).
- **Secondary: small labs.** Drawn by the lab-scanner workflow; may want a custom build (by agreement,
  TRADEMARKS.md).

### Evidence, and what's assumed

- Evidence so far: one friend's feedback, positive, no complaints. Not evidence of what strangers need.
- **Assumptions to check:** they find tools through search, forums and Reddit; NLP is what they compare against; the
  unsigned beta's first-run warning is a main reason to give up.

## Product

- Halid: free, open-source (MIT or Apache-2.0) desktop app for macOS, Windows and Linux, in public beta. No revenue.
- The README and `docs/guide/` in the app repo do the website's job today.

## Constraints

- **Team:** one person, who decides and builds.
- **Timeline:** as soon as possible, production quality. Rule: a small scope done to a high standard; launch only
  what the core decision needs, add the rest after.
- **Technical:** Astro; its own repo; self-hosted on the maintainer's NAS behind Cloudflare Tunnel, no router ports
  open. The guides are rendered from `docs/guide/` in the app repo: one source.
- **Not yet:** a domain; assets (the maintainer's negatives are on the NAS, worked on as copies only).
- **Downloads** link only to official GitHub Releases (TRADEMARKS.md).
- **Language:** English only.

## Ethical stance

- **Privacy:** a cookie-free visit counter only, matching the app's promise to make no requests unless asked. No
  cookie banner needed.
- **Honest about the beta:** say plainly that it isn't signed yet, and show what the warning looks like and what to
  click.
- **Refused:** every pattern in Intent's anti-pattern catalog, in particular newsletter pop-ups (obstruction
  interstitials), invented download counts or testimonials (fake social proof), unmeasured speed claims, naming
  competitors.
- **Motion** respects the visitor's reduced-motion setting.

## Success

- Page visits and search traffic (cookie-free counter, Search Console).
- Downloads (GitHub's counts per release).
- Continued use, roughly: downloads of update files, which only people with updates on fetch.
- Gap: nothing measures getting through the first roll yet. To work out in `/measure`, without tracking people.

## Voice

**Halid sounds like an experienced lab operator: precise, calm, plain. Never salesy, cute or vague.**

- Headlines are short and confident. Body text, guides and warnings are calm and exact.
- The home page pitches (decided 2026-12-24): problem → promise → proof → call to action, confident and honest. No
  hype words, no exclamation marks, no invented urgency. The hero is a full-screen muted video with the pitch on
  screen from the first second, never an intro to sit through.
- Two-part headings: a short title, then one plain line that explains it.
- British spelling, the app's glossary words (roll, frame, flat-field, recipe), as in the app and its docs.

## Quality bar

The polish of a top brand agency's work (reference: Verve, verveagency.com), applied to Halid's own identity, not
theirs:

- **A system, not pages:** defined levels of expression (calm for guides, louder for the home page's hero), with
  rules for motion.
- **The product shown in use:** real negatives becoming real photos; the app on a real screen.
- **Craft:** real photography, careful motion, the app's own type (IBM Plex) and amber accent on its dark ground.
- **Few choices in the navigation:** Home, Guides, Download, Labs.

## Process

Intent's sequence, one bucket at a time, each with a plan first and a checkpoint after:

1. `/strategize`: frame the problem, test the core decision, scope in and out.
2. `/journey` and `/organize`: search → decide → download → install → first roll; the site map.
3. `/wireframe`: page structure, greyscale.
4. Impeccable: visual design and motion, critique, polish.
5. `/include`, `/evaluate`, `/measure`.
6. Build: domain, repo, Astro, NAS, deploy, guides, assets, launch.
