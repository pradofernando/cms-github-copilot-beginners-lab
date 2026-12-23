export function trackLabel(port) {
  if (port === "8080" || port === 8080) return "Java track";
  if (port === "8000" || port === 8000) return "Python track";
  return "your track";
}

export const days = [
  {
    number: 1,
    title: "Understand and debug",
    handout: "labs/day1-bug-hunt.md",
    today: [
      { time: "10:30", label: "Debugging with Copilot" },
      { time: "10:55-11:40", label: "Lab 1: Bug hunt" },
    ],
    setupMessage: "Set me up for Day 1.",
    hints: [
      {
        heading: "Symptom 1 · Expired too early",
        nudge: "Find a license whose expiration date matches the report date.",
        more: "License report for PA as of April 3, 2026.",
      },
      {
        heading: "Symptom 2 · Search finds nothing",
        nudge: "Try the same state typed a different way.",
        more: "Type the state code in lowercase.",
      },
      {
        heading: "Symptom 3 · Report won't load",
        nudge: "Compare the report for different states.",
        more: "The report opens on All states. Compare it with MD.",
      },
      {
        heading: "Symptom 4 · Missing providers",
        nudge: "Count every provider across all pages and compare with the total.",
        more: "Maryland at 10 per page.",
      },
    ],
    sharedPrompt: "In the License report or Directory, I saw ___ when I ___. I expected ___. Which files decide this? Explain the path. Don't fix anything.",
  },
  {
    number: 2,
    title: "Test and change",
    handout: "labs/day2-tests-and-refactor.md",
    today: [
      { time: "9:23", label: "Coverage try-it" },
      { time: "9:45-10:20", label: "Lab 2: Build a feature test-first" },
      { time: "11:15-11:45", label: "Lab 3: Modernize the report with a plan" },
    ],
    setupMessage: "Set me up for Day 2.",
    hints: [
      {
        heading: "Lab 2 · Agree on behavior",
        nudge: "Write one example that has matches and one that has none.",
        more: 'Browse Virginia: Cardiology should give 2 providers, Ophthalmology 0 with a "no matches" message, and clearing the filter should show all 15.',
      },
      {
        heading: "Lab 2 · Red first",
        nudge: "Run your new test before writing any feature code.",
        more: "It should fail because the filter doesn't exist yet. Java: test ProviderService.searchByState with a mocked ProviderRepository. Python: test providers.find_by_state. If it fails on imports or setup, fix the test first.",
      },
      {
        heading: "Lab 2 · Green, then tidy",
        nudge: "Make the smallest change that passes, then run the whole suite.",
        more: "Filter by specialty in code. Leave the search SQL alone; it comes back on Day 3.",
      },
      {
        heading: "Lab 3 · Save a baseline",
        nudge: "Save the License report before you change anything.",
        more: "Virginia as of April 3, 2026. After each step, compare with: git diff --no-index baseline.txt after.txt",
      },
      {
        heading: "Lab 3 · Step went sideways",
        nudge: "Undo one step without losing the earlier ones.",
        more: "In order: Keep or Undo, edit your request, Restore Checkpoint, Discard in Source Control.",
      },
    ],
    sharedPrompt: "I'm on Lab ___, step ___. I expected ___ but got ___. Give me a hint, not the code.",
  },
  {
    number: 3,
    title: "Review and extend",
    handout: "labs/day3-review-and-extend.md",
    today: [
      { time: "9:10", label: "Review with Copilot" },
      { time: "9:30", label: "Secure coding" },
      { time: "10:35-11:25", label: "Final lab: CSV export" },
    ],
    setupMessage: "Set me up for Day 3.",
    hints: [
      {
        heading: "Review · Triage",
        nudge: "Sort every review comment into accept, ask or dismiss.",
        more: "Right-click a selection and choose Review, or use Code Review on uncommitted changes in Source Control.",
      },
      {
        heading: "Secure coding · Search input",
        nudge: "What happens if the state box contains just one letter?",
        more: "In the Directory, compare the validation message for V with the results for Virginia.",
      },
      {
        heading: "Secure coding · Secrets",
        nudge: "Find a password that shouldn't be in the code.",
        more: "Ask Copilot for the file and line only, never the value.",
      },
      {
        heading: "Final lab · Tricky rows",
        nudge: "Find a provider name that would break a comma-separated file.",
        more: 'Harbor, Lee & Patel Family Practice; Little "Lantern" Care; Yarrow Moon (no specialty).',
      },
      {
        heading: "Final lab · Pull request",
        nudge: "Make sure the pull request goes to your fork.",
        more: "On a fork, GitHub targets the original repo by default. Change the base repository to your own fork.",
      },
    ],
    sharedPrompt: "Review only ___. For each finding, give the evidence and the impact. Don't show secret values. Don't edit anything.",
  },
];
