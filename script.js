/**
 * PORTAFOLIO 2027 — ERICK ARIAS
 * Interactividad: Intro 3D (Mano + Carpeta que se abre), Paleta de Comandos <dialog> ⌘K,
 * Cuadrícula reactiva, Anillos SVG, Línea de contacto SVG, Chroma Avatar y Widgets en vivo.
 */

document.addEventListener("DOMContentLoaded", () => {
  const typewriterCtrl = initTypewriter();
  const folderIntroCtrl = initFolderIntro(() => typewriterCtrl?.restart());
  initThemeToggle();
  initBlueprintGridSpotlight();
  initNavigation();
  initScrollSpy();
  initCommandPalette(folderIntroCtrl);
  initProfileVideo();
  initSpotlightGlow();
  initScrollAnimations();
  initToolRings();
  initContactRibbon();
  initCopyEmail();
  initCountUp();
  initProjectFilter();
  initMatchClock();
  initSportsMicroUpdates();
  initChartAnimation();
  initTimelineProgress();
  initContactForm();
  initBackToTop();
});

/* ==========================================================================
   1. Intro Cinemática 3D: Mano + Carpeta que se abre y revela el contenido real
   ========================================================================== */
function initFolderIntro(onComplete) {
  const intro = document.getElementById("folderIntro");
  const assembly = document.getElementById("folderAssembly");
  const skipBtn = document.getElementById("skipIntroBtn");
  const progressFill = document.getElementById("introProgressFill");
  const percentEl = document.getElementById("introPercent");
  const hintEl = document.getElementById("folderOpenHint");
  const replayHeroBtn = document.getElementById("replayIntroHeroBtn");
  const replayFooterBtn = document.getElementById("replayIntroFooterBtn");

  if (!intro || !assembly) {
    document.body.classList.remove("intro-active");
    return { replay: () => {} };
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timers = [];
  let progressRaf = null;
  let hasOpened = false;

  const clearAllTimers = () => {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
    if (progressRaf) {
      cancelAnimationFrame(progressRaf);
      progressRaf = null;
    }
  };

  const finishIntro = () => {
    clearAllTimers();
    intro.classList.add("is-done");
    intro.setAttribute("aria-hidden", "true");
    document.body.classList.remove("intro-active");
    if (typeof onComplete === "function") onComplete();
  };

  const triggerOpenSequence = () => {
    if (hasOpened) return;
    hasOpened = true;
    clearAllTimers();

    if (progressFill) progressFill.style.width = "100%";
    if (percentEl) percentEl.textContent = "100%";
    if (hintEl) {
      hintEl.innerHTML = '<span class="hint-dot"></span> Desplegando portafolio...';
    }

    // Fase 1: Mano se retira y tapa frontal se abre hacia adelante en 3D
    intro.classList.add("is-opening");

    // Fase 2: Hoja real interior emerge y se expande hacia el Hero
    timers.push(
      setTimeout(() => {
        intro.classList.add("is-revealing");
      }, 760)
    );

    // Fase 3: Desvanece cortina e inicia experiencia interactiva
    timers.push(
      setTimeout(() => {
        finishIntro();
      }, 1320)
    );
  };

  const runIntro = () => {
    clearAllTimers();
    hasOpened = false;

    if (prefersReduced) {
      finishIntro();
      return;
    }

    intro.removeAttribute("aria-hidden");
    intro.classList.remove("is-opening", "is-revealing", "is-done");
    document.body.classList.add("intro-active");

    if (progressFill) progressFill.style.width = "0%";
    if (percentEl) percentEl.textContent = "00%";
    if (hintEl) {
      hintEl.innerHTML = '<span class="hint-dot"></span> Clic para abrir o espera...';
    }

    const duration = 1250;
    const startTime = performance.now();

    const tickProgress = (now) => {
      if (hasOpened) return;
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      if (progressFill) progressFill.style.width = `${pct}%`;
      if (percentEl) percentEl.textContent = `${String(pct).padStart(2, "0")}%`;

      if (pct < 100) {
        progressRaf = requestAnimationFrame(tickProgress);
      } else {
        triggerOpenSequence();
      }
    };

    progressRaf = requestAnimationFrame(tickProgress);
  };

  // Inclinación 3D sutil con el cursor mientras la carpeta está cerrada
  intro.addEventListener("pointermove", (e) => {
    if (hasOpened || prefersReduced) return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    assembly.style.transform = `rotateY(${(nx * 5).toFixed(2)}deg) rotateX(${(-ny * 4).toFixed(2)}deg)`;
  });

  // Abrir al instante al hacer clic o presionar Enter/Espacio en la carpeta
  assembly.addEventListener("click", () => {
    assembly.style.transform = "";
    triggerOpenSequence();
  });

  assembly.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      assembly.style.transform = "";
      triggerOpenSequence();
    }
  });

  skipBtn?.addEventListener("click", finishIntro);

  const replay = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    assembly.style.transform = "";
    runIntro();
  };

  replayHeroBtn?.addEventListener("click", replay);
  replayFooterBtn?.addEventListener("click", replay);

  runIntro();
  return { replay };
}

/* ==========================================================================
   2. Tema Dual 2027 (Dark Carbon por defecto + Modo Claro Editorial)
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById("themeToggleBtn");
  const html = document.documentElement;
  const metaColorScheme = document.querySelector('meta[name="color-scheme"]');

  const applyTheme = (theme, persist = false) => {
    if (theme === "light") {
      html.setAttribute("data-theme", "light");
      if (metaColorScheme) metaColorScheme.setAttribute("content", "light");
      toggleBtn?.setAttribute("aria-label", "Cambiar a modo oscuro");
      toggleBtn?.setAttribute("title", "Cambiar a modo oscuro");
    } else {
      html.removeAttribute("data-theme");
      if (metaColorScheme) metaColorScheme.setAttribute("content", "dark");
      toggleBtn?.setAttribute("aria-label", "Cambiar a modo claro");
      toggleBtn?.setAttribute("title", "Cambiar a modo claro");
    }
    if (persist) {
      try {
        localStorage.setItem("theme-2027", theme);
      } catch (e) {}
    }
  };

  let initial = "dark";
  try {
    if (localStorage.getItem("theme-2027") === "light") initial = "light";
  } catch (e) {}
  applyTheme(initial, false);

  toggleBtn?.addEventListener("click", () => {
    const isLight = html.getAttribute("data-theme") === "light";
    applyTheme(isLight ? "dark" : "light", true);
  });

  // Sincronización entre pestañas
  window.addEventListener("storage", (e) => {
    if (e.key === "theme-2027") {
      applyTheme(e.newValue === "light" ? "light" : "dark", false);
    }
  });
}

/* ==========================================================================
   3. Cuadrícula Arquitectónica Reactiva al Cursor
   ========================================================================== */
function initBlueprintGridSpotlight() {
  const glow = document.getElementById("gridCursorGlow");
  if (!glow || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let rafPending = false;
  let lastX = window.innerWidth * 0.5;
  let lastY = window.innerHeight * 0.3;

  window.addEventListener(
    "pointermove",
    (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        glow.style.setProperty("--mouse-x", `${lastX}px`);
        glow.style.setProperty("--mouse-y", `${lastY}px`);
        rafPending = false;
      });
    },
    { passive: true }
  );
}

/* ==========================================================================
   4. Navegación Flotante y Menú Móvil
   ========================================================================== */
function initNavigation() {
  const hamburger = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      const expanded = hamburger.getAttribute("aria-expanded") === "true";
      hamburger.setAttribute("aria-expanded", String(!expanded));
      navMenu.classList.toggle("open");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("open");
      });
    });
  }

  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 24);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   5. Scroll Spy Dinámico para Píldora Activa
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", isMatch);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ==========================================================================
   6. Paleta de Comandos Nativa (<dialog> ⌘K según Modern Web Guidance)
   ========================================================================== */
function initCommandPalette(folderIntroCtrl) {
  const dialog = document.getElementById("cmdPalette");
  const openBtn = document.getElementById("cmdOpenBtn");
  const searchInput = document.getElementById("cmdSearchInput");
  const items = Array.from(document.querySelectorAll(".cmd-item"));

  if (!dialog) return;

  const openPalette = () => {
    if (dialog.open) return;
    if (searchInput) searchInput.value = "";
    items.forEach((item) => item.classList.remove("is-hidden"));
    dialog.showModal();
  };

  openBtn?.addEventListener("click", openPalette);

  // Atajo Ctrl+K / Cmd+K
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dialog.open) {
        dialog.close();
      } else {
        openPalette();
      }
    }
  });

  // Fallback light-dismiss cuando el navegador no soporta closedby="any"
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    });
  }

  // Filtrado en vivo
  searchInput?.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    items.forEach((item) => {
      const text = `${item.textContent} ${item.dataset.keywords || ""}`.toLowerCase();
      item.classList.toggle("is-hidden", Boolean(q) && !text.includes(q));
    });
  });

  searchInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const firstVisible = items.find((item) => !item.classList.contains("is-hidden"));
      if (firstVisible) {
        e.preventDefault();
        firstVisible.click();
      }
    }
  });

  // Ejecutar comando seleccionado
  items.forEach((item) => {
    item.addEventListener("click", () => {
      const cmd = item.dataset.cmd || "";
      dialog.close();

      if (cmd.startsWith("nav:")) {
        const target = document.querySelector(cmd.slice(4));
        target?.scrollIntoView({ behavior: "smooth" });
      } else if (cmd === "action:replay-intro") {
        folderIntroCtrl?.replay();
      } else if (cmd === "action:toggle-theme") {
        document.getElementById("themeToggleBtn")?.click();
      } else if (cmd === "action:copy-email") {
        document.getElementById("copyEmailBtn")?.click();
      } else if (cmd.startsWith("link:")) {
        window.open(cmd.slice(5), "_blank", "noopener,noreferrer");
      }
    });
  });

  // Limpiar returnValue en cierre
  dialog.addEventListener("close", () => {
    dialog.returnValue = "";
  });
}

/* ==========================================================================
   7. Avatar Chroma-Key en Tiempo Real con Control de Pausa (WCAG)
   ========================================================================== */
function initProfileVideo() {
  const video = document.getElementById("profileMedia");
  const canvas = document.getElementById("chromaCanvas");
  const fallbackImg = document.getElementById("heroFallbackImg");
  const toggleBtn = document.getElementById("toggleAvatarBtn");

  if (!video || !canvas) return;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;

  let animId = null;
  let isPausedByUser = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const updateToggleUI = () => {
    if (!toggleBtn) return;
    if (isPausedByUser) {
      toggleBtn.innerHTML = '<i class="fas fa-play" aria-hidden="true"></i>';
      toggleBtn.setAttribute("aria-label", "Reanudar animación del avatar");
      toggleBtn.setAttribute("title", "Reanudar movimiento");
    } else {
      toggleBtn.innerHTML = '<i class="fas fa-pause" aria-hidden="true"></i>';
      toggleBtn.setAttribute("aria-label", "Pausar animación del avatar");
      toggleBtn.setAttribute("title", "Pausar movimiento");
    }
  };

  const renderFrame = () => {
    if (isPausedByUser || video.paused || video.ended) return;

    if (video.readyState >= 2 && video.videoWidth > 0) {
      if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = frame.data;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const maxRB = r > b ? r : b;
        const greenDiff = g - maxRB;

        if (greenDiff > 32 && g > 75) {
          data[i + 3] = 0;
        } else if (greenDiff > 12 && g > 60) {
          const factor = (greenDiff - 12) / 20;
          data[i + 3] = Math.round((1 - factor) * 255);
          data[i + 1] = Math.min(g, Math.round(r * 0.78 + b * 0.22));
        } else if (g > r && g > b) {
          data[i + 1] = Math.round((r + b) * 0.5);
        }
      }

      ctx.putImageData(frame, 0, 0);
      canvas.classList.add("is-ready");
      fallbackImg?.classList.add("is-hidden");
    }

    animId = requestAnimationFrame(renderFrame);
  };

  toggleBtn?.addEventListener("click", () => {
    isPausedByUser = !isPausedByUser;
    updateToggleUI();
    if (isPausedByUser) {
      video.pause();
      if (animId) cancelAnimationFrame(animId);
    } else {
      video.play().then(() => {
        animId = requestAnimationFrame(renderFrame);
      }).catch(() => {});
    }
  });

  updateToggleUI();

  if (!isPausedByUser) {
    video.addEventListener("playing", () => {
      if (animId) cancelAnimationFrame(animId);
      animId = requestAnimationFrame(renderFrame);
    });
    video.play().catch(() => {
      // Mantiene fallbackImg visible si autoplay está bloqueado
    });
  }
}

/* ==========================================================================
   8. Subtítulo Typewriter Dinámico
   ========================================================================== */
function initTypewriter() {
  const target = document.getElementById("typewriterText");
  if (!target) return { restart: () => {} };

  const phrases = [
    "soluciones tecnológicas para el fútbol.",
    "marcadores y estadísticas en tiempo real.",
    "análisis de datos & Growth Marketing.",
    "plataformas y páginas web Full Stack.",
    "automatizaciones con Inteligencia Artificial."
  ];

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    target.textContent = phrases[0];
    return { restart: () => {} };
  }

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let timerId = null;

  const step = () => {
    const current = phrases[phraseIdx];
    if (!deleting) {
      charIdx++;
      target.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        timerId = setTimeout(step, 1850);
        return;
      }
      timerId = setTimeout(step, 54);
    } else {
      charIdx--;
      target.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        timerId = setTimeout(step, 300);
        return;
      }
      timerId = setTimeout(step, 26);
    }
  };

  const restart = () => {
    if (timerId) clearTimeout(timerId);
    phraseIdx = 0;
    charIdx = 0;
    deleting = false;
    target.textContent = "";
    timerId = setTimeout(step, 180);
  };

  restart();
  return { restart };
}

/* ==========================================================================
   9. Spotlight Hover en Tarjetas
   ========================================================================== */
function initSpotlightGlow() {
  const cards = document.querySelectorAll(".spotlight-card");
  cards.forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
    });
  });
}

/* ==========================================================================
   10. Stagger Reveal al Hacer Scroll
   ========================================================================== */
function initScrollAnimations() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const siblings = Array.from(entry.target.parentElement?.children || []).filter((child) =>
          child.classList.contains("reveal")
        );
        const index = siblings.indexOf(entry.target);
        if (index > 0) {
          entry.target.style.transitionDelay = `${Math.min(index * 80, 360)}ms`;
        }
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.1 }
  );

  els.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   11. Anillos Circulares de Tech Stack (Inspirados en Imagen 2)
   ========================================================================== */
function initToolRings() {
  const cards = document.querySelectorAll(".tool-ring-card");
  if (!cards.length) return;

  const circumference = 2 * Math.PI * 48; // r = 48 => ~301.59

  const animateRing = (card) => {
    const level = Number(card.dataset.level || 85);
    const circle = card.querySelector(".ring-progress");
    if (!circle) return;
    const offset = circumference - (level / 100) * circumference;
    circle.style.strokeDasharray = `${circumference}`;
    circle.style.strokeDashoffset = `${offset}`;
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    cards.forEach(animateRing);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateRing(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.25 }
  );

  cards.forEach((card) => observer.observe(card));
}

/* ==========================================================================
   12. Línea Decorativa SVG en Contacto (Inspirada en Imagen 5)
   ========================================================================== */
function initContactRibbon() {
  const path = document.getElementById("contactRibbonPath");
  if (!path) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    path.classList.add("is-drawn");
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          path.classList.add("is-drawn");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  observer.observe(path);
}

/* ==========================================================================
   13. Botón Copiar Correo
   ========================================================================== */
function initCopyEmail() {
  const btn = document.getElementById("copyEmailBtn");
  const label = document.getElementById("copyEmailLabel");
  if (!btn || !label) return;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("tatanarias13@gmail.com");
      label.textContent = "¡Copiado!";
      setTimeout(() => {
        label.textContent = "Copiar";
      }, 2000);
    } catch (e) {
      label.textContent = "tatanarias13@gmail.com";
    }
  });
}

/* ==========================================================================
   14. Count-Up Numérico
   ========================================================================== */
function initCountUp() {
  const counters = document.querySelectorAll(".count-up");
  if (!counters.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.target || "0");
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const start = performance.now();
        const duration = 900;

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = (target * eased).toFixed(decimals);
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    },
    { threshold: 0.3 }
  );

  counters.forEach((c) => observer.observe(c));
}

/* ==========================================================================
   15. Filtros de Proyectos Bento
   ========================================================================== */
function initProjectFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".bento-case-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-filtered-out", !show);
      });
    });
  });
}

/* ==========================================================================
   16. Widgets Interactivos de Servicios (Reloj Futea, Ticker & Gráfica)
   ========================================================================== */
function initMatchClock() {
  const clockEl = document.getElementById("matchClock");
  if (!clockEl || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let seconds = 64 * 60 + 12;
  setInterval(() => {
    seconds++;
    if (seconds >= 90 * 60) seconds = 64 * 60;
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    clockEl.textContent = `${m}:${s}`;
  }, 1000);
}

function initSportsMicroUpdates() {
  const ticker = document.getElementById("tickerContent");
  if (!ticker || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const messages = [
    "Jornada 7 • Min 64' • Marcador Futea Score",
    "WebSocket Sync • Latencia Edge 32ms",
    "Tabla de Posiciones • Actualizada en vivo"
  ];
  let idx = 0;

  setInterval(() => {
    idx = (idx + 1) % messages.length;
    ticker.textContent = messages[idx];
  }, 4200);
}

function initChartAnimation() {
  const container = document.querySelector(".chart-container");
  if (!container) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    container.classList.add("is-animated");
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          container.classList.add("is-animated");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  observer.observe(container);
}

/* ==========================================================================
   17. Timeline Progresiva al Scroll
   ========================================================================== */
function initTimelineProgress() {
  const timeline = document.getElementById("timelineContainer");
  const progressLine = document.getElementById("timelineProgress");
  const dots = document.querySelectorAll(".timeline-dot");

  if (!timeline || !progressLine || !dots.length) return;

  const updateProgress = () => {
    const rect = timeline.getBoundingClientRect();
    const triggerPoint = window.innerHeight * 0.65;
    let progress = 0;
    if (rect.top < triggerPoint) {
      progress = Math.min(Math.max((triggerPoint - rect.top) / rect.height, 0), 1);
    }
    progressLine.style.height = `${(progress * 100).toFixed(1)}%`;

    dots.forEach((dot) => {
      const dotRect = dot.getBoundingClientRect();
      dot.classList.toggle("active-node", dotRect.top < triggerPoint + 10);
    });
  };

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });
  updateProgress();
}

/* ==========================================================================
   18. Formulario de Contacto (Formspree AJAX + Validación)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  if (!form || !statusEl || !submitBtn) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusEl.className = "form-status-message";

    if (!form.checkValidity()) {
      statusEl.textContent = "Por favor completa todos los campos obligatorios con un correo válido.";
      statusEl.classList.add("error");
      return;
    }

    submitBtn.disabled = true;
    const originalHTML = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i><span>Enviando...</span>';

    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });

      if (res.ok) {
        statusEl.textContent = "¡Mensaje enviado! Te responderé muy pronto.";
        statusEl.classList.add("success");
        form.reset();
      } else {
        throw new Error("Form error");
      }
    } catch (err) {
      statusEl.textContent = "Hubo un problema al enviar. Puedes escribirme directo por WhatsApp.";
      statusEl.classList.add("error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHTML;
    }
  });
}

/* ==========================================================================
   19. Botón Volver Arriba
   ========================================================================== */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  const toggle = () => {
    btn.classList.toggle("visible", window.scrollY > 420);
  };

  window.addEventListener("scroll", toggle, { passive: true });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  toggle();
}
