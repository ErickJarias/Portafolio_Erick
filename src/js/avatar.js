/**
 * Renderizado optimizado del video de silueta conservado en el Hero.
 * - Mantiene la fotografía real (EricArias.png) como poster instantáneo (LCP rápido).
 * - Solo procesa cuadros cuando el contenedor es visible en pantalla.
 * - Respeta prefers-reduced-motion y ofrece botón explícito de pausa/reanudar.
 */
(function initEditorialAvatar() {
  const video = document.getElementById("heroAvatarVideo");
  const canvas = document.getElementById("heroAvatarCanvas");
  const poster = document.getElementById("heroAvatarPoster");
  const controlBtn = document.getElementById("heroAvatarToggle");

  if (!video || !canvas) return;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let pausedByUser = prefersReduced;
  let isInView = true;
  let rafId = null;

  const updateControl = () => {
    if (!controlBtn) return;
    const label = pausedByUser ? "Reproducir" : "Pausar";
    const aria = pausedByUser ? "Reproducir video de perfil" : "Pausar video de perfil";
    const icon = pausedByUser
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
    controlBtn.innerHTML = `${icon}<span>${label}</span>`;
    controlBtn.setAttribute("aria-label", aria);
  };

  const stopLoop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const renderFrame = () => {
    if (pausedByUser || !isInView || video.paused || video.ended) {
      rafId = null;
      return;
    }

    if (video.readyState >= 2 && video.videoWidth > 0) {
      if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const d = frame.data;

      for (let i = 0; i < d.length; i += 4) {
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        const maxRB = r > b ? r : b;
        const greenDiff = g - maxRB;

        if (greenDiff > 32 && g > 75) {
          d[i + 3] = 0;
        } else if (greenDiff > 12 && g > 60) {
          const factor = (greenDiff - 12) / 20;
          d[i + 3] = Math.round((1 - factor) * 255);
          d[i + 1] = Math.min(g, Math.round(r * 0.78 + b * 0.22));
        } else if (g > r && g > b) {
          d[i + 1] = Math.round((r + b) * 0.5);
        }
      }

      ctx.putImageData(frame, 0, 0);
      canvas.classList.add("is-ready");
      poster?.classList.add("is-hidden");
    }

    rafId = requestAnimationFrame(renderFrame);
  };

  const startPlayback = () => {
    if (pausedByUser || !isInView) return;
    if (video.getAttribute("preload") === "none") {
      video.setAttribute("preload", "auto");
    }
    video
      .play()
      .then(() => {
        stopLoop();
        rafId = requestAnimationFrame(renderFrame);
      })
      .catch(() => {
        // Conserva la fotografía estática EricArias.png si el navegador bloquea autoplay
      });
  };

  controlBtn?.addEventListener("click", () => {
    pausedByUser = !pausedByUser;
    updateControl();
    if (pausedByUser) {
      video.pause();
      stopLoop();
    } else {
      startPlayback();
    }
  });

  // Pausar procesamiento si sale del viewport para ahorrar batería y CPU
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        isInView = entry.isIntersecting;
        if (isInView && !pausedByUser) {
          startPlayback();
        } else {
          video.pause();
          stopLoop();
        }
      });
    },
    { threshold: 0.1 }
  );

  observer.observe(canvas.parentElement || canvas);
  updateControl();
})();
