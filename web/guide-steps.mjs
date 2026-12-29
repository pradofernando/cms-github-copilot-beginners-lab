const home = [
  {
    title: "Pick up today's lab",
    why: "The day tabs change the schedule and handout, not your Git branch.",
    tryIt: "In You're set up, choose your day. Open the handout it names in VS Code.",
    target: '.setup [role="tab"][aria-selected="true"]',
    prompt: "I have today's lab handout open. What should I observe in the app before editing anything? Give me one hint.",
  },
  {
    title: "Get one clue at a time",
    why: "The hints let you investigate a symptom without giving away the fix.",
    tryIt: "Expand your day's hints. Try a nudge before choosing Show more.",
    target: ".setup [role=tabpanel]:not([hidden]) .hints summary",
    prompt: "Ask me what I tried, what I expected and what I saw. Then suggest one thing to check. Don't write code.",
  },
  {
    title: "Try your first search",
    why: "Quick tour walks you through finding and saving a fictional Maryland practice.",
    tryIt: "Open Quick tour and choose Try Maryland. Look for Bluefin Health.",
    target: "#tour-start",
    prompt: "Help me follow the Maryland search from the browser to the data in my track. Name the first file to read and why. Don't edit it.",
  },
];

const checklist = [
  {
    title: "Record your own progress",
    why: "Earlier days marked Included come with the checkpoint. You control the remaining checkmarks.",
    tryIt: "Choose Details for steps, a completion check and a Copilot hint. Next up opens your first unfinished task.",
    target: "#check-days input:enabled",
    prompt: "Ask me for evidence that I completed my current lab step. Help me identify one more check without giving away the solution.",
  },
  {
    title: "Show how far you've come",
    why: "The summary lists completed tasks by day and suggests what to try next.",
    tryIt: "Choose Share progress to preview the summary. Copy it only if you want to share it.",
    target: "#share-progress",
    prompt: "Based on my lab checklist summary, suggest one question to guide my next step. Don't edit my code.",
  },
];

const search = {
  title: "Find practices by state",
  why: "A state limits the directory to practices in that region.",
  tryIt: "Choose MD or type Maryland and press Search. Look for 11 matches.",
  target: '.states [data-state="MD"]',
  prompt: "Which request does the Directory send when I choose MD? Give me one clue about where to look, without editing anything.",
};

const licenses = {
  title: "Looking for Expiring soon?",
  why: "Directory badges show the license on file. Filters for a particular date live in License report.",
  tryIt: "Open License report, choose MD, then select Expiring soon or Expired.",
  target: 'nav a[href="#report"]',
  prompt: "How can I compare a license on file with its standing on a chosen date? Suggest one observation in the app, not a fix.",
};

const paging = {
  title: "Compare the page and the total",
  why: "Per page limits the cards you see, not the number of matches.",
  tryIt: "In Maryland, set Per page to 5. Compare the first page with the total next to Maryland.",
  target: "#page-size",
  prompt: "Maryland has 11 matches with 5 per page. Help me predict how many cards belong on each page. Don't change the code.",
};

const bookmark = {
  title: "Build a shortlist",
  why: "A bookmark keeps a practice handy while you compare others.",
  tryIt: "Open a card to see its license details, or select its bookmark and visit Saved.",
  target: "#cards .save",
  prompt: "What should I check in Saved after bookmarking one fictional practice? Give me a small manual test, not code.",
};

const allStates = {
  title: "Widen the search",
  why: "An empty list can mean that nothing matches the current state.",
  tryIt: "Choose All states to clear the state filter and compare the total.",
  target: '.states [data-state=""]',
  prompt: "My search looks empty. Help me distinguish no matches from a failed request. Give me one check without changing code.",
};

const reportExample = {
  title: "Find the license filters",
  why: "The status cards appear after a report loads. You can still choose MD if All states shows an error.",
  tryIt: "Use MD as of March 15, 2026. Look for one practice expiring soon and one expired.",
  target: '.states [data-state="MD"]',
  example: true,
  prompt: "I'm comparing All states and MD on the same report date. What evidence should I record before debugging? One hint, no fixes.",
};

const standings = {
  title: "The counts are buttons",
  why: "Active, Expiring soon, Expired and Suspended narrow the list. The cards still count the whole region.",
  tryIt: "Select Expiring soon, then Expired. Choose All licenses to clear the filter.",
  target: '#standings [data-status="EXPIRING_SOON"]',
  prompt: "Why might the list shrink while the All licenses count stays the same? Point me to one comparison I can make. Don't edit code.",
};

const dates = {
  title: "Check the 30-day window",
  why: "As of sets the start of the renewal window. Today uses your device's date.",
  tryIt: "Open the calendar to type a year and pick a month and day. Choose Lab date to return to March 15, 2026. For MD, look for a window ending April 14.",
  target: "#open-calendar",
  prompt: "How can I test the end of a 30-day window by changing just the report date? Give me a hint, not the answer.",
};

const compare = {
  title: "Compare both statuses",
  why: "A practice can be active on file and still need a renewal soon.",
  tryIt: "Open a row. Compare License on file, Expiration date and the As of standing.",
  target: "#cards .open",
  prompt: "Help me tell which license fields are stored and which are calculated for the report. Suggest where to look, without editing.",
};

const clearStanding = {
  title: "Return to all licenses",
  why: "A group can have zero records without the whole report being empty.",
  tryIt: "Select All licenses to see the other groups for the same state and date.",
  target: '#standings [data-status=""]',
  prompt: "Suggest one way to check that clearing a standing keeps my report date and state. No code, please.",
};

const firstSave = {
  title: "Add your first bookmark",
  why: "Saved starts empty. Only the practices you bookmark appear here.",
  tryIt: "Go to Directory, choose MD, bookmark Bluefin Health, then come back to Saved.",
  target: 'nav a[href="#directory"]',
  prompt: "Walk me through checking one bookmark in this fictional directory. Give me the first step only, without changing code.",
};

const savedCount = {
  title: "Check your shortlist",
  why: "The number beside Saved counts bookmarks in this browser. Switching tracks or browsers can give you a different list.",
  tryIt: "Compare the Saved count with the results here. Use the same browser and port when you return.",
  target: 'nav a[href="#saved"]',
  prompt: "My saved list looks different between tracks. What browser setting or address should I compare first? Give me one hint, no edits.",
};

const savedSearch = {
  title: "Search within Saved",
  why: "A state search here looks only at bookmarks. Other practices stay saved.",
  tryIt: "Search for a state, then choose All states to bring the full shortlist back.",
  target: "#query",
  prompt: "Suggest one way to check that filtering Saved hides bookmarks without removing them. Don't write code.",
};

const remove = {
  title: "Take a practice off the list",
  why: "Removing a bookmark changes your list, not the Directory.",
  tryIt: "Select a filled bookmark to remove it. You can add it back from Directory.",
  target: "#cards .save",
  prompt: "How can I verify a practice is still in Directory after I remove its bookmark? Give me a hint, not code.",
};

export function guideSteps(view, { hasRows, hasStandings, hasBookmarks }) {
  switch (view) {
    case "home": return home;
    case "checklist": return checklist;
    case "directory": return [search, licenses, paging, hasRows ? bookmark : allStates];
    case "report": return hasStandings
      ? [reportExample, standings, dates, hasRows ? compare : clearStanding]
      : [reportExample, dates];
    case "saved": return hasBookmarks
      ? [savedCount, savedSearch, hasRows ? remove : allStates]
      : [firstSave, savedCount];
    default: throw new RangeError(`Unknown guide page: ${view}`);
  }
}
