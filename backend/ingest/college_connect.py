"""Build backend/app/data/college_connect.json from data/registry/college_connect.yaml.

The JSON is committed and deployed with the API, so the runtime needs no YAML parser.

Usage: python -m ingest.college_connect
"""
from __future__ import annotations

import json
from pathlib import Path
from urllib.parse import urlparse

import yaml

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "data" / "registry" / "college_connect.yaml"
TARGET = ROOT / "backend" / "app" / "data" / "college_connect.json"
CODES = ROOT / "data" / "registry" / "josaa_institute_codes.yaml"
JOSAA_PROFILE = "https://josaa.admissions.nic.in/applicant/seatmatrix/InstProfile.aspx?instcd={code}"
FOR = {"prospective", "admitted", "alumni"}
REQUIRED = ("kind", "name", "url", "for", "what", "source")


def admissions_contacts(codes: dict, kinds: dict, checked: str) -> dict[str, dict]:
    """A link to each JoSAA institute's profile, which names its admissions contact. We link rather than copy it:
    the contact is a named official whose details JoSAA keeps current."""
    return {slug: {
        "kind": "admissions_contact", "kind_label": kinds["admissions_contact"], "name": "Admissions contact, on JoSAA",
        "url": JOSAA_PROFILE.format(code=code), "for": "prospective",
        "what": "JoSAA's profile of this institute names the official who answers admission questions, with an email and phone number.",
        "source": codes["source"], "email": None, "checked": checked,
    } for slug, code in codes["codes"].items()}


def build(raw: dict, codes: dict | None = None) -> dict:
    kinds = raw["kinds"]
    out: dict[str, list[dict]] = {}
    for slug, channel in admissions_contacts(codes or {"codes": {}, "source": ""}, kinds, raw["checked"]).items():
        out[slug] = [channel]
    for slug, channels in raw["institutions"].items():
        rows = []
        for c in channels:
            missing = [k for k in REQUIRED if not c.get(k)]
            if missing:
                raise ValueError(f"{slug}: {c.get('name')} lacks {', '.join(missing)}")
            if c["kind"] not in kinds or c["for"] not in FOR:
                raise ValueError(f"{slug}: unknown kind or audience in {c['name']}")
            for field in ("url", "source"):
                if urlparse(c[field]).scheme != "https":
                    raise ValueError(f"{slug}: {field} must be an https address")
            rows.append({**{k: c[k] for k in REQUIRED}, "kind_label": kinds[c["kind"]], "email": c.get("email"), "checked": c.get("checked", raw["checked"])})
        out[slug] = out.get(slug, []) + rows
    return {"checked": raw["checked"], "institutions": out}


def main() -> None:
    data = build(yaml.safe_load(SOURCE.read_text()), yaml.safe_load(CODES.read_text()))
    TARGET.write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n")
    print(f"{len(data['institutions'])} institutes, {sum(map(len, data['institutions'].values()))} channels")


if __name__ == "__main__":
    main()
