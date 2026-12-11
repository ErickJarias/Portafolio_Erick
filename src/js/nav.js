/**
 * Navegación accesible móvil y seguimiento discreto de sección activa.
 */
(function initNavigation() {
  const toggle = document.getElementById("navToggle");
  const navList = document.getElementById("primaryNavList");

  if (toggle && navList) {
    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      navList.classList.remove("is-open");
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      navList.classList.toggle("is-open", !isOpen);
    });

    navList.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navList.classList.contains("is-open")) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  // Seguimiento discreto de secciones en la página principal
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll('#primaryNavList a[href^="/#"]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const hash = `/#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === hash);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
})();
