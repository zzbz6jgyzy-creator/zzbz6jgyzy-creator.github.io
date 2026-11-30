#!/usr/bin/env python3
"""Bake Starlink GP + GCAT hardware versions into starlink-gp.js.

Sources (not committed):
  CelesTrak GP JSON — one download of the Starlink group, all catalog numbers (5 and 6 digit).
                      Orbit lines for the globe are built from it (omm_to_tle); the TLE format
                      is not downloaded as well. CelesTrak's usage policy allows each dataset
                      once per update and answers a second download of the same group with
                      HTTP 403. The scheduled job asked twice and so never refreshed orbits
                      (about 90% of its runs got that 403); people refreshed them by hand
                      until 17 Nov 2026.
  GCAT satcat       — Jonathan McDowell bus / generation, CC BY 4.0
"""
from __future__ import annotations

import json
import math
import re
from collections import Counter
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "starlink-gp.js"
GENS = ["v10", "v15", "v2m", "v2opt", "v2dtc", "v3", "unknown"]
GEN_I = {g: i for i, g in enumerate(GENS)}
GEN_LABELS = {
    "v10": "V1.0",
    "v15": "V1.5",
    "v2m": "V2 Mini",
    "v2opt": "V2 Mini Optimized",
    "v2dtc": "V2 Mini Direct-to-Cell",
    "v3": "V3",
    "unknown": "Unclassified hardware",
}
CATALOG = ROOT / "data" / "starlink.json"
LIVE = ROOT / "starlink-live.js"


def epoch_to_iso(raw) -> str | None:
    if raw is None or raw == "":
        return None
    try:
        dt = datetime.fromisoformat(str(raw).replace("Z", "+00:00"))
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    except ValueError:
        return None


def tle_epoch_iso(line1: str) -> str | None:
    if not line1 or len(line1) < 32:
        return None
    try:
        yy = int(line1[18:20])
        day = float(line1[20:32])
        year = 2000 + yy if yy < 57 else 1900 + yy
        dt = datetime(year, 1, 1, tzinfo=timezone.utc) + timedelta(days=day - 1)
        return dt.strftime("%Y-%m-%dT%H:%M:%SZ")
    except (TypeError, ValueError):
        return None


def latest_epoch_iso(omm: dict, tle: dict) -> str:
    """Newest epoch from the fresh CelesTrak download — never a bake-clock fallback."""
    stamps = []
    for row in omm.values():
        iso = epoch_to_iso(row.get("EPOCH"))
        if iso:
            stamps.append(iso)
    for rec in tle.values():
        line1 = rec[1] if isinstance(rec, tuple) and len(rec) > 1 else ""
        iso = tle_epoch_iso(line1)
        if iso:
            stamps.append(iso)
    if not stamps:
        raise SystemExit("no TLE/OMM epochs in CelesTrak fetch; not writing a fallback date")
    return max(stamps)


def write_live_orbit_stamp(tle_as_of: str) -> None:
    """Put the CelesTrak epoch on STARLINK_LIVE so the tracker stamp can read it
    without waiting for the deferred GP file."""
    if not LIVE.exists():
        return
    text = LIVE.read_text(encoding="utf-8")
    if re.search(r'"orbitsUpdated"\s*:', text):
        text = re.sub(r'"orbitsUpdated"\s*:\s*"[^"]*"', f'"orbitsUpdated": "{tle_as_of}"', text, count=1)
    else:
        text = re.sub(
            r'("updated"\s*:\s*"[^"]*")',
            lambda m, stamp=tle_as_of: m.group(1) + ',\n "orbitsUpdated": "%s"' % stamp,
            text,
            count=1,
        )
    LIVE.write_text(text, encoding="utf-8")
    print(f"wrote orbitsUpdated {tle_as_of} into {LIVE.name}")


def parse_gcat(path: Path) -> dict[int, str]:
    header = None
    out: dict[int, str] = {}
    with path.open(encoding="utf-8", errors="replace") as f:
        for line in f:
            if line.startswith("#") and "JCAT" in line[:8]:
                header = line.lstrip("#").strip().split("\t")
                continue
            if line.startswith("#") or not line.strip() or not header:
                continue
            parts = line.rstrip("\n").split("\t")
            if len(parts) < len(header):
                parts += [""] * (len(header) - len(parts))
            rec = dict(zip(header, parts))
            bus = (rec.get("Bus") or "").strip()
            name = (rec.get("Name") or "").strip()
            pln = (rec.get("PLName") or "").strip()
            status = (rec.get("Status") or "").strip()
            if status != "O":
                continue
            blob = f"{bus} {name} {pln}"
            if "Starshield" in blob:
                continue
            try:
                cat = int((rec.get("Satcat") or "").strip())
            except ValueError:
                continue
            gen = classify(bus, name, pln)
            if gen:
                out[cat] = gen
    return out


def classify(bus: str, name: str, pln: str) -> str | None:
    if bus == "Starlink V3":
        return "v3"
    if bus == "Starlink V2MD":
        return "v2dtc"
    if bus == "Starlink V2MO":
        return "v2opt"
    if bus == "Starlink V2M":
        return "v2m"
    if "Starshield" in pln or "Starshield" in name:
        return None
    if "V0.9" in pln or "Tintin" in name or bus == "SpXMicro":
        return None
    if "V1.0" in pln or "TSP" in pln:
        return "v10"
    if bus == "Starlink":
        return "v15"
    if "Starlink" in name or "STARLINK" in name:
        if "V3" in bus:
            return "v3"
        return "unknown"
    return None


def parse_omm(path: Path) -> dict[int, dict]:
    data = json.loads(path.read_text(encoding="utf-8"))
    out = {}
    for row in data:
        try:
            cat = int(row["NORAD_CAT_ID"])
        except (KeyError, TypeError, ValueError):
            continue
        out[cat] = row
    return out


def omm_group_to_tle(omm: dict) -> dict[int, tuple[str, str, str]]:
    """5-digit catalog objects from the OMM JSON as (name, line1, line2), for the same use as a TLE download.
    6-digit catalog numbers are handled by the second pass in main(), as before."""
    out: dict[int, tuple[str, str, str]] = {}
    five = 0
    for cat, row in omm.items():
        if cat >= 100000:
            continue
        five += 1
        try:
            l1, l2 = omm_to_tle(row)
        except Exception:
            continue
        out[cat] = (str(row.get("OBJECT_NAME") or ""), l1, l2)
    skipped = five - len(out)
    print(f"orbit lines built from the JSON: {len(out)} of {five} five-digit rows ({skipped} skipped)")
    if skipped > max(5, five // 100):
        raise SystemExit(f"{skipped} of {five} rows could not be converted; not overwriting")
    return out


def _tle_checksum(line: str) -> str:
    total = 0
    for ch in line[:68]:
        if ch.isdigit():
            total += int(ch)
        elif ch == "-":
            total += 1
    return str(total % 10)


def _tle_exp(val: float) -> str:
    if val == 0:
        return " 00000-0"
    sign = "-" if val < 0 else " "
    av = abs(val)
    exp = int(math.floor(math.log10(av)))
    n = exp + 1
    if n < -9:  # smaller than a TLE field can hold (one exponent digit): negligible, and "30000-10" would shift every column
        return " 00000-0"
    mant = int(round(av / (10**n) * 1e5))
    if mant >= 100000:
        mant = 10000
        n += 1
    return f"{sign}{mant:05d}{n:+d}".replace("+", "+") if False else f"{sign}{mant:05d}{'-' if n < 0 else '+'}{abs(n)}"


def omm_to_tle(row: dict) -> tuple[str, str]:
    cat = int(row["NORAD_CAT_ID"]) % 100000
    epoch = str(row.get("EPOCH") or "")
    dt = datetime.fromisoformat(epoch.replace("Z", "+00:00"))
    dt = (dt if dt.tzinfo else dt.replace(tzinfo=timezone.utc)).astimezone(timezone.utc)  # CelesTrak's EPOCH has no zone: it is UTC
    yy = dt.year % 100
    doy = (dt - datetime(dt.year, 1, 1, tzinfo=timezone.utc)).total_seconds() / 86400 + 1
    ndot = float(row.get("MEAN_MOTION_DOT") or 0)
    nddot = float(row.get("MEAN_MOTION_DDOT") or 0)
    bstar = float(row.get("BSTAR") or 0)
    inc = float(row["INCLINATION"])
    raan = float(row["RA_OF_ASC_NODE"])
    ecc = float(row["ECCENTRICITY"])
    aop = float(row["ARG_OF_PERICENTER"])
    ma = float(row["MEAN_ANOMALY"])
    n = float(row["MEAN_MOTION"])
    rev = int(float(row.get("REV_AT_EPOCH") or 0)) % 100000
    mag = f"{abs(ndot):.8f}"
    ndot_s = (("-" if ndot < 0 else " ") + (mag[1:] if mag.startswith("0.") else mag))[:10].ljust(10)  # " .00183364", as in a TLE
    # International designator ("2019-074B" -> "19074B  ") and element-set number come from the JSON, so the
    # identify tool still shows the real launch designator; placeholders only when CelesTrak omits them.
    intl = "00000A  "
    m = re.match(r"(\d{4})-(\d{3})([A-Z]{0,3})", str(row.get("OBJECT_ID") or ""))
    if m:
        intl = f"{int(m.group(1)) % 100:02d}{m.group(2)}{m.group(3):<3}"
    try:
        eset = int(float(row.get("ELEMENT_SET_NO") or 999)) % 10000
    except (TypeError, ValueError):
        eset = 999
    l1 = f"1 {cat:05d}U {intl} {yy:02d}{doy:012.8f} {ndot_s} {_tle_exp(nddot)} {_tle_exp(bstar)} 0 {eset:4d}"
    l1 = f"{l1[:68]:<68}"[:68] + _tle_checksum(l1[:68].ljust(68))
    ecc_s = f"{ecc:.7f}".split(".")[1]
    l2 = f"2 {cat:05d} {inc:8.4f} {raan:8.4f} {ecc_s} {aop:8.4f} {ma:8.4f} {n:11.8f}{rev:5d}"
    l2 = f"{l2[:68]:<68}"[:68] + _tle_checksum(l2[:68].ljust(68))
    return l1, l2


SRC = {
    "gcat": "https://planet4589.org/space/gcat/tsv/cat/satcat.tsv",
    "gcat100k": "https://planet4589.org/space/gcat/tsv/cat/satcat100k.tsv",
    "omm": "https://celestrak.org/NORAD/elements/gp.php?GROUP=starlink&FORMAT=json",
}


def fetch(url: str, dest: Path, min_size: int = 10000) -> Path:
    import urllib.request
    req = urllib.request.Request(url, headers={"User-Agent": "superchargeddaily.com starlink tracker (daily)"})
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            data = r.read()
    except Exception as exc:
        raise SystemExit(f"download failed for {url}: {exc}")
    if len(data) < min_size:
        raise SystemExit(f"suspiciously small download from {url}: {len(data)} bytes")
    dest.write_bytes(data)
    return dest


def main() -> None:
    import tempfile
    tmp = Path(tempfile.mkdtemp(prefix="starlink-gp-"))
    gcat = parse_gcat(fetch(SRC["gcat"], tmp / "satcat.tsv"))
    gcat.update(parse_gcat(fetch(SRC["gcat100k"], tmp / "satcat100k.tsv")))
    # One CelesTrak download of the Starlink group. Its JSON carries every element a TLE does (and the
    # 6-digit catalog numbers a TLE cannot), so the 5-digit orbit lines are built from it rather than
    # asking for the same group again in TLE format.
    omm = parse_omm(fetch(SRC["omm"], tmp / "starlink.json"))
    celestrak_requests = 1
    tle = omm_group_to_tle(omm)
    # Starlinks GCAT lists as in orbit but missing from CelesTrak's Starlink group
    # (e.g. Starship-launched V3s): fetch them by launch designator.
    tags = {}
    for name in ("satcat.tsv", "satcat100k.tsv"):
        for line in (tmp / name).read_text(encoding="utf-8", errors="replace").splitlines():
            parts = line.split("\t")
            if len(parts) > 2 and parts[1].strip().isdigit():
                tags[int(parts[1])] = parts[2].strip()
    missing = sorted({tags[c] for c in gcat if c not in tle and c not in omm and c in tags})
    extra_rows = []
    for tag in missing[:12]:
        try:
            celestrak_requests += 1
            fetch(f"https://celestrak.org/NORAD/elements/gp.php?INTDES={tag}&FORMAT=json", tmp / "x.json", 2)
        except (Exception, SystemExit) as exc:
            # CelesTrak's policy: stop on the first refusal, never retry or keep asking.
            print(f"stopping extra launch lookups at {tag}: {exc}")
            break
        try:
            extra_rows += json.loads((tmp / "x.json").read_text())
        except ValueError as exc:
            print(f"skip {tag}: reply was not JSON ({exc})")  # e.g. "No GP data found": not a refusal, try the next launch
    for row in extra_rows:
        try:
            c = int(row["NORAD_CAT_ID"])
        except (KeyError, TypeError, ValueError):
            continue
        if c in gcat and c not in tle:
            if c < 100000:  # five-digit catalog numbers become orbit lines like the main group's; six-digit ones are handled below
                try:
                    l1, l2 = omm_to_tle(row)
                    tle[c] = (str(row.get("OBJECT_NAME") or ""), l1, l2)
                except Exception:
                    pass
            else:
                omm[c] = row
    print(f"extra launches fetched: {missing[:12]} -> {len(extra_rows)} rows; CelesTrak requests this run: {celestrak_requests}")
    if len(tle) < 5000 or len(gcat) < 5000:
        raise SystemExit(f"too few records (tle={len(tle)} gcat={len(gcat)}); not overwriting")
    extra_path = Path("/tmp/extra-omm.json")
    if extra_path.exists():
        for row in json.loads(extra_path.read_text(encoding="utf-8")):
            try:
                cat = int(row["NORAD_CAT_ID"])
            except (KeyError, TypeError, ValueError):
                continue
            omm[cat] = row
    tle_as_of = latest_epoch_iso(omm, tle)

    tle_sats = []
    catalog = []
    gens = Counter()
    seen = set()

    for cat, (name, l1, l2) in tle.items():
        gen = gcat.get(cat)
        if not gen:
            if cat in gcat:
                continue
            gen = "unknown"
        label = name if name.upper().startswith("STARLINK") else f"STARLINK-{cat}"
        tle_sats.append([GEN_I[gen], l1, l2])
        catalog.append([label, cat, gen, l1, l2])
        gens[gen] += 1
        seen.add(cat)

    for cat, row in omm.items():
        if cat in seen or cat < 100000:
            continue
        name = str(row.get("OBJECT_NAME") or "")
        if not name.upper().startswith("STARLINK"):
            continue
        gen = gcat.get(cat) or "unknown"
        try:
            l1, l2 = omm_to_tle(row)
        except Exception:
            continue
        tle_sats.append([GEN_I[gen], l1, l2])
        catalog.append([name, cat, gen, l1, l2])
        gens[gen] += 1
        seen.add(cat)

    try:
        previous = int(json.loads(CATALOG.read_text(encoding="utf-8")).get("count") or 0)
    except (OSError, ValueError, AttributeError):
        previous = 0
    if previous and len(tle_sats) < previous * 0.95:
        raise SystemExit(f"catalogue would shrink from {previous} to {len(tle_sats)} satellites; not overwriting")
    payload = {
        "asOf": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "tleAsOf": tle_as_of,
        "gens": GENS,
        "counts": {g: gens[g] for g in GENS},
        "total": len(tle_sats),
        "sources": {
            "orbits": "CelesTrak GP, Starlink group (JSON)",
            "buses": "Jonathan McDowell, GCAT, CC BY 4.0, https://planet4589.org/space/gcat",
        },
        "tle": tle_sats,
    }
    text = "window.STARLINK_GP = " + json.dumps(payload, separators=(",", ":")) + ";\n"
    OUT.write_text(text, encoding="utf-8")
    print(f"wrote {OUT} ({OUT.stat().st_size} bytes) total={payload['total']} gens={dict(gens)}")
    write_identify_catalog(catalog, payload["tleAsOf"], payload["sources"])
    write_live_orbit_stamp(payload["tleAsOf"])


def write_identify_catalog(rows: list, tle_as_of: str, sources: dict) -> None:
    """Same-origin JSON for the see-the-launch identify tool. Browser never hits CelesTrak."""
    CATALOG.parent.mkdir(parents=True, exist_ok=True)
    body = {
        "updated": tle_as_of,
        "tleAsOf": tle_as_of,
        "count": len(rows),
        "fields": ["name", "norad", "gen", "tle1", "tle2"],
        "gens": GEN_LABELS,
        "sources": sources,
        "satellites": rows,
    }
    CATALOG.write_text(json.dumps(body, separators=(",", ":")), encoding="utf-8")
    print(f"wrote {CATALOG} ({CATALOG.stat().st_size} bytes) count={len(rows)}")


if __name__ == "__main__":
    main()
