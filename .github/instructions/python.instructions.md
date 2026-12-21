---
applyTo: "python/**/*.py"
---

- Use snake_case for functions and variables and PascalCase for classes.
- Prefer type hints and f-strings for new Python code.
- Prefer parameterized SQL in new queries. Pass values separately to `sqlite3` using `?` placeholders.
- Put pytest tests in `python/tests/test_*.py` and name each test `test_<behavior>`.
- From `python/`, use the project virtual environment and run `python -m pytest -q`.
