"""Official ways for an applicant to hear from alumni and current students of an institute.

Only channels the institute runs or recognises, each with the page that shows it exists. Threshold does not
host contact between people. Where nothing has been looked up yet, the section says so and points to the
institute's own website and the counselling authority instead of guessing.
"""
from __future__ import annotations

import json
from functools import lru_cache
from pathlib import Path

DATA = Path(__file__).resolve().parents[1] / "data" / "college_connect.json"
ORDER = {"admissions_contact": -1, "open_house": 0, "student_alumni_cell": 1, "mentorship": 1, "alumni_office": 2, "alumni_association": 3}


@lru_cache(maxsize=1)
def load() -> dict:
    return json.loads(DATA.read_text())


def for_institution(slug: str) -> dict:
    data = load()
    channels = sorted(data["institutions"].get(slug, []), key=lambda c: ORDER.get(c["kind"], 9))
    # "listed" means alumni or student channels have been looked up; the admissions contact exists for every JoSAA institute.
    looked_up = any(c["kind"] != "admissions_contact" for c in channels)
    return {"status": "listed" if looked_up else "not_yet", "checked": data["checked"], "channels": channels}
