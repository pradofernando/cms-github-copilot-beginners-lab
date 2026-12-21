import { dateLabel, labels, readSaved, states } from "./directory.mjs";
import { $, all, announce } from "./views.js";

const storageKey = `${document.documentElement.dataset.lab}.providers`;
const icons = {
  Cardiology: "heart", Pediatrics: "baby", Neurology: "brain", Orthopedics: "bone",
  "Family Medicine": "scope", Dermatology: "drop", Ophthalmology: "eye",
  Psychiatry: "mind", Dentistry: "tooth",
};
const profile = $("#profile");
let providers = [];
let current = 0;
let reportDate;

function loadSaved() {
  try {
    return readSaved(localStorage.getItem(storageKey));
  } catch (error) {
    console.error("Could not read bookmarks", error);
    announce("Saved providers could not be loaded.");
    return new Set();
  }
}

export const saved = loadSaved();
$("#saved-count").textContent = saved.size;

function mark(button, id) {
  const selected = saved.has(id);
  button.dataset.provider = id;
  button.setAttribute("aria-pressed", selected);
  button.title = selected ? "Remove from saved" : "Save provider";
  if (button.querySelector("span")) button.querySelector("span").textContent = selected ? "Saved" : "Save provider";
}

export function toggleSaved(button) {
  const id = Number(button.dataset.provider);
  if (saved.has(id)) saved.delete(id);
  else saved.add(id);
  $("#saved-count").textContent = saved.size;
  for (const item of all(`[data-provider="${id}"]`)) mark(item, id);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...saved]));
    announce(saved.has(id) ? "Provider saved" : "Removed from saved");
  } catch (error) {
    console.error("Could not store bookmarks", error);
    announce("Browser storage unavailable. Changes will last only until refresh.");
  }
}

function badge(element, status) {
  element.dataset.status = status;
  element.textContent = labels[status];
}

function identify(element, provider) {
  const symbol = icons[provider.specialty] ?? "scope";
  element.dataset.icon = symbol;
  element.querySelector(".emblem use").setAttribute("href", `icons.svg#${symbol}`);
  element.querySelector(".specialty").textContent = provider.specialty ?? "Not listed";
  badge(element.querySelector(".badge"), provider.status);
  const save = element.querySelector(".save");
  mark(save, provider.id);
  if (element !== profile) save.setAttribute("aria-label", `Save ${provider.name}`);
}

function card(provider, index) {
  const element = $("#card").content.firstElementChild.cloneNode(true);
  element.dataset.region = provider.state;
  identify(element, provider);
  element.querySelector("strong").textContent = provider.name;
  element.querySelector(".location span").textContent = states[provider.state];
  element.querySelector(".number").textContent = `NPI ${provider.npi}`;
  if (provider.standing) {
    element.querySelector(".specialty").textContent = provider.description;
    element.querySelector(".number").textContent = `Expiry: ${dateLabel(provider.expiresOn)}`;
    badge(element.querySelector(".badge"), provider.standing);
  }
  element.querySelector(".open").onclick = () => openProfile(index);
  return element;
}

export function showProviders(items, asOf) {
  providers = items;
  reportDate = asOf;
  $("#cards").replaceChildren(...items.map(card));
}

function openProfile(index) {
  current = index;
  const provider = providers[current];
  identify(profile, provider);
  $("#name").textContent = provider.name;
  $("#state").textContent = states[provider.state];
  $("#npi").textContent = provider.npi;
  $("#expiry").textContent = dateLabel(provider.expiresOn);
  $("#standing-row").hidden = !provider.standing;
  if (provider.standing) {
    $("#standing-row dt").textContent = `As of ${dateLabel(reportDate)}`;
    badge($("#standing-row dd"), provider.standing);
  }
  $("#feedback").textContent = "";
  $('#profile [data-step="-1"]').disabled = current === 0;
  $('#profile [data-step="1"]').disabled = current === providers.length - 1;
  if (!profile.open) profile.showModal();
}

export function stepProfile(delta) {
  const next = current + delta;
  if (next >= 0 && next < providers.length) openProfile(next);
}

$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("#npi").textContent);
    announce("NPI copied");
  } catch (error) {
    console.error("Could not copy NPI", error);
    announce("Clipboard unavailable. Select the NPI to copy it manually.");
  }
};

for (const dialog of all("dialog")) {
  dialog.querySelector(".close").onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target === dialog && !dialog.matches(":hover")) dialog.close();
  };
}
