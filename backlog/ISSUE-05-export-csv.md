# ISSUE-05: Export results as CSV

As a provider-relations analyst, I want to download provider search results as a CSV so I can review them in a spreadsheet.

## Open questions

- Which columns belong in the file, and in what order?
- Should the export respect the current search filters?
- Maryland has 11 matches. With **Per page** set to **5**, should the CSV include the **5 visible practices** or **all 11 matches**?
- What should happen when the search has no results?
- Should providers with expired licenses be included?

Agree on the Maryland example with your instructor. Write a test for which practices appear and how many data rows the CSV contains. Don't count the header.
