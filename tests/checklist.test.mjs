import assert from "node:assert/strict";
import test from "node:test";
import { endpoint, isLabView, routeFor } from "../web/directory.mjs";
import { checklistDays, progressFor, progressSummary, readProgress, taskForView } from "../web/progress.mjs";

const tasks = checklistDays.flatMap(day => day.tasks);

test("the checklist opens directly without inheriting a provider search", () => {
  const route = routeFor("#checklist?state=MD");
  assert.deepEqual(route, { view: "checklist", state: "" });
  assert.ok(isLabView(route.view));
});

test("a checklist visit remembers the exact task without adding it to the provider request", () => {
  for (const [view, id] of [["directory", "trace"], ["report", "expiry"], ["report", "plan"]]) {
    const route = routeFor(`#${view}?task=${id}`);
    const task = taskForView(route.view, route.task);
    assert.equal(task.id, id);
    const url = endpoint({ ...route, page: 1, asOf: "2026-03-15" });
    assert.ok(!url.includes("task="));
    const back = routeFor(`#checklist?task=${task.id}`);
    assert.equal(taskForView(back.view, back.task), task);
  }
});

test("plain navigation and unrelated or unknown task IDs never offer a stale return link", () => {
  assert.equal(taskForView("report", routeFor("#report").task), undefined);
  assert.equal(taskForView("report", "paging"), undefined);
  assert.equal(taskForView("saved", "state"), undefined);
  assert.equal(taskForView("checklist", "unknown"), undefined);
  assert.equal(taskForView("directory", "share"), undefined);
});

test("a new participant starts with no credit and the first Day 1 task", () => {
  const progress = progressFor(readProgress(null));
  assert.equal(progress.total, tasks.length);
  assert.equal(progress.percent, 0);
  assert.deepEqual(progress.groups.map(group => group.done.length), [0, 0, 0]);
  assert.equal(progress.next.id, tasks[0].id);
});

for (const [day, counts, percent] of [[2, [7, 0, 0], 33], [3, [7, 7, 0], 67]]) {
  test(`the Day ${day} checkpoint starts and resets with only earlier days complete`, () => {
    const checked = readProgress(null);
    const start = progressFor(checked, day);
    assert.deepEqual(start.groups.map(group => group.done.length), counts);
    assert.equal(start.percent, percent);
    assert.equal(start.count, start.provided);
    assert.equal(start.next.day, day);
    assert.equal(start.next.id, checklistDays[day - 1].tasks[0].id);

    checked.add(start.next.id);
    assert.equal(progressFor(checked, day).count, start.count + 1);
    checked.clear();
    assert.deepEqual(progressFor(checked, day), start);
  });
}

test("the summary distinguishes supplied work from participant marks without double counting", () => {
  const checked = readProgress('["baseline","refactor","review"]');
  const progress = progressFor(checked, 3);
  assert.equal(progress.count, 15);
  assert.equal(progress.next.id, "safety");
  const text = progressSummary(progress, "Python track");
  assert.match(text, /14 included at the start, 1 marked by me/);
  assert.match(text, /Day 1: .* - included/);
  assert.match(text, /Day 2: .* - included/);
  assert.doesNotMatch(text, /Day 3: .* - included/);
});

test("an unknown starting point cannot grant credit for the whole lab", () => {
  assert.throws(() => progressFor(new Set(), 4), RangeError);
});

test("reloading counts each current task once, even when days were completed out of order", () => {
  const done = readProgress('["review","trace","trace","retired-task"]');
  const progress = progressFor(done);
  assert.equal(progress.count, 2);
  assert.equal(progress.percent, Math.round(200 / tasks.length));
  assert.deepEqual(progress.groups.map(group => group.done.length), [1, 0, 1]);
  assert.equal(progress.next.id, "baseline");
  assert.deepEqual(readProgress(JSON.stringify([...done])), done);
});

test("unchecking a task after finishing restores it as the next step", () => {
  const done = new Set(tasks.map(task => task.id));
  const complete = progressFor(done);
  assert.equal(complete.percent, 100);
  assert.equal(complete.next, undefined);
  done.delete("coverage");
  const reopened = progressFor(done);
  assert.equal(reopened.count, tasks.length - 1);
  assert.equal(reopened.next.day, 2);
  assert.equal(reopened.next.id, "coverage");
});

test("the share preview uses only course labels, completed work and the first remaining task", () => {
  const progress = progressFor(readProgress('["baseline","not-a-course-task"]'));
  const text = progressSummary(progress, "Java track");
  assert.match(text, /Java track/);
  assert.ok(text.includes(tasks[0].label));
  assert.ok(text.includes(`Next: Day 1 - ${tasks[1].label}`));
  assert.ok(!text.includes(tasks[2].label));
  assert.ok(!text.includes("not-a-course-task"));
});

test("every task has guidance, but sharing a completed checklist sends only the short labels", () => {
  const progress = progressFor(new Set(tasks.map(task => task.id)), 3);
  const summary = progressSummary(progress, "Python track");
  for (const task of tasks) {
    assert.ok(summary.includes(task.label));
    for (const detail of [task.tryIt, task.doneWhen, task.prompt]) {
      assert.ok(detail?.trim(), `Missing guidance for ${task.id}`);
      assert.ok(!summary.includes(detail), `Unexpected detail in summary for ${task.id}`);
    }
  }
});

test("malformed storage cannot silently award credit", () => {
  assert.throws(() => readProgress("["), SyntaxError);
  assert.throws(() => readProgress('{"baseline":true}'), TypeError);
  assert.throws(() => readProgress('["trace",42]'), TypeError);
});
