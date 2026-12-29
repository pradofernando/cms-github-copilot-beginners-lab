from datetime import date

import pytest

from app.license_checker import is_expired


def test_license_is_valid_on_expiration_date() -> None:
    expiry = date(2026, 4, 3)
    assert not is_expired(expiry, expiry)


@pytest.mark.parametrize("expires_on,today,expired", [
    ("2026-04-02", "2026-04-12", True),
    ("2026-04-23", "2026-04-12", False),
    ("2026-01-31", "2026-02-01", True),
    ("2026-02-01", "2026-01-31", False),
    ("2025-12-31", "2026-01-01", True),
    ("2027-01-01", "2026-12-31", False),
    ("2024-02-29", "2024-03-01", True),
    ("2028-03-01", "2028-02-29", False),
])
def test_license_term(expires_on: str, today: str, expired: bool) -> None:
    assert is_expired(date.fromisoformat(expires_on), date.fromisoformat(today)) is expired
