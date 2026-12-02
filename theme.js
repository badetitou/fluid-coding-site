(() => {
  const storageKey = "model-theme";
  const systemTheme = matchMedia("(prefers-color-scheme: dark)");
  let preference = "system";

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") preference = saved;
  } catch (error) {
    if (!(error instanceof DOMException)) throw error;
    console.warn("Unable to read the theme preference.", error);
  }

  function applyTheme() {
    const dark = preference === "dark" || (preference === "system" && systemTheme.matches);
    document.documentElement.classList.toggle("wa-dark", dark);
    document.documentElement.classList.toggle("wa-light", !dark);
    if (preference === "system") {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = preference;
    }
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.content = dark ? "#111827" : "#ffffff";
    });
  }

  // Apply before styles load to avoid flashing the wrong saved theme.
  applyTheme();
  systemTheme.addEventListener("change", applyTheme);

  document.addEventListener("DOMContentLoaded", () => {
    const select = document.querySelector("#theme-select");
    const feedback = document.querySelector(".theme-feedback");
    select.value = preference;
    select.closest(".theme-control").hidden = false;
    select.addEventListener("change", () => {
      preference = select.value;
      applyTheme();
      feedback.hidden = true;
      try {
        if (preference === "system") {
          localStorage.removeItem(storageKey);
        } else {
          localStorage.setItem(storageKey, preference);
        }
      } catch (error) {
        if (!(error instanceof DOMException)) throw error;
        console.warn("Unable to save the theme preference.", error);
        feedback.textContent = "The theme is applied, but this browser cannot save your preference.";
        feedback.hidden = false;
      }
    });
  });
})();
