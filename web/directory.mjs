export const states = { MD: "Maryland", VA: "Virginia", DC: "District of Columbia", PA: "Pennsylvania" };
export const labels = {
  ACTIVE: "Active", EXPIRING_SOON: "Expiring soon", EXPIRED: "Expired", SUSPENDED: "Suspended",
};

export function routeFor(hash) {
  const [name, query] = hash.slice(1).split("?");
  const view = ["directory", "report", "saved", "checklist"].includes(name) ? name : "home";
  const params = new URLSearchParams(query);
  const state = view === "directory" ? params.get("state") ?? "" : "";
  const task = params.get("task");
  return task ? { view, state, task } : { view, state };
}

export function requestAdvice(view, status) {
  if (status === undefined) {
    return 'The browser could not reach the lab server. Check its terminal. If the server stopped, ask Lab Setup: "Restart my app".';
  }
  if (view === "report" && status === 500) {
    return "The server responded (HTTP 500), but the License report failed. Record the state and date, then try MD on the same date for comparison.";
  }
  return "";
}

export function isLabView(view) {
  return view === "home" || view === "checklist";
}

export function stateQuery(input) {
  const text = input.trim().toLowerCase();
  if (!text) return "";
  const match = Object.keys(states).find(code => states[code].toLowerCase() === text);
  return match ?? input;
}

export function endpoint({ view, state, specialty = "", page, pageSize, asOf }) {
  const params = new URLSearchParams({ state });
  if (view === "report") {
    params.set("asOf", asOf);
    return `/providers/report?${params}`;
  }
  if (view === "saved") {
    params.set("pageSize", "all");
  } else {
    const term = specialty.trim();
    if (term) params.set("specialty", term);
    params.set("page", page);
    if (pageSize) params.set("pageSize", pageSize);
  }
  return `/providers?${params}`;
}

function localPage(items, page, pageSize) {
  const total = items.length;
  const size = pageSize === "all" ? Math.max(1, total) : pageSize;
  const pages = Math.ceil(total / size);
  const current = Math.max(1, Math.min(page, pages));
  const start = (current - 1) * size;
  return { items: items.slice(start, start + size), total, page: current, pages };
}

export function resultsFor({ view, standing, page = 1, pageSize = 10 }, data, saved) {
  if (view === "directory") {
    return { ...data, pages: Math.ceil(data.total / data.pageSize) };
  }
  if (view === "saved") {
    const items = data.items.filter(provider => saved.has(provider.id));
    return localPage(items, page, pageSize);
  }
  const counts = { "": data.total };
  const items = [];
  for (const row of data.items) {
    counts[row.standing] = (counts[row.standing] ?? 0) + 1;
    if (!standing || row.standing === standing) {
      items.push({ ...row.provider, standing: row.standing, description: row.description });
    }
  }
  return { ...localPage(items, page, pageSize), counts };
}

export function pageLinks(page, pages) {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const center = Math.max(3, Math.min(page, pages - 2));
  const links = [center - 1, center, center + 1];
  if (center > 3) links.unshift("...");
  if (center < pages - 2) links.push("...");
  return [1, ...links, pages];
}

export function readSize(value) {
  if (value === null) return 10;
  if (value === "all") return value;
  const number = Number(value);
  if (Number.isInteger(number) && number >= 1 && number <= 2_147_483_647) return number;
  throw new RangeError("Use a positive whole page size.");
}

export function readSaved(text) {
  const ids = JSON.parse(text ?? "[]");
  if (!Array.isArray(ids) || !ids.every(id => Number.isSafeInteger(id) && id > 0)) {
    throw new TypeError("Saved providers must be a list of provider IDs.");
  }
  return new Set(ids);
}

export function localDay(now) {
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export function calendarDays(iso) {
  const date = new Date(`${iso.slice(0, 7)}-01`);
  const month = date.getUTCMonth();
  const days = Array(42).fill(null);
  let slot = date.getUTCDay();
  while (date.getUTCMonth() === month) {
    days[slot++] = date.toISOString().slice(0, 10);
    date.setUTCDate(date.getUTCDate() + 1);
  }
  return days;
}

export function moveCalendar(iso, { months = 0, days = 0 }, { min, max }) {
  const date = new Date(iso);
  if (months) {
    const day = date.getUTCDate();
    // Day zero of the following month gives us the last available day.
    date.setUTCMonth(date.getUTCMonth() + months + 1, 0);
    date.setUTCDate(Math.min(day, date.getUTCDate()));
  }
  date.setUTCDate(date.getUTCDate() + days);
  if (date < new Date(min)) return min;
  if (date > new Date(max)) return max;
  return date.toISOString().slice(0, 10);
}

const dates = new Intl.DateTimeFormat("en-US", {
  year: "numeric", month: "short", day: "numeric", timeZone: "UTC",
});

export function dateLabel(iso) {
  return dates.format(new Date(iso));
}
