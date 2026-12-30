#!/usr/bin/env python3
"""Add new men's football internationals to public/data from the martj42 dataset.

Get the dataset (CC0) from https://github.com/martj42/international_results, then:

    python3 scripts/import-football-results.py path/to/results.csv           # dry run
    python3 scripts/import-football-results.py path/to/results.csv --write   # save
    node scripts/build-football-summary.cjs                                  # rebuild summary

Matches already in the app (same teams, within a day) are left alone. Where the two
sources disagree on a score, the match is listed as a conflict for a person to check.
"""
import argparse
import csv
import datetime as dt
import json
from collections import Counter, defaultdict
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "public" / "data"

# Dataset name -> name used in the app
TEAMS = {
    "United States Virgin Islands": "US Virgin Islands",
    "American Samoa": "Eastern Samoa",
    "Czech Republic": "Czechia",
    "Republic of Ireland": "Ireland",
    "Macau": "Macao",
    "Saint Vincent and the Grenadines": "St Vincent & Grenadines",
    "Timor-Leste": "East Timor",
    "São Tomé and Príncipe": "Sao Tome and Principe",
    "Réunion": "Reunion",
    "Türkiye": "Turkey",
}
TOURNAMENTS = {
    "FIFA World Cup": "World Cup",
    "FIFA World Cup qualification": "World Cup qualifier",
    "African Cup of Nations qualification": "African Nations Cup qualifier",
    "ASEAN Championship": "Southeast Asian Champ",
    "SAFF Cup": "South Asian Championship",
}
SPLIT_FILES = {
    "football-nations-league.json": lambda t: "Nations League" in t,
    "football-qualifiers.json": lambda t: "qualifier" in t,
    "football-friendly.json": lambda t: t == "Friendly",
}


def load(name):
    return json.loads((DATA / name).read_text(encoding="utf-8"))


def save(name, rows):
    text = json.dumps(rows, ensure_ascii=False, separators=(",", ":"))
    (DATA / name).write_text(text, encoding="utf-8")


def key(match):
    return match["date"], match["home"], match["away"]


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("results_csv")
    parser.add_argument("--since", help="earliest date to read (default: a year before the app's latest match)")
    parser.add_argument("--write", action="store_true", help="save the new matches (default: dry run)")
    args = parser.parse_args()

    app = load("football-all.json")
    latest = max(m["date"] for m in app)
    since = args.since or str(dt.date.fromisoformat(latest) - dt.timedelta(days=365))
    # Only teams the app has covered in the last decade, to keep out non-FIFA sides
    known = {m[side] for m in app if m["date"] > "2015" for side in ("home", "away")}
    existing = defaultdict(list)
    for m in app:
        existing[frozenset((m["home"], m["away"]))].append(m)

    new, conflicts, skipped = [], [], Counter()
    with open(args.results_csv, encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            if row["date"] < since:
                continue
            home = TEAMS.get(row["home_team"], row["home_team"])
            away = TEAMS.get(row["away_team"], row["away_team"])
            if not (row["home_score"].isdigit() and row["away_score"].isdigit()):
                skipped["no score yet"] += 1
                continue
            if home not in known or away not in known:
                skipped[f"team not in app: {home} v {away}"] += 1
                continue
            day = dt.date.fromisoformat(row["date"])
            score = (int(row["home_score"]), int(row["away_score"]))
            same = [
                m for m in existing[frozenset((home, away))]
                if abs((dt.date.fromisoformat(m["date"]) - day).days) <= 1
            ]
            if same:
                for m in same:
                    held = (int(m["hs"]), int(m["as"]))
                    if (held if m["home"] == home else held[::-1]) != score:
                        conflicts.append((m, row))
                continue
            new.append({
                "date": row["date"], "home": home, "away": away,
                "hs": row["home_score"], "as": row["away_score"],
                "tournament": TOURNAMENTS.get(row["tournament"], row["tournament"]),
                "country": TEAMS.get(row["country"], row["country"]),
                "neutral": row["neutral"].title(),
            })

    print(f"App data runs to {latest}. Reading the dataset from {since}.")
    print(f"New matches: {len(new)}" + (f" ({new[0]['date']} to {new[-1]['date']})" if new else ""))
    unknown = {m["tournament"] for m in new} - {m["tournament"] for m in app}
    if unknown:
        print("Tournament names new to the app (add to TOURNAMENTS if one is a rename):", sorted(unknown))
    for reason, count in skipped.most_common():
        print(f"Skipped {count}: {reason}")
    for held, row in conflicts:
        print("CONFLICT, check by hand:", held, "| dataset:", dict(row))

    if not args.write:
        print("Dry run. Add --write to save.")
        return
    save("football-all.json", sorted(app + new, key=lambda m: m["date"]))
    for name, wanted in SPLIT_FILES.items():
        rows = load(name)
        have = {key(m) for m in rows}
        save(name, rows + [m for m in new if wanted(m["tournament"]) and key(m) not in have])
    print("Saved. Now run: node scripts/build-football-summary.cjs")


if __name__ == "__main__":
    main()
