import json
from urllib.parse import urlparse

import yaml

from app.services import connect
from ingest.college_connect import SOURCE, TARGET, build


def test_committed_json_matches_registry():
    assert json.loads(TARGET.read_text()) == build(yaml.safe_load(SOURCE.read_text()))


def test_every_channel_is_sourced_and_on_https():
    for slug, channels in connect.load()["institutions"].items():
        for c in channels:
            assert urlparse(c["url"]).scheme == "https" and urlparse(c["source"]).scheme == "https", slug
            assert c["for"] in {"prospective", "admitted", "alumni"}


def test_listed_and_missing_institutes():
    listed = connect.for_institution("iit-kharagpur")
    assert listed["status"] == "listed" and listed["channels"][0]["name"] == "Students' Alumni Cell"
    ropar = connect.for_institution("iit-ropar")
    assert ropar["channels"][0]["kind"] == "open_house"  # what an applicant can use comes first
    assert connect.for_institution("no-such-college") == {"status": "not_yet", "checked": connect.load()["checked"], "channels": []}
