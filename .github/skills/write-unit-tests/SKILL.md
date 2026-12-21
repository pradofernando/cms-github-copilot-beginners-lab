---
name: write-unit-tests
description: Write and run focused JUnit 5 or pytest tests for the Provider Directory. Use when adding behavior, reproducing a defect, or improving coverage before a refactor.
---

1. Read the code under test, its callers, the relevant story and neighboring tests.
2. Before editing, list the behaviors and edge cases. Derive expected results from the requirements, not from current output. Ask about unresolved requirements.
3. Write one test per behavior with synthetic inputs. Name each test for what the user should observe.
   - Java: use JUnit 5 and Mockito in `java/src/test/java/`. Mock collaborators, not the subject under test.
   - Python: use pytest in `python/tests/`. Reuse the track's fixtures when appropriate.
4. Run the chosen suite. From `java/` use `.\mvnw.cmd test` or `sh mvnw test`. From `python/` use the virtual environment's `python -m pytest -q`.
5. Report passed, failed and skipped counts, the behavior each new test checks, and what remains uncovered. If a command could not run, say why.
