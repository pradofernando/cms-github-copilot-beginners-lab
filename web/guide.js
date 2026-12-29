import { guideSteps } from "./guide-steps.mjs";
import { $, announce, copyRow, enableCopy } from "./views.js";

const start = $("#quick-start");
const panel = $("#quick-panel");
const hint = $("#quick-hint");
const back = $("#quick-back");
const next = $("#quick-next");
const title = $("#quick-title");
const pageNames = {
  home: "Home", directory: "Directory", report: "License report", saved: "Saved", checklist: "Checklist",
};

export function setupGuide(showMarylandReport) {
  let view, current, target;
  let index = 0;

  function refresh() {
    if (panel.hidden) return;
    const steps = guideSteps(view, {
      hasRows: $("#cards").childElementCount > 0,
      hasStandings: !$("#standings").hidden,
      hasBookmarks: $("#saved-count").textContent !== "0",
    });
    index = Math.min(index, steps.length - 1);
    const step = steps[index];
    if (step !== current) {
      current = step;
      hint.open = false;
      title.textContent = step.title;
      $("#quick-why").textContent = step.why;
      $(".quick-try > span").textContent = step.tryIt;
      $("#quick-find span").textContent = step.example ? "Try MD example" : "Show me";
      $("#quick-prompt").innerHTML = copyRow(step.prompt, `Copilot hint: ${step.title}`);
      enableCopy($("#quick-prompt .copy"));
      $(".quick-body").scrollTop = 0;
    }
    $("#quick-progress").max = steps.length;
    $("#quick-progress").value = index + 1;
    $("#quick-count").textContent = `${index + 1} of ${steps.length}`;
    back.disabled = index === 0;
    $("#quick-next span").textContent = index === steps.length - 1 ? "Done" : "Next";
    target?.classList.remove("guide-target");
    target = $(step.target);
    target?.classList.add("guide-target");
  }

  function hide(restoreFocus = true) {
    if (panel.hidden) return false;
    target?.classList.remove("guide-target");
    target = current = null;
    hint.open = false;
    panel.hidden = true;
    start.hidden = false;
    start.setAttribute("aria-expanded", "false");
    if (restoreFocus) start.focus({ preventScroll: true });
    return true;
  }

  function open() {
    start.hidden = true;
    start.setAttribute("aria-expanded", "true");
    panel.hidden = false;
    refresh();
    title.focus({ preventScroll: true });
  }

  function reset(page) {
    hide(false);
    view = page;
    index = 0;
    $("#quick-page").textContent = `${pageNames[page]} guide`;
  }

  start.onclick = open;
  $("#quick-hide").onclick = () => hide();
  $(".setup [role=tablist]").addEventListener("click", refresh);
  $("#filter-help").onclick = () => {
    index = 0;
    open();
  };
  back.onclick = () => {
    index--;
    refresh();
    if (back.disabled) title.focus({ preventScroll: true });
  };
  next.onclick = () => {
    if (++index === $("#quick-progress").max) {
      index = 0;
      hide();
    } else refresh();
  };
  panel.onkeydown = event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    event.stopPropagation();
    if (!event.repeat) (event.key === "ArrowLeft" ? back : next).click();
  };

  $("#quick-find").onclick = async () => {
    hint.open = false;
    if (current.example) {
      await showMarylandReport();
      if (panel.hidden || view !== "report" || index !== 0 || $("#standings").hidden) return;
      index = 1;
    }
    refresh();
    if (!target || target.closest("[hidden], [inert]")) {
      announce("That control isn't available yet. Check the page results and try again.");
      return;
    }
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "center" });
  };

  // Leave enough room to bring the last control above the open guide, even on a phone.
  new ResizeObserver(() => {
    const space = panel.hidden ? 0 : panel.offsetHeight + 36;
    document.documentElement.style.setProperty("--guide-room", `${space}px`);
    if (!target) return;
    const control = target.getBoundingClientRect();
    const guide = panel.getBoundingClientRect();
    if (control.right > guide.left && control.bottom > guide.top - 8 && control.top < innerHeight) {
      target.scrollIntoView({ block: "center" });
    }
  }).observe(panel);
  hint.ontoggle = () => {
    const body = $(".quick-body");
    body.scrollTop = hint.open ? body.scrollHeight : 0;
  };
  return { refresh, reset, hide, toggle: () => panel.hidden ? open() : hide() };
}
