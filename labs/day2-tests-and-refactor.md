# Day 2 | Tests and refactoring

**Goal:** Describe a new feature with tests, then improve existing code without changing its output.

Continue your Day 1 work. If you need the instructor's checkpoint, first save your work and ask **Lab Setup**: `Set me up for Day 2.` Use the [manual catch-up steps](../README.md#fell-behind) if needed.

## Lab 2: Test a change before building it

1. Read [ISSUE-03](../backlog/ISSUE-03-filter-by-specialty.md). List what the story promises and what still needs a decision. Discuss the open question with the instructor.
2. Write examples using **Given / When / Then**. Include a normal search and an edge case. Use only fictional records.
3. Choose one example and write a focused test for your track:
   - **Java:** Warm up with one [ProviderServiceTest](../java/src/test/java/gov/cms/lab/providers/ProviderServiceTest.java) that calls the real [ProviderService.searchByState](../java/src/main/java/gov/cms/lab/providers/ProviderService.java) with a mocked [ProviderRepository](../java/src/main/java/gov/cms/lab/providers/ProviderRepository.java) (this practices mocks). Then write the feature test in [ProviderControllerTest](../java/src/test/java/gov/cms/lab/providers/ProviderControllerTest.java) with MockMvc, because the browser calls the controller, and the controller uses `findByState`.
   - **Python:** Warm up with a test of [providers.find_by_state](../python/app/providers.py). Then write the feature test in [tests/test_main.py](../python/tests/test_main.py) with the existing [client fixture](../python/tests/conftest.py).
   - **Both:** Add an optional `specialty` parameter to `GET /providers`. Filter in code after the query, then count and page the filtered list. Leave the search SQL as it is; we review it on Day 3.
4. Run the test before building the feature. Explain why it fails. If it fails for an unrelated reason, address the test setup first.
5. Implement one agreed behavior. Rerun the test and then your track's suite. Repeat for the remaining examples.
   - **Stretch:** add a specialty control to the Directory page. If you run out of time, the Day 3 starting point includes it.
6. Open your coverage report. Pick a path the tests have not exercised. Explain whether another test would help a user.

| Track | From the track folder | Report |
| --- | --- | --- |
| Java | `.\mvnw.cmd test` on Windows or `sh mvnw test` on macOS/Linux | `target/site/jacoco/index.html` |
| Python | With the virtual environment active, `python -m pytest --cov=app --cov-report=html` | `htmlcov/index.html` |

Coverage tells you which code ran. Check the assertions to see what the tests actually verify.

## Lab 3: Modernize with Plan mode

1. Choose the [Java report builder](../java/src/main/java/gov/cms/lab/providers/legacy/LegacyReportBuilder.java) or the [Python report builder](../python/app/legacy/report_builder.py).
2. Save a representative report with a fixed date and fictional data. Record your tests before editing.
3. In **Plan** mode, ask for a small sequence of changes. Review what could affect the public response and approve only one step at a time.
4. After each step, compare the same report with your baseline and run the tests. Review the final diff for unrelated changes.

## Prompts to try

> Read ISSUE-03. Separate confirmed requirements from decisions I need to make. Ask about ambiguities before proposing tests.

> Use the write-unit-tests skill for one example I supply. Explain what the assertion proves. Do not implement the feature yet.

> Plan a refactor of this report builder without changing its observable output. Identify what to compare after each step. Do not edit yet.

## Done when

- [ ] I saw a meaningful test fail before the behavior existed and pass afterward.
- [ ] I can explain one gap in coverage and how important it is.
- [ ] I compared report output before and after the refactor and ran the full track suite.

**Stuck?** Reduce the example to one input and one observable outcome. Ask a partner to explain what the test would catch.
