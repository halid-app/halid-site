# GEO analysis: gethalid.com, 28 December 2026

Checked: `/`, `/download/`, `/guides/`, `/guides/lab-mode/`, robots.txt, Cloudflare's bot settings, and five web
searches. Scores are a checklist heuristic (claude-seo's weights), not a prediction of AI citations.

## GEO readiness: 60/100

| Area | Score | Why |
|---|---|---|
| Technical access | 20/20 | Static HTML from Astro: the content is in the page without JavaScript (home about 2,400 words, Lab mode about 1,200). Every crawler gets 200. Cloudflare blocks no bots. |
| Structure | 15/20 | One H1 per page, clean H2s, steps as lists, key tables in the guides. Few question-shaped headings. |
| Citability | 13/25 | The home page says what Halid is near the top, and the guides answer "how do I…" step by step. There's no short, self-contained "What is Halid?" answer and no plain facts block (cameras, film types, platforms, price) in one place. |
| Multi-modal | 8/15 | Real photos with alt text, a negative/positive comparison, the key demo. No video, no app screenshots in the guides. |
| Authority and brand | 4/20 | No mentions anywhere else on the web yet, no dates on the guides, no `sameAs` in the structured data. The site is days old. |

## Search and entity check (web search proxy, point in time)

| Query | Halid appears? | Site cited? | What came up instead |
|---|---|---|---|
| Halid film negative converter | No | No | Adobe Camera Raw, Capture One, darktable's negadoctor. The engine suggested "Halide". |
| gethalid.com | No | No | Look-up pages for similar domains. |
| free open source software to convert camera scanned film negatives | No | No | NegPy, FreeCCR, Greign, Filmvert, Film-Scan-Converter, RawTherapee, darktable. |
| Negative Lab Pro alternative without Lightroom | No | No | Photrio threads, SmartConvert, ColorPerfect, Grain2Pixel, Adobe Camera Raw. |
| correct a whole roll with keys like a Frontier | No | No | VueScan's locked settings, Capture One's roll tools. |

No factual errors about Halid, because nothing mentions it yet. Recheck on **27 January 2027**.

Context from the results, not verified: one article says Adobe added roll-based negative conversion to Camera Raw
on 17 December 2026, and that Negative Lab Pro now has a standalone app.

## AI crawler access

Search and citation (these decide whether an AI search can quote the site):

| Crawler | Governs | Status |
|---|---|---|
| Googlebot | Google Search, AI Overviews, AI Mode | Allowed (robots.txt), 200 |
| Bingbot | Bing, Copilot, DuckDuckGo, ChatGPT search's Bing results | Allowed, 200 |
| OAI-SearchBot | ChatGPT Search | Allowed, 200 |
| Claude-SearchBot | Claude's search | Allowed, 200 |
| PerplexityBot | Perplexity | Allowed, 200 |
| Applebot | Siri, Spotlight, Safari | Allowed, 200 |

Training (a licensing choice, not a visibility one):

| Crawler | Governs | Status |
|---|---|---|
| GPTBot | OpenAI training | Allowed |
| ClaudeBot | Anthropic training | Allowed |
| Google-Extended | Gemini training and grounding | Allowed |
| CCBot | Common Crawl | Allowed |

Cloudflare: AI bot blocking, crawler protection and Bot Fight Mode are all off; robots.txt is the site's own, not
Cloudflare-managed. Tested with each crawler's user agent from outside; Cloudflare's verified-bot handling can't be
tested this way, but nothing in the zone's settings blocks them.

## llms.txt

Missing (404). Google ignores it, and no major AI search engine has confirmed using it. Not recommended now.

## Off-site entity consistency

- GitHub `halid-app/halid`: the repository's Website field now points to gethalid.com (set 27 December).
- README links to the site: PR #806, not merged.
- No Reddit, YouTube, forum, Wikipedia or Wikidata mentions found.
- Name collision: "Halid" reads as a misspelling of "Halide" (an iPhone camera app, and the chemistry of film).

## Top 5 changes

1. **Get mentioned where photographers talk.** The Reddit post (r/AnalogCommunity), plus a thread on pixls.us and
   Photrio, where other open-source converters were announced and are now what AI answers cite. This is the
   biggest gap by far.
2. **Merge #806**, and list Halid where these tools get listed (the "film4ever" software FAQ, awesome lists).
3. **Add `sameAs` (the GitHub repository) and `author` or `publisher` to the SoftwareApplication data**, so search
   engines tie the site, the repository and the name together.
4. **A short facts block on the home page**: what Halid is, film types, cameras, platforms, price, licence, in
   plain sentences. Easy for any engine to quote, and it answers "Is it free? Does it need Lightroom?".
5. **Bing Webmaster Tools** (import from Search Console) and IndexNow, which feed Copilot and ChatGPT search.

## Schema recommendations

- SoftwareApplication (present): add `sameAs`, `author`/`publisher`, `releaseNotes` (the changelog), and a
  `screenshot`.
- Guides: `TechArticle` with `dateModified`, once the build knows when each guide changed.

## Content suggestions

- Home: one paragraph under the hero that starts "Halid is a free, open-source app that converts camera scans of
  film negatives…", with the facts in it.
- Guides: question-shaped headings where they fit ("How do I shoot a flat-field?", "Which cameras work?").
