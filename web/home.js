import { $, all, announce } from "./views.js";
import { days, trackLabel } from "./setup.mjs";

function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function copyRow(text, label) {
  return `<div class="copy-row">
    <code>${escapeHtml(text)}</code>
    <button type="button" class="copy" aria-label="Copy ${escapeHtml(label)}">
      <svg aria-hidden="true"><use href="icons.svg#copy"/></svg><span>Copy</span>
    </button>
  </div>`;
}

function dayPanel({ number, handout, today, setupMessage, hints, sharedPrompt }) {
  return `<div role="tabpanel" id="setup-panel-${number}" aria-labelledby="setup-tab-${number}" hidden>
    <p class="handout"><strong>Handout:</strong> <code>${escapeHtml(handout)}</code>: open it in VS Code</p>
    <h3 class="today">Today <small>Eastern time</small></h3>
    <ul class="agenda">
      ${today.map(({ time, label }) => `<li><strong>${escapeHtml(time)}</strong> ${escapeHtml(label)}</li>`).join("")}
    </ul>
    <p><strong>App stopped?</strong> Keep the terminal running, or ask Lab Setup:</p>
    ${copyRow("Restart my app", "restart message: Restart my app")}
    <p><strong>Fell behind?</strong> Save your work, then ask Lab Setup at 9:00:</p>
    ${copyRow(setupMessage, `Day ${number} setup message: ${setupMessage}`)}
    <details class="hints">
      <summary>Day ${number} &middot; ${hints.length} hints<svg aria-hidden="true"><use href="icons.svg#right"/></svg></summary>
      ${hints.map(({ heading, nudge, more }, index) => `
        <div class="hint">
          <h4>${escapeHtml(heading)}</h4>
          <p>Try this in the app: ${escapeHtml(nudge)}</p>
          <button type="button" aria-expanded="false" aria-controls="hint-${number}-${index}">Show more</button>
          <p id="hint-${number}-${index}" hidden>${escapeHtml(more)}</p>
        </div>`).join("")}
    </details>
    <h3>Shared prompt</h3>
    ${copyRow(sharedPrompt, `Day ${number} shared prompt`)}
  </div>`;
}

$("#home").innerHTML = `
  <section class="welcome" aria-labelledby="welcome-title">
    <div class="campus" aria-hidden="true">
      <div class="landscape"></div>
      <img src="workbench.svg" width="480" height="340" alt="">
    </div>
    <div class="welcome-copy">
      <div class="schedule">
        <span><svg><use href="icons.svg#calendar"/></svg>3 days &middot; Virtual</span>
        <span><svg><use href="icons.svg#clock"/></svg>9:00 AM&ndash;12:00 PM ET</span>
      </div>
      <h1 id="welcome-title">CMS GitHub Copilot <span>Beginners Lab</span></h1>
      <p>Learn to maintain a Provider Directory with GitHub Copilot, your AI coding assistant in VS Code.
        Choose the <strong>Java</strong> or <strong>Python</strong> track.</p>
      <div class="welcome-actions">
        <a class="primary" href="#directory">Open directory <svg><use href="icons.svg#arrow"/></svg></a>
        <button id="tour-start" aria-haspopup="dialog"><svg><use href="icons.svg#compass"/></svg>Quick tour</button>
      </div>
    </div>
  </section>

  <section class="overview" aria-labelledby="features-title">
    <h2 id="features-title">What does the app do?</h2>
    <p>The directory helps an analyst find and compare 43 fictional practices across Maryland, Virginia, the District of Columbia, and Pennsylvania.</p>
    <div class="destinations">
      <a href="#directory" data-icon="find">
        <span class="emblem"><svg><use href="icons.svg#search"/></svg></span>
        <h3>Find a provider</h3>
        <p>Search by state or select a map pin. Open a card to see a practice&rsquo;s specialty, National Provider Identifier (NPI), and license details.</p>
        <span class="destination-link">Browse directory <svg><use href="icons.svg#arrow"/></svg></span>
      </a>
      <a href="#report" data-icon="licenses">
        <span class="emblem"><svg><use href="icons.svg#report"/></svg></span>
        <h3>Check licenses</h3>
        <p>Pick a date to review active, expired, and suspended licenses. See which renewals are coming up in the next 30 days.</p>
        <span class="destination-link">View license report <svg><use href="icons.svg#arrow"/></svg></span>
      </a>
      <a href="#saved" data-icon="shortlist">
        <span class="emblem"><svg><use href="icons.svg#bookmark"/></svg></span>
        <h3>Build a shortlist</h3>
        <p>Bookmark practices to compare later. Your saved providers stay in this browser, even after you refresh the page.</p>
        <span class="destination-link">See saved providers <svg><use href="icons.svg#arrow"/></svg></span>
      </a>
    </div>
  </section>

  <div class="course">
    <section aria-labelledby="days-title">
      <h2 id="days-title">Your three days in the lab</h2>
      <p>Both tracks use the same page and data. The app runs locally without Copilot. You use Copilot in VS Code to explore the code and check its suggestions against the tests.</p>
      <details open>
        <summary><span>Day 1</span>Understand and debug<svg><use href="icons.svg#right"/></svg></summary>
        <p>Follow a search from the browser to the database. If the app behaves differently than you expect, record what happened and use the debugger to investigate.</p>
        <p><strong>Try asking Copilot:</strong> &ldquo;Walk me through a state search in my track. Explain each step without editing anything.&rdquo;</p>
      </details>
      <details>
        <summary><span>Day 2</span>Test and change<svg><use href="icons.svg#right"/></svg></summary>
        <p>Turn a request for specialty filtering into examples. Write a test before making a change. Use a coverage report to see which code ran, then plan a cleanup that keeps the same report output.</p>
        <p><strong>Try asking Copilot:</strong> &ldquo;Which parts of this requirement are clear, and what questions should I ask the analyst?&rdquo;</p>
      </details>
      <details>
        <summary><span>Day 3</span>Review and extend<svg><use href="icons.svg#right"/></svg></summary>
        <p>Review a change with the Reviewer agent. Explore how instructions, skills, and agents guide Copilot. Then work on an export that an analyst can open in a spreadsheet.</p>
        <p><strong>Try asking Copilot:</strong> &ldquo;Review my changes against the agreed export requirements. Explain the impact of each finding.&rdquo;</p>
      </details>
    </section>
    <aside class="setup" aria-labelledby="setup-title">
      <h2 id="setup-title"><svg aria-hidden="true"><use href="icons.svg#terminal"/></svg>
        <span>You're set up <small>&middot; ${trackLabel(location.port)}</small></span>
      </h2>
      <div role="tablist" aria-label="Lab day">
        ${days.map(({ number, title }) => `
          <button type="button" role="tab" id="setup-tab-${number}" value="${number}"
            title="${escapeHtml(title)}" aria-controls="setup-panel-${number}">Day ${number}</button>`).join("")}
      </div>
      ${days.map(dayPanel).join("")}
    </aside>
  </div>
  <p class="training-note"><svg><use href="icons.svg#flask"/></svg>
    <span><strong>Training only.</strong> This is not a live CMS directory. Use fictional data only. Never add patient information, real provider records, or credentials to a public fork or prompt.</span>
  </p>

  <dialog id="tour" aria-labelledby="tour-title">
    <button class="icon close" aria-label="Close tour"><svg><use href="icons.svg#close"/></svg></button>
    <span class="emblem"><svg><use href="icons.svg#compass"/></svg></span>
    <h2 id="tour-title">Your first provider search</h2>
    <p>Imagine an analyst needs to find a pediatric practice in Maryland. Here&rsquo;s how to help.</p>
    <ol>
      <li><strong>Search Maryland.</strong> The button below opens the directory with MD selected. Set Per page to 10 for this example.</li>
      <li><strong>Open Bluefin Health.</strong> Check its specialty and compare the license status with its expiration date.</li>
      <li><strong>Select Save provider.</strong> Close the panel and open Saved to find the practice again.</li>
    </ol>
    <a class="primary" href="#directory?state=MD">Try Maryland <svg><use href="icons.svg#arrow"/></svg></a>
  </dialog>
`;

const tour = $("#tour");
$("#tour-start").onclick = () => tour.showModal();
tour.onkeydown = event => {
  if (event.key === "Escape") {
    event.preventDefault();
    tour.close();
  }
};
const dayKey = `${document.documentElement.dataset.lab}.setupDay`;
const tabs = [...all('.setup [role="tab"]')];

function selectTab(selected) {
  for (const tab of tabs) {
    const active = tab === selected;
    tab.setAttribute("aria-selected", active);
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
  }
}

let savedDay;
try {
  savedDay = localStorage.getItem(dayKey);
} catch (error) {
  console.warn("Cannot read the saved lab day", error);
}
selectTab(tabs.find(tab => tab.value === savedDay) ?? tabs[0]);

for (const [index, tab] of tabs.entries()) {
  tab.onclick = () => {
    selectTab(tab);
    tab.focus();
    try {
      localStorage.setItem(dayKey, tab.value);
    } catch (error) {
      console.warn("Cannot save the lab day", error);
      announce("Lab day changed for this visit only.");
    }
  };
  tab.onkeydown = event => {
    const next = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined && event.key.toLowerCase() !== "d") return;
    event.stopPropagation();
    event.preventDefault();
    if (next !== undefined) tabs[next].click();
  };
}

for (const button of all(".hint button")) {
  const more = document.getElementById(button.getAttribute("aria-controls"));
  button.onclick = () => {
    more.hidden = !more.hidden;
    button.setAttribute("aria-expanded", !more.hidden);
    button.textContent = more.hidden ? "Show more" : "Show less";
  };
}

for (const button of all(".setup .copy")) {
  const text = button.previousElementSibling;
  const label = button.querySelector("span");
  let reset;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(text.textContent);
    } catch (error) {
      clearTimeout(reset);
      console.error("Could not copy the prompt", error);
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
