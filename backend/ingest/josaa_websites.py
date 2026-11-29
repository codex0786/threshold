"""Official websites from JoSAA's Participating Institutes table, for institutes with none on record.

Registry: data/registry/josaa_institute_websites.yaml. The full loader (ingest.load) reads it too; this module
also applies it to an existing database without a rebuild.

Usage: DATABASE_URL=sqlite:///snapshot/threshold.db python -m ingest.josaa_websites
"""
from __future__ import annotations

from pathlib import Path

import yaml

REGISTRY = Path(__file__).resolve().parents[2] / "data" / "registry" / "josaa_institute_websites.yaml"


def normalise(address: str) -> str:
    address = address.strip()
    return address if address.startswith(("http://", "https://")) else f"https://{address}"


def websites() -> dict[str, str]:
    return {slug: normalise(url) for slug, url in yaml.safe_load(REGISTRY.read_text())["websites"].items()}


def main() -> None:
    from sqlalchemy import select

    from app.db import SessionLocal
    from app.models import Institution

    found = websites()
    with SessionLocal() as db:
        changed = 0
        for inst in db.scalars(select(Institution).where(Institution.website.is_(None))):
            if inst.slug in found:
                inst.website = found[inst.slug]
                changed += 1
        db.commit()
    print(f"{changed} websites added from JoSAA's list")


if __name__ == "__main__":
    main()
