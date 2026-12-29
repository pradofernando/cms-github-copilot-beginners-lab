| Day | Time | Segment | Files and activities | Starting point | Lab guide |
| --- | --- | --- | --- | --- | --- |
| 1. Understand and debug | 9:00 AM-12:00 PM ET | Welcome, context, unfamiliar code, inline chat and debugging | Explore the Provider Directory and compare observations in Lab 1: Bug hunt. | `main` | [Day 1: Bug hunt](labs/day1-bug-hunt.md) |
| 2. Test and change | 9:00 AM-12:00 PM ET | Test-first development, coverage and refactoring | Work through [ISSUE-03](backlog/ISSUE-03-filter-by-specialty.md), [ProviderServiceTest](java/src/test/java/gov/cms/lab/providers/ProviderServiceTest.java) or [pytest](python/tests/), and the coverage report. Use Plan mode to modernize the report builder. | Continue your work or catch up from `checkpoint/day2-start`. | [Day 2: Tests and refactoring](labs/day2-tests-and-refactor.md) |
| 3. Review and extend | 9:00 AM-12:00 PM ET | Review, secure coding, instructions, skills and agents | Use the [Reviewer agent](.github/agents/reviewer.agent.md) for a security review of `findByState` / `find_by_state` and the test password. Plan and build [ISSUE-05](backlog/ISSUE-05-export-csv.md). | Continue your work or catch up from `checkpoint/day3-start`. | [Day 3: Review and extend](labs/day3-review-and-extend.md) |

Before Day 3, [test your fork](README.md#test-your-fork-before-day-3).

## Included: Day 1 bug hunt

Both tracks include the four repairs and their regression tests. The original worksheets remain available for practice. Here is the completed lab log for this checkpoint.

| Symptom | Input | Starter result | Verified result | Copilot technique | Java / Python regression test |
| --- | --- | --- | --- | --- | --- |
| Early expiration | PA, April 3, 2026, Cloudberry Care | Expired | Expiring soon | Compare dates on either side of the boundary | `licenseIsValidOnExpirationDate` / `test_license_is_valid_on_expiration_date` |
| Empty state search | `va` and `VA` | 0 and 15 matches | 15 for both | Trace a state search from the browser to the query | `stateSearchIgnoresCase` / `test_state_search_ignores_case` |
| Report won't load | All states, March 15, 2026 | HTTP 500 | 43 records, including the practice with no specialty | Compare the report with the MD control | `reportKeepsProvidersWithoutSpecialty` / `test_report_keeps_providers_without_specialty` |
| Missing providers | MD, page 2, 10 per page | No rows | The final practice appears | Walk through the page boundaries | `lastPageIncludesRemainingProviders` / `test_last_page_includes_remaining_providers` |

Python also includes the direct-call page number demonstration and `test_search_accepts_a_text_page_number`. The first day added four Java and five Python cases to the original 20 tests per track.

## Included: Day 2 tests and refactoring

- **State lookup:** Both tracks have a direct service test in addition to the HTTP tests.
- **Specialty search:** The feature tests initially failed because the route ignored the filter. The Directory now accepts partial names, ignores case and outer spaces, and filters before counting and paging.
- **Examples:** Virginia with `cardio` returns two practices. `Ophthalmology` returns none; clearing the filter restores all 15. For Pennsylvania with `cardio` and two per page, the second page has only ID 40 out of three matches.
- **Coverage:** Check both the direct lookup and the route. A passing service test alone did not exercise the browser's request.
- **Report comparison:** The refactored builders preserve the Day 2 output. Virginia on April 3, 2026 still has 15 entries: 10 active, one expiring soon, three expired and one suspended.

Continue with [Day 3](labs/day3-review-and-extend.md). The review exercises and CSV export are not completed for you.
