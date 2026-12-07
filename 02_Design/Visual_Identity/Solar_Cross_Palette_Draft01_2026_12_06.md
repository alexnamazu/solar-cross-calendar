# Solar Cross Season Palette — Draft 01 (2026-12-06)

Chosen by the user in the palette tool (Claude tab). Opposite seasons sit across the painter's (RYB) colour wheel: **Spring ↔ Autumn**, **Summer ↔ Winter**; the two lines cross near the centre, so the palette is symmetrical. Slightly faded, earthy tones.

| Season | Hex | RGB | HSL | Outline (darker) |
|---|---|---|---|---|
| Spring | `#47A5AE` | 71, 165, 174 | 185°, 42%, 48% | `#265A5E` |
| Summer | `#E1C156` | 225, 193, 86 | 46°, 70%, 61% | `#A9891E` |
| Autumn | `#B16E43` | 177, 110, 67 | 23°, 45%, 48% | `#603B24` |
| Winter | `#635E8D` | 99, 94, 141 | 246°, 20%, 46% | `#333149` |

## Background

Vertical gradient, faded midnight blue (night sky), chosen 2026-12-06.

| | Hex | RGB | HSL |
|---|---|---|---|
| Top | `#111922` | 17, 25, 34 | 212°, 33%, 10% |
| Bottom | `#202937` | 32, 41, 55 | 217°, 26%, 17% |

- CSS: `linear-gradient(180deg, #111922 0%, #202937 100%)`
- Solid fallback (where a gradient isn't possible): `#111922`.
- Replaces the website's current `#101827` when the site is updated.

## Lines

- **Moonlight** `#D9E1EA` (RGB 217, 225, 234) — wireframes and construction lines on the night background, added 2026-12-06. Centre dots in circles use the complementary season colour (e.g. spring teal on autumn copper).

## Use

- **2 × 2 layout (solar cross):** Winter top-left, Spring top-right, Summer bottom-right, Autumn bottom-left — spring equinox at the top, summer solstice right, autumn equinox bottom, winter solstice left; opposites on the diagonals. Draw the cross and circle behind 2 × 2 arrangements.
- **Around a circle:** Spring → Summer → Autumn → Winter; opposites face each other.
- **Outlines:** same hue, lightness −22 (column above).
- Files: `.json` (code, Blender, website CSS variables), `.svg` swatch sheet (open in Affinity / Cavalry and pick colours), this `.md`.
- Earlier palettes for reference: website season wheel `#57C2A5 #EDCA63 #E48968 #8A82E3`; Dec 5 diagrams `#56AA96 #F2C648 #B86B38 #C9CED6`.

Status: working draft — good enough for now; may be adjusted. Save changes in a new subfolder Draft02_YYYY_MM_DD; never overwrite.
