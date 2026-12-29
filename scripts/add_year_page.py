#!/usr/bin/env python3
"""Copy a year-in-review page into the site.

The page is built in its own project (github.com/muntasirmasum/year-in-review) and is not
edited here. This adds only what the site needs: the icon, the link-preview tags, a link
back to the site, and a link to the code.

    python3 scripts/add_year_page.py 2026 ~/projects/year-in-review/out/2026/page/index.html

It writes year-2026.html. The preview picture, year-2026.png (1200 x 630), is made separately.
"""
import sys
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
BASE = "https://muntasirmasum.com/"
CODE = "https://github.com/muntasirmasum/year-in-review"

if len(sys.argv) != 3 or not sys.argv[1].isdigit():
    sys.exit(__doc__)
year, source = sys.argv[1], Path(sys.argv[2]).expanduser()
page, picture = f"year-{year}.html", f"year-{year}.png"
html = source.read_text(encoding="utf-8")

title = f"{year} in one picture, by Muntasir Masum"
about = f"What Muntasir Masum published, wrote, built, and taught in {year}, drawn as one year. Point at anything to see what it is."
alt = f"Part of the {year} picture: the year in hand-drawn numerals above a ring of violet, blue, and turquoise strands, with gold plants for published papers."

HEAD = f"""<link rel="icon" href="favicon.svg">
<link rel="apple-touch-icon" href="headshot-circle.png">
<link rel="canonical" href="{BASE}{page}">
<meta name="author" content="Muntasir Masum">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Muntasir Masum, PhD">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{about}">
<meta property="og:url" content="{BASE}{page}">
<meta property="og:image" content="{BASE}{picture}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{alt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{BASE}{picture}">
"""
STYLE = """
/* added for the site: the way back */
.bar .home { padding: 10px 0; }
@media (max-width: 700px) { .bar { flex-wrap: wrap; gap: 0 16px; } .bar .home { flex: 0 0 100%; } }
"""


def put(text, mark, new):
    """Replace the one place where mark appears; stop if the page has changed shape."""
    if text.count(mark) != 1:
        sys.exit(f"Expected exactly one {mark!r} in {source}, found {text.count(mark)}. Nothing was written.")
    return text.replace(mark, new)


html = put(html, '<link rel="preconnect" href="https://fonts.googleapis.com">', HEAD + '<link rel="preconnect" href="https://fonts.googleapis.com">')
html = put(html, "</style>\n</head>", STYLE + "</style>\n</head>")
html = put(html, '<div class="bar">', '<div class="bar"><a class="home" href="index.html">Muntasir Masum’s website</a>')
html = put(html, '<nav aria-label="Elsewhere">', f'<nav aria-label="Elsewhere"><a href="{CODE}">Code and data for this page</a>')
(SITE / page).write_text(html, encoding="utf-8")
print(f"Wrote {page} ({len(html.encode()) / 1e6:.1f} MB)")
if not (SITE / picture).exists():
    print(f"Still needed: {picture}, 1200 x 630")
