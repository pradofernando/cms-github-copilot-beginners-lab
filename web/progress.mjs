import { days } from "./setup.mjs";

const tasksByDay = {
  1: [
    { id: "baseline", label: "Start my track and record the initial test results." },
    { id: "trace", label: "Trace a state search with Copilot." },
    { id: "expiry", label: "Fix and retest the early expiration symptom." },
    { id: "state", label: "Fix and retest the empty state search." },
    { id: "report", label: "Fix and retest the report that won't load." },
    { id: "paging", label: "Fix and retest the missing providers across pages." },
    { id: "log", label: "Complete all four lab log entries and rerun the tests." },
  ],
  2: [
    { id: "examples", label: "Agree on specialty search examples, including no matches." },
    { id: "lookup", label: "Write a test for the state lookup in my track." },
    { id: "red", label: "See the new feature test fail for the right reason." },
    { id: "green", label: "Build the specialty filter and pass the suite." },
    { id: "coverage", label: "Find and explain a gap in test coverage." },
    { id: "plan", label: "Save a baseline report and plan the refactor." },
    { id: "refactor", label: "Refactor in small steps and compare the reports." },
  ],
  3: [
    { id: "review", label: "Use Reviewer and explain which suggestions I accept." },
    { id: "safety", label: "Review data handling without sharing secrets." },
    { id: "customize", label: "Try a Copilot customization and compare responses." },
    { id: "csv-plan", label: "Agree on the CSV columns, filters and row count." },
    { id: "branch", label: "Prepare my fork and export branch or choose a local draft." },
    { id: "export", label: "Write a failing test, build the export and inspect the CSV." },
    { id: "share", label: "Rerun tests, review changes and share a PR or local draft." },
  ],
};

export const checklistDays = days.map(({ number, title, handout }) => ({
  number, title, handout, tasks: tasksByDay[number],
}));
const taskIds = new Set(checklistDays.flatMap(day => day.tasks.map(task => task.id)));

export function readProgress(text) {
  const ids = JSON.parse(text ?? "[]");
  if (!Array.isArray(ids) || !ids.every(id => typeof id === "string")) {
    throw new TypeError("Checklist progress must be a list of task IDs.");
  }
  return new Set(ids.filter(id => taskIds.has(id)));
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
  const total = taskIds.size;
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
