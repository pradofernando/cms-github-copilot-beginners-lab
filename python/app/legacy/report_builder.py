from datetime import date, timedelta

from ..license_checker import is_expired

PAGE_SIZE = 10


def build_report(rows, as_of=None, page=None, page_size=PAGE_SIZE):
    today = as_of or date.today()
    cutoff = today + timedelta(days=30)
    entries = []
    for i in range(len(rows)):
        provider = rows[i]
        specialty = (provider["specialty"] or "Not listed").strip()
        description = "%s | %s" % (specialty, provider["state"])
        standing = provider["status"]
        expires_on = date.fromisoformat(provider["expiresOn"])
        if standing == "ACTIVE":
            if is_expired(expires_on, today):
                standing = "EXPIRED"
            elif expires_on <= cutoff:
                standing = "EXPIRING_SOON"
        entries.append({
            "provider": provider,
            "description": description,
            "standing": standing,
        })
    items = entries if page is None else build_page(entries, page, page_size)
    return {
        "asOf": today.isoformat(),
        "cutoff": cutoff.isoformat(),
        "total": len(entries),
        "items": items,
    }


def build_page(rows, page, page_size):
    if page < 1 or page_size < 1:
        raise ValueError("Use a positive whole page number.")
    result = []
    i = (page - 1) * page_size
    if i >= len(rows):
        return result
    while i < len(rows) and len(result) < page_size:
        result.append(rows[i])
        i += 1
    return result
