import { $, all, announce } from "./views.js";

const hints = [
  "What should I check in the License report for PA as of April 3, 2026?",
  "What changes when I type a state code in lowercase?",
  "How can I compare All states with MD in the License report?",
  "What should I count when I browse Maryland at 10 per page?",
];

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
      <a href="#directory" data-icon="brain">
        <span class="emblem"><svg><use href="icons.svg#search"/></svg></span>
        <h3>Find a provider</h3>
        <p>Search by state or select a map pin. Open a card to see a practice&rsquo;s specialty, National Provider Identifier (NPI), and license details.</p>
        <span class="destination-link">Browse directory <svg><use href="icons.svg#arrow"/></svg></span>
      </a>
      <a href="#report" data-icon="scope">
        <span class="emblem"><svg><use href="icons.svg#report"/></svg></span>
        <h3>Check licenses</h3>
        <p>Pick a date to review active, expired, and suspended licenses. See which renewals are coming up in the next 30 days.</p>
        <span class="destination-link">View license report <svg><use href="icons.svg#arrow"/></svg></span>
      </a>
      <a href="#saved" data-icon="baby">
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
      <h2 id="setup-title"><svg><use href="icons.svg#terminal"/></svg>Start in VS Code</h2>
      <ol>
        <li>Open the whole lab folder, not just one language folder.</li>
        <li>In Chat, pick <strong>Lab Setup</strong> and send this message:</li>
      </ol>
      <button id="copy-prompt" title="Copy setup prompt" aria-label="Copy setup prompt: Set me up for Day 1.">
        <code>Set me up for Day 1.</code><svg><use href="icons.svg#copy"/></svg>
      </button>
      <ol start="3">
        <li>Choose <strong>Java 21</strong> or <strong>Python 3.11+</strong>. Review each command before approving it.</li>
        <li>Open the local link and follow the day&rsquo;s handout in the <code>labs</code> folder.</li>
      </ol>
      <details class="hints" open>
        <summary><span>Day 1</span>${hints.length} hints to try<svg><use href="icons.svg#right"/></svg></summary>
        <p>Select a question to copy it. In Copilot Chat, ask for a clue, not a solution.</p>
        <ol>
          ${hints.map((hint, index) => `
            <li><button title="Copy hint ${index + 1}" aria-label="Copy hint ${index + 1}: ${hint}">
              ${hint}<svg aria-hidden="true"><use href="icons.svg#copy"/></svg>
            </button></li>`).join("")}
        </ol>
      </details>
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
for (const button of all(".setup button")) {
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(button.textContent.trim());
      announce(button.id === "copy-prompt" ? "Setup prompt copied" : "Hint copied");
    } catch (error) {
      console.error("Could not copy the prompt", error);
      announce("Clipboard unavailable. Type the message in VS Code Chat.");
    }
  };
}
