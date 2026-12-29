import { trackLabel } from "./setup.mjs";
import { checklistDays, progressFor, progressSummary, readProgress } from "./progress.mjs";
import { $, all, announce, copyRow, enableCopy, escapeHtml, startDay, startKey } from "./views.js";

const key = `${startKey}.checklist`;
const track = trackLabel(location.port);
const storageNote = $("#check-storage");
const savedMessage = storageNote.textContent;
const next = $("#next-task");
const summary = $("#progress-summary");
let checked;

$("#check-track").textContent = `${track} · Day ${startDay} start`;
$("#check-days").innerHTML = checklistDays.map(day => `
  <section class="check-day" aria-labelledby="check-title-${day.number}">
    <div class="check-stats">
      <span>Day ${day.number}</span>
      ${day.number < startDay ? "<span>Included</span>" : ""}
      <strong id="check-count-${day.number}"></strong>
    </div>
    <h2 id="check-title-${day.number}">${escapeHtml(day.title)}</h2>
    <progress id="check-bar-${day.number}" aria-label="Day ${day.number} progress" max="${day.tasks.length}"></progress>
    ${day.tasks.map(task => `
      <div class="check-task">
        <label>
          <input type="checkbox" id="task-${task.id}" value="${task.id}" ${day.number < startDay ? "disabled" : ""}>
          <span>${escapeHtml(task.label)}</span>
        </label>
        <details>
          <summary aria-label="Details: ${escapeHtml(task.label)}">
            <svg aria-hidden="true"><use href="icons.svg#right"/></svg>Details
          </summary>
          <div class="task-notes">
            <h3>What to do</h3>
            <p>${escapeHtml(task.tryIt)}</p>
            <h3>Done when</h3>
            <p>${escapeHtml(task.doneWhen)}</p>
            <h3>Copilot hint</h3>
            ${copyRow(task.prompt, `Copilot hint: ${task.label}`)}
          </div>
        </details>
      </div>`).join("")}
    <code>${escapeHtml(day.handout)}</code>
  </section>`).join("");

const boxes = all("#check-days input");
all("#check-days .copy").forEach(enableCopy);

function render() {
  const { groups, provided, count, total, percent, next: task } = progressFor(checked, startDay);
  for (const box of boxes) box.checked = box.disabled || checked.has(box.value);
  for (const day of groups) {
    $(`#check-count-${day.number}`).textContent = `${day.done.length} / ${day.total}`;
    $(`#check-bar-${day.number}`).value = day.done.length;
  }
  $("#home-progress").textContent = `${count} / ${total}`;
  const totalText = task ? `${count} of ${total} tasks complete` : `All ${total} tasks complete!`;
  $("#check-total").textContent = provided ? `${totalText} (${provided} included)` : totalText;
  $("#check-ring").setAttribute("aria-valuenow", percent);
  $("#check-ring strong").textContent = `${percent}%`;
  $("#check-ring").style.setProperty("--complete", `${percent}%`);
  $("#reset-progress").disabled = count === provided;
  next.hidden = !task;
  if (task) $("#next-task span").textContent = `Day ${task.day}: ${task.label}`;
  if (summary.open) renderSummary();
}

function load() {
  try {
    checked = readProgress(localStorage.getItem(key));
    storageNote.textContent = savedMessage;
  } catch (error) {
    console.warn("Could not load the lab checklist", error);
    checked = new Set();
    storageNote.textContent = "Saved progress couldn't be read. Showing your starting point.";
  }
  render();
}

function save() {
  try {
    if (checked.size) localStorage.setItem(key, JSON.stringify([...checked]));
    else localStorage.removeItem(key);
    storageNote.textContent = savedMessage;
  } catch (error) {
    console.warn("Could not save the lab checklist", error);
    storageNote.textContent = "Progress couldn't be saved. Copy your summary before reloading.";
    announce(storageNote.textContent);
  }
  render();
}

function renderSummary() {
  $("#summary-text").innerHTML = copyRow(progressSummary(progressFor(checked, startDay), track), "progress summary");
  $("#summary-text .copy span").setAttribute("role", "status");
  enableCopy($("#summary-text .copy"));
}

for (const box of boxes) {
  box.onchange = () => {
    if (box.checked) checked.add(box.value);
    else checked.delete(box.value);
    save();
  };
}

next.onclick = () => {
  const task = $("#check-days input:not(:checked)");
  task.closest(".check-task").querySelector("details").open = true;
  task.focus({ preventScroll: true });
  task.scrollIntoView({ block: "start" });
};
$("#share-progress").onclick = () => {
  renderSummary();
  summary.showModal();
};
$("#reset-progress").onclick = () => $("#progress-reset").showModal();
$("#confirm-reset").onclick = () => {
  checked.clear();
  save();
};
window.addEventListener("storage", event => {
  if (event.key === key || event.key === null) load();
});
load();
