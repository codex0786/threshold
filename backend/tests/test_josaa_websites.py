from ingest.josaa_websites import normalise, websites


def test_addresses_get_a_scheme_and_keep_their_path():
    assert normalise("www.iitp.ac.in") == "https://www.iitp.ac.in"
    assert normalise("http://spa.ac.in") == "http://spa.ac.in"
    assert normalise("nielit.gov.in/aurangabad") == "https://nielit.gov.in/aurangabad"


def test_registry_covers_known_gaps():
    sites = websites()
    assert sites["iit-patna"] == "https://www.iitp.ac.in" and sites["iisc-bangalore"] == "https://iisc.ac.in/"
    assert all(url.startswith(("http://", "https://")) for url in sites.values())
