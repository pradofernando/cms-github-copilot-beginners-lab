# Day 3 | Review and extend

**Goal:** Review a change critically, choose the right Copilot customization, and deliver one agreed export workflow.

Continue your own work. For an instructor checkpoint, save your changes first and ask **Lab Setup**: `Set me up for Day 3.` See [manual catch-up](../README.md#fell-behind) if needed.

## Review and customize

1. In VS Code Chat, choose **Reviewer**. Attach your track's provider search and test setup. Ask for a read-only review; do not share any secret values.
2. Verify each finding in the code. Separate confirmed behavior from assumptions. Discuss how the search handles input and how the tests handle configuration.
3. Compare the [repository instructions](../.github/copilot-instructions.md), [track instructions](../.github/instructions/), [test skill](../.github/skills/write-unit-tests/SKILL.md) and [agents](../.github/agents/). Identify what applies automatically, what is a repeatable task, and what restricts tools.
4. In your local copy, try a small adjustment to one customization. Repeat the same request in a fresh chat and compare the results. Review the tools before running commands.

## Final lab: ISSUE-05

**Using a ZIP or can't open a pull request?** Skip the Git and GitHub steps. Do the same coding, testing and review, then write a local pull request draft with a title, what changed, and the test commands and results.

1. **Agree on the export.** Read [Export results as CSV](../backlog/ISSUE-05-export-csv.md). Discuss the open questions with the instructor. Write acceptance criteria and a short test plan for an analyst opening the file in a spreadsheet.
2. **Create your branch before coding.** In a clone of your fork, open a terminal at the repository root.
   - Run `git status --short`. If it lists changes, commit that earlier work separately or stash it before continuing.
   - Check that `git remote get-url --push origin` points to **your fork**. If not, don't push. Use the local draft option above.
   - Note your starting branch with `git branch --show-current`. If you used a catch-up branch, publish it to your fork first (for example, `git push -u origin my-day3`) so you can compare just the CSV changes.
   - Run `git switch -c csv-export` to start your work on a new branch.
3. **Test, then implement.** Start with a failing test for your [Maryland paging decision](../backlog/ISSUE-05-export-csv.md#open-questions). Use a coding agent rather than **Reviewer** to implement one agreed behavior at a time. Use only fictional data. Inspect the output yourself.
4. **Review and share.** Run your [track tests](../README.md#build-and-test) and, if the browser changed, the UI tests. Ask **Reviewer** to check the diff, or attach the changed files if you're using a ZIP. Record which suggestions you accepted or rejected.
   - In VS Code **Source Control**, stage only your export changes and tests, enter a message and select **Commit**. Run `git push -u origin csv-export`.
   - On GitHub, select **Pull requests > New pull request**. Change the base repository to your own fork, not `pradofernando`. If you haven't already, [test your fork](../README.md#test-your-fork-before-day-3).
   - Set **base** to your starting branch (for example, `main` or `my-day3`) and **compare** to `csv-export`. Check **Files changed**. If you see unrelated work, stop and check the base branch with your instructor. Otherwise select **Create pull request** and include what changed and your test results.

## Prompts to try

> Review only the selected search and test setup. Give evidence, likely impact and a suggested next step for each finding. Redact sensitive values. Do not edit or run commands.

> Compare these instructions, the skill and the two agents. Which would you choose to make this workflow repeatable, and why?

> Interview me about ISSUE-05 one decision at a time. After I answer, turn the decisions into examples I can verify. Do not write code yet.

## Done when

- [ ] I verified a review finding and can explain its impact without disclosing a value.
- [ ] I can distinguish a rule, a skill and an agent's tool permissions.
- [ ] I checked a synthetic export against agreed criteria, reviewed the diff and reported the test results.
- [ ] I opened a pull request in my own fork or wrote a local draft.

**Stuck?** Pick the smallest export a user could check by hand. Confirm the expected result with the instructor before adding more cases.
