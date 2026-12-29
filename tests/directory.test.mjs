import assert from "node:assert/strict";
import test from "node:test";
import {
  dateLabel, endpoint, localDay, pageLinks, readSaved, readSize, resultsFor, routeFor, stateQuery,
} from "../web/directory.mjs";
import { days, trackLabel } from "../web/setup.mjs";

for (const [port, expected] of [
  ["8080", "Java track"], [8080, "Java track"],
  ["8000", "Python track"], [8000, "Python track"],
  ["", "your track"], ["5173", "your track"], [undefined, "your track"],
]) {
  test(`setup labels port ${JSON.stringify(port)} as ${expected}`, () => {
    assert.equal(trackLabel(port), expected);
  });
}

test("each of the three days has a setup message for that day", () => {
  assert.deepEqual(days.map(day => day.number), [1, 2, 3]);
  for (const day of days) assert.equal(day.setupMessage, `Set me up for Day ${day.number}.`);
});

test("Day 1 hints follow the four symptoms in the bug hunt handout", () => {
  assert.deepEqual(days[0].hints.map(hint => hint.heading), [
    "Symptom 1 · Expired too early",
    "Symptom 2 · Search finds nothing",
    "Symptom 3 · Report won't load",
    "Symptom 4 · Missing providers",
  ]);
});

test("a first visit and the Home link open the same lab overview", () => {
  assert.equal(routeFor("").view, "home");
  assert.deepEqual(routeFor("#home"), routeFor(""));
});

test("the guided search selects Maryland without narrowing a later directory visit", () => {
  const tour = routeFor("#directory?state=MD");
  assert.equal(endpoint({ ...tour, page: 1 }), "/providers?state=MD&page=1");
  assert.deepEqual(routeFor("#directory"), { view: "directory", state: "" });
});

test("existing report and saved links do not inherit the tour search", () => {
  assert.deepEqual(routeFor("#report"), { view: "report", state: "" });
  assert.deepEqual(routeFor("#saved"), { view: "saved", state: "" });
});

for (const [text, code] of [
  ["Maryland", "MD"], ["Virginia", "VA"], ["District of Columbia", "DC"],
  ["Pennsylvania", "PA"], ["MD", "MD"], ["", ""],
]) {
  test(`search accepts ${text || "an empty field"}`, () => {
    assert.equal(stateQuery(text), code);
  });
}

test("a directory request omits report-only settings", () => {
  const query = { view: "directory", state: "MD", page: 1, asOf: "2026-01-01" };
  assert.equal(endpoint(query), "/providers?state=MD&page=1");
});

test("every directory page keeps the selected state and trimmed specialty", () => {
  for (const page of [1, 2]) {
    const query = { view: "directory", state: "PA", specialty: " cardio ", page, pageSize: 2 };
    const url = new URL(endpoint(query), "http://localhost");
    assert.deepEqual(Object.fromEntries(url.searchParams), {
      state: "PA", specialty: "cardio", page: String(page), pageSize: "2",
    });
  }
});

test("clearing the specialty removes only that parameter, even for All", () => {
  const query = { view: "directory", state: "VA", page: 1, pageSize: "all" };
  const url = new URL(endpoint({ ...query, specialty: "Heart & Lung" }), "http://localhost");
  assert.equal(url.searchParams.get("specialty"), "Heart & Lung");
  url.searchParams.delete("specialty");
  assert.equal(endpoint({ ...query, specialty: "   " }), url.pathname + url.search);
});

test("the Directory specialty never narrows the report or Saved requests", () => {
  const query = { state: "VA", specialty: "cardio", asOf: "2026-04-03", page: 2 };
  assert.equal(endpoint({ ...query, view: "report" }), "/providers/report?state=VA&asOf=2026-04-03");
  assert.equal(endpoint({ ...query, view: "saved" }), "/providers?state=VA&pageSize=all");
});

test("a report requests all records in the selected region on the chosen date", () => {
  const query = { view: "report", state: "DC", page: 1, asOf: "2026-04-12" };
  assert.equal(endpoint(query), "/providers/report?state=DC&asOf=2026-04-12");
});

test("state text stays in a single query parameter", () => {
  const url = new URL(endpoint({ view: "directory", state: "A&B", page: 1 }), "http://localhost");
  assert.deepEqual([...url.searchParams], [["state", "A&B"], ["page", "1"]]);
});

const data = {
  total: 3,
  items: [
    { provider: { id: 2, name: "Bluefin Health", status: "ACTIVE" }, standing: "ACTIVE" },
    { provider: { id: 3, name: "Cloudberry Care", status: "ACTIVE" }, standing: "EXPIRING_SOON" },
    { provider: { id: 5, name: "Everfern Clinic", status: "ACTIVE" }, standing: "ACTIVE" },
  ],
};
const directory = { items: data.items.map(row => row.provider) };

test("the report filter retains counts for the other standing groups", () => {
  const result = resultsFor({ view: "report", standing: "ACTIVE" }, data);
  assert.deepEqual(result.items.map(row => row.id), [2, 5]);
  assert.equal(result.total, 2);
  assert.deepEqual(result.counts, { "": 3, ACTIVE: 2, EXPIRING_SOON: 1 });
});

test("report standing does not overwrite the license status on file", () => {
  const result = resultsFor({ view: "report", standing: "EXPIRING_SOON" }, data);
  assert.equal(result.items[0].standing, "EXPIRING_SOON");
  assert.equal(result.items[0].status, "ACTIVE");
  assert.equal(data.items[1].provider.standing, undefined);
});

test("a group with no matches can be cleared to show the full report", () => {
  const empty = resultsFor({ view: "report", standing: "SUSPENDED" }, data);
  assert.deepEqual(empty.items, []);
  assert.equal(resultsFor({ view: "report", standing: "" }, data).total, 3);
});

test("the shortlist uses only saved IDs present in the current results", () => {
  const result = resultsFor({ view: "saved" }, directory, new Set([5, 20, 2]));
  assert.deepEqual(result.items.map(row => row.name), ["Bluefin Health", "Everfern Clinic"]);
  assert.equal(result.total, 2);
});

test("page size is sent to the directory, not the full report used to compute counts", () => {
  const scope = { state: "MD", page: 1, pageSize: 7, asOf: "2026-05-01" };
  assert.equal(endpoint({ ...scope, view: "directory" }), "/providers?state=MD&page=1&pageSize=7");
  assert.equal(endpoint({ ...scope, view: "report" }), "/providers/report?state=MD&asOf=2026-05-01");
});

test("the report filters before limiting the number of visible providers", () => {
  const scope = { view: "report", page: 1, pageSize: 1, standing: "EXPIRING_SOON" };
  const result = resultsFor(scope, data);
  assert.deepEqual(result.items.map(row => row.name), ["Cloudberry Care"]);
  assert.equal(result.counts.ACTIVE, 2);
});

test("removing a bookmark keeps the shortlist on a page with results", () => {
  const scope = { view: "saved", page: 2, pageSize: 2 };
  const result = resultsFor(scope, directory, new Set([2, 5]));
  assert.equal(result.page, 1);
  assert.deepEqual(result.items.map(row => row.id), [2, 5]);
});

test("All includes every matching saved provider", () => {
  const scope = { view: "saved", page: 1, pageSize: "all" };
  assert.equal(resultsFor(scope, directory, new Set([2, 3, 5])).items.length, 3);
});

test("large page menus keep the current page and both ends reachable", () => {
  assert.deepEqual(pageLinks(12, 43), [1, "...", 11, 12, 13, "...", 43]);
  assert.deepEqual(pageLinks(1, 5), [1, 2, 3, 4, 5]);
});

test("presets, custom sizes and All survive a reload", () => {
  assert.equal(readSize(null), 10);
  assert.equal(readSize("7"), 7);
  assert.equal(readSize("all"), "all");
});

for (const value of ["0", "-1", "1.5", "many", "2147483648"]) {
  test(`invalid page size ${value} is not used`, () => {
    assert.throws(() => readSize(value), RangeError);
  });
}

test("a new browser profile starts with an empty shortlist", () => {
  const result = resultsFor({ view: "saved" }, directory, readSaved(null));
  assert.deepEqual(result.items, []);
});

test("restored bookmarks are unique", () => {
  assert.deepEqual([...readSaved("[2,5,2]")], [2, 5]);
});

for (const invalid of ["[", "{}", '["2"]', "[1.5]", "[0]"]) {
  test(`rejects invalid saved data: ${invalid}`, () => {
    assert.throws(() => readSaved(invalid), invalid === "[" ? SyntaxError : TypeError);
  });
}

test("calendar labels do not shift an ISO date into the previous day", () => {
  assert.equal(dateLabel("2028-02-29"), "Feb 29, 2028");
});

test("Today uses the local date near midnight", () => {
  assert.equal(localDay(new Date(2026, 11, 31, 23, 59)), "2026-12-31");
  assert.equal(localDay(new Date(2027, 0, 1, 0, 1)), "2027-01-01");
});
