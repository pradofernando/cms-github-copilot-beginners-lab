# Day 3 | Review and extend

**Goal:** Review a change critically, choose the right Copilot customization, and deliver one agreed export workflow.

Continue your own work. For an instructor checkpoint, save your changes first and ask **Lab Setup**: `Set me up for Day 3.` See [manual catch-up](../README.md#fell-behind) if needed.

## Review and customize

1. In VS Code Chat, choose **Reviewer**. Attach your track's provider search and test setup. Ask for a read-only review; do not share any secret values.
2. Verify each finding in the code. Separate confirmed behavior from assumptions. Discuss how the search handles input and how the tests handle configuration.
3. Compare the [repository instructions](../.github/copilot-instructions.md), [track instructions](../.github/instructions/), [test skill](../.github/skills/write-unit-tests/SKILL.md) and [agents](../.github/agents/). Identify what applies automatically, what is a repeatable task, and what restricts tools.
4. In your fork, try a small adjustment to one customization. Repeat the same request in a fresh chat and compare the results. Review the tools before running commands.

## Final lab: ISSUE-05

1. Read [Export results as CSV](../backlog/ISSUE-05-export-csv.md). Discuss the open questions with the instructor before choosing an example.
2. Write the acceptance criteria and a small test plan. Include the cases that matter to an analyst opening the file in a spreadsheet.
3. Use a coding agent rather than **Reviewer** to implement one agreed behavior at a time. Use only fictional data. Inspect the output yourself.
4. Run your [track tests](../README.md#build-and-test) and, if the browser changed, the UI tests. Ask **Reviewer** to review the diff and record which suggestions you accepted or rejected.
   On a fork, GitHub targets the original repository by default. Change the base repository to your own fork before you create the pull request.
   If you haven't already, [test your fork](../README.md#test-your-fork-before-day-3).

## Prompts to try

> Review only the selected search and test setup. Give evidence, likely impact and a suggested next step for each finding. Redact sensitive values. Do not edit or run commands.

> Compare these instructions, the skill and the two agents. Which would you choose to make this workflow repeatable, and why?

> Interview me about ISSUE-05 one decision at a time. After I answer, turn the decisions into examples I can verify. Do not write code yet.

## Done when

- [ ] I verified a review finding and can explain its impact without disclosing a value.
- [ ] I can distinguish a rule, a skill and an agent's tool permissions.
- [ ] I checked a synthetic export against agreed criteria, reviewed the diff and reported the test results.

**Stuck?** Pick the smallest export a user could check by hand. Confirm the expected result with the instructor before adding more cases.
