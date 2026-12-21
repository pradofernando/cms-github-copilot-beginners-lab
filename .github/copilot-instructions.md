# CMS GitHub Copilot Beginners Lab

This is a three-day training lab for CMS developers. The Provider Directory has two tracks:
Java 21 / Spring Boot / H2 and Python 3.11+ / FastAPI / SQLite. Both use `web/` and `db/`.

- Use synthetic data only. Never include PII, PHI, real NPIs, credentials or internal data.
- Work in the attendee's chosen track. Preserve the shared API and browser behavior unless requested.
- Keep changes small, run the tests, explain what you changed. Report counts and any checks you could not run.
- For read-only reviews, do not edit files or run commands.

## Run and test

- From `java/`: run `.\mvnw.cmd spring-boot:run`; test with `.\mvnw.cmd test`.
  On macOS or Linux replace `.\mvnw.cmd` with `sh mvnw`.
- From `python/` with the project virtual environment active: run
  `python -m uvicorn app.main:app --host 127.0.0.1 --port 8000`; test with `python -m pytest -q`.
- For shared browser changes, run `node --test tests/directory.test.mjs` from the repository root.
