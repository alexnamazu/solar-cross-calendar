# Solar Cross Calendar

An interactive calendar by Alexandros Thurman Dimitriadis. The site covers Year −1, Year 0, Year 1, and Year 2, from March 20, 2026 through March 19, 2030.

## Pages

| Address | Page | Source |
| --- | --- | --- |
| `/` | Annual wheel | `01_Source/HTML/index.html` + calendar grids |
| `/math-geometry/foundations/` | Geometric and Mathematical Foundations (4 parts: `#overview`, `#choices`, `#numbers`, `#arrangements`; the old `#part-1` … `#part-3` still open their parts) | `01_Source/HTML/foundations.html`, `CSS/foundations.css` + `overview.css`, `JavaScript/foundations.js` + `overview.js` |
| `/math-geometry/` | Forwards to Foundations (Math & Geometry has one topic for now) | made by `build.py` |

Shared by every page: `CSS/palette.css` (season palette and background), `CSS/menu.css` + `JavaScript/site.js` (header and Menu). `CSS/site.css` is the base for the section pages. The Menu's categories, and the matching buttons beside the site name on the wheel, are listed in `build.py` (`MENU`); each category opens its first page directly. The wheel's day colours are computed from `palette.css` (gateway weeks more saturated, closing weeks dark).

Sound (off until a visitor presses "Sound on"): `JavaScript/wheel-sound.js` for the wheel's playback, the Overview and the Part 4 boxes in their own scripts, one shared volume slider per page (`JavaScript/volume.js`). The clips are in [`03_Assets/Sounds/`](03_Assets/Sounds/) (see its README); `build.py` copies them to `dist/assets/sounds/`.

The palette record is in [`02_Design/Visual_Identity/`](02_Design/Visual_Identity/).

## Build and run locally

Run `python3 build.py` from the repository root. It writes one self-contained HTML file per page into `dist/`, with the CSS and JavaScript inlined. Serve `dist/` with any static server, for example `python3 -m http.server --directory dist`, then open http://localhost:8000. Links between pages start with `/`, so opening the files directly from disk won't follow them.

## Reuse

- The [calendar grids](04_Data/Calendar/) are available under [CC BY 4.0](04_Data/Calendar/LICENSE.md). Credit Alexandros Thurman Dimitriadis and note any changes.
- The texts and graphics of the pages (for example the Foundations pages and their diagrams) are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit Alexandros Thurman Dimitriadis and note any changes.
- The website code and build script are available under the [MIT License](LICENSE).
