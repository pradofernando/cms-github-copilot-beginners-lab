import { dateLabel, isLabView, labels, pageLinks, readSize, states } from "./directory.mjs";

export const $ = selector => document.querySelector(selector);
export const all = selector => document.querySelectorAll(selector);
export const startDay = Number(document.documentElement.dataset.startDay);
export const startKey = `${document.documentElement.dataset.lab}.start${startDay}`;
const labName = $(".brand span").textContent;

const sections = {
  home: ["Home"],
  checklist: ["Checklist"],
  directory: ["Provider Directory", "Explore providers and license details by state."],
  saved: ["Saved providers", "Your shortlist, saved in this browser."],
  report: ["License report", "Check license standings and see what expires in the next 30 days."],
};

export function showScope({ view, state, specialty }) {
  for (const link of all("nav a")) {
    if (link.hash === `#${view}`) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  $("#home").hidden = view !== "home";
  $("#checklist").hidden = view !== "checklist";
  $(".hero").hidden = $("#results").hidden = isLabView(view);
  $("#specialty-filter").hidden = view !== "directory";
  const [title, subtitle] = sections[view];
  document.title = `${title} | ${labName}`;
  if (isLabView(view)) return;
  $("#title").textContent = title;
  $("#subtitle").textContent = subtitle;
  $("#search").hidden = view === "report";
  $("#calendar").hidden = view !== "report";
  $("#query").value = state;
  $("#specialty").value = specialty;
  for (const button of all("[data-state]")) {
    button.setAttribute("aria-pressed", button.dataset.state === state.trim().toUpperCase());
  }
}

export function setLoading(loading) {
  $("#results").setAttribute("aria-busy", String(loading));
  // Keep the specialty input focused while the user refines an in-flight search.
  for (const section of all("#results > :not(.toolbar), .paging, #layouts")) {
    section.inert = loading;
  }
}

export function displayLayout(view, layout) {
  $("#layouts").hidden = view === "report";
  $("#cards").className = view === "report" ? "list report" : layout;
  for (const button of all("[data-layout]")) {
    button.setAttribute("aria-pressed", button.dataset.layout === layout);
  }
}

function showStandings(counts, selection) {
  const buttons = [];
  for (const [status, title] of Object.entries({ "": "All licenses", ...labels })) {
    const button = document.createElement("button");
    const label = document.createElement("span");
    const number = document.createElement("strong");
    const bar = document.createElement("i");
    const count = counts[status] ?? 0;
    label.textContent = title;
    number.textContent = count;
    bar.style.setProperty("--share", counts[""] ? `${100 * count / counts[""]}%` : "0%");
    button.dataset.status = status;
    button.setAttribute("aria-pressed", selection === status);
    button.append(label, number, bar);
    buttons.push(button);
  }
  $("#standings").replaceChildren(...buttons);
}

export function showSummary({ view, state, page, standing }, result, data) {
  const report = view === "report";
  const code = state.trim().toUpperCase();
  const region = states[code] ?? code;
  $("#heading").textContent = region || (report ? "All states" : view === "saved" ? "Shortlist" : "All providers");
  $("#total").textContent = result.total;
  $("#period").textContent = report ? `30-day window through ${dateLabel(data.cutoff)}` : "";
  $("#standings").hidden = !report;
  if (report) showStandings(result.counts, standing);
  $("#stepper").hidden = result.pages < 2;
  $("#position").textContent = `Page ${page} of ${result.pages}`;
  $('#stepper [data-step="-1"]').disabled = page === 1;
  $('#stepper [data-step="1"]').disabled = page >= result.pages;
  $("#pages").replaceChildren();
  if (result.pages < 2) return;
  for (const n of pageLinks(page, result.pages)) {
    if (n === "...") {
      $("#pages").append(n);
      continue;
    }
    const button = document.createElement("button");
    button.textContent = n;
    button.className = "icon";
    button.setAttribute("aria-label", `Page ${n}`);
    if (n === page) button.setAttribute("aria-current", "page");
    $("#pages").append(button);
  }
}

export function message(text, action, handler, advice = "") {
  $("#message").hidden = !text;
  $("#filter-help").hidden = true;
  $("#request-advice").textContent = advice;
  $("#request-advice").hidden = !advice;
  $("#message p").textContent = text;
  const button = $("#message .primary");
  button.hidden = !action;
  button.textContent = action ?? "";
  button.onclick = handler ?? null;
}

export function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

export function copyRow(text, label) {
  return `<div class="copy-row">
    <code>${escapeHtml(text)}</code>
    <button type="button" class="copy" aria-label="Copy ${escapeHtml(label)}">
      <svg aria-hidden="true"><use href="icons.svg#copy"/></svg><span>Copy</span>
    </button>
  </div>`;
}

export function enableCopy(button) {
  const text = button.previousElementSibling;
  const label = button.querySelector("span");
  let reset;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(text.textContent);
    } catch (error) {
      clearTimeout(reset);
      console.error("Could not copy text", error);
      button.dataset.feedback = "manual";
      label.textContent = "Select and copy";
      window.getSelection()?.selectAllChildren(text);
      announce("Clipboard unavailable. Select and copy the text.");
      return;
    }
    clearTimeout(reset);
    button.dataset.feedback = "copied";
    label.textContent = "✓ Copied";
    announce("Copied to clipboard.");
    reset = setTimeout(() => {
      delete button.dataset.feedback;
      label.textContent = "Copy";
    }, 2000);
  };
}

export function setupSizePicker(change) {
  const key = `${document.documentElement.dataset.lab}.pageSize`;
  const select = $("#page-size");
  const field = $("#custom-size");
  let size = 10;
  try {
    size = readSize(localStorage.getItem(key));
  } catch (error) {
    console.warn("Cannot read the saved page size", error);
    announce("Saved page size unavailable. Showing 10 per page.");
  }
  function displaySize() {
    const other = $("#other");
    other.hidden = [...select.options].some(o => o !== other && o.value === String(size));
    other.textContent = other.hidden ? "" : size;
    select.value = size;
  }
  function apply(value) {
    size = readSize(value);
    displaySize();
    try {
      localStorage.setItem(key, size);
    } catch (error) {
      console.warn("Cannot store the page size", error);
      announce("Page size changed for this visit only.");
    }
    change(size);
  }
  select.onchange = () => {
    if (select.value !== "custom") return apply(select.value);
    select.value = size;
    field.value = size === "all" ? "" : size;
    $("#size-picker").showModal();
    field.select();
  };
  $("#size-picker form").onsubmit = event => {
    event.preventDefault();
    $("#size-picker").close();
    apply(field.value);
  };
  displaySize();
  return size;
}

let timer;
export function announce(text) {
  clearTimeout(timer);
  $("#toast").textContent = "";
  const target = $("#profile").open ? $("#feedback") : $("#toast");
  target.textContent = text;
  timer = setTimeout(() => { target.textContent = ""; }, 3000);
}
