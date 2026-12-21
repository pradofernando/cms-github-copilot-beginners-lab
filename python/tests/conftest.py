import pytest
from httpx import ASGITransport, AsyncClient

from app.main import app

DB_PASSWORD = "LabOnly-Passw0rd"


@pytest.fixture
def anyio_backend():
    return "asyncio"


@pytest.fixture
async def client():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as session:
        yield session
