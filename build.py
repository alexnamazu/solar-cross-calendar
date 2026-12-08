"""Build the website into dist/.

Pages:
  dist/index.html                           the annual wheel (01_Source/HTML/index.html + calendar grids)
  dist/math-geometry/foundations/index.html Geometric and Mathematical Foundations (4 parts: Overview + 3)
  dist/assets/sounds/                       chord clips: Overview (chord_*.mp3), Part 4 boxes (arr*.m4a)
  dist/math-geometry/index.html             forwards to Foundations (Math & Geometry has 1 topic for now)

Every page is one self-contained file: CSS and JavaScript from 01_Source are inlined.
"""
import colorsys
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "04_Data" / "Calendar"
SRC = ROOT / "01_Source"
DIST = ROOT / "dist"


def read(*parts):
    return (SRC.joinpath(*parts)).read_text(encoding="utf-8")


# ---------------------------------------------------------------- site menu

# Categories in the Menu and the header buttons. Each category opens its first page directly;
# its entries are listed under it in the Menu. Add categories / entries here when they get pages.
MENU = [
    ("Math & Geometry", "/math-geometry/foundations/", [
        ("1 · Overview", "/math-geometry/foundations/#overview"),
        ("2 · Fundamental choices", "/math-geometry/foundations/#choices"),
        ("3 · Structural numbers", "/math-geometry/foundations/#numbers"),
        ("4 · Geometric arrangements", "/math-geometry/foundations/#arrangements"),
    ]),
]


def site_menu(current):
    def link(label, href, cls=""):
        here = ' aria-current="page"' if href == current else ""
        cls = f' class="{cls}"' if cls else ""
        return f'<a{cls} href="{href}"{here}>{label}</a>'

    items = [link("Home · Annual wheel", "/"), "<hr>"]
    for label, href, entries in MENU:
        items.append(link(label, href, "sc-cat"))
        items += [link(t, h, "sc-sub") for t, h in entries]
    return ('<details class="sc-menu"><summary>Menu</summary>'
            f'<nav aria-label="Site">{"".join(items)}</nav></details>')


def section_links(current):
    """Category buttons beside the site name on the landing page (one per Menu category)."""
    links = "".join(
        f'<a href="{href}"' + (' aria-current="page"' if href == current else "") + f">{label}</a>"
        for label, href, _ in MENU
    )
    return f'<nav class="sc-sections" aria-label="Sections">{links}</nav>'


def forward(target):
    """A tiny page that sends the visitor on to `target` (keeps short addresses working)."""
    return (f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Solar Cross Calendar</title>'
            f'<meta http-equiv="refresh" content="0; url={target}"><link rel="canonical" href="{target}">'
            f'<script>location.replace("{target}"+location.hash)</script></head>'
            f'<body style="background:#111922;color:#EDEFF3;font-family:system-ui"><p><a style="color:#A9BCD0" href="{target}">Continue</a></p></body></html>\n')


def site_header(current, crumbs):
    trail = "".join(
        f'<span aria-hidden="true">›</span><a href="{href}"' + (' aria-current="page"' if href == current else "") + f">{label}</a>"
        for label, href in crumbs
    )
    return (f'<header class="sc-site"><a class="sc-brand" href="/">Solar Cross Calendar</a>'
            f'<nav class="sc-crumb" aria-label="Breadcrumb">{trail}</nav>{site_menu(current)}</header>')


FOOTER = ('<footer class="sc-foot">Texts and graphics © 2026 Alexandros Thurman Dimitriadis, licensed under '
          '<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. '
          'Website code: MIT. Calendar data: CC BY 4.0. '
          '<a href="https://github.com/alexnamazu/solar-cross-calendar">Source on GitHub</a>.</footer>')


def page(title, path, crumbs, body, css=(), js=()):
    styles = "\n".join(read("CSS", name) for name in ("palette.css", "site.css", "menu.css", *css))
    scripts = "\n".join([read("JavaScript", "volume.js")] + [read("JavaScript", name) for name in js] + [read("JavaScript", "site.js")])
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600&display=swap">
<style>
{styles}
</style>
</head>
<body>
{site_header(path, crumbs)}
{body}
{FOOTER}
<script>
{scripts}
</script>
</body>
</html>
"""


def write(path, html):
    out = DIST / path
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html, encoding="utf-8")


# ---------------------------------------------------------------- wheel colours

def palette():
    css = read("CSS", "palette.css")
    return [re.search(rf"--season-{s}:(#[0-9A-Fa-f]{{6}})", css).group(1) for s in ("spring", "summer", "autumn", "winter")]


def mix(color, target, amount):
    a = [int(color[i:i + 2], 16) for i in (1, 3, 5)]
    b = [int(target[i:i + 2], 16) for i in (1, 3, 5)]
    return "#" + "".join(f"{round(x + (y - x) * amount):02X}" for x, y in zip(a, b))


def vivid(color, saturation=.28, lightness=.06):
    """Same hue, more saturated and a little lighter than the (deliberately faded) palette colour."""
    r, g, b = (int(color[i:i + 2], 16) / 255 for i in (1, 3, 5))
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    r, g, b = colorsys.hls_to_rgb(h, min(l + lightness, 1), min(s + saturation, .95))
    return "#" + "".join(f"{round(v * 255):02X}" for v in (r, g, b))


# Per-season shading, tuned by eye with the user (2026-12-06). Autumn is the reference.
#            gateway: +saturation, +lightness      closing week: share toward black
SHADING = {
    "spring": dict(saturation=.38, lightness=.07, closing=.60),
    "summer": dict(saturation=.30, lightness=.13, closing=.60),
    "autumn": dict(saturation=.28, lightness=.06, closing=.60),
    "winter": dict(saturation=.18, lightness=.07, closing=.45),
}


def day_colors(seasons):
    """Colour for each numbered day 1–364:
    gateway week = the season colour more saturated (stands out from the faded palette),
    weeks 2–12 = season colour, closing week 13 = dark shade (see SHADING);
    within each week the days step slightly darker."""
    colors = {}
    for s, (base, name) in enumerate(zip(seasons, SHADING)):
        shade = SHADING[name]
        for week in range(13):
            tone = (vivid(base, shade["saturation"], shade["lightness"]) if week == 0
                    else mix(base, "#000000", shade["closing"]) if week == 12 else base)
            for k in range(7):
                colors[str(s * 91 + week * 7 + k + 1)] = mix(tone, "#000000", .05 * k)
    return colors


SEASONS = palette()
colors = day_colors(SEASONS)


# ---------------------------------------------------------------- wheel page

def display_row(row):
    phase = row["primary_moon_phase"]
    moon = phase or row["moon_at_1200_utc"]
    sun = row["sun_at_1200_utc"]
    position = sun["tropical"]
    season_progress = sun["season_progress"]
    previous = sun["previous_seasonal_event"]
    upcoming = sun["next_seasonal_event"]
    result = {
        "d": row["gregorian_date"],
        "p": "out",
        "sun": {
            "sign": position["sign"],
            "degree": round(position["degree_in_sign"], 3),
            "season": season_progress["season"],
            "countedDays": season_progress["counted_days_through_date"],
            "seasonDays": season_progress["counted_days_in_season"],
            "paused": season_progress["count_paused"],
            "previous": [previous["event"], previous["days_since"]],
            "next": [upcoming["event"], upcoming["days_until"]],
        },
        "m": [
            phase["phase"] if phase else moon["phase_at_sample"],
            moon["illumination_pct"],
            moon["tropical"]["sign"],
            round(moon["tropical"]["degree_in_sign"], 3),
            phase["time_utc"][11:16] if phase else None,
        ],
    }
    if not row["day_out_of_time"]:
        date = row["solar_cross"]
        year_day = date["numbered_day_of_year"]
        result.update(
            p=date["gateway"] or str(date["month"]),
            n=date["day_in_gateway_or_month"],
            w=date["counted_week_of_year"],
            y=year_day,
            a=date["numbered_day_of_season"],
            k=date["position_in_counted_week"],
            c=colors[str(year_day)],
        )
    if eclipse := row["eclipse"]:
        result["e"] = [
            f'{eclipse["type"]} {eclipse["body"].lower()} eclipse',
            eclipse["greatest_eclipse_approx_ut"][11:16],
            eclipse["duration"],
            eclipse["visibility"],
            eclipse.get("classification_note"),
        ]
    if season := row["seasonal_event"]:
        moon_at_event = season["moon_at_event"]
        tropical = moon_at_event["tropical"]
        result["s"] = [
            season["event"],
            season["time_ut"][11:16],
            moon_at_event["illumination_pct"],
            f'{tropical["sign"]} {tropical["degree_in_sign"]:.3f}°',
        ]
    return result


years = []
for name, label in (("MINUS_ONE", "Year −1"), ("ZERO", "Year 0"), ("ONE", "Year 1"), ("TWO", "Year 2")):
    with (DATA / f"YEAR_{name}_GRID.json").open() as file:
        grid = json.load(file)
    years.append({"name": label, "rows": [display_row(row) for row in grid["rows"]]})

payload = json.dumps(years, separators=(",", ":"), ensure_ascii=False).replace("<", "\\u003c")
wheel = (read("HTML", "index.html")
         .replace("__CALENDAR_DATA__", payload)
         .replace("__SEASON_COLORS__", json.dumps(SEASONS))
         .replace("__SITE_SECTIONS__", section_links("/"))
         .replace("__SITE_MENU__", site_menu("/"))
         .replace("__SITE_STYLES__", read("CSS", "palette.css") + read("CSS", "menu.css"))
         .replace("__SITE_SCRIPT__", read("JavaScript", "site.js"))
         .replace("__WHEEL_SOUND__", read("JavaScript", "volume.js") + read("JavaScript", "wheel-sound.js")))
write("index.html", wheel)


# ---------------------------------------------------------------- Math & Geometry

write("math-geometry/index.html", forward("/math-geometry/foundations/"))

write("math-geometry/foundations/index.html", page(
    "Geometric and Mathematical Foundations · Solar Cross Calendar", "/math-geometry/foundations/",
    [("Math & Geometry", "/math-geometry/foundations/"), ("Foundations", "/math-geometry/foundations/")],
    read("HTML", "foundations.html"), css=["foundations.css", "overview.css"], js=["foundations.js", "overview.js"]))


# ---------------------------------------------------------------- assets

# Only files a page actually uses are copied: the chord clips of the Overview (chord_*.mp3) and of the
# Part 4 boxes (arr*.m4a) and of the wheel's playback (wheel_*.m4a), loaded only after a visitor turns sound on.
sounds = DIST / "assets" / "sounds"
shutil.rmtree(sounds, ignore_errors=True)
sounds.mkdir(parents=True)
for clip in sorted([*(ROOT / "03_Assets" / "Sounds").glob("chord_*.mp3"), *(ROOT / "03_Assets" / "Sounds").glob("arr*.m4a"), *(ROOT / "03_Assets" / "Sounds").glob("wheel_*.m4a")]):
    shutil.copy2(clip, sounds / clip.name)
