import { days } from "./setup.mjs";

const tasksByDay = {
  1: [
    {
      id: "baseline", view: "directory", label: "Start my track and record the initial test results.",
      tryIt: "Open the whole lab folder in VS Code. In Chat, choose Lab Setup and send \"Set me up for Day 1.\" Pick Java or Python and review each command.",
      doneWhen: "You recorded the pass, fail and skip counts and opened Directory. All states shows 43 fictional practices. Passing starter tests don't mean the bugs are fixed.",
      prompt: "Explain my starting test summary in plain language. What does it prove, and what should I still try in the browser?",
    },
    {
      id: "trace", view: "directory", label: "Trace a state search with Copilot.",
      tryIt: "Search for MD in Directory. In the browser's Network panel, find the providers request. Compare its state, total and first practice with the page.",
      doneWhen: "You can point to the browser control, the route in your track and the code that turns the response into cards.",
      prompt: "Trace one Maryland search from the browser to the data and back in my track. Name each stop and its job. Don't edit anything.",
    },
    {
      id: "expiry", view: "report", label: "Fix and retest the early expiration symptom.",
      tryIt: "In License report, choose PA and set As of to April 3, 2026. Find a license with that expiration date. Compare the same practice on April 2, 3 and 4.",
      doneWhen: "You wrote down the expected standing for each date, saw your new test catch the problem and checked all three dates after your change.",
      prompt: "Help me build a before, on and after table for one expiration date. Ask me which boundary to test before suggesting any code.",
    },
    {
      id: "state", view: "directory", label: "Fix and retest the empty state search.",
      tryIt: "Type va in Directory and select Search. Repeat with VA and mixed case. Keep the same page size and compare the requests, counts and first few practices.",
      doneWhen: "The same state returns the same ordered results regardless of case. Your test covers the original input and you also checked an invalid one-letter code.",
      prompt: "The heading looks right but two searches give different results. Where can I compare the values actually sent and received? Give me one clue, not a fix.",
    },
    {
      id: "report", view: "report", label: "Fix and retest the report that won't load.",
      tryIt: "Set License report to March 15, 2026. Compare All states with MD. Keep the date fixed, record what changed and compare the error with the sample log.",
      doneWhen: "Both reports load. Compare each total with Directory and check the last practice too. Your regression test proves the report didn't silently drop a record.",
      prompt: "Walk me through the first application frame in the sample log. Suggest one value to inspect in the debugger without giving away the repair.",
    },
    {
      id: "paging", view: "directory", label: "Fix and retest the missing providers across pages.",
      tryIt: "Select MD and 10 per page. Note the practices on pages 1 and 2. Compare their combined list with Per page set to All, looking for gaps and duplicates.",
      doneWhen: "Every match appears exactly once. Your test checks the contents of the last partial page, not just the total.",
      prompt: "Help me sketch page boundaries for 11 results at 10 per page. Which pages should I compare, including one past the end? No code.",
    },
    {
      id: "log", label: "Complete all four lab log entries and rerun the tests.",
      tryIt: "In the Day 1 handout, fill each row with the input, expected and actual results, Copilot technique and test name. Rerun your whole track suite.",
      doneWhen: "Each symptom has a repeatable example and a passing test. You can explain what your new tests catch that the starting suite missed.",
      prompt: "Review my four lab log rows. Flag any missing reproduction step or weak evidence. Don't change the log or my code.",
    },
  ],
  2: [
    {
      id: "examples", view: "directory", label: "Agree on specialty search examples, including no matches.",
      tryIt: "Read ISSUE-03. Discuss whether cardio should match Cardiology. Write Given / When / Then examples for Virginia with matches, no matches and a cleared filter.",
      doneWhen: "Each example states the selected state, search term, expected practices and total. The instructor agrees on partial matches and blank input.",
      prompt: "Read ISSUE-03. Separate the promises from the open questions, then help me make one example measurable. Don't implement it.",
    },
    {
      id: "lookup", view: "directory", label: "Write a test for the state lookup in my track.",
      tryIt: "Use Maryland. Java: call the real ProviderService.searchByState with a mocked ProviderRepository. Python: call providers.find_by_state directly using the lab data.",
      doneWhen: "The test passes before you add the filter. It checks a nonempty result and the expected practices, not just that the call succeeded.",
      prompt: "Look at my state lookup test. Which part is real, which part is a stand-in, and could this test pass with an empty result? Review only.",
    },
    {
      id: "red", label: "See the new feature test fail for the right reason.",
      tryIt: "Send state and specialty to GET /providers. Java: use MockMvc in ProviderControllerTest. Python: use the client fixture in test_main.py. Run just the new test first.",
      doneWhen: "The request reaches the route and a result assertion fails because the filter is missing. An import, fixture or startup error doesn't count.",
      prompt: "Read this test failure. Compare the expected and actual responses and tell me whether I reached the behavior under test. Don't fix it.",
    },
    {
      id: "green", view: "directory", label: "Build the specialty filter and pass the suite.",
      tryIt: "Make the smallest change that passes the failing example. Keep the state selected. Try clearing the term, a specialty with no matches and a result spanning two pages.",
      doneWhen: "The original assertion passes unchanged. Totals and page contents match the agreed examples, and the full suite still passes.",
      prompt: "Review my specialty search against the agreed examples. Suggest one case that would catch an incorrect total on page 2. Don't edit files.",
    },
    {
      id: "coverage", label: "Find and explain a gap in test coverage.",
      tryIt: "Follow the coverage table in the Day 2 handout. Open the JaCoCo or pytest-cov HTML report and inspect a branch in the search or report code.",
      doneWhen: "You can name a user action that exercises the branch and an assertion that would detect a wrong result. A coverage percentage alone isn't evidence.",
      prompt: "Help me connect this uncovered branch to a user action. What observable result would make a useful assertion? Give me a hint, not a test.",
    },
    {
      id: "plan", view: "report", label: "Save a baseline report and plan the refactor.",
      tryIt: "Request the full Virginia License report as of April 3, 2026. Save the successful response outside your repo. In Plan mode, ask for small changes with a check after each.",
      doneWhen: "You have a repeatable request, the original dates, total, ordered records and standings, and a plan you can explain. Don't use an error response as the baseline.",
      prompt: "Read the report builder and its callers in my track. Propose a short refactor plan with one risk and verification step per change. Don't edit anything.",
    },
    {
      id: "refactor", view: "report", label: "Refactor in small steps and compare the reports.",
      tryIt: "Apply one planned change. Restart the app, repeat the exact baseline request and compare the two responses. Stop at the first unexpected difference.",
      doneWhen: "The report still has the same dates, descriptions, order and standings. A partial final page also matches, and your tests pass.",
      prompt: "Compare my before and after reports. Point out the first difference that would matter to a user and suggest one check. Don't modify the files.",
    },
  ],
  3: [
    {
      id: "review", label: "Use Reviewer and explain which suggestions I accept.",
      tryIt: "Choose Reviewer in VS Code Chat. Select a small change or the provider search in your track. Ask for a read-only review and compare each comment with the code.",
      doneWhen: "You marked each comment accept, ask or dismiss and can explain your decision using evidence and user impact.",
      prompt: "Review only my selection. For each comment, give a location, evidence and impact. Distinguish assumptions from facts. Don't edit or run commands.",
    },
    {
      id: "safety", view: "directory", label: "Review data handling without sharing secrets.",
      tryIt: "Use fictional inputs only. Compare V with VA and note what the user sees. Review which information belongs in a test, a log or a prompt. Never paste a secret.",
      doneWhen: "You can describe the input rules and how to report a concern by file and line without quoting sensitive values.",
      prompt: "Help me write a safe review note about data handling. Use only fictional examples, omit sensitive values and make no edits.",
    },
    {
      id: "customize", label: "Try a Copilot customization and compare responses.",
      tryIt: "Choose one instruction, agent or skill. Save a response to a short request, change one instruction in your own copy, then repeat the request in a fresh chat.",
      doneWhen: "You compared the two responses using the same task and can explain whether your change helped. Keep this experiment separate from your export.",
      prompt: "Compare these two responses to the same lab request. Which differences are observable, and what would I need to repeat before drawing a conclusion?",
    },
    {
      id: "csv-plan", view: "directory", label: "Agree on the CSV columns, filters and row count.",
      tryIt: "Read ISSUE-05. Choose columns and their order, which filters apply and what to do with no matches. Discuss Maryland with 11 matches and 5 visible rows.",
      doneWhen: "Your plan states whether to export the page or all matches. It lists the expected practices and data row count separately from the header.",
      prompt: "Ask me the unresolved questions in ISSUE-05 one at a time. Turn my decisions into examples without choosing the answers for me.",
    },
    {
      id: "branch", label: "Prepare my fork and export branch or choose a local draft.",
      tryIt: "Follow the Day 3 handout before coding. Check that origin is your fork, note the starting branch and create csv-export. With a ZIP or no fork, use a local draft instead.",
      doneWhen: "You know the base and compare branches for your own fork, or have a draft ready for the change summary and test evidence.",
      prompt: "Explain base versus compare for a pull request in my own fork. Describe what to check before publishing, without running commands or making changes.",
    },
    {
      id: "export", view: "directory", label: "Write a failing test, build the export and inspect the CSV.",
      tryIt: "Test your agreed Maryland example before adding the feature. Build one behavior at a time. Inspect the file as text and in a spreadsheet using only fictional data.",
      doneWhen: "The test goes from failing to passing. Check names containing commas or quotes, a missing specialty and an empty result against your plan.",
      prompt: "Suggest a small set of fictional CSV rows that would reveal formatting mistakes. Tell me what to look for after opening the file. Don't write the implementation.",
    },
    {
      id: "share", label: "Rerun tests, review changes and share a PR or local draft.",
      tryIt: "Run your track suite and any affected web tests. Ask Reviewer to check the diff. On GitHub, check Files changed and make sure the base repository is your own fork.",
      doneWhen: "Your pull request or local draft explains the change, test commands and results, and anything not verified. It contains no unrelated changes or private data.",
      prompt: "Review my draft against the export criteria. Flag missing evidence and unclear descriptions. Don't publish anything or include sensitive values.",
    },
  ],
};

export const checklistDays = days.map(({ number, title, handout }) => ({
  number, title, handout, tasks: tasksByDay[number],
}));
const tasksById = new Map(checklistDays.flatMap(day => day.tasks.map(task => [task.id, task])));

export function taskForView(view, id) {
  const task = tasksById.get(id);
  if (task?.view && (view === "checklist" || view === task.view)) return task;
}

export function readProgress(text) {
  const ids = JSON.parse(text ?? "[]");
  if (!Array.isArray(ids) || !ids.every(id => typeof id === "string")) {
    throw new TypeError("Checklist progress must be a list of task IDs.");
  }
  return new Set(ids.filter(id => tasksById.has(id)));
}

export function progressFor(checked, startDay = 1) {
  if (!checklistDays.some(day => day.number === startDay)) {
    throw new RangeError("Unknown lab starting day.");
  }
  const groups = checklistDays.map(({ number, title, tasks }) => {
    const included = number < startDay;
    return {
      number, title, included, total: tasks.length,
      done: included ? tasks : tasks.filter(task => checked.has(task.id)),
      next: included ? undefined : tasks.find(task => !checked.has(task.id)),
    };
  });
  const provided = groups.reduce((sum, day) => sum + (day.included ? day.total : 0), 0);
  const count = groups.reduce((sum, day) => sum + day.done.length, 0);
  const total = tasksById.size;
  const nextDay = groups.find(day => day.next);
  const next = nextDay && { ...nextDay.next, day: nextDay.number };
  return { groups, startDay, provided, count, total, percent: Math.round(count * 100 / total), next };
}

export function progressSummary(progress, track) {
  const { groups, startDay, provided, count, total, percent, next } = progress;
  return [
    `Provider Directory lab | ${track} | Day ${startDay} start`,
    `${count} of ${total} tasks complete (${percent}%)`,
    `${provided} included at the start, ${count - provided} marked by me`,
    ...groups.flatMap(day => [
      `\nDay ${day.number}: ${day.title} (${day.done.length}/${day.total})${day.included ? " - included" : ""}`,
      ...day.done.map(task => `- ${task.label}`),
    ]),
    next ? `\nNext: Day ${next.day} - ${next.label}` : "\nAll three days complete!",
  ].join("\n");
}
