import re
from datetime import date
from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles

from .legacy.report_builder import build_report
from .providers import InvalidQuery, find_by_state, page_number, search, size_for

app = FastAPI(title="CMS GitHub Copilot Beginners Lab", description="Provider Directory API")


@app.exception_handler(InvalidQuery)
async def invalid_query(request: Request, error: InvalidQuery) -> JSONResponse:
    return JSONResponse(status_code=400, content={"detail": str(error)})


@app.get("/providers")
def providers(state: str = "", page: str = "", pageSize: str = "", specialty: str = "") -> dict:
    return search(state, page or 1, pageSize, specialty)


@app.get("/providers/report")
def report(asOf: str = "", state: str = "", page: str = "", pageSize: str = "") -> dict:
    as_of = None
    if asOf:
        if not re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", asOf):
            raise InvalidQuery("Use a date in YYYY-MM-DD format.")
        if not "0001-01-01" <= asOf <= "9999-12-01":
            raise InvalidQuery("Use a date from 0001-01-01 through 9999-12-01.")
        try:
            as_of = date.fromisoformat(asOf)
        except ValueError as error:
            raise InvalidQuery("Use a date in YYYY-MM-DD format.") from error
    rows = find_by_state(state)
    number = page_number(page or 1) if page or pageSize else None
    return build_report(rows, as_of, number, size_for(pageSize, len(rows)))


web = Path(__file__).resolve().parents[2] / "web"
app.mount("/", StaticFiles(directory=web, html=True), name="directory")
