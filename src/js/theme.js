/**
 * Selector de tema accesible y persistente.
 * Respeta la preferencia del sistema cuando no existe una selección guardada.
 * Al volver al esquema que coincide con el sistema, elimina la anulación guardada.
 */
(function initThemeController() {
  const STORAGE_KEY = "ea-color-scheme";
  const root = document.documentElement;
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const toggleBtn = document.getElementById("themeToggle");
  const labelEl = toggleBtn?.querySelector(".theme-toggle__label");

  const getSystemTheme = () =>
    window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";

  const getStoredTheme = () => {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  };

  const getEffectiveTheme = () => getStoredTheme() || getSystemTheme();

  const syncUI = () => {
    const stored = getStoredTheme();
    const effective = stored || getSystemTheme();

    if (stored) {
      root.setAttribute("data-theme", stored);
      if (metaScheme) metaScheme.setAttribute("content", stored);
    } else {
      root.removeAttribute("data-theme");
      if (metaScheme) metaScheme.setAttribute("content", "light dark");
    }

    if (toggleBtn) {
      const nextLabel = effective === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro";
      toggleBtn.setAttribute("aria-label", nextLabel);
      toggleBtn.setAttribute("title", nextLabel);
      if (labelEl) {
        labelEl.textContent = effective === "dark" ? "Claro" : "Oscuro";
      }
    }
  };

  toggleBtn?.addEventListener("click", () => {
    const current = getEffectiveTheme();
    const target = current === "dark" ? "light" : "dark";
    const system = getSystemTheme();

    try {
      if (target === system) {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, target);
      }
    } catch {
      root.setAttribute("data-theme", target);
    }

    syncUI();
  });

  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      syncUI();
    }
  });

  window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", syncUI);

  syncUI();
})();
