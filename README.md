# CMS GitHub Copilot Beginners Lab

**Day 3 checkpoint.** The [Day 1 fixes](COURSE-MAP.md#included-day-1-bug-hunt) and [Day 2 work](COURSE-MAP.md#included-day-2-tests-and-refactoring) are included (14/21 tasks). Start with [Day 3: Review and extend](labs/day3-review-and-extend.md). Review, customization and CSV export are still yours to do.

In this three-day virtual lab, CMS developers learn to use GitHub Copilot by maintaining a **Provider Directory**.

The class meets **9:00 AM-12:00 PM Eastern Time** each day. Choose **Java** or **Python**. Both tracks use the same browser interface and exercises.

> [!IMPORTANT]
> **Synthetic data only. Your fork is public: never add real data.**
> Do not put real provider records, NPIs, patient or member information, PII, PHI, credentials, or internal system details in code, prompts, screenshots, logs, issues, or pull requests.

**[Start here in 5 minutes](#start-here-in-5-minutes)** | [Choose a branch](#choose-your-starting-branch) | [Course map](COURSE-MAP.md) | [Lab handouts](labs/) | [Java](#java-track) | [Python](#python-track) | [Walkthrough](#try-the-directory)

**Reference:** [Purpose](#what-is-this-app-for) | [How it works](#how-the-pieces-fit-together) | [API](#api-reference) | [Tests](#build-and-test) | [Troubleshooting](#troubleshooting)

![Home page with Open directory and Quick tour below the course title, and Directory, License report and Saved in the top navigation.](docs/images/home.png)

## What is this app for?

Imagine a provider-relations analyst looking for practices in a particular state. The analyst needs to narrow a directory, compare a few practices, and check which licenses need attention in an upcoming review. The Provider Directory lets you work through that scenario with **43 fictional providers** in Maryland, Virginia, the District of Columbia, and Pennsylvania.

The directory is the subject of the course, not the product being deployed. You are the developer maintaining it. You can start with something a user sees, follow the request through the application, change one behavior, and verify the result. GitHub Copilot can help explain unfamiliar code, suggest alternatives, draft tests, and review a change. You decide what the requirement means and which evidence shows that it works.

For example, try changing the number of results on a page. The list changes, but the total number of matching providers should not. That small interaction gives you a way to connect a browser control, a request parameter, a database result, and an automated test.

**This is not a CMS data service, a source of licensing truth, or a clinical tool.** It does not connect to a provider registry, determine eligibility, check network participation, or confirm whether a practice accepts referrals. Never use these records to make a real-world decision.

### How the three days fit together

| Day | What you practice | What you use in the app |
| --- | --- | --- |
| [1: Understand and debug](labs/day1-bug-hunt.md) | Give Copilot useful context, trace a request, make a small edit, and verify a symptom. | Directory search, license reports, the shared data, and a [sample log](samples/app.log). |
| [2: Test and change](labs/day2-tests-and-refactor.md) | Turn a story into examples, write tests first, and plan a refactor that preserves behavior. | [Specialty-filter story](backlog/ISSUE-03-filter-by-specialty.md), track tests, and the report builder. |
| [3: Review and extend](labs/day3-review-and-extend.md) | Review code critically, practice secure coding, and use instructions, agents, and skills. | The [CSV export story](backlog/ISSUE-05-export-csv.md) and your proposed changes. |

### Choose your starting branch

**Start Day 1 on `main`.** If you're on track, keep working on your own branch on Days 2 and 3. You don't need to switch each morning. Use a checkpoint if you're joining late or need to catch up. Its name tells you which day to **start**, not which day is finished.

| Course branch | What you do next | Already included in both tracks | Initial checklist |
| --- | --- | --- | --- |
| [`main`](https://github.com/pradofernando/cms-github-copilot-beginners-lab/tree/main) | Day 1: investigate the four reported bugs. | No exercises completed. The starter tests pass with the bugs still present. | 0 of 21 (0%) |
| [`checkpoint/day2-start`](https://github.com/pradofernando/cms-github-copilot-beginners-lab/tree/checkpoint/day2-start) | Day 2: test and build the specialty filter, then refactor the report. | Day 1 fixes and regression tests. | 7 of 21 (33%) |
| [`checkpoint/day3-start`](https://github.com/pradofernando/cms-github-copilot-beginners-lab/tree/checkpoint/day3-start) | Day 3: review the code, customize Copilot and build the CSV export. | All Day 1 work plus Day 2's specialty filter, tests and report refactor. | 14 of 21 (67%) |

The links show the code on GitHub. A fork with only `main` is normal. To start from a checkpoint, [follow the catch-up steps](#fell-behind) to create `my-day2` or `my-day3` from the original course repository. Don't merge a checkpoint into `main`.

If you already see a **Specialty** box on your first Day 1 visit, check your starting branch with the instructor.

## Start here in 5 minutes

1. **Open the original course repository.** Sign in to GitHub and go to <https://github.com/pradofernando/cms-github-copilot-beginners-lab>.
2. **Create your fork.** Select **Fork** in the upper-right corner. Choose your GitHub account as **Owner**, keep the repository name, leave **Copy the main branch only** checked, and select **Create fork**. If you already have a fork, open it instead.
3. **Clone your fork to your computer.** On your fork's page, select **Code > HTTPS** and copy the URL. Check that it contains **your username** instead of `pradofernando`. It should look like `https://github.com/YOUR-USERNAME/cms-github-copilot-beginners-lab.git`.

   Replace `YOUR-FORK-URL` below with the full URL you copied, then run these commands in a terminal:

   ```powershell
   git clone YOUR-FORK-URL cms-github-copilot-beginners-lab
   cd cms-github-copilot-beginners-lab
   code .
   ```

   Push your work to your fork (`origin`). Use the original course repository (`upstream`) for [catch-up checkpoints](#fell-behind).

4. **Check the folder in VS Code.** You should see `db`, `java`, `labs`, `python`, and `web` together in Explorer. If `code .` didn't work, choose **File > Open Folder** and open `cms-github-copilot-beginners-lab`, not just one language folder.
5. **Start one track.** In VS Code Chat, choose **Lab Setup** from the agent picker and send:

   ```text
   Set me up for Day 1.
   ```

   Choose Java or Python when prompted. Review each command before approving it.

![Open the parent lab folder in VS Code and choose Lab Setup in Chat. Java 21 uses port 8080 and Python 3.11 or newer uses port 8000.](docs/images/lab-setup.svg)

**Once the server starts**, leave its terminal open. Open [Java on port 8080](http://127.0.0.1:8080/) or [Python on port 8000](http://127.0.0.1:8000/). If you see the Home page pictured above, you're ready. You don't need to start a second server.

**Next:** [Try the directory](#try-the-directory) | [Test your fork before Day 3](#test-your-fork-before-day-3) | [Track your progress](#track-your-progress)

**No Lab Setup in Chat?** Follow the manual [Java](#java-track) or [Python](#python-track) instructions below. The first run needs internet access to download dependencies. After that, the app uses the local API, local artwork, and an in-memory database. No separate database server, cloud subscription, API key, or front-end build is required.

### Test your fork before Day 3

On Day 3, you'll open a pull request in your own fork. Try it once first.

1. [Fork the lab](https://github.com/pradofernando/cms-github-copilot-beginners-lab/fork). Already have a fork? Open it.
2. Change one line in the README on a new branch.
   - On your fork, open `README.md`, select the pencil, change one line and select **Commit changes**.
   - Choose the option to create a new branch and start a pull request, then select **Propose changes**.
3. Open a pull request to **your own** `main`. Check that the base repository is **your fork**, not `pradofernando`. Then select **Create pull request**.

![1. Fork the lab: choose your account as Owner. 2. Change one line: use a new branch. 3. Open a pull request: send it to your own main. Close it without merging. No Actions needed.](docs/images/fork-test.svg)

Close the pull request without merging it. You don't need to turn on Actions. This lab has no `ci` check, so nothing will run.

**Can't open a pull request?** You can still do every exercise on your computer.

### Can't fork?

On the [original course repository](https://github.com/pradofernando/cms-github-copilot-beginners-lab), select **Code > Download ZIP**, extract the archive, and open the extracted folder. Or clone the original directly to work locally:

```powershell
git clone https://github.com/pradofernando/cms-github-copilot-beginners-lab
```

Cloning the original does not create a fork or give you permission to push to it. A ZIP has no Git history or remotes; use a clone if you want to switch to a course checkpoint.

### Choose your track

| | Java | Python |
| --- | --- | --- |
| Prerequisite | JDK 21 with `java` and `javac` | Python 3.11 or newer with `pip` and `venv` |
| Web API | Spring Boot 3, Spring JDBC | FastAPI, Uvicorn |
| Database | H2, in memory | SQLite, using standard-library `sqlite3` |
| Tests | JUnit 5, Spring MockMvc, Mockito | pytest, HTTPX |
| Open | [http://127.0.0.1:8080](http://127.0.0.1:8080/) | [http://127.0.0.1:8000](http://127.0.0.1:8000/) |

Use VS Code with GitHub Copilot Chat for the guided exercises. The app and tests themselves do not call Copilot. A modern browser with JavaScript enabled is enough to use the interface.

### Java track

Run these commands in **PowerShell**, starting at the repository root:

```powershell
java -version
javac -version
cd java
.\mvnw.cmd -q test
.\mvnw.cmd spring-boot:run
```

On **macOS or Linux**, run `cd java`, `sh mvnw -q test`, then `sh mvnw spring-boot:run`. The included Maven Wrapper downloads Maven on first use; you do not need a separate Maven installation.

Wait for Spring Boot to report that the application started. Open [the Java directory](http://127.0.0.1:8080/). Leave the terminal running. Press **Ctrl+C** to stop the server.

### Python track

In **PowerShell**, start at the repository root. The commands call the virtual environment directly, so you do not need to change the PowerShell execution policy.

```powershell
python --version
cd python
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m pytest -q
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

On **macOS or Linux**:

```bash
cd python
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m pytest -q
.venv/bin/python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Open [the Python directory](http://127.0.0.1:8000/). Leave Uvicorn running and press **Ctrl+C** when finished. On later visits, reuse the virtual environment and run just the server command unless the requirements changed.

## Try the directory

Open the local URL for your track, **not** the HTML file directly. Choose **Quick tour** on Home for a guided first search. The purple numbers in the screenshots match the steps under each image. They aren't buttons in the app.

### Get help on the current page

Select **Quick guide** in the lower-right corner of Home, Directory, License report, Saved or Checklist. Each step explains why a control matters and gives you something to try.

- Choose **Show me** to find and focus the control. Use **Back** and **Next** to move through the steps.
- Expand **Copilot hint** and select **Copy**. Paste the prompt into Copilot Chat in VS Code. Nothing is sent automatically. Use only fictional data.
- Choose **Hide** or press **Esc** to put the guide away. Reopen it to resume on the same page. **Done** resets the guide. Switching pages closes it.

### Track your progress

Open **Checklist** in the navigation bar or **Lab checklist** on Home. Your [starting branch](#choose-your-starting-branch) determines your initial progress, not the calendar date. Earlier days marked **Included** are already checked because the checkpoint supplies that work. Verify the remaining tasks before checking them yourself.

- Open **Details** under any task, including an **Included** task, to see **What to do**, **Done when** and a **Copilot hint**. Copy the hint into Copilot Chat in VS Code. Opening or closing the details never changes your score.
- When a task has **Open Directory** or **Open License report**, follow that link to try the exercise. Select **Return to this task** above the page to come back to the same expanded instructions. The checkbox stays as you left it.
- **Next up** opens the first unchecked task and focuses its checkbox. Check it after verifying your work, or uncheck it to revisit it.
- **Share progress** separates included work from your own checkmarks and shows your next step. Copy the summary if you want to share it. Nothing is submitted automatically.
- Your marks and selected Home tab are saved separately for each starting point in this browser on this host and port. Switching Home tabs does not change your starting point or give you credit.
- **Reset checklist** clears only your own checkmarks after confirmation. Included tasks stay checked. It does not undo code changes or switch branches.

### Find today's handout and hints

On **Home**, scroll to **You're set up**. The two pictures show the top and bottom of the same panel. The example uses Python; Java has the same controls.

![Day 1 is selected above the handout path and schedule. Farther down, four hints are collapsed and the Shared prompt has a Copy button.](docs/images/day-panel.png)

1. **Choose your day.** **Starting point** identifies the code you started with. **Viewing** shows the selected day's hints. For example, you can view Day 3 hints on the Day 1 starter without switching branches. Open the file named under **Handout** in VS Code.
2. For a clue during the [Day 1 bug hunt](labs/day1-bug-hunt.md), go to **Home > You're set up > Day 1** and open the hints. Each hint gives a nudge. **Show more** reveals the exact input. To ask Copilot, copy the **Shared prompt**, fill in the blanks and paste it into Chat.

### Find and save a Maryland practice

On **Home**, choose **Open directory**. A fresh browser starts with **43** fictional practices and **10** results per page.

![Maryland results: 1 marks the MD search field, 2 marks Per page set to 5, and 3 marks the bookmark on Bluefin Health. The total is 11.](docs/images/directory.png)

1. **Search for Maryland.** Enter `MD` and select **Search**, or choose the **MD** button or map pin. Look for **Maryland** with **11** matches. **All states** clears the filter.
2. **Set Per page to 5.** The first page shows five cards (only the first row is pictured). The total stays at 11 because it counts every match. Use the arrows or page numbers to browse. Changing the page size returns you to page 1.
3. **Bookmark Bluefin Health.** Select the bookmark in the top-right corner of its card, then open **Saved** to find it again. Open the practice to confirm its specialty is **Pediatrics**. Close the panel and select the bookmark again to remove it.

**Other controls:** Switch between grid and list views, or choose **All** or **Custom** under **Per page**. The detail panel shows the state, synthetic NPI, license status on file, and expiration date. It also offers **Save provider**, **Copy NPI**, and arrows to move through the current page. The map is a navigation aid, not a map of real locations.

### Reading the license report

The standing filters are on **License report**, not Directory. Select **MD** there, even if you already chose Maryland in Directory. If **All states** shows an error, select **Where are the license filters?** or open **Quick guide**. Choose **Try MD example** to load Maryland on March 15, 2026 and highlight **Expiring soon**. The example below uses dark mode.

![Maryland report: 1 marks the March 15, 2026 date, 2 marks Expiring soon, and 3 marks Quartz Quay Care's April 14 expiration date.](docs/images/license-report.png)

1. **Check the As of date.** Use **March 15, 2026**, the lab's starting date. The 30-day window ends April 14. To try another date, type it directly or open the calendar, type a year, then choose a month and day. Browsing doesn't change the report until you pick a day. **Today** uses your device's date. **Lab date** restores March 15, 2026.
2. **Select Expiring soon.** The list narrows to one practice. **All licenses** still shows 11 because the group counts cover all Maryland results.
3. **Check the expiration date.** Quartz Quay Care expires **April 14, 2026**. Open its row to compare the two status labels. Close the panel and select **All licenses** to clear the filter.

Why does Quartz Quay Care show both **Active** and **Expiring soon**? **License on file** is the stored value. The **report standing** tells you what needs attention on the chosen date. Changing that date does not change the record.

| Standing | How to use it in the exercise |
| --- | --- |
| Active | Review active records outside the upcoming renewal group. |
| Expiring soon | Inspect the next 30 days of renewals. The report displays the end of the window. |
| Expired | Review licenses listed as expired or past their expiration date. |
| Suspended | Review records marked suspended, separately from renewals. |

The report is a calculation over one fictional dataset, not a historical audit trail.

### Keyboard and preferences

| Shortcut | Action |
| --- | --- |
| `/` | Focus state search in Directory or Saved. |
| Left / Right arrow | Change pages, move between providers in an open panel, or switch days when a day tab has focus. |
| Home / End | With a day tab focused, jump to Day 1 or Day 3. |
| Calendar | With a day focused, use the arrows to move by day or week, Page Up / Down for months, or Shift + Page Up / Down for years. Enter selects the day. Esc cancels. |
| `S` | Save or unsave the open provider. |
| `D` | Switch light and dark modes outside dialogs, form fields, and day tabs. |
| `G` | Show or hide the current page's quick guide outside dialogs and form fields. |
| `?` | Open keyboard help. |
| `Esc` | Close the open dialog, or hide the quick guide if no dialog is open. |

Use the sun/moon switch in the header to change themes. The browser starts with your system preference and remembers your chosen theme, day tab, page size, and bookmarked provider IDs locally. Different browsers, hostnames, and ports have separate storage, so the two tracks can have different shortlists. Clearing site data removes those preferences. Restarting the API does not.

## How the pieces fit together

Both applications serve the same [HTML page](web/index.html), styles, JavaScript, and original SVG artwork. Both read the same [schema](db/schema.sql) and [seed](db/seed.sql). You can run both on their default ports to compare behavior, but only one is needed for class.

![A Maryland search goes from the shared browser page to either Java with Spring Boot and H2 or Python with FastAPI and SQLite. Both tracks load the same SQL files.](docs/images/provider-request.svg)

To trace the search from the walkthrough, start with `GET /providers?state=MD&page=1&pageSize=5`. Follow the **Java** or **Python** column below to find the code that handles the request.

| Follow this part of a request | Java | Python |
| --- | --- | --- |
| Application and HTTP routes | [Application](java/src/main/java/gov/cms/lab/providers/ProviderApplication.java), [Controller](java/src/main/java/gov/cms/lab/providers/ProviderController.java) | [Routes and static files](python/app/main.py) |
| Provider search | [Service](java/src/main/java/gov/cms/lab/providers/ProviderService.java), [Repository](java/src/main/java/gov/cms/lab/providers/ProviderRepository.java) | [Provider operations](python/app/providers.py) |
| License dates | [License checker](java/src/main/java/gov/cms/lab/providers/LicenseChecker.java) | [License checker](python/app/license_checker.py) |
| Report and pages | [Report builder](java/src/main/java/gov/cms/lab/providers/legacy/LegacyReportBuilder.java) | [Report builder](python/app/legacy/report_builder.py) |
| Automated examples | [Java tests](java/src/test/java/gov/cms/lab/providers/) | [Python tests](python/tests/) |

The [browser controller](web/app.js) responds to searches, view changes, and navigation. [Directory logic](web/directory.mjs) builds API requests and selects records for each view. [Profiles](web/profiles.js) handles details and bookmarks. Directory pages come from the server. Saved filters the full directory by bookmarked IDs. License report groups the full report by standing before displaying a page.

The `providers` table holds a local ID, a synthetic ten-digit NPI, a practice name, specialty, and state. `licenses.provider_id` connects each license to a practice. The seed supplies one license per provider. The [query exercise](db/queries.sql) uses the same tables. No separate data import is needed.

## API reference

The examples use the Python port. Substitute `8080` for Java. Both endpoints are read-only and return JSON.

### `GET /providers`

| Parameter | Meaning | Default |
| --- | --- | --- |
| `state` | Two-letter state code. The browser also translates the four full names to codes. | All states |
| `specialty` | Optional part of a specialty name. `cardio` matches `Cardiology`, ignoring case and outer spaces. Directory filters before counting and paging. The License report ignores this field. | Blank or omitted: all specialties, including unlisted ones |
| `page` | Positive whole number, starting at 1. | `1` |
| `pageSize` | Positive whole number or `all`. | `10` |

Try [one Maryland provider](http://127.0.0.1:8000/providers?state=MD&page=1&pageSize=1):

```json
{
  "page": 1,
  "pageSize": 1,
  "total": 11,
  "items": [
    {
      "id": 2,
      "npi": "9000000002",
      "name": "Bluefin Health",
      "specialty": "Pediatrics",
      "state": "MD",
      "status": "ACTIVE",
      "expiresOn": "2027-07-20"
    }
  ]
}
```

### `GET /providers/report`

Use `asOf=YYYY-MM-DD` to select a date. If you omit it, the API uses the server's current date. You can also supply `state`, `page`, and `pageSize`. Without paging parameters, the report returns all matching records.

Try [the Maryland license report](http://127.0.0.1:8000/providers/report?state=MD&asOf=2026-03-15). The response includes `asOf`, `cutoff`, `total`, and `items`. Each item contains the provider record, a display description, and the calculated standing.

To inspect the responses from PowerShell while the app runs:

```powershell
$base = 'http://127.0.0.1:8000'
Invoke-RestMethod "$base/providers?state=MD&page=1&pageSize=5" | ConvertTo-Json -Depth 5
Invoke-RestMethod "$base/providers/report?state=MD&asOf=2026-03-15" | ConvertTo-Json -Depth 5
```

A valid search with no matches returns HTTP `200` with an empty `items` list. Invalid input, such as `pageSize=0`, returns HTTP `400` with a `detail` message. The normal response is not a file download.

## Build and test

Run commands from the folder in the first column. The tests start their own test contexts; neither development server has to be running.

| Folder | Run the app in PowerShell | Run tests in PowerShell |
| --- | --- | --- |
| `java` | `.\mvnw.cmd spring-boot:run` | `.\mvnw.cmd test` |
| `python` | `.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000` | `.\.venv\Scripts\python.exe -m pytest -q` |
| Repository root | No separate UI server | `node --test .\tests\directory.test.mjs` |

You can also run the Python tests from the repository root with `.\python\.venv\Scripts\python.exe -m pytest -q`. The [pytest configuration](pytest.ini) points to the Python track.

**Day 2 coverage:** Java's `test` phase generates `java/target/site/jacoco/index.html`. From `python/`, run `.\.venv\Scripts\python.exe -m pytest --cov=app --cov-report=html` (or `.venv/bin/python -m pytest --cov=app --cov-report=html` on macOS/Linux). Open `python/htmlcov/index.html` in a browser. Both reports stay local.

The optional [shared UI tests](tests/directory.test.mjs) use Node.js 22 or newer and its built-in test runner. There is no `npm install` step. Node.js is not required to open the app or run either track's tests.

To check the [quick guides](tests/guide.test.mjs) and [checklist](tests/checklist.test.mjs) alongside the directory, run `node --test .\tests\directory.test.mjs .\tests\guide.test.mjs .\tests\checklist.test.mjs` from the repository root.

To create and run a standalone Java package from `java`:

```powershell
.\mvnw.cmd clean package
java -jar .\target\cms-github-copilot-beginners-lab-1.0.0.jar
```

The package includes the page and SQL resources. The Python track runs directly from source. **All green is the expected starting point.** Passing tests show that the examples they exercise work; they do not replace reviewing the requirements or trying a workflow in the browser.

### A useful loop for working with Copilot

1. Reproduce one behavior and record the input, expected result, and actual result.
2. Ask for an explanation before asking for an edit. For example: `Trace a state search from the browser to the data and back in my track. Name the files involved. Do not change anything.`
3. State the requirement in your own words. Ask: `Suggest observable examples for this requirement. Separate confirmed behavior from open questions.`
4. Review a small proposed change, run the relevant tests, then repeat the original browser action.
5. Before sharing, inspect the diff and `git status --short`. Do not stage virtual environments, build output, personal configuration, or local logs.

## Meet the Lab Setup agent

The included [Lab Setup agent](.github/agents/lab-setup.agent.md) is a set of instructions and tools for preparing your chosen track. Open the repository root in VS Code, open Chat, choose **Lab Setup** from the agent picker and send `Set me up for Day 1.` Its tool list has no edit tool, but terminal commands can still change your environment or switch branches, so **review each command before approving it**. On Day 3 you will examine and build custom agents.

## Fell behind?

The checkpoint branches contain work from earlier labs. Keep them separate from `main` so new participants start with the original exercises.

Use catch-up **only after the instructor announces that the checkpoint branches are available**. In a Git clone, ask **Lab Setup** to `Set me up for Day 2` or `Set me up for Day 3`. It stops if you have uncommitted changes. To switch manually, check your work first and save any changes with a commit or stash before switching.

```powershell
git status --short
git remote
```

If `upstream` is missing, add the original course repository once, not your fork:

```powershell
git remote add upstream https://github.com/pradofernando/cms-github-copilot-beginners-lab
```

Fetch the course branches, then choose **one** starting point:

```powershell
git fetch upstream
```

- **Day 2:** `git switch --no-track -c my-day2 upstream/checkpoint/day2-start`
- **Day 3:** `git switch --no-track -c my-day3 upstream/checkpoint/day3-start`

If you already created one of those local branches, use `git switch my-day2` or `git switch my-day3` instead. Restart the app and rerun your track's tests after switching. These commands do not push changes to your fork.

Using a ZIP? Save your work. On the original repository page, choose the checkpoint branch, select Code > Download ZIP and open it in a separate folder.

## Troubleshooting

| Symptom | Next step |
| --- | --- |
| VS Code cannot find the SQL or web resources | Open the repository root. Keep `db`, `web`, `java`, and `python` together. Run track commands from the indicated subfolder. |
| `java` works but `javac` is missing | Install or select a full JDK 21. Reopen the terminal and check both version commands. |
| Maven cannot download its distribution or dependencies | Check network access and your approved proxy or package mirror settings. Do not disable certificate checks or paste credentials into the repository. |
| Python cannot import `app` or `fastapi` | Run from `python`. Use the same virtual environment executable for installation, tests, and Uvicorn. |
| The port is already in use | Stop your previous instance with **Ctrl+C**, or run Uvicorn with `--port 8001` or the Java JAR with `--server.port=8081`. Open the matching URL. |
| License report returns HTTP 500 | The server responded, but the report failed. Record the original error, state and date. Compare with MD on the same date for the bug hunt. |
| The browser cannot reach the lab server | Check the terminal and the local URL. If the server stopped, ask **Lab Setup** to `Restart my app`, then choose **Try again**. |
| Changes are not visible | Restart the server. Rebuild the Java package if running from a JAR, then hard refresh the browser with **Ctrl+Shift+R** (**Cmd+Shift+R** on macOS). |
| Preferences disappear | Use the same browser, host, and port. Private browsing or blocked site storage can prevent preferences from surviving a reload. |

When requesting help, share your track, the command you ran, and a short sanitized error message. Never share real records, access tokens, or confidential system information.
