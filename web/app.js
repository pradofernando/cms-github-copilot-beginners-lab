import "./home.js";
import "./calendar.js";
import { showTaskContext } from "./checklist.js";
import { endpoint, isLabView, requestAdvice, resultsFor, routeFor, stateQuery } from "./directory.mjs";
import { $, displayLayout, message, setLoading, setupSizePicker, showScope, showSummary } from "./views.js";
import { saved, showProviders, stepProfile, toggleSaved } from "./profiles.js";
import { setupGuide } from "./guide.js";

const scope = { view: "directory", state: "", specialty: "", page: 1, asOf: $("#as-of").value, standing: "" };
const guide = setupGuide(() => {
  const date = $("#as-of");
  scope.asOf = date.value = date.defaultValue;
  return search("MD");
});
scope.pageSize = setupSizePicker(size => {
  scope.pageSize = size;
  scope.page = 1;
  load();
});
let layout = "grid", pages = 0;
let data, request;

function render() {
  const result = resultsFor(scope, data, saved);
  pages = result.pages;
  scope.page = result.page;
  showSummary(scope, result, data);
  showProviders(result.items, data.asOf);
  if (result.items.length) message("");
  else if (scope.view === "directory" && scope.specialty.trim()) {
    message("No providers match this specialty.", "Clear specialty", () => {
      search(scope.state, "");
      $("#specialty").focus();
    });
  } else if (scope.standing) {
    message("No licenses in this group.", "Show all licenses", () => filter(""));
  } else if (scope.state) {
    message("No providers found for this state.", "Show all states", () => search(""));
  } else if (scope.view === "saved") {
    message("Bookmark a provider to start your shortlist.", "Browse directory", () => location.hash = "directory");
  } else message("No providers found.");
  guide.refresh();
}

async function load() {
  request?.abort();
  showScope(scope);
  if (isLabView(scope.view)) {
    pages = 0;
    return;
  }
  request = new AbortController();
  const { signal } = request;
  const url = endpoint(scope);
  let response;
  displayLayout(scope.view, layout);
  setLoading(true);
  try {
    response = await fetch(url, { signal });
    if (!response.ok) {
      const json = response.headers.get("content-type")?.includes("application/json");
      const detail = json && (await response.json()).detail;
      throw new Error(detail || `Request failed (${response.status})`);
    }
    const body = await response.json();
    if (signal.aborted) return;
    data = body;
    render();
  } catch (error) {
    if (signal.aborted) return;
    console.error("Directory request failed", error);
    pages = 0;
    $("#standings").hidden = $("#stepper").hidden = true;
    $("#total").textContent = $("#period").textContent = "";
    $("#heading").textContent = "Unable to load results";
    $("#pages").replaceChildren();
    showProviders([]);
    message(error.message, "Try again", load, requestAdvice(scope.view, response?.status));
    $("#filter-help").hidden = scope.view !== "report" || !response;
    guide.refresh();
  } finally {
    if (!signal.aborted) setLoading(false);
  }
}

function search(value, specialty = scope.specialty) {
  scope.state = stateQuery(value);
  scope.specialty = specialty;
  scope.page = 1;
  scope.standing = "";
  return load();
}

function navigate() {
  const { view, state, task } = routeFor(location.hash);
  $("dialog[open]")?.close();
  scope.view = view;
  guide.reset(view);
  search(state, "");
  window.scrollTo(0, 0);
  showTaskContext(view, task);
}

async function changePage(page) {
  if (page < 1 || page > pages || page === scope.page) return;
  scope.page = page;
  if (scope.view === "directory") await load();
  else render();
  $("#results").focus({ preventScroll: true });
  if ($("#results").getBoundingClientRect().top < 0) $("#results").scrollIntoView();
}

function step(delta) {
  if ($("#profile").open) stepProfile(delta);
  else changePage(scope.page + delta);
}
function filter(status) {
  scope.page = 1;
  scope.standing = status;
  render();
  $(`#standings [data-status="${status}"]`).focus({ preventScroll: true });
}

$("#search").onsubmit = event => { event.preventDefault(); search($("#query").value); };
$("#specialty").oninput = event => search(scope.state, event.target.value);
$("#query").onsearch = () => { if (!$("#query").value && scope.state) search(""); };
$("#as-of").onchange = () => {
  if (!$("#as-of").reportValidity()) return;
  scope.asOf = $("#as-of").value;
  scope.page = 1;
  load();
};
$("#help").onclick = () => $("#guide").showModal();

document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const { state, layout: choice, step: delta, status } = button.dataset;
  if (state !== undefined) search(state);
  if (choice) {
    layout = choice;
    displayLayout(scope.view, layout);
  }
  if (delta) step(Number(delta));
  if (status !== undefined) filter(status);
  if (button.closest("#pages")) changePage(Number(button.textContent));
  if (button.matches(".save")) {
    if (scope.view === "saved") $("#profile").close();
    toggleSaved(button);
    if (scope.view === "saved") render();
  }
});

document.addEventListener("keydown", event => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const dialog = $("dialog[open]");
  if (event.key === "Escape" && dialog) {
    event.preventDefault();
    dialog.close();
    return;
  }
  if (dialog && dialog !== $("#profile")) return;
  if (event.key === "Escape" && guide.hide()) {
    event.preventDefault();
    return;
  }
  if (event.target.matches("input, select")) {
    if (event.key === "Escape") event.target.blur();
    return;
  }
  if (event.key === "ArrowRight") step(1);
  if (event.key === "ArrowLeft") step(-1);
  if ($("#profile").open) {
    if (!event.repeat && event.key.toLowerCase() === "s") $("#profile .save").click();
  } else if (!event.repeat && event.key.toLowerCase() === "g") {
    guide.toggle();
  } else if (!event.repeat && event.key.toLowerCase() === "d") {
    $("#theme").click();
  } else if (event.key === "?") $("#help").click();
  else if (event.key === "/" && !$("#search").hidden && !isLabView(scope.view)) {
    event.preventDefault();
    $("#query").select();
  }
});
window.onhashchange = navigate;
navigate();
