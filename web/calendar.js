import { calendarDays, dateLabel, localDay, moveCalendar } from "./directory.mjs";
import { $ } from "./views.js";

const field = $("#as-of");
const picker = $("#date-picker");
const year = $("#date-year");
const monthList = $("#date-months");
const grid = $("#date-grid tbody");
const fullDate = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" });
const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
let cursor, yearStart;

function choose(iso) {
  if (picker.open) picker.close();
  field.value = iso;
  field.dispatchEvent(new Event("change"));
}

function changeMonth(months, from = cursor) {
  showMonth(moveCalendar(from, { months }, field));
}

const choices = months.map((name, index) => {
  const label = document.createElement("label");
  const radio = document.createElement("input");
  radio.type = "radio";
  radio.name = "report-month";
  radio.setAttribute("aria-label", name);
  radio.onchange = () => changeMonth(index - new Date(cursor).getUTCMonth());
  label.append(radio, name.slice(0, 3));
  monthList.append(label);
  return radio;
});

function setYearError(invalid) {
  year.setAttribute("aria-invalid", invalid);
  $("#year-error").hidden = !invalid;
  monthList.inert = $("#date-page").inert = invalid;
  $("#prev-year").disabled = invalid || year.valueAsNumber === Number(year.min);
  $("#next-year").disabled = invalid || year.valueAsNumber === Number(year.max);
}

function showMonth(iso) {
  cursor = iso;
  const date = new Date(iso);
  const month = date.getUTCMonth();
  if (!picker.open || year.valueAsNumber !== date.getUTCFullYear()) year.value = iso.slice(0, 4);
  setYearError(false);
  choices[month].checked = true;
  const title = `${months[month]} ${iso.slice(0, 4)}`;
  if ($("#date-month").textContent !== title) $("#date-month").textContent = title;
  $("#prev-month").disabled = iso.slice(0, 7) === field.min.slice(0, 7);
  $("#next-month").disabled = iso.slice(0, 7) === field.max.slice(0, 7);

  const today = localDay(new Date());
  grid.replaceChildren();
  let row;
  for (const [index, day] of calendarDays(iso).entries()) {
    if (index % 7 === 0) row = grid.insertRow();
    const cell = row.insertCell();
    if (!day) continue;
    const button = document.createElement("button");
    button.textContent = Number(day.slice(8));
    button.setAttribute("aria-label", fullDate.format(new Date(day)));
    button.disabled = day < field.min || day > field.max;
    button.tabIndex = day === cursor ? 0 : -1;
    if (day === field.value) cell.setAttribute("aria-selected", "true");
    if (day === today) button.setAttribute("aria-current", "date");
    button.onclick = () => choose(day);
    cell.append(button);
  }
}

function focusDay() {
  grid.querySelector('[tabindex="0"]').focus();
}

year.min = field.min.slice(0, 4);
year.max = field.max.slice(0, 4);
year.onfocus = () => {
  // Partial years typed on the way to another leap year must not lose February 29.
  yearStart = cursor;
  year.select();
};
year.oninput = () => {
  if (!year.validity.valid || !/^\d{1,4}$/.test(year.value)) {
    setYearError(true);
    return;
  }
  changeMonth((year.valueAsNumber - new Date(yearStart).getUTCFullYear()) * 12, yearStart);
};
year.onkeydown = event => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  if (!monthList.inert) focusDay();
};
$("#prev-year").onclick = () => changeMonth(-12);
$("#next-year").onclick = () => changeMonth(12);
$("#prev-month").onclick = () => changeMonth(-1);
$("#next-month").onclick = () => changeMonth(1);

grid.onkeydown = event => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const weekday = new Date(cursor).getUTCDay();
  const shifts = {
    ArrowLeft: { days: -1 }, ArrowRight: { days: 1 },
    ArrowUp: { days: -7 }, ArrowDown: { days: 7 },
    Home: { days: -weekday }, End: { days: 6 - weekday },
    PageUp: { months: event.shiftKey ? -12 : -1 }, PageDown: { months: event.shiftKey ? 12 : 1 },
  };
  if (!Object.hasOwn(shifts, event.key)) return;
  event.preventDefault();
  showMonth(moveCalendar(cursor, shifts[event.key], field));
  focusDay();
};

$("#open-calendar").onclick = () => {
  showMonth(field.validity.valid ? field.value : field.defaultValue);
  $("#pick-today span").textContent = dateLabel(localDay(new Date()));
  $("#pick-lab-date span").textContent = dateLabel(field.defaultValue);
  picker.showModal();
  focusDay();
};
$("#today").onclick = $("#pick-today").onclick = () => choose(localDay(new Date()));
$("#pick-lab-date").onclick = () => choose(field.defaultValue);
