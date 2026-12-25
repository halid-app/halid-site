# Halid website: visitor journey and site map

Written 2026-12-24 with Intent's `/journey` and `/organize`, from [project-context.md](project-context.md) and
[strategy-brief.md](strategy-brief.md). The diagrams are in [journey-and-ia.html](journey-and-ia.html): open it in a
browser.

Every user claim here is an assumption from desk research, not observed behaviour. They are marked to test.

## The problem this journey solves

A photographer has a folder of orange RAW files and an evening of work ahead. They hear of Halid in a forum thread or
a search. Between that moment and a finished first roll there are **two channel changes** (browser → installer →
app) and **one deliberate scare** (the unsigned-app warning). The site's job is to carry them across each one.

**Success:** they reach their first exported roll. The site can't see that moment (the app sends nothing), so we
watch what we can: home → download page views, downloads, and update downloads later (see Metrics).

## Visitors (not smoothed into one)

The research points to five different starting points. They share the route from the download page on, but arrive
with different questions, so the site answers each one where they land.

| Visitor | Arrives from | Their first question | Where the site answers it |
|---|---|---|---|
| **A. Leaving Lightroom or NLP** | "NLP alternative", "convert negatives without Lightroom", forum threads | Is it as good, and is it less work? | Home: the loop, then the result |
| **B. New to camera scanning** | "how to convert camera scanned negatives", a friend | What do I need, and will it read my camera? | Home → *What you need* (camera list, flat-field) |
| **C. On Linux** | "film negative software Linux" | Does it really run here, and how do I install it? | Download: AppImage or .deb, WebKitGTK named |
| **D. Already a user** | A search for one task ("export TIFF Halid", "flat-field") | How do I do this one thing? | Straight onto a guide page; home and download one click away |
| **E. A lab** | Word of mouth, the GitHub README | Can it fit our station, and can we talk? | Home: two lines for labs; a contact once there is an address |

**A cross-device case that matters:** many will find Halid on a phone (Reddit, forums) but can only install it on a
computer. On a phone, the download button becomes **"Get it on your computer"**, with **Share link** (the phone's own
share menu: AirDrop, Messages, Mail, Notes) and **Copy link** where sharing isn't available. It points to `/download`,
with no tracking marker; nothing is collected.

## The route

### 1. Land (home, or a guide from search)

**Hero, decided 2026-12-24: option 1**, the pitch on a panel over a full-screen muted video, readable from the first
second. Options 2 (video first, pitch after one scroll) and 3 (scroll-driven, video pinned) are kept in the
wireframes as the record. Option 3's storytelling may return lower on the page, never in the first screen.

- **Why this step exists:** the visitor decides in seconds whether this is for them.
- **They need:** what it is, for whom, and a glimpse of proof, in the first screen.
- **The site gives:** the headline (*a lab scanner's workflow for your camera scans*), the loop running (a short,
  silent, looping demo of Review: strip, a key, `Enter`, next), and the download button.
- **Landing on a guide** (visitor D, or anyone from search): the header always has *Download*, and a small line at
  the guide's foot says what Halid is, for someone who landed there first.
- **Risk of leaving:** it looks like one more converter with a feature list. Answer: show the loop moving, not
  adjectives.

### 2. Decide (scrolling the home page)

In the strategy's order, each section answering one doubt:

1. **Less work:** the lab scanner's loop. The keys, the fixed steps, what a frame that's already right costs (one
   press).
2. **The result:** a real roll of the maintainer's, before and after, frames side by side to show they match.
3. **Your work travels:** edits saved beside the RAW files; a NAS; any computer and system. Within today's limits
   (one computer at a time).
4. **Safe and free:** open source, the code on GitHub, downloads only from the official releases, and the warning
   named honestly before it happens.
5. **What you need:** a digital camera that shoots RAW (link: *supported cameras*), a light source, and ideally a
   flat-field (link: the guide). This is a gate for visitor B: an answer here saves a failed first roll later.
6. **For labs:** two lines, no contact at launch (added once there is an address).

- **Decision gate: "Does it read my camera?"** The camera list must be searchable by model name, as that's what
  people type.
- **Risk of leaving:** the camera isn't listed. Answer: the list says how to report a camera (it already does, in
  `cameras.md`), so a gap becomes an issue, not a dead end.

### 3. Download

- **Why it's its own page:** this is where the scare is met, so it needs room, and a URL that forum posts can link
  to.
- **The page:** the visitor's system detected, one big button for the right file, the system requirements in a line
  (macOS 13 or later, Apple silicon and Intel; Windows 10 and 11; Linux x86-64 with WebKitGTK 4.1), other systems
  one click away.
- **The warning comes first, before the file.** Right under the button: *"Halid isn't signed by Apple or Microsoft
  yet, so the first time you open it your computer asks if you're sure. Here's exactly what you'll see."* With the
  screenshot of that dialog. (Hypothesis H2: no surprise, fewer people give up.)
- **macOS:** the dmg is the default, with the *Open Anyway* steps. The Terminal command is offered second, for those
  who are comfortable with it ("it checks the download itself, so macOS doesn't ask"). Terminal is a scare of its
  own for most photographers, so it isn't the default.
- **Linux:** a choice of AppImage or .deb, one line each on which to pick.
- **Decision gate: on a phone?** → *Get it on your computer* (above).

### 4. Install (the riskiest step)

- **Why the site stays involved:** the visitor is now in their system's dialogs, with the browser tab still open.
- **The page's install section, per system:** numbered steps with a screenshot each, matching what they see now:
  - macOS: open the dmg → drag to Applications → open → the warning → *System Settings → Privacy & Security → Open
    Anyway*.
  - Windows: run the installer → SmartScreen → *More info → Run anyway*.
  - Linux: make the AppImage executable, or install the .deb.
- **"It still won't open"**: a short troubleshooting list, then *Ask on GitHub* (the issue form). No dead end.
- **When Windows signing lands** ([#118](https://github.com/halid-app/halid/issues/118)), the Windows steps lose a
  screen: they're written so that's a deletion, not a rewrite.

### 5. First launch (in the app)

- **What happens:** Halid's welcome asks whether to check for updates, with neither answer picked (NFR-DIST-02).
- **The site prepares it** with one line at the end of the install steps: *"Halid will ask whether to check for
  updates. Either answer is fine: it makes no requests unless you say yes."* That's honest, and turns a question
  into a sign of respect.

### 6. First roll

- **Channel change:** back to the browser, beside the app. The install section ends with one link: **Next: your first
  roll.**
- **The guide** (*Your first roll*) is readable in a narrow window next to the app.
- **Inside the app**, `?` lists the keys and Help (`F1`, `⌘?` on a Mac) has the flat-field guide and the shortcuts.

### 7. Come back

- **For a task:** search lands on a guide (visitor D). Guide pages are where most search traffic will come once the
  site is known (H4).
- **For an update:** the app's *What's new* links to GitHub today. Later, it could point to the site.
- **Help in the app has no link to the online guides** ([#795](https://github.com/halid-app/halid/issues/795)). A link opened
  only when clicked doesn't break the app's privacy promise.

## Site map

```text
/                       Home
  #loop #result #travels #safe #needs #labs   (sections, linkable)
/download               Download, with the install steps
  #macos #windows #linux #wont-open
/guides/                The guides' index
  Get started
    /guides/install         Install            (new: moved out of the README, see below)
    /guides/first-roll      Your first roll
    /guides/flat-field      How to shoot a flat-field
    /guides/cameras         Supported cameras
  Correct a roll
    /guides/lab-mode        Lab mode
    /guides/edit            Edit's sidebar
    /guides/several-frames  Several frames at once
    /guides/keys            Keys
  Finish and keep
    /guides/export          Export
    /guides/library         The library
    /guides/files           Where your files are
/privacy                The site's privacy: what the counter counts, and that's all
/404                    Not found: search, and the three main links
```

Footer: GitHub, What's new (the changelog on GitHub, for v1), Privacy, the licence.

## Navigation

- **Global, three items for launch:** **Guides · Download · GitHub**. Home is the logo. *For labs* comes back once
  there is a contact address (decided 2026-12-24: no lab contact at launch). Three is within easy
  scanning, and each label says what you'll find there (no "Resources", no "Product").
  - When it comes back, *For labs* jumps to the home page's section, in the header so a lab never has to hunt for it.
  - *GitHub* is marked as leaving the site. Developers want it; photographers can ignore it.
  - *Download* is the one filled button, on every page.
- **Inside the guides:** a sidebar with the three groups, the page's own headings on wide screens, and *Previous /
  Next* at the foot, in the group order (which follows a roll from import to export).
- **On a phone: a bar at the bottom of the screen** (decided 2026-12-24, to be checked on real phones in the build).
  Four tabs, each an icon with a word: **Guides · Get it · Search · More** (*More* holds GitHub and Privacy, and For labs later).
  The top keeps only the logo. The bar stays visible while scrolling, since hidden navigation is found far less
  (NN/g). It sits above Safari's bottom address bar and the home indicator (`env(safe-area-inset-bottom)`), and
  its targets are at least 48 px, as taps near a screen's edge are less accurate. *Get it* opens *Get it on your
  computer* (Share link, or Copy link where sharing isn't available).
- **Keyboard layer (decided 2026-12-24):** the site answers keys the way the app does. `?` shows the site's keys in
  the app's keycap style, `/` opens search, `D` goes to Download, `G` to Guides, with a small *Press ? for keys*
  hint. Rules (WCAG 2.1.4): never while typing in a field; a visitor can turn the keys off; they only add to the
  clickable header, never replace it.

## How the guides are grouped, and why

- **By the stage of the work, not by the app's screens.** A photographer thinks "I'm starting", "I'm correcting",
  "I'm finishing". The groups follow a roll: *Get started*, *Correct a roll*, *Finish and keep*. The app's own guide
  index already runs in that order; the groups only name its stages.
- **Labels are the app's words.** Page titles come from the guides themselves (one source), and the glossary words
  stay (roll, frame, flat-field, recipe). The three group names are the site's.
- **One label to watch:** *Edit's sidebar* names an app screen, which means nothing before you've opened the app. The
  index can give each guide a one-line description ("the film base, levels, crop and geometry") so it's found by
  what it does. Test it.
- **It scales:** a new guide is a new row in a group (the NAS guide goes under *Finish and keep*). A fourth group is
  only worth adding past about six guides in one.

## Search

- **Built into the guides, and private:** Starlight's search (Pagefind) runs in the browser on an index built with the
  site. No search service, no requests.
- **What people will type:** camera models ("Z6 III", "X-T5"), file types ("CR3", "RAF"), tasks ("TIFF", "crop",
  "flat-field"), and other tools' words ("dust", "white balance", "film base"). The camera page must list models in
  full, not only makers.
- **Zero results:** suggest the guides' index, the camera list, and *Ask on GitHub*.

## URLs

- Short, lowercase, from the guide's file name (`first-roll.md` → `/guides/first-roll`), so they're stable and read
  well in a forum post.
- A renamed guide gets a redirect from its old URL. Old links in forum threads are how visitors arrive.
- Links between guides (`[export](export.md)`) are rewritten to site URLs when the site is built; links to the app's
  source go to GitHub.

## One source: three changes in the app repo

The site renders the app repo's Markdown, so these belong there, each its own small pull request on Halid, not part
of the site's work:

1. **An install guide** ([#793](https://github.com/halid-app/halid/issues/793)): move *Install* (and the warning steps) out of the README into `docs/guide/install.md`, which
   the README then links to. Without this, the site's download page would copy the README, and the two would drift.
2. **A guide for scans on a NAS and on several computers** ([#794](https://github.com/halid-app/halid/issues/794)), under *Finish and keep*. It can be written for today's
   behaviour now, and grow with [#792](https://github.com/halid-app/halid/issues/792).
3. **Screenshots in the guides** (later, with the assets bucket), so the install steps and the site show the same
   images.

## Metrics, per step (cookie-free)

| Step | Signal | Source |
|---|---|---|
| Land | Visits, and which pages people enter on | The counter, Search Console |
| Decide | Share of home visits that open */download* | The counter (page views only) |
| Download | Downloads per file | GitHub's release counts |
| Install | "Can't open" questions; downloads with no matching update downloads later | GitHub issues, forums; release counts |
| First roll | Not measurable without tracking, and we won't. Ask beta users instead | Conversations |
| Come back | Guide visits from search | Search Console |

## Open questions

- **The demo loop on the home page** needs a real recording of the app on the maintainer's roll (assets bucket). Until
  then the wireframes use a placeholder.
- **Labs contact:** left out at launch; the maintainer sets up an email address first.
- **A *What's new* page on the site,** from `CHANGELOG.md` (one source), is cheap and good for search. Left for after
  launch.
- **Tests worth running before launch, if time allows:** a first-click test of the header with five photographers
  ("where would you find out if it reads your camera?"), and a five-second test of the home page's first screen.

## Decided 2026-12-25

- **Guides live on the site**, as pages built from the app repo's `docs/guide/` (one copy of the text). Links between
  guides stay on the site; GitHub is linked only as the source code.
- **Download from the site, files from GitHub releases.** The site's Download page picks the visitor's system, starts
  the exact file for the latest release and shows the first-launch steps beside it. The files themselves stay on
  GitHub releases: the app's updater already uses them, GitHub counts the downloads, and the NAS is spared serving
  90 MB files over a home connection. The site is rebuilt on each release so its links name the new files.
