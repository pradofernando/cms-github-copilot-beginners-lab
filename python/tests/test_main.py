import pytest
from httpx import AsyncClient

pytestmark = pytest.mark.anyio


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
