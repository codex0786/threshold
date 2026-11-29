import json
from urllib.parse import urlparse

import yaml

from app.services import connect
from ingest.college_connect import CODES, SOURCE, TARGET, build


def test_committed_json_matches_registry():
    assert json.loads(TARGET.read_text()) == build(yaml.safe_load(SOURCE.read_text()), yaml.safe_load(CODES.read_text()))


def test_every_channel_is_sourced_and_on_https():
    for slug, channels in connect.load()["institutions"].items():
        for c in channels:
            assert urlparse(c["url"]).scheme == "https" and urlparse(c["source"]).scheme == "https", slug
            assert c["for"] in {"prospective", "admitted", "alumni"}


def test_listed_and_missing_institutes():
    listed = connect.for_institution("iit-kharagpur")
    assert listed["status"] == "listed" and listed["channels"][0]["kind"] == "admissions_contact"
    assert listed["channels"][1]["name"] == "Students' Alumni Cell"
    only_admissions = connect.for_institution("nit-agartala")
    assert only_admissions["status"] == "not_yet" and [c["kind"] for c in only_admissions["channels"]] == ["admissions_contact"]
    assert only_admissions["channels"][0]["url"].endswith("instcd=205")
    ropar = connect.for_institution("iit-ropar")
    assert [c["kind"] for c in ropar["channels"]][:2] == ["admissions_contact", "open_house"]  # what an applicant can use comes first
    assert connect.for_institution("no-such-college") == {"status": "not_yet", "checked": connect.load()["checked"], "channels": []}
