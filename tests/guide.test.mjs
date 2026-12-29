import assert from "node:assert/strict";
import test from "node:test";
import { guideSteps } from "../web/guide-steps.mjs";

test("a report that failed to load offers the Maryland example before any standing controls", () => {
  const failed = guideSteps("report", { hasStandings: false, hasRows: false });
  assert.ok(failed[0].example);
  assert.ok(failed.every(step => !step.target.startsWith("#standings") && !step.target.startsWith("#cards")));

  const ready = guideSteps("report", { hasStandings: true, hasRows: true });
  assert.match(ready[1].target, /EXPIRING_SOON/);
  assert.ok(ready.some(step => step.target === "#cards .open"));
});

test("an empty standing group points to All licenses instead of a missing provider", () => {
  const steps = guideSteps("report", { hasStandings: true, hasRows: false });
  assert.ok(steps.some(step => step.target === '#standings [data-status=""]'));
  assert.ok(steps.every(step => !step.target.startsWith("#cards")));
});

test("Directory points to License report even when the search has no results", () => {
  for (const hasRows of [false, true]) {
    const steps = guideSteps("directory", { hasRows });
    assert.ok(steps.some(step => step.target === 'nav a[href="#report"]'));
    assert.equal(steps.some(step => step.target === "#cards .save"), hasRows);
  }
});

test("Saved distinguishes no bookmarks from bookmarks hidden by a state filter", () => {
  const empty = guideSteps("saved", { hasBookmarks: false, hasRows: false });
  const filtered = guideSteps("saved", { hasBookmarks: true, hasRows: false });
  const visible = guideSteps("saved", { hasBookmarks: true, hasRows: true });
  assert.equal(empty[0].target, 'nav a[href="#directory"]');
  assert.equal(filtered.at(-1).target, '.states [data-state=""]');
  assert.equal(visible.at(-1).target, "#cards .save");
});
