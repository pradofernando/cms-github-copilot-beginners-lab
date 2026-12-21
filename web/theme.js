(() => {
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)");
  const key = `${root.dataset.lab}.theme`;
  let preference;
  try {
    preference = localStorage.getItem(key);
  } catch (error) {
    console.warn("Cannot read the saved color mode", error);
  }
  const systemTheme = () => system.matches ? "dark" : "light";
  root.dataset.theme = preference === "dark" || preference === "light" ? preference : systemTheme();

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector("#theme");
    function apply(theme) {
      root.dataset.theme = theme;
      toggle.setAttribute("aria-checked", theme === "dark");
      toggle.title = `Switch to ${theme === "dark" ? "light" : "dark"} mode (D)`;
    }
    apply(root.dataset.theme);
    system.addEventListener("change", () => {
      if (!preference) apply(systemTheme());
    });

    toggle.onclick = () => {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      if (!document.hidden && document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const rect = toggle.getBoundingClientRect();
        root.style.setProperty("--switch-x", `${rect.left + rect.width / 2}px`);
        document.startViewTransition(() => apply(preference));
      } else {
        apply(preference);
      }
      try {
        localStorage.setItem(key, preference);
      } catch (error) {
        console.warn("Cannot store the selected color mode", error);
        const toast = document.querySelector("#toast");
        toast.textContent = "Color mode changed for this visit only.";
        setTimeout(() => { toast.textContent = ""; }, 3500);
      }
    };
  });
})();
