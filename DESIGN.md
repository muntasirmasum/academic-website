---
version: alpha
name: Muntasir Masum — Academic Site
description: >
  Editorial academic personal site: large serif type on a near-white ground
  with violet-tinted neutrals, one deep-violet accent, ruled rows in place of
  boxes, light + dark themes.
  Implemented as a static site (7 pages + site.css + site.js); every component
  class is namespaced .mm-*.
colors:
  bg: "#fcfbfd"
  surface: "#ffffff"
  ink: "#221a2b"
  body: "#3d3647"
  muted: "#5c5467"
  muted2: "#6b6476"
  faint: "#746d80"
  border: "#e6e1ec"
  hair: "#efebf3"
  btnborder: "#cfc8d8"
  primary: "#46166b"
  primary-hover: "#341050"
  primary-tint: "#f1ecf7"
  primary-underline: "#dccfe8"
  on-primary: "#ffffff"
  gold: "#c2a23a"
  gold-tint: "#fbf3e0"
  gold-text: "#8a6a0c"
typography:
  display:
    fontFamily: Newsreader
    fontSize: 68px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -1.4px
  h1:
    fontFamily: Newsreader
    fontSize: 60px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -1.2px
  h2:
    fontFamily: Newsreader
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.5px
  section-heading:
    fontFamily: Newsreader
    fontSize: 25px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  h3-card:
    fontFamily: Newsreader
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
  pub-title:
    fontFamily: Newsreader
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.22
  lead:
    fontFamily: Newsreader
    fontSize: 21px
    fontWeight: 400
    lineHeight: 1.45
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 16.5px
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: IBM Plex Sans
    fontSize: 14.5px
    fontWeight: 400
    lineHeight: 1.55
  ui:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: 600
  nav-link:
    fontFamily: IBM Plex Sans
    fontSize: 14.5px
    fontWeight: 500
  label:
    fontFamily: IBM Plex Sans
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.3
  mono-note:
    fontFamily: ui-monospace
    fontSize: 12px
    fontWeight: 500
rounded:
  xs: 4px
  sm: 8px
  md: 12px
  pill: 999px
spacing:
  xs: 8px
  sm: 12px
  md: 20px
  lg: 28px
  xl: 54px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: 10px 18px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-ghost:
    backgroundColor: transparent
    textColor: "{colors.body}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: 7px 13px
  cv-button:
    backgroundColor: transparent
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    padding: 7px 14px
  cv-button-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  tag-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
    padding: 6px 13px
  tag-chip-hover:
    backgroundColor: "{colors.primary-tint}"
    textColor: "{colors.primary}"
  topic-pill:
    backgroundColor: transparent
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
    padding: 2px 10px
  status-pill-review:
    backgroundColor: "{colors.gold-tint}"
    textColor: "{colors.gold-text}"
    rounded: "{rounded.pill}"
    padding: 2px 9px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: 24px
  pub-row:
    textColor: "{colors.ink}"
    typography: "{typography.pub-title}"
    padding: 22px 0
  section-heading:
    textColor: "{colors.ink}"
    typography: "{typography.section-heading}"
  social-icon:
    backgroundColor: transparent
    textColor: "{colors.body}"
    rounded: "{rounded.pill}"
    size: 42px
  callout-banner:
    backgroundColor: "{colors.primary-tint}"
    textColor: "{colors.ink}"
  footer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted2}"
---

## Overview

Quiet editorial academia: a high-end journal article, not a tech landing page.
The type does the work. Newsreader (serif) carries everything that is *said*:
the name, page titles, section headings, lead paragraphs, publication titles.
IBM Plex Sans carries everything that is *operated* or looked up: navigation,
buttons, labels, body detail. One deep violet (`primary`, #46166b, UAlbany
purple) does the interactive and emphasis work, and is used sparingly.
Structure comes from ruled lines and whitespace; boxes are reserved for things
that are objects (a figure, a PDF, a tool), not for runs of text. The whole
palette swaps for dark mode with a single `.quarto-dark` class on `<html>`.

## Colors

Every color is a CSS custom property in `site.css` (`:root` = light,
`.quarto-dark` = dark). Token → CSS var mapping: `primary` ↔ `--accent`,
`primary-hover` ↔ `--accent-hover`, `primary-tint` ↔ `--accent-tint`,
`primary-underline` ↔ `--accent-underline`; all other names match their var
(`bg` ↔ `--bg`, etc.). In light mode `--accent-text` equals `--accent`;
in dark mode it lightens to keep contrast. Always use `var(--accent-text)`
for accent-colored *text*, `var(--accent)` for accent-colored *fills*.

- **Neutrals are tinted toward the accent** in both themes (violet-gray, not
  blue-gray), so the purple reads as part of the page.
- **ink**: headlines, strong text, and the heavier rule that opens a list or
  column. **body**: running text.
- **muted / muted2 / faint**: descending emphasis for card prose, metadata,
  and footer legalese. Every one of them passes WCAG AA (4.5:1) on `bg` and
  `surface` in both themes; keep it that way when adjusting a value.
- **border / hair**: 1px structural lines; `hair` between rows, `border` for
  card edges and the rule between publication rows.
- **primary**: links, buttons, active states, left-accent bars. Never body
  text, never a background larger than the CTA tint band.
- **primary-tint**: hover fills, note boxes, the site-wide CTA band.
- **gold family**: one job only, "under review / planned" status (pills).
  Not decorative.

- **Dark theme values** (`.quarto-dark`): bg #141118, surface #1f1b27, ink #f4f2f8,
  body #cdc9d6, muted #aaa6b5, muted2 #928da0, faint #888296, border #332e3e,
  hair #28232f, btnborder #4a4456, accent #7a4fb0, accent-text #cbb1e8,
  accent-text-hover #e4d5f7, accent-hover #6b41a0, accent-tint #2a2138,
  accent-underline #4a3b60, gold-tint #332b16, gold-text #d8b84e. Never
  hard-code a hex in page markup; add or reuse a var so dark mode keeps working.
  Always use `var(--accent-text-hover)` (not `var(--accent)`) on text link hover
  states so dark-mode links stay WCAG AA compliant.

**Theme choice.** A stored choice (`localStorage` key `mm-theme`) wins. With
none, the site follows the visitor's system setting. The rule lives in two
places that must agree: the one-line script in every page's `<head>` (runs
before first paint) and `applyStored()` in `site.js`.

## Typography

Two families, loaded from Google Fonts (see page `<head>`):

- **Newsreader** (weight 500 for display, 400 for leads, italic 400 for journal
  names): hero name (68px), page h1 (60px), home h2 (32px), interior section
  headings (25px), card h3 (20 to 25px), publication titles (22px/1.22), lead
  paragraphs (21 to 24px/1.45), footer name, brand wordmark. Tight
  letter-spacing (−0.2 to −1.4px) that grows with size.
- **IBM Plex Sans**: body 16.5px/1.65, secondary text 13.5 to 15px,
  nav 14.5px/500, buttons 13 to 14px/600.
- **Labels** (`label`): 13px, weight 500, sentence case, in `muted2`. This one
  style covers card eyebrows, table headers, footer column headings, and
  overlay labels. No tracked capitals anywhere.
- **Headings are real headings.** Each page has one `<h1>`; sections are
  `<h2 class="mm-seclabel">` (or `.mm-h2` on Home); items inside are `<h3>`.
  No level is skipped.
- Headings use `text-wrap:balance`; prose uses `text-wrap:pretty`.
- **Monospace** only inside striped image placeholders.

Body text never drops below 13px. No third font.

**Copy conventions.** No spaced em dashes in page copy, search blurbs, or meta
descriptions: use a comma, a colon, or two sentences. "Item, detail" rows put
the detail on its own line (`.det`) instead of joining with a dash. An arrow
(↗) appears only on links that leave the site or open a PDF; internal links
carry no arrow. Journal names are italic, followed by a comma and the year.

## Layout

- Content column: 860px default (`.mm-page`), 760px narrow (about),
  1080px wide (nav, footer, home hero and grids), 680px max for lead paragraphs.
  Horizontal gutter 28px (20px at ≤640px, 16px at ≤480px). Set gutters with
  `padding-left/right`, never the `padding` shorthand, or `.mm-section-pad`
  loses its top padding.
- Vertical rhythm: 54px between home sections (`.mm-section-pad`), 52px above
  interior section headings, 40px footer padding.
- **Home hero**: two columns, text left and a circular portrait right (288px);
  no stats or chips. At ≤640px the name sits beside a small portrait (88px)
  and the rest runs full width.
- **Home sections**: three ruled columns (`.mm-grid3`), then publications as
  ruled rows beside the news list, split 1.55fr/1fr with a 64px gap.
- Grids elsewhere: 2-up cards (publications selected, teaching, dispatches,
  studio), `gap` 16 to 20px.
- The chronology pattern is `.mm-rows`: flex rows separated by hairlines, the
  first opened by an `ink` rule; bold item with its detail on the line below,
  nowrap date on the right.
- Breakpoints: **920px** nav collapses to hamburger (injected by site.js);
  **820px** all grids go single-column (summary grid drops from 3-up to 2-up)
  and display type steps down; **640px / 480px / 340px** compact type and
  spacing, and Home switches to quick-link tiles and a publications swipe row
  (news stays vertical behind `Earlier news`). Chronological lists are always
  newest-first.

## Elevation & Depth

Flat by default; structure comes from 1px rules. Exactly two uses of shadow:

- Card hover: `box-shadow: 0 10px 28px rgba(34,26,43,.09)` + `translateY(-2px)`,
  transition .18s ease. Ruled columns and rows do not lift.
- Search overlay and lightbox panels: `0 26px 64px rgba(15,12,20,.34)` over a
  blurred scrim.

The sticky nav floats via translucency (`color-mix` 86% bg + backdrop blur),
not shadow.

**Motion.** Pages cross-fade on navigation (`@view-transition`, about 180ms;
the nav is named so it holds still). It is declared only under
`prefers-reduced-motion: no-preference` and is ignored by browsers without
support. Nothing animates on scroll or on load.

## Shapes

- Radii come from four variables only: `--r-xs` 4px (badges, key caps, focus
  rings), `--r-sm` 8px (buttons, controls), `--r-md` 12px (cards, panels, note
  boxes), `--r-pill` 999px (chips, pills). Circles use 50%.
- A 3px **left accent bar** marks emphasized containers: accent cards, note
  boxes, body-map info panels, hovered search rows.
- Publication rows and home columns are unboxed; a publication becomes a boxed
  card only inside the phone swipe row.
- Image placeholders are 45° stripes (`hair`/`border`) with a monospace caption
  describing the asset to drop in. Do not ship them: park the card in an HTML
  comment until the real figure exists (see `studio.html`).

## Components

Token values in the front matter; behavioral notes:

- **Nav** (`.mm-nav`): sticky, translucent, 1080px inner row — serif brand
  (links home), six internal page links (`About` through `Studio`), search /
  dark-mode SVG icon buttons (36×36px hit targets), outlined CV button. Active
  page link = 600 weight, accent color, bottom underline. `Alcohol Intelligence`
  lives in the Home hero, Dispatches, and Footer `Elsewhere`.
- **Hero** (home only): a two-column grid. Left: name, role, affiliation, the
  intro set as a serif lead, then the action row (filled email circle, tinted
  "Alcohol Intelligence ↗" pill, five outlined social circles with inline SVGs).
  Right: the circular portrait with a subtle `1px` border ring. `.mm-hero-id`
  wraps name, role, and affiliation and becomes `display:contents` on phones so
  the name can sit beside the portrait.
- **Rows and columns** (home): `.mm-grid3 > .mm-card` are ruled columns (an
  `ink` rule on top, no box, flex column so action links align on one baseline);
  `.mm-pub-card` is a ruled row with an italic journal line, a serif title, and
  one sentence.
- **Cards**: `.mm-card` (generic, hover-lift; publications selected grid),
  `.mm-tallcard` (label + serif h3 + flexing description), `.mm-accentcard`
  (left accent bar), `.mm-viz-card` (media on top, studio), `.mm-feature` (with
  `.mm-viz-card`: one full-width card, picture left, studio), `.mm-sumgrid`
  (3-up desktop grid for plain-language summary PDFs with a bottom-tapered
  thumbnail). Whole cards are links where a primary target exists.
- **Chips & pills**: `.mm-tag` interactive `<button>` interest chips with live
  item counts (open the topic overlay via `data-mm-topic`; About only);
  `.mm-pill` outlined topic pills; `.mm-ur-pill` gold status (right-aligned in
  `.mm-ur-row` hairline rows); `.mm-filter` studio `<button>` filter (active =
  filled primary).
- **Buttons**: `.mm-btn` filled primary, `.mm-btn-ghost` outlined,
  `.mm-cv` outlined-to-filled. One filled button per card, max.
- **Note boxes**: `.mm-note` (tint + accent bar + a sentence-case label in accent), `.mm-evalbox` (tint only).
- **Table** (`.mm-table` in `.mm-tablewrap`): label-style header row, hairline
  row separators, tint row hover; wrapper scrolls horizontally on mobile.
- **CTA band** (`.mm-callout`): full-width primary-tint strip above the footer
  on every page — serif title, short text, one filled button.
- **Footer** (`.mm-footer`): surface background, 1.4fr/1fr/1fr grid —
  identity block, Explore links (Home + all six interior pages), Elsewhere
  links (including Alcohol Intelligence); hairline bottom bar with ©.
  At ≤820px the identity block spans the width and the two link lists sit side by side.
- **Swipe row** (home, ≤640px): `[data-mm-carousel]` on `.mm-pub-list` turns
  selected publications into a sideways row with native scroll-snap, cards at
  86% width so the next one peeks, bled to the screen edge. A `.mm-car-count`
  readout ("1 / 4") sits under the row. No arrows, no autoplay. News remains a
  vertical list capped at four items with `Earlier news`.
- **Quick links** (home, ≤640px): `.mm-quicklinks`, three 44px link tiles that
  replace the `.mm-grid3` section cards; only one of the two is ever rendered.
- **Search overlay** (`.mm-ov`, in site.js): ⌘K or `/`, curated index with
  section anchors, arrow-key navigation with scroll-into-view, and focus trap.
  **Topic overlay** reuses the same panel for chip taps.
- **Body map** (research): 340px violet-blended figure + `<button>` driver chips
  + click-to-pin / hover-preview region list; self-contained script in research.html.

## Do's and Don'ts

- **Do** reuse existing `.mm-*` components before inventing new ones; keep new
  classes in the `.mm-` namespace, defined in `site.css`.
- **Do** style through CSS vars so dark mode survives; check both themes.
- **Do** keep chronological lists newest-first, and add a matching `IDX` entry
  in `site.js` when adding a publication, talk, or page section — otherwise
  search won't find it.
- **Do** add home news at the top of the `data-mm-news` list and never prune it;
  `site.js` (`setupNews`) shows what fits beside the publication cards, and the
  newest four once the columns stack (tablets and phones), revealing the rest in
  place.
- **Do** edit nav/CTA/footer on **all seven pages** — chrome is repeated inline
  (no templating).
- **Do** keep the copy conventions above: no spaced em dashes, no all-caps
  labels, arrows only on links that leave the site.
- **Do** regenerate `og-card.png` from `scripts/og-card.html` if the name,
  title, or portrait changes (command in the README).
- **Don't** introduce new accent colors, gradients, emoji, or a third typeface.
- **Don't** box running text. Use a ruled row or column; keep cards for objects.
- **Don't** use gold for anything but under-review/planned status.
- **Don't** add shadows beyond the two sanctioned uses, or hover motion
  beyond the standard lift. No scroll-triggered or page-load animation.
- **Don't** hand-draw SVG imagery, and don't publish a striped placeholder;
  park the card in a comment until a real figure exists.
- **Don't** load Iconify or third-party icon runtimes; inline crisp SVGs directly.

## Content Conventions

Site-specific, not template-generic: awards, fellowships, service, and
memberships live in the CV only. Education entries show no years; mentee
names are never listed (count only). Email appears in the hero, About contact
line, and Teaching "reach out" — not in the footer.

## Implementation Notes

`design-port/` layout: seven pages + `404.html`, one `site.css` (tokens +
all components + `@media print`), one `site.js` (dark-mode persistence +
theme-color/icon sync + `mm-theme-change` event, ⌘K search with anchored
`IDX`/`NAV` arrays, topic pop-ups with live counts, hamburger injection ≤920px,
home news cap, publications swipe-row counter). Hamburger and search are
progressive enhancements behind the `.mm-js` class. Validate this file with
`npx @google/design.md lint DESIGN.md`.
