import json
from uuid import UUID, uuid4

import pytest
from fastapi.testclient import TestClient

from app import config
from app.main import app

client = TestClient(app)

BRIEF = {
    "productName": "Travel kettle",
    "description": "A folding kettle that packs flat for travel.",
    "targetCountry": "Germany",
    "targetAudience": "Frequent travelers",
    "sellingPrice": 54,
    "productCost": 16.5,
    "initialBudget": 25000,
    "currency": "EUR",
    "businessModel": "D2C",
    "budgetFlexibility": "strict",
}


@pytest.fixture(autouse=True)
def reports_dir(tmp_path, monkeypatch):
    """Use a throwaway folder, so tests never touch real reports."""
    monkeypatch.setattr(config, "REPORTS_DIR", tmp_path / "reports")
    return tmp_path / "reports"


def create(**changes):
    return client.post("/api/analyze", json={**BRIEF, **changes})


def test_health():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_analyze_saves_and_returns_the_analysis(reports_dir):
    response = create()
    assert response.status_code == 201
    body = response.json()
    UUID(body["id"])
    assert body["isPlaceholder"] is True
    assert body["report"]["recommendation"]["verdict"] == "Not assessed"

    saved = json.loads((reports_dir / f"{body['id']}.json").read_text("utf-8"))
    assert saved == body
    assert client.get(f"/api/analyses/{body['id']}").json() == body
    assert not list(reports_dir.glob("*.tmp"))


def test_ids_are_unique():
    assert len({create().json()["id"] for _ in range(20)}) == 20


def test_snake_case_is_accepted():
    snake = {
        "".join(f"_{c.lower()}" if c.isupper() else c for c in key): value
        for key, value in BRIEF.items()
    }
    assert client.post("/api/analyze", json=snake).status_code == 201


def test_list_is_empty_then_newest_first(reports_dir):
    assert client.get("/api/analyses").json() == []
    first = create(productName="First").json()["id"]
    second = create(productName="Second").json()["id"]
    # Requests this fast can share a timestamp, so set clearly different ones.
    for analysis_id, day in [(first, "01"), (second, "02")]:
        path = reports_dir / f"{analysis_id}.json"
        saved = json.loads(path.read_text("utf-8"))
        saved["createdAt"] = f"2026-01-{day}T00:00:00Z"
        path.write_text(json.dumps(saved), "utf-8")
    rows = client.get("/api/analyses").json()
    assert [row["id"] for row in rows] == [second, first]
    assert rows[0]["productName"] == "Second"
    assert "report" not in rows[0]


def test_urls_are_cleaned_and_blanks_dropped():
    brief = create(
        websiteUrl=" example.com ", competitorUrls=["rival.com/shop", "", "http://b.co"]
    ).json()["brief"]
    assert brief["websiteUrl"] == "https://example.com/"
    assert brief["competitorUrls"] == ["https://rival.com/shop", "http://b.co/"]
    assert create(websiteUrl="").json()["brief"]["websiteUrl"] is None


@pytest.mark.parametrize(
    ("field", "value"),
    [
        ("productName", "   "),
        ("description", "Too short"),
        ("targetCountry", ""),
        ("targetAudience", ""),
        ("sellingPrice", 0),
        ("sellingPrice", "lots"),
        ("productCost", -1),
        ("initialBudget", 0),
        ("currency", "euro"),
        ("businessModel", "C2C"),
        ("budgetFlexibility", "maybe"),
        ("websiteUrl", "not a url"),
        ("websiteUrl", "ftp://example.com"),
        ("websiteUrl", "localhost"),
        ("competitorUrls", ["bad url"]),
        ("competitorUrls", ["a.com"] * 6),
    ],
)
def test_invalid_values_name_the_field(field, value, reports_dir):
    response = create(**{field: value})
    assert response.status_code == 422
    assert response.json()["errors"][0]["field"] == field
    assert not reports_dir.exists()


@pytest.mark.parametrize("field", list(BRIEF))
def test_required_fields(field):
    body = {key: value for key, value in BRIEF.items() if key != field}
    response = client.post("/api/analyze", json=body)
    assert response.status_code == 422
    assert [e["field"] for e in response.json()["errors"]] == [field]


@pytest.mark.parametrize("body", ["{oops", "", json.dumps(BRIEF).replace("54", "NaN")])
def test_unreadable_json_is_a_422(body):
    response = client.post(
        "/api/analyze", content=body, headers={"Content-Type": "application/json"}
    )
    assert response.status_code == 422


def test_unknown_and_malformed_ids():
    missing = client.get(f"/api/analyses/{uuid4()}")
    assert missing.status_code == 404
    assert missing.json()["detail"] == "Analysis not found."
    assert client.get("/api/analyses/not-an-id").status_code == 422
    assert client.get("/api/analyses/..%2F..%2Fsecret").status_code in (404, 422)


def test_damaged_file_is_skipped_in_list_and_reported_when_opened(reports_dir):
    good = create().json()["id"]
    bad = uuid4()
    (reports_dir / f"{bad}.json").write_text("{broken", "utf-8")
    assert [row["id"] for row in client.get("/api/analyses").json()] == [good]
    response = client.get(f"/api/analyses/{bad}")
    assert response.status_code == 500
    assert response.json()["detail"] == "This saved analysis could not be read."


def test_failed_save_is_reported(tmp_path, monkeypatch):
    blocker = tmp_path / "a-file"
    blocker.write_text("")
    monkeypatch.setattr(config, "REPORTS_DIR", blocker)
    response = create()
    assert response.status_code == 500
    assert response.json()["detail"] == "The analysis could not be saved."


def test_financials_add_up():
    money = create().json()["report"]["financials"]
    assert sum(c["amount"] for c in money["setupCosts"]) == pytest.approx(25000)
    unit = money["unit"]
    assert (unit["price"], unit["productCost"]) == (54, 16.5)
    profit = unit["price"] - unit["productCost"] - unit["shippingAndFees"] - unit["marketing"]
    needed = money["breakEvenUnits"]
    assert (needed - 1) * profit < money["monthlyFixedCosts"] <= needed * profit
    values = [m["value"] for m in money["cumulativeProfit"]]
    assert values[money["paybackMonth"] - 1] >= 0 > values[money["paybackMonth"] - 2]


def test_loss_making_product_has_no_break_even():
    money = create(productCost=60).json()["report"]["financials"]
    assert money["breakEvenUnits"] is None
    assert money["paybackMonth"] is None


def test_cors_allows_only_the_frontend():
    def preflight(origin):
        return client.options(
            "/api/analyze",
            headers={
                "Origin": origin,
                "Access-Control-Request-Method": "POST",
                "Access-Control-Request-Headers": "content-type",
            },
        ).headers.get("access-control-allow-origin")

    assert preflight("http://localhost:3000") == "http://localhost:3000"
    assert preflight("http://evil.example") is None
