# Sounds

All sounds on the site: original, made in code for the Solar Cross Calendar (2026-12-07), A4 = 432 Hz, soft bell tones with harmonic partials only. Same licence as the site's graphics. They load only after a visitor presses "Sound on"; a volume slider beside each Sound button (`01_Source/JavaScript/volume.js`; all sliders on a page move together and start at half on every visit) sets how loud they play. `build.py` copies them to `dist/assets/sounds/`.

| Files | Used by | Generator (outside the website folder) |
| --- | --- | --- |
| `chord_*.mp3` (13) | Foundations · Part 1 · Overview | `08_Videos/02_Claude_Renders/Overview_Reel_Draft05_2026_12_07/chord_clips.py` |
| `arr5_*`, `arr7_*`, `arr10_*` `.m4a` (22) | Foundations · Part 4 · arrangement boxes | `08_Videos/02_Claude_Renders/Arrangement_Chords_Draft01_2026_12_07/ladder_clips.py` |
| `wheel_*.m4a` (24) | Landing page · annual wheel playback | `08_Videos/02_Claude_Renders/Wheel_Sounds_Draft01_2026_12_07/wheel_sounds.py` |

The newer clips are AAC (`.m4a`) because the Mac used has no MP3 encoder; every current browser plays both.

## Overview chords

13 short chord clips for the Foundations Overview (Part 1 of 4): 1 chord per step, played when that step's shape settles, only after the visitor turns sound on.

- Tuning: A4 = 432 Hz (A3 = 216 Hz, A2 = 108 Hz).
- The top note of each chord climbs 1 semitone per step, from A3 (216 Hz) to A4 (432 Hz): 13 notes for 13 steps.
- Steps 1–4 plain major/minor, then richer, resolving on a big A chord with 108, 216 and 432 Hz.

| Step | File | Chord |
| --- | --- | --- |
| 1 | chord_01_A.mp3 | A (on A2, 108 Hz) |
| 2 | chord_02_Fsharp.mp3 | F# |
| 3 | chord_03_Bm.mp3 | B minor |
| 4 | chord_04_C.mp3 | C |
| 5 | chord_05_Csharpm7.mp3 | C# minor 7 |
| 6 | chord_06_D6.mp3 | D6 |
| 7 | chord_07_B7.mp3 | B7 |
| 8 | chord_08_E6.mp3 | E6 |
| 9 | chord_09_Csharp7.mp3 | C#7 |
| 10 | chord_10_Fsharpm9.mp3 | F# minor 9 |
| 11 | chord_11_Gmaj9.mp3 | G major 9 |
| 12 | chord_12_E13.mp3 | E13 |
| 13 | chord_13_A69.mp3 | A6/9 with 108, 216 and 432 Hz (longer, 6 s) |

Each clip: soft bell tones (harmonic partials only) with a quiet pad and a short reverb, 4 s (step 13: 6 s), fading out at the end; all clips share 1 loudness scale, so the final chord is the loudest. Original sounds made in code for the Solar Cross Calendar (2026-12-07); same licence as the site's graphics. The generator script is kept outside the website folder, in `08_Videos/02_Claude_Renders/Overview_Reel_Draft05_2026_12_07/`.

## Part 4 · arrangement boxes

Each box loops through its arrangements; each one plays its chord as it settles. Every box starts on the line with A major on A2 (108 Hz).

| Set | Boxes | Chords (top note climbs) |
| --- | --- | --- |
| `arr5_01…05` | 4, 7, 13, 28, 52 (5 arrangements) | A · E · F#m7 · Dadd9 · A6/9 (A pentatonic; A6/9 holds all 5 notes) |
| `arr7_01…07` | 91 (7 arrangements) | A · E · F#m · Bm7 · C#m7 · D6 · Amaj13 (A major; Amaj13 holds all 7 notes) |
| `arr10_01…10` | 364 (10 arrangements) | A · E · F#m7 · Dadd9 · Bm11 · A/C# · E · F#m9 · Dmaj9 · A6/9 (2 octaves of pentatonic; the last with 108, 216 and 432 Hz) |

## Landing page · wheel playback

The beat follows the speed: a pulse each day at 1–7 days/sec, each week at 14–28, each month at 56. 1 main chord per day, by priority: "Day Out of Time" › equinox/solstice › eclipse › month end › week end. Moon and zodiac sounds layer on top. Logic in `01_Source/JavaScript/wheel-sound.js`.

| File | When |
| --- | --- |
| `wheel_pulse_A2` | each day (108 Hz) |
| `wheel_pulse_A3` | each day of a gateway week (216 Hz), together with the 108 Hz pulse |
| `wheel_week_1_A`, `_2_E`, `_3_Fsharpm7` | end of weeks 1–3 of a month (and the end of a gateway week: week 1) |
| `wheel_month_1_Dadd9`, `_2_Bm11`, `_3_A69` | end of the 1st, 2nd, 3rd month of a season |
| `wheel_equinox_Asus2` | spring and autumn equinox |
| `wheel_solstice_summer_Aadd9` | summer solstice |
| `wheel_solstice_winter_Fsharpm11` | winter solstice |
| `wheel_dot_E9` | "Day Out of Time" (the 2 notes outside the pentatonic, D and G#, resolving to A) |
| `wheel_moon_full_A` | full moon (glassy, high) |
| `wheel_moon_new_Fsharpm` | new moon (glassy, low) |
| `wheel_eclipse_solar` | solar eclipse: struck bell chord in stacked 4ths, F# · B · E · A + C# · E (partial: shorter and softer) |
| `wheel_eclipse_lunar` | lunar eclipse: struck bell chord C#m7 without the 5th, C# · E · B (partial: shorter and softer) |
| `wheel_sign_fire_E5`, `_earth_B4`, `_air_A5`, `_water_Fsharp5` | the Sun enters a new zodiac sign (by element; quiet chime) |
| `wheel_moon_sign_fire_A`, `_earth_Esus2`, `_air_AonCsharp`, `_water_Fsharpm` | the Moon enters a new zodiac sign (by element, up to 14 days/sec): soft glassy chord holding the same note as the Sun's chime for that element |
