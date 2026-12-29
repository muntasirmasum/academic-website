# muntasirmasum.com

Personal academic website of **Muntasir Masum, PhD** — Assistant Professor of
Epidemiology & Biostatistics, University at Albany (SUNY).

Plain static site: no framework, no build step. Open `index.html` in a browser
and it works; push the folder to any static host and it's live.

## Structure

```
index.html           Home (hero, highlights, selected pubs, news)
about.html           Bio, appointments, education, places map
research.html        Research themes + interactive body map
publications.html    Selected grid, by-year list, under review
dispatches.html      Talks, media, writing
teaching.html        Courses, mentoring
studio.html          Data-viz gallery
alcohol-data.html    Alcohol data resources (map, age chart, filters), built elsewhere, see below
alcohol-map.json     Country outlines and coverage for that page's map
year-2026.html       2026 in one picture (interactive), built elsewhere, see below
year-2026.png        Its link-preview image and Studio card picture (1200 x 630)
404.html             Not-found page
site.css             All design tokens + .mm-* components (one file)
site.js              Dark mode, ⌘K search, topic pop-ups, mobile nav, home news cap + swipe-row counter
alcohol-map.png      Picture of that map for the Studio card
og-card.png          Link-preview image (1200 x 630), built from scripts/og-card.html
DESIGN.md            Design system (design.md spec — tokens + rules)
DEPLOY.md            Hosting steps (Vercel / GitHub Pages)
```

## Editing

- **Design decisions live in [`DESIGN.md`](DESIGN.md)** — colors, type,
  components, do's & don'ts. AI coding agents should read it first.
- Nav, CTA banner, and footer are repeated inline on **every page** — a chrome
  change means editing all seven pages.
- `alcohol-data.html` and `alcohol-map.json` are generated in a separate project
  folder, `alcohol-data-resources`. Don't edit them here. Change the files in that
  project, run `build_countries.py` and then `build_page.py`, and copy both files
  from its `preview/` folder. The build takes the nav, CTA banner, and footer from
  `studio.html`, so after a chrome change rebuild the page and copy it again.
- `year-2026.html` is built in its own project,
  [year-in-review](https://github.com/muntasirmasum/year-in-review). Don't edit it here.
  Build the page there with `node make.mjs 2026`, then copy it in with
  `python3 scripts/add_year_page.py 2026 ~/projects/year-in-review/out/2026/page/index.html`,
  which adds the icon, the link-preview tags, a link back to the site, and a link to the code.
- When adding a publication/talk/section, add a matching entry to the `IDX`
  array in `site.js` so site search can find it.
- Chronological lists are newest-first. Colors only via the CSS variables in
  `site.css` (`:root` light / `.quarto-dark` dark) so dark mode keeps working.
- Dark mode follows the visitor's system setting until they use the toggle;
  the choice is then remembered. The rule is in the one-line `<head>` script
  on every page and in `site.js`, and the two must stay in step.
- Section headings are real headings: `<h2 class="mm-seclabel">` on interior
  pages, with `<h3>` for items inside. Write them in sentence case.
- Copy: no spaced em dashes (use a comma, a colon, or two sentences), and an
  arrow (↗) only on links that leave the site or open a PDF.
- Don't publish a placeholder card. `studio.html` keeps unfinished cards in HTML
  comments marked `PARKED`, with a note on how to restore them.
- Home-page news: add the new item at the top of the `data-mm-news` list in
  `index.html` and leave the rest alone. `site.js` shows only what fits beside
  the publication cards (the newest four on tablets and phones) and tucks the
  rest behind an "Earlier news" button, so the list never needs pruning.
- On phones (640px and below) the home page swaps the three section cards for a
  row of link tiles (`.mm-quicklinks`, keep its three links in step with the
  cards), and Selected publications becomes a swipe row (plain CSS scroll-snap
  on the same markup; nothing to edit twice). News stays vertical with the
  "Earlier news" toggle.

## Link-preview image

`og-card.png` is what LinkedIn, Bluesky, Slack, and Messages show when a page
is shared. Its source is `scripts/og-card.html`. After changing the name,
title, or portrait, re-render it from the site folder with Chrome:

```
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
  --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 \
  --virtual-time-budget=9000 --user-data-dir="$(mktemp -d)" \
  --screenshot="$PWD/og-card.png" "file://$PWD/scripts/og-card.html"
```

(If the folder path contains spaces, percent-encode them in the `file://` URL.)
Check that the result is exactly 1200 x 630: `sips -g pixelWidth -g pixelHeight og-card.png`.
Social sites cache previews, so a changed card can take a while to appear.

## Adding a plain-language summary

The "Plain-language summaries" block on the publications page is generated.
Point the script at a `research_summary/` folder (the Quarto one-pager output)
and it copies the PDF, builds the thumbnail, and updates the page and search:

```
python3 scripts/add_summary.py "/path/to/research_summary"
python3 scripts/add_summary.py "/path/to/research_summary" --dry-run   # preview
```

`scripts/` is version-controlled but excluded from the deployment by
`.vercelignore`, so it never ships to the live site.

Title, venue, subtitle, and DOI are read from the folder's `.qmd`. Override any
of them with `--title / --venue / --desc / --doi`, and set search keywords with
`--keywords sdoh,chronic`.

Entries live in `scripts/summaries.json` (newest first) — edit that file for
wording changes, then run `add_summary.py --regen`. Don't hand-edit between the
`SUMMARIES:START` / `SUMMARIES:END` markers in `publications.html` or `site.js`;
those regions are overwritten. Re-running on a folder refreshes the title, venue,
and DOI while keeping curated prose and keywords.

## Local preview

Any static server works, e.g.:

```
python3 -m http.server 8000
# → http://localhost:8000
```

(Opening `index.html` directly also works; the about-page map just needs
network access for tiles.)

## Deploy

See [`DEPLOY.md`](DEPLOY.md). Short version: import this repo in Vercel,
framework preset **Other**, no build command, then attach the domain.

## Reusing this as a template

Fork it, then: replace the content in the seven pages, swap
`headshot-circle.png` / `bodymap-figure.png` / `cv.pdf`, retheme by editing
the tokens in `site.css` + `DESIGN.md`, and rebuild the `IDX` search array in
`site.js` for your own content.
