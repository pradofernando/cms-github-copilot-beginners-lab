import re
import sqlite3
from contextlib import closing
from pathlib import Path

from .legacy.report_builder import PAGE_SIZE, build_page

DB = Path(__file__).resolve().parents[2] / "db"
SETUP = "\n".join((DB / file).read_text(encoding="utf-8") for file in ("schema.sql", "seed.sql"))


class InvalidQuery(ValueError):
    pass


def page_number(page: str | int, field: str = "page number") -> int:
    if not re.fullmatch(r"[0-9]{1,10}", str(page)) or not 1 <= int(page) <= 2_147_483_647:
        raise InvalidQuery(f"Use a positive whole {field}.")
    return int(page)


def size_for(choice: str | int, total: int) -> int:
    if choice == "all":
        return max(total, 1)
    return PAGE_SIZE if choice == "" else page_number(choice, "page size")


def find_by_state(state: str) -> list[dict]:
    state = state.strip()
    if state and not re.fullmatch(r"[a-zA-Z]{2}", state):
        raise InvalidQuery("Use a two-letter state code.")
    state = state.upper()
    sql = f"SELECT * FROM providers WHERE state = '{state}'" if state else "SELECT * FROM providers"
    with closing(sqlite3.connect(":memory:")) as db:
        db.row_factory = sqlite3.Row
        db.executescript(SETUP)
        rows = db.execute(f"""
            SELECT p.*, l.status, l.expires_on AS expiresOn
            FROM ({sql}) p JOIN licenses l ON p.id = l.provider_id
            ORDER BY p.id
        """)
        return [dict(row) for row in rows]


def search(state: str, page: str | int, page_size: str | int = PAGE_SIZE, specialty: str = "") -> dict:
    page = page_number(page)
    providers = find_by_state(state)
    term = specialty.strip().casefold()
    if term:
        providers = [row for row in providers if term in (row["specialty"] or "").casefold()]
    size = size_for(page_size, len(providers))
    return {
        "page": page,
        "pageSize": size,
        "total": len(providers),
        "items": build_page(providers, page, size),
    }
