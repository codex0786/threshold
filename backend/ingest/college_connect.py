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
FOR = {"prospective", "admitted", "alumni"}
REQUIRED = ("kind", "name", "url", "for", "what", "source")


def build(raw: dict) -> dict:
    kinds = raw["kinds"]
    out: dict[str, list[dict]] = {}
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
        out[slug] = rows
    return {"checked": raw["checked"], "institutions": out}


def main() -> None:
    data = build(yaml.safe_load(SOURCE.read_text()))
    TARGET.write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n")
    print(f"{len(data['institutions'])} institutes, {sum(map(len, data['institutions'].values()))} channels")


if __name__ == "__main__":
    main()
