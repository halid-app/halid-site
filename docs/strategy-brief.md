# Halid website: strategy brief

Written 2026-12-24 with Intent's `/strategize`, from [project-context.md](project-context.md) and an hour of desk
research. Evidence strength is marked: **strong** (several independent sources), **some** (one or two sources, or
forum opinion), **weak** (single anecdote or a marketing source).

## Situation

Film photography is growing from a small base, mostly among people aged 18 to 35 (some: Kodak's reported sales growth
and press coverage; the market figures come from blogs and disagree). Many of these photographers digitise with a
digital camera rather than a scanner, and need software to turn orange negatives into positives.

Negative Lab Pro (NLP) is the reference tool (strong: named in every forum thread). It costs about $99 and runs inside
Lightroom, so it also needs an Adobe subscription (strong). People look for something else mainly because of that cost
and dependence on Lightroom (some), and because getting good colour takes fiddling: casts, film borders, Porta harder
than Gold (some: several forum users, with others happy with it).

## Complication

The space is more crowded than our context assumed. "Free, standalone, no Lightroom" is **no longer distinctive**:

- **Free:** CineStill's Negative+ Convert Tools (2025, free, but inside Adobe's apps); FreeCCR, a free open-source
  desktop app; Grain2Pixel's free edition (Photoshop); NegMaster (Adobe Bridge).
- **Standalone and paid:** FilmLab Desktop, Filmomat SmartConvert.
- **Built into the editors people already have:** Capture One (16.7.4 on), DxO PhotoLab 9.
- NLP itself is said to be moving to a standalone app (weak: one user's post; not checked).

The second complication is the beta's trust problem. Apple's own help says opening an app from an unidentified
developer is "the most common way" a Mac gets malware, so the warning is designed to put people off (strong: Apple's
documentation). Nobody publishes how many people give up there (no data found), but Halid shows this warning on macOS
and a SmartScreen warning on Windows, to people who chose it over a signed app they could have.

So the website can't win on "free" or "no Lightroom" alone. It has to show **what Halid does better**, and make an
unsigned install feel safe.

## What sets Halid apart (from the README and the guides, all built today)

In the order the site tells it (decided 2026-12-24):

1. **A lab scanner's workflow (the lead).** As on a Frontier or Noritsu: a strip of auto-corrected frames, fixed
   print-density steps (D, C, M, Y, contrast), a key for each, `Enter`, next. Every rival found is built on sliders;
   none works this way (SPEC.md §1 names the gap; no counter-example found, which isn't proof there is none).
   **Checked against Fujifilm's Frontier manual** (2026-12-24): the operator corrects the prescan images with
   dedicated C, M, Y and density keys, each press one step of a set "key step width", and moves with frame keys, in a
   one-frame or several-frame view. Not confirmed from a source: the exact accept key, and Noritsu's workflow
   (corrected in its software). So the site says "a lab scanner's workflow", never "every lab", and claims no speed. Say "lab
   scanner" in headings; Frontier is Fujifilm's trademark and stays out of the app's UI.
2. **The result (the proof).** The film base is read from the film's edge and the levels are set from every frame at
   once, so frames shot in the same light match. Some rivals offer roll-wide analysis too (NLP has a "roll analysis"
   mode), so this is shown with real frames, not claimed as unique.
3. **Your work lives with your scans.** Every frame's steps, crop and levels are saved in `.halid/` beside the RAW
   files, not in a catalog on one computer. Scans on a NAS open on any computer, Mac, Windows or Linux, mounted at any
   path, and carry on where they left off (FR-LIB-11, FR-LIB-12). Limits, so the site doesn't overpromise: one
   computer at a time, and each computer adds the folders to its library once. Finding every scan under a folder and
   keeping two computers' edits safe are [#792](https://github.com/halid-app/halid/issues/792).
4. **Safe and free.** Free and open source, standalone, on macOS, Windows and Linux; the beta's warning explained.
   It's the ticket to be considered, not the reason to choose. Linux is the exception: few tools run there.

Also built, and shown where it helps: flat-field correction for uneven light, frame detection on strips, and the
roll's details written into the exported files.

**No speed claim** ("a roll in minutes") until it's measured. A real-time, uncut recording of the maintainer
correcting a real roll is the measurement, and the hero's best material.

## Testing the core decision

The decision we set was: **"Is Halid right for my scans, and can I install it without trouble?"** The research
supports it, with one refinement. A visitor comparing several free or cheap tools is really asking:

> **"Will Halid give me better, more consistent results with less work than what I use now, and is it safe to
> install?"**

That puts the home page in this order: **less work** (the lab scanner's loop, shown running), **the result** (real
before and after, a whole roll that matches), **your work travels** (NAS, any computer), and **safety** (open source,
where downloads come from, what the warning is and why).

## The five questions, for the website

1. **Problem validation:** do photographers struggle to find and trust a converter? Yes, moderately: the many "is
   there an alternative to NLP" threads show it (some). Severity is an evening's work per roll, not a crisis.
2. **Audience:** hobbyists who scan with a camera, many young, many already in Lightroom; the people leaving Adobe; and
   Linux users, who have the fewest options. Labs stay a small second audience (no evidence about them yet).
3. **Solution fit:** a fast, search-friendly site with guides, outside GitHub, fits how they look for tools (forums,
   reviews, search). Confirmed as far as desk research can.
4. **Feature validation (of the site):** essential: proof of results, download, install help, guides. Missing from
   most rivals and worth having: an honest explanation of the unsigned beta. Indifferent for launch: blog, gallery,
   accounts, newsletter.
5. **Competition (for attention):** the rivals' pages, reviews on 35mmc, PetaPixel and Fstoppers, and forum threads.
   Halid needs to be in those threads and reviews as much as in search.

## Hypotheses

Each is a bet to check after launch, with how we'd know.

| # | We believe | Because | We'll know when |
|---|---|---|---|
| H1 | A real before-and-after of a whole roll, at the top of the home page, is what moves visitors to download | Every rival claims good colour; matching frames across a roll is what's new | More home-page visits go on to the download page than with a feature-list hero (compare after a change) |
| H2 | Showing the first-run warning before the download, and how to get past it, keeps more people through install | The warning is built to put people off, and surprise makes it worse | Few "can't open" or "is this malware" questions in issues and forums; update downloads keep pace with first downloads |
| H3 | Saying plainly "free, open source, no Lightroom, runs on Linux" answers the first filter question quickly | Cost and Lightroom are the main reasons people look elsewhere | Visitors who came for "Lightroom alternative" searches stay past the first screen |
| H4 | Guides that search engines find bring people who already have Halid back, and bring new people too | Today the guides are on GitHub, where photographers don't look | Guide pages get search traffic within 3 months (Search Console) |
| H5 | A short labs section is enough for now; a full labs page isn't worth building yet | No evidence of lab demand yet | Any contact from labs through it |

## Guiding principles

1. **Show, don't claim.** Every promise is backed by a real image, a real key, or a link to the guide. No adjectives
   doing the work of evidence.
2. **Trust is designed.** Safety and the beta's state are explained in plain words, in the open, before they become a
   surprise.
3. **Small and finished.** Launch the pages the decision needs, made to the quality bar; add the rest later.
4. **One source.** Guides and facts (formats, systems, keys) come from the app repo, so the site never contradicts the
   app.

## Launch scope (version 1)

**Will do:**

- **Home:** the result (whole-roll before and after), the workflow (keys), safety (open source, beta), download.
- **Download and install:** the right file for the visitor's system, and a step-by-step for the macOS and Windows
  warnings, with screenshots.
- **Guides:** the nine pages from `docs/guide/` plus supported cameras, rendered from the app repo, searchable.
- **A short "for labs" section** on the home page, with one way to get in touch.
- **Basics done properly:** fast pages, phone layout, accessibility, titles and descriptions for search, link
  previews, a privacy note, the cookie-free counter.
- **Assets:** before and after from the maintainer's own negatives; app screenshots.

**Will not do (and why):**

- **A comparison table with named rivals:** our rule says no naming, and it ages badly as the others change.
- **Blog, gallery, newsletter, accounts, forum:** no evidence they help the decision; each needs upkeep a team of one
  can't promise. Revisit after launch.
- **A full labs page:** no evidence of demand yet (H5).
- **Other languages:** English only.
- **Testimonials:** one friend isn't enough, and invented ones are out. Add real quotes when beta users give them,
  with permission.

## Open questions

- **Getting into the conversation:** reviews and forum threads drive discovery as much as search. Who could review
  Halid, and when? (After launch, but it shapes what the site needs, such as a press kit.)
- **NLP's standalone app:** check whether it exists before writing anything that rests on "no Lightroom" being rare.
- **Signing:** the Windows signing through SignPath (#118) would remove one warning. The install page should be easy
  to change when it lands.
- **Primary research:** five short conversations with film photographers who camera-scan would test H1 to H3 better
  than anything here. `/investigate` can write the questions if you want to.

## Sources

- Forum opinion on NLP: [Fred Miranda](https://www.fredmiranda.com/forum/topic/1833105/0),
  [L-Camera-Forum](https://www.l-camera-forum.com/topic/290974-negative-lab-pro-c41-digital-conversion-in-lightroom),
  [Photrio: an alternative to NLP and LR has to exist](https://www.photrio.com/forum/threads/an-alternative-to-negative-lab-pro-and-lr-has-to-exist-c-41-reversal-and-orange-mask-removal.166696),
  [Photrio: new open-source conversion software](https://www.photrio.com/forum/threads/new-open-source-negative-conversion-software.221643/)
- Adobe users asking for conversion in Lightroom:
  [Adobe community](https://community.adobe.com/t5/idea-camera-raw/lightroom-classic-needs-a-tool-for-negative-positive-inversion/idi-p/15562416)
- NLP price and Lightroom dependence: [Gumroad listing](https://natephotographic.gumroad.com/l/negative-lab),
  [Fstoppers on DxO PhotoLab 9](https://fstoppers.com/post-production/dxo-photolab-9-might-be-reason-finally-quit-adobe-900889)
- Rivals: [PetaPixel on CineStill's tools](https://petapixel.com/2025/07/01/cinestills-new-film-scan-conversion-software-is-fast-accurate-and-free),
  [Fstoppers on CineStill SpectraCOLOR](https://fstoppers.com/film/cinestill-launches-spectracolortm-transform-film-digitization-free-color-705882),
  [35mmc on FilmLab Desktop](https://www.35mmc.com/?p=50381),
  [35mmc on Grain2Pixel](https://www.35mmc.com/31/07/2020/grain2pixel-review-photoshop-plugin/),
  [The Phoblographer](https://www.thephoblographer.com/?p=255060)
- Film's growth: [Fortune, July 2026](https://fortune.com/2026/07/14/gen-z-film-camera-market-revival/),
  [Photoworkout](https://www.photoworkout.com/?p=223542), sceptical view on
  [Fred Miranda](https://www.fredmiranda.com/forum/topic/1936296/0)
- The Frontier workflow: [Frontier workflow software manual (Fotobrell copy)](https://fotobrell.com/wp-content/uploads/pp3-b1271e2-1.pdf),
  [Frontier keyboard layout and functions](http://camerabazar.blogspot.com/2010/08/fuji-frontier-keyboard-operation-layout.html),
  [Jac & Heath: self-scanning on an SP-3000](https://jacandheath.com/self-scanning-fuji-frontier-sp-3000/),
  [Pentax forum: a former operator on the four key banks](https://www.pentaxforums.com/forums/8-pentax-film-slr-discussion/311226-film-choice-post3493094.html)
- The unsigned-app warning: [Apple: open apps safely on your Mac](https://support.apple.com/en-au/102445),
  [Macworld](https://macworld.com/article/672947/how-to-open-a-mac-app-from-an-unidentified-developer.html)
