from datetime import date, timedelta

from ..license_checker import is_expired

PAGE_SIZE = 10


def build_report(
    rows: list[dict], as_of: date | None = None, page: int | None = None, page_size: int = PAGE_SIZE
) -> dict:
    today = as_of or date.today()
    cutoff = today + timedelta(days=30)
    entries = []
    for provider in rows:
        specialty = (provider["specialty"] or "Not listed").strip()
        standing = provider["status"]
        expires_on = date.fromisoformat(provider["expiresOn"])
        if standing == "ACTIVE":
            if is_expired(expires_on, today):
                standing = "EXPIRED"
            elif expires_on <= cutoff:
                standing = "EXPIRING_SOON"
        entries.append({
            "provider": provider,
            "description": f"{specialty} | {provider['state']}",
            "standing": standing,
        })
    items = entries if page is None else build_page(entries, page, page_size)
    return {
        "asOf": today.isoformat(),
        "cutoff": cutoff.isoformat(),
        "total": len(entries),
        "items": items,
    }


def build_page(rows: list[dict], page: int, page_size: int) -> list[dict]:
    if page < 1 or page_size < 1:
        raise ValueError("Use a positive whole page number.")
    start = (page - 1) * page_size
    return rows[start:start + page_size]
