"""Build the standalone preview from the website's copied calendar grids."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "04_Data" / "Calendar"
SOURCE = ROOT / "01_Source" / "HTML" / "index.html"

with (DATA / "wheel-colors.json").open() as file:
    colors = json.load(file)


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
output = ROOT / "dist" / "index.html"
output.parent.mkdir(exist_ok=True)
output.write_text(SOURCE.read_text(encoding="utf-8").replace("__CALENDAR_DATA__", payload), encoding="utf-8")
