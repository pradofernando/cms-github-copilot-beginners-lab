import pytest
from httpx import AsyncClient

pytestmark = pytest.mark.anyio


async def test_matches_partial_specialty(client: AsyncClient) -> None:
    params = {"state": "MD", "specialty": " CaRdIo ", "pageSize": "all"}
    response = await client.get("/providers", params=params)
    assert response.status_code == 200
    data = response.json()
    assert data["total"] == data["pageSize"] == 1
    assert [row["id"] for row in data["items"]] == [26]


async def test_filters_before_paging(client: AsyncClient) -> None:
    params = {"state": "PA", "specialty": "cardio", "page": 2, "pageSize": 2}
    response = await client.get("/providers", params=params)
    assert response.status_code == 200
    data = response.json()
    assert data["total"] == 3
    assert [row["id"] for row in data["items"]] == [40]


async def test_clearing_specialty_keeps_state(client: AsyncClient) -> None:
    response = await client.get("/providers", params={"state": "VA", "specialty": "cardio"})
    assert response.status_code == 200
    filtered = response.json()
    assert filtered["total"] == 2
    assert [row["id"] for row in filtered["items"]] == [1, 18]

    params = {"state": "VA", "specialty": "  ", "pageSize": "all"}
    response = await client.get("/providers", params=params)
    assert response.status_code == 200
    cleared = response.json()
    assert cleared["total"] == 15
    assert 27 in [row["id"] for row in cleared["items"]]


async def test_returns_no_specialty_matches(client: AsyncClient) -> None:
    response = await client.get("/providers", params={"state": "MD", "specialty": "Oncology"})
    assert response.status_code == 200
    data = response.json()
    assert data["total"] == 0
    assert data["items"] == []


async def test_state_search_ignores_case(client: AsyncClient) -> None:
    for state in ("va", "VA", " vA "):
        response = await client.get("/providers", params={"state": state, "pageSize": 10})
        assert response.status_code == 200
        data = response.json()
        assert data["total"] == 15
        assert [row["id"] for row in data["items"]] == [1, 6, 8, 12, 16, 18, 21, 24, 27, 30]


async def test_report_keeps_providers_without_specialty(client: AsyncClient) -> None:
    response = await client.get("/providers/report", params={"state": "VA", "asOf": "2026-03-15"})
    assert response.status_code == 200
    report = response.json()
    assert report["total"] == len(report["items"]) == 15
    entry = report["items"][8]
    assert entry["provider"]["id"] == 27
    assert entry["provider"]["specialty"] is None
    assert entry["description"] == "Not listed | VA"
    assert report["items"][-1]["provider"]["id"] == 43


async def test_last_page_includes_remaining_providers(client: AsyncClient) -> None:
    response = await client.get("/providers", params={"state": "MD", "page": 2, "pageSize": 10})
    assert response.status_code == 200
    maryland = response.json()
    assert maryland["total"] == 11
    assert [row["id"] for row in maryland["items"]] == [41]

    ids = list(range(1, 44))
    for page in range(1, 7):
        response = await client.get("/providers", params={"page": page, "pageSize": 10})
        assert response.status_code == 200
        data = response.json()
        assert data["total"] == 43
        assert [row["id"] for row in data["items"]] == ids[(page - 1) * 10:page * 10]


@pytest.mark.parametrize("query,total,name,npi,state,specialty", [
    ("", 43, "Aster Grove Clinic", "9000000001", "VA", "Cardiology"),
    ("VA", 15, "Aster Grove Clinic", "9000000001", "VA", "Cardiology"),
    ("MD", 11, "Bluefin Health", "9000000002", "MD", "Pediatrics"),
])
async def test_first_directory_page(
    client: AsyncClient, query: str, total: int, name: str, npi: str, state: str, specialty: str
) -> None:
    response = await client.get("/providers", params={"state": query})
    assert response.status_code == 200
    data = response.json()
    assert data["total"] == total
    assert data["page"] == 1
    assert data["pageSize"] == len(data["items"]) == 10
    first = data["items"][0]
    assert (first["name"], first["npi"]) == (name, npi)
    assert (first["state"], first["specialty"]) == (state, specialty)


@pytest.mark.parametrize("size", [5, 7, 20, 25])
async def test_requested_page_size(client: AsyncClient, size: int) -> None:
    response = await client.get("/providers", params={"pageSize": size})
    assert response.status_code == 200
    data = response.json()
    assert data["pageSize"] == len(data["items"]) == size
    assert data["total"] == 43


@pytest.mark.parametrize("state,day,cutoff,index,name,standing", [
    ("MD", "2026-01-20", "2026-02-19", 0, "Bluefin Health", "ACTIVE"),
    ("PA", "2026-03-20", "2026-04-19", 0, "Cloudberry Care", "EXPIRING_SOON"),
    ("PA", "2026-05-01", "2026-05-31", 0, "Cloudberry Care", "EXPIRED"),
    ("PA", "2026-12-20", "2027-01-19", 1, "Glasswing Care", "SUSPENDED"),
    ("DC", "2026-04-02", "2026-05-02", 0, "Dovetail Medical", "EXPIRED"),
])
async def test_license_standing(
    client: AsyncClient, state: str, day: str, cutoff: str, index: int, name: str, standing: str
) -> None:
    response = await client.get("/providers/report", params={"state": state, "asOf": day})
    assert response.status_code == 200
    report = response.json()
    assert (report["asOf"], report["cutoff"]) == (day, cutoff)
    item = report["items"][index]
    assert item["provider"]["name"] == name
    assert item["standing"] == standing
