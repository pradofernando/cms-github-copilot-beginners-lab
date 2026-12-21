# CMS GitHub Copilot Beginners Lab

In this three-day virtual lab, CMS developers learn to use GitHub Copilot by maintaining a **Provider Directory**.

The class meets **9:00 AM-12:00 PM Eastern Time** each day. Choose Java or Python and follow the same exercises in the same browser interface.

> [!IMPORTANT]
> **Synthetic data only. Your fork is public: never add real data.**
> Do not put real provider records, NPIs, patient or member information, PII, PHI, credentials, or internal system details in code, prompts, screenshots, logs, issues, or pull requests.

[Course map](COURSE-MAP.md) | [Lab handouts](labs/) | [Purpose](#what-is-this-app-for) | [Quick start](#start-here-in-5-minutes) | [Java](#java-track) | [Python](#python-track) | [Walkthrough](#try-the-directory) | [API](#api-reference) | [Tests](#build-and-test) | [Troubleshooting](#troubleshooting)

## What is this app for?

Imagine a provider-relations analyst looking for practices in a particular state. The analyst needs to narrow a directory, compare a few practices, and check which licenses need attention in an upcoming review. The Provider Directory lets you work through that scenario with **43 fictional providers** in Maryland, Virginia, the District of Columbia, and Pennsylvania.

The directory is the subject of the course, not the product being deployed. You are the developer maintaining it. You can start with something a user sees, follow the request through the application, change one behavior, and verify the result. GitHub Copilot can help explain unfamiliar code, suggest alternatives, draft tests, and review a change. You decide what the requirement means and which evidence shows that it works.

For example, try changing the number of results on a page. The list changes, but the total number of matching providers should not. That small interaction gives you a way to connect a browser control, a request parameter, a database result, and an automated test.

**This is not a CMS data service, a source of licensing truth, or a clinical tool.** It does not connect to a provider registry, determine eligibility, check network participation, or confirm whether a practice accepts referrals. Never use these records to make a real-world decision.

### How the three days fit together

| Day | What you practice | What you use in the app |
| --- | --- | --- |
| 1: Understand and debug | Give Copilot useful context, trace a request, make a small edit, and verify a symptom. | Directory search, license reports, the shared data, and a [sample log](samples/app.log). |
| 2: Test and change | Turn a story into examples, write tests first, and plan a refactor that preserves behavior. | [Specialty-filter story](backlog/ISSUE-03-filter-by-specialty.md), track tests, and the report builder. |
| 3: Review and extend | Review code critically, practice secure coding, and use instructions, agents, and skills. | The [CSV export story](backlog/ISSUE-05-export-csv.md) and your proposed changes. |

The backlog files are **requests for future work**, not features you need to find in the starting interface. Follow the instructor's checkpoint for the current day.

## Start here in 5 minutes

1. **Fork** the [CMS GitHub Copilot Beginners Lab](https://github.com/pradofernando/cms-github-copilot-beginners-lab). Leaving **Copy the main branch only** checked is fine. Class checkpoints come from the original repository.
2. **Clone your fork.** In your fork, select **Code > HTTPS** and copy the URL. Replace `YOUR-FORK-URL` below with that address.
3. **Open the repository root in VS Code.** You should see `db`, `java`, `python`, and `web` together. Opening only one track leaves out the shared resources.
4. **Start one track.** In VS Code Chat, select **Lab Setup** in the agent picker and type `Set me up for Day 1.` Choose Java or Python and review each command before approval. The [Java](#java-track) and [Python](#python-track) commands below also work without an agent.

```powershell
git clone YOUR-FORK-URL cms-github-copilot-beginners-lab
cd cms-github-copilot-beginners-lab
code .
```

If `code` is not on your PATH, use **File > Open Folder** in VS Code. The first run needs internet access to download dependencies. After that, the app uses the local API, local artwork, and an in-memory database. No database server, cloud subscription, API key, or front-end build is required.

### Can't fork?

Use **Code > Download ZIP**, extract the archive, and open the extracted folder. Or clone the original lab repository directly:

```powershell
git clone https://github.com/pradofernando/cms-github-copilot-beginners-lab
```

The application and exercises run locally. A ZIP has no Git history or remotes; use a clone if you want to switch to a course checkpoint.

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

Open the local URL for your track, **not** the HTML file directly. **Home** explains the lab, offers a first search and outlines the three days. Choose **Open directory** to start exploring. Use **Home** in the navigation bar to return at any time.

For a clue during the [Day 1 bug hunt](labs/day1-bug-hunt.md), go to **Home > Start in VS Code > Day 1 hints**. Select any of the four questions to copy it, then paste it into Copilot Chat. Ask for one observation to make, not the solution.

1. **Orient yourself.** A fresh browser starts with all 43 practices and 10 results per page. The count next to the heading is the total matching the current selection, not just the cards on screen.
2. **Choose a state.** Enter `Maryland` or `MD`, use a quick-search button, or select the corresponding pin on the illustrated map. Choose **All states** to clear the filter. The illustration is a navigation aid, not a map of real locations.
3. **Control the result size.** Open **Per page**. Choose 5, 10, 15, 20, 25, 50, **All**, or **Custom**. For example, Maryland has 11 practices. Choose 5 and use the arrows or numbered buttons to browse the three pages. A new size starts at page 1.
4. **Compare layouts.** Use the grid and list buttons to switch between illustrated provider cards and compact rows. Open a provider for the state, specialty, synthetic NPI, license status on file, and expiration date. The arrows in the panel move through the current page.
5. **Build a shortlist.** Use the bookmark on a card or **Save provider** in the detail panel. Open **Saved** to review those records. Select the bookmark again to remove a provider. **Copy NPI** copies only the fictional identifier.
6. **Review licenses.** Open **License report**, choose an **As of** date, then narrow the report using the state pins or buttons. Select a standing to inspect that group. Select **All licenses** to clear it. The group counts describe the full state selection, not just the visible page.
7. **Change the lighting.** Use the sun/moon switch in the header to toggle light and dark mode. The illustration changes with the theme. On a first visit, the page follows the system color preference.

### Reading the license report

The **license on file** is the value stored with the practice. The **report standing** is a view of that record for a chosen date. A difference between the two does not change the underlying record. For example, a practice can have an active license on file and appear in the report's upcoming renewals.

| Standing | How to use it in the exercise |
| --- | --- |
| Active | Review active records outside the upcoming renewal group. |
| Expiring soon | Inspect the next 30 days of renewals. The report displays the end of the window. |
| Expired | Review records recorded or calculated as expired. |
| Suspended | Review records marked suspended, separately from renewals. |

The browser opens the report at **March 15, 2026** so the class can compare results. **Today** switches to your browser's current date. This is a calculation over one fictional dataset, not a historical audit trail.

### Keyboard and preferences

| Shortcut | Action |
| --- | --- |
| `/` | Focus state search in Directory or Saved. |
| Left / Right arrow | Change pages, or move between providers in the open panel. |
| `S` | Save or unsave the open provider. |
| `D` | Switch light and dark modes. |
| `?` | Open keyboard help. |
| `Esc` | Close a dialog. |

The browser saves the color choice, page size, and bookmarked provider IDs locally. It does not send these preferences to an account. Different browsers, hostnames, and ports have separate storage, so the two tracks can have different shortlists. Clearing site data removes those preferences. Restarting the API does not.

## How the pieces fit together

Both applications serve the same [HTML page](web/index.html), styles, JavaScript, and original SVG artwork. Both read the same [schema](db/schema.sql) and [seed](db/seed.sql). You can run both on their default ports to compare behavior, but only one is needed for class.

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

- **Day 2:** `git switch -c my-day2 upstream/checkpoint/day2-start`
- **Day 3:** `git switch -c my-day3 upstream/checkpoint/day3-start`

If you already created one of those local branches, use `git switch my-day2` or `git switch my-day3` instead. Restart the app and rerun your track's tests after switching. These commands do not push changes to your fork.

## Troubleshooting

| Symptom | Next step |
| --- | --- |
| VS Code cannot find the SQL or web resources | Open the repository root. Keep `db`, `web`, `java`, and `python` together. Run track commands from the indicated subfolder. |
| `java` works but `javac` is missing | Install or select a full JDK 21. Reopen the terminal and check both version commands. |
| Maven cannot download its distribution or dependencies | Check network access and your approved proxy or package mirror settings. Do not disable certificate checks or paste credentials into the repository. |
| Python cannot import `app` or `fastapi` | Run from `python`. Use the same virtual environment executable for installation, tests, and Uvicorn. |
| The port is already in use | Stop your previous instance with **Ctrl+C**, or run Uvicorn with `--port 8001` or the Java JAR with `--server.port=8081`. Open the matching URL. |
| The interface loads but no data appears | Open `/providers` on the same host and port. Confirm the server is running, then clear the state selection and retry. |
| Changes are not visible | Restart the server. Rebuild the Java package if running from a JAR, then refresh the browser. |
| Preferences disappear | Use the same browser, host, and port. Private browsing or blocked site storage can prevent preferences from surviving a reload. |

When requesting help, share your track, the command you ran, and a short sanitized error message. Never share real records, access tokens, or confidential system information.
