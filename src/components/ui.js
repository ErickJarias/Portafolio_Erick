/**
 * COMPONENTES REUTILIZABLES (16 componentes del sistema de diseño)
 * Cada función recibe datos limpios y devuelve HTML semántico accesible.
 */
import { icons } from "./icons.js";

export const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export function Badge({ label, variant = "default", dot = false }) {
  const variantClass =
    variant === "accent" ? "badge--accent" : variant === "subtle" ? "badge--subtle" : "";
  return `
    <span class="badge ${variantClass}">
      ${dot ? '<span class="badge__dot" aria-hidden="true"></span>' : ""}
      ${escapeHtml(label)}
    </span>
  `;
}

export function Button({ label, href, variant = "primary", icon = "", external = false, full = false }) {
  const cls = `btn btn--${variant}${full ? " btn--full" : ""}`;
  const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
  return `<a class="${cls}" href="${escapeHtml(href)}"${attrs}><span>${escapeHtml(label)}</span>${icon}</a>`;
}

export function PersonalLogo(site) {
  return `
    <a href="/" class="personal-logo" aria-label="Inicio — ${escapeHtml(site.ownerName)}">
      <span class="personal-logo__mark">${icons.personalMonogram}</span>
      <span class="personal-logo__text">
        <span class="personal-logo__name">${escapeHtml(site.ownerName)}</span>
        <span class="personal-logo__role">${escapeHtml(site.tagline)}</span>
      </span>
    </a>
  `;
}

export function ThemeToggle() {
  return `
    <button type="button" id="themeToggle" class="theme-toggle" aria-label="Cambiar tema">
      <span class="theme-toggle__icon--sun">${icons.sun}</span>
      <span class="theme-toggle__icon--moon">${icons.moon}</span>
      <span class="theme-toggle__label">Claro</span>
    </button>
  `;
}

export function Navigation(site, currentPath = "/") {
  const items = site.navigation
    .map((item) => {
      const isCurrent =
        (currentPath === "/" && item.href === "/") ||
        (currentPath.startsWith("/proyectos") && item.href === "/#proyectos");
      const currentAttr = isCurrent ? ' aria-current="page"' : "";
      return `<li><a class="nav-link" href="${escapeHtml(item.href)}"${currentAttr}>${escapeHtml(item.label)}</a></li>`;
    })
    .join("");

  return `
    <header class="site-header">
      <div class="container nav-bar">
        ${PersonalLogo(site)}
        <nav aria-label="Navegación principal">
          <ul id="primaryNavList" class="nav-list">${items}</ul>
        </nav>
        <div class="nav-actions">
          ${ThemeToggle()}
          <button type="button" id="navToggle" class="nav-toggle" aria-label="Abrir menú de navegación" aria-expanded="false" aria-controls="primaryNavList">
            ${icons.menu}
          </button>
        </div>
      </div>
    </header>
  `;
}

export function SectionHeader({ eyebrow, title, lead, headingId }) {
  return `
    <header class="section-header">
      <span class="section-header__eyebrow">${escapeHtml(eyebrow)}</span>
      <div class="section-header__title-row">
        <h2 id="${escapeHtml(headingId)}" class="section-header__title">${escapeHtml(title)}</h2>
        <span class="section-header__arrow" aria-hidden="true">${icons.arrowDownRight}</span>
      </div>
      ${lead ? `<p class="section-header__lead">${escapeHtml(lead)}</p>` : ""}
    </header>
  `;
}

export function MetricCard({ value, label, context, accent = false }) {
  return `
    <article class="metric-card">
      <span class="metric-card__value ${accent ? "metric-card__value--accent" : ""}">${escapeHtml(value)}</span>
      <h3 class="metric-card__label">${escapeHtml(label)}</h3>
      <p class="metric-card__context">${escapeHtml(context)}</p>
    </article>
  `;
}

export function HeroSection(site, profile) {
  const metricsHtml = profile.summaryMetrics
    .map((m, idx) => MetricCard({ ...m, accent: idx === 0 }))
    .join("");

  return `
    <section id="inicio" class="section section--flush-top hero" aria-labelledby="hero-heading">
      <div class="flow-curve-bg" aria-hidden="true">
        <svg viewBox="0 0 1440 620" fill="none" preserveAspectRatio="none">
          <path d="M -80,540 C 240,460 520,160 880,220 C 1140,265 1300,120 1520,60" stroke="currentColor" stroke-width="1"/>
          <path d="M -60,590 C 310,500 620,250 960,290 C 1200,320 1340,210 1520,160" stroke="currentColor" stroke-width="0.75" opacity="0.6"/>
        </svg>
      </div>

      <div class="container">
        <div class="hero__grid">
          <div class="hero__content">
            ${Badge({ label: profile.availabilityLabel, variant: "accent", dot: true })}

            <h1 id="hero-heading" class="hero__headline">
              ${escapeHtml(profile.hero.headlinePrefix)}<em>${escapeHtml(profile.hero.headlineAccent)}</em>
            </h1>

            <p class="hero__support">${escapeHtml(profile.hero.support)}</p>

            <div class="hero__actions">
              ${Button({
                label: profile.hero.ctas.primary.label,
                href: profile.hero.ctas.primary.href,
                variant: "primary",
                icon: icons.arrowRight
              })}
              ${Button({
                label: profile.hero.ctas.secondary.label,
                href: profile.hero.ctas.secondary.href,
                variant: "secondary"
              })}
              ${Button({
                label: profile.hero.ctas.tertiary.label,
                href: profile.hero.ctas.tertiary.href,
                variant: "ghost"
              })}
            </div>

            <div class="hero__identity-line">
              <strong>${escapeHtml(site.ownerName)}</strong>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(profile.hero.roleSummary)}</span>
            </div>
          </div>

          <!-- Video de silueta conservado, con poster instantáneo y control accesible -->
          <aside class="hero-media" aria-label="Retrato en movimiento de ${escapeHtml(site.ownerName)}">
            <div class="hero-media__header">
              <span class="hero-media__label">Perfil · ${escapeHtml(site.location)}</span>
              <button type="button" id="heroAvatarToggle" class="hero-media__control" aria-label="Pausar video de perfil">
                <span>Pausar</span>
              </button>
            </div>
            <div class="hero-media__stage">
              <div class="hero-media__accent-line" aria-hidden="true"></div>
              <div class="hero-media__mask">
                <video id="heroAvatarVideo" class="hero-media__video-src" loop muted playsinline preload="none" poster="/EricArias.png">
                  <source src="/avatar-green.mp4" type="video/mp4">
                </video>
                <canvas id="heroAvatarCanvas" class="hero-media__canvas" aria-label="Video editorial de ${escapeHtml(site.ownerName)}"></canvas>
                <img id="heroAvatarPoster" class="hero-media__poster" src="/EricArias.png" alt="Retrato profesional de ${escapeHtml(site.ownerName)}" width="360" height="440" fetchpriority="high">
              </div>
            </div>
            <div class="hero-media__caption">
              <strong>${escapeHtml(site.ownerName)}</strong>
              <span>Data · Software · Automatización</span>
            </div>
          </aside>
        </div>

        <div class="metrics-strip" aria-label="Resumen estructural del perfil">
          ${metricsHtml}
        </div>
      </div>
    </section>
  `;
}

export function SkillGroup(spec) {
  const problems = spec.problemsSolved.map((p) => `<li>${escapeHtml(p)}</li>`).join("");
  const techs = spec.technologies.map((t) => `<span class="tag-item">${escapeHtml(t)}</span>`).join("");
  const badgeVariant = spec.id === "data-analytics" ? "accent" : "subtle";

  return `
    <article class="skill-group" id="${escapeHtml(spec.id)}">
      <div class="skill-group__top">
        <span class="skill-group__code numeric">${escapeHtml(spec.code)}</span>
        ${Badge({ label: spec.maturity, variant: badgeVariant })}
      </div>
      <h3 class="skill-group__title">${escapeHtml(spec.title)}</h3>
      <p class="skill-group__desc">${escapeHtml(spec.description)}</p>
      <div>
        <h4 class="skill-group__block-label">Qué problemas resuelve</h4>
        <ul class="skill-group__list">${problems}</ul>
      </div>
      <div>
        <h4 class="skill-group__block-label">Aplicación práctica</h4>
        <p class="skill-group__desc">${escapeHtml(spec.applicationExamples)}</p>
      </div>
      <div>
        <h4 class="skill-group__block-label">Tecnologías y herramientas</h4>
        <div class="tag-list">${techs}</div>
      </div>
      ${
        spec.relatedProject
          ? `<div style="margin-top:auto;">${Button({
              label: spec.relatedProject.label,
              href: spec.relatedProject.href,
              variant: "ghost",
              icon: icons.arrowUpRight
            })}</div>`
          : ""
      }
    </article>
  `;
}

export function ProjectCard(project) {
  const modules = project.relatedProducts
    .map(
      (m) => `
      <div class="module-box">
        <strong>${escapeHtml(m.name)}</strong>
        <span>${escapeHtml(m.summary)}</span>
      </div>
    `
    )
    .join("");
  const techs = project.technologies.map((t) => `<span class="tag-item">${escapeHtml(t)}</span>`).join("");

  return `
    <article class="project-card project-card--featured">
      <div class="project-card__body">
        <div class="project-card__meta">
          ${Badge({ label: project.category, variant: "accent" })}
          ${Badge({ label: project.status, variant: "subtle" })}
        </div>
        <h3 class="project-card__title">${escapeHtml(project.name)}</h3>
        <p class="project-card__summary">${escapeHtml(project.shortDescription)}</p>
        <div class="project-card__modules">${modules}</div>
        <div class="tag-list">${techs}</div>
        <div class="project-card__actions">
          ${Button({
            label: "Leer caso de estudio completo",
            href: project.caseStudyUrl,
            variant: "primary",
            icon: icons.arrowRight
          })}
        </div>
      </div>

      <div class="project-card__visual">
        <dl class="project-card__facts">
          <div class="fact-row">
            <dt>Tipo de proyecto</dt>
            <dd>${escapeHtml(project.type)}</dd>
          </div>
          <div class="fact-row">
            <dt>Relación con datos</dt>
            <dd>${escapeHtml(project.dataRelation)}</dd>
          </div>
          <div class="fact-row">
            <dt>Independencia de marca</dt>
            <dd>FÚTEA se presenta como producto digital propio dentro del portafolio personal, conservando identidad independiente.</dd>
          </div>
        </dl>
        <p class="form-note">
          Solo se muestran funcionalidades verificadas. Las capturas en producción pueden añadirse directamente en <code>src/data/projects.js</code>.
        </p>
      </div>
    </article>
  `;
}

export function DataVisualization(viz) {
  const payload = JSON.stringify({
    stages: viz.stages,
    trend: viz.trend,
    distribution: viz.distribution
  }).replace(/</g, "\\u003c");

  return `
    <div class="viz-panel">
      <div class="viz-panel__header">
        <div>
          ${Badge({ label: viz.badge, variant: "accent" })}
          <h3 class="viz-panel__title">${escapeHtml(viz.chartTitle)}</h3>
          <p class="viz-panel__subtitle">${escapeHtml(viz.chartSubtitle)}</p>
        </div>
        <div class="viz-tabs" role="tablist" aria-label="Tipo de visualización">
          <button type="button" class="viz-tab" role="tab" aria-selected="true" data-viz-view="bars">Barras</button>
          <button type="button" class="viz-tab" role="tab" aria-selected="false" data-viz-view="line">Línea</button>
          <button type="button" class="viz-tab" role="tab" aria-selected="false" data-viz-view="distribution">Distribución</button>
          <button type="button" class="viz-tab" role="tab" aria-selected="false" data-viz-view="table">Tabla</button>
        </div>
      </div>

      <div id="dataVizContainer" class="viz-stage" aria-live="polite">
        <noscript>
          <p class="form-note">Activa JavaScript para alternar entre barras, línea, distribución y tabla.</p>
        </noscript>
      </div>

      <script id="dataVizPayload" type="application/json">${payload}</script>

      <div class="viz-footnote">
        <span>${escapeHtml(viz.sourceNote)}</span>
        <span class="numeric">Unidad: ${escapeHtml(viz.unit)}</span>
      </div>
    </div>
  `;
}

export function EducationCard(edu) {
  return `
    <article class="education-card">
      <span class="education-card__status">${escapeHtml(edu.status)}</span>
      <h4 class="education-card__title">${escapeHtml(edu.title)}</h4>
      <p class="education-card__meta">${escapeHtml(edu.institution)} · <span class="numeric">${escapeHtml(edu.period)}</span></p>
    </article>
  `;
}

export function ExperienceTimeline(heading, items) {
  const list = items
    .map(
      (item) => `
      <article class="timeline-item">
        <div class="timeline-item__top">
          <h4 class="timeline-item__title">${escapeHtml(item.role)}</h4>
          <span class="timeline-item__period">${escapeHtml(item.period)}</span>
        </div>
        <p class="timeline-item__org">${escapeHtml(item.organization)}</p>
        <p class="timeline-item__desc">${escapeHtml(item.description)}</p>
      </article>
    `
    )
    .join("");

  return `
    <div class="timeline-group">
      <h3 class="timeline-group__heading">${escapeHtml(heading)}</h3>
      <div class="timeline">${list}</div>
    </div>
  `;
}

export function ContactSection(site) {
  const { contact } = site;
  return `
    <section id="contacto" class="section" aria-labelledby="contacto-heading">
      <div class="flow-curve-bg" aria-hidden="true">
        <svg viewBox="0 0 1440 520" fill="none" preserveAspectRatio="none">
          <path d="M -40,460 C 180,470 310,360 280,310 C 250,260 175,305 215,365 C 265,440 540,410 830,300 C 1080,205 1290,140 1500,120" stroke="currentColor" stroke-width="1.2"/>
        </svg>
      </div>

      <div class="container">
        ${SectionHeader({
          eyebrow: "Contacto",
          title: "Conversemos sobre datos, software o automatización.",
          lead: "Canales directos y formulario validado para consultas profesionales, proyectos de análisis de datos o colaboraciones técnicas.",
          headingId: "contacto-heading"
        })}

        <div class="contact-grid">
          <div>
            <div class="contact-channels">
              <div class="contact-channel">
                <a class="contact-channel__left" href="mailto:${escapeHtml(contact.email)}">
                  <span class="contact-channel__icon">${icons.mail}</span>
                  <span>
                    <span class="contact-channel__label">Correo electrónico</span>
                    <span class="contact-channel__value">${escapeHtml(contact.email)}</span>
                  </span>
                </a>
                <button type="button" id="copyEmailBtn" class="contact-copy-btn" data-email="${escapeHtml(contact.email)}">Copiar</button>
              </div>

              <a class="contact-channel" href="${escapeHtml(contact.linkedin)}" target="_blank" rel="noopener noreferrer">
                <span class="contact-channel__left">
                  <span class="contact-channel__icon">${icons.linkedin}</span>
                  <span>
                    <span class="contact-channel__label">LinkedIn</span>
                    <span class="contact-channel__value">${escapeHtml(contact.linkedinLabel)}</span>
                  </span>
                </span>
                ${icons.arrowUpRight}
              </a>

              <a class="contact-channel" href="${escapeHtml(contact.github)}" target="_blank" rel="noopener noreferrer">
                <span class="contact-channel__left">
                  <span class="contact-channel__icon">${icons.github}</span>
                  <span>
                    <span class="contact-channel__label">GitHub</span>
                    <span class="contact-channel__value">${escapeHtml(contact.githubLabel)}</span>
                  </span>
                </span>
                ${icons.arrowUpRight}
              </a>

              <a class="contact-channel" href="${escapeHtml(contact.whatsapp)}" target="_blank" rel="noopener noreferrer">
                <span class="contact-channel__left">
                  <span class="contact-channel__icon">${icons.phone}</span>
                  <span>
                    <span class="contact-channel__label">Contacto directo</span>
                    <span class="contact-channel__value">${escapeHtml(contact.whatsappLabel)}</span>
                  </span>
                </span>
                ${icons.arrowUpRight}
              </a>
            </div>

            <!-- Tarjeta de retrato monocromo conservada e integrada a la paleta oficial -->
            <div class="editorial-portrait-card">
              <div class="editorial-portrait-card__frame">
                <img src="/EricArias.png" alt="Retrato monocromo de ${escapeHtml(site.ownerName)}" width="84" height="92" loading="lazy">
              </div>
              <div class="editorial-portrait-card__info">
                <strong class="editorial-portrait-card__name">${escapeHtml(site.ownerName)}</strong>
                <span class="editorial-portrait-card__role">${escapeHtml(site.tagline)}</span>
                <span class="editorial-portrait-card__location">${escapeHtml(site.location)}</span>
              </div>
            </div>
          </div>

          <form id="contactForm" class="contact-form" method="POST" action="${escapeHtml(contact.formEndpoint || "")}" data-endpoint="${escapeHtml(contact.formEndpoint || "")}" data-fallback-email="${escapeHtml(contact.email)}" novalidate>
            <div class="form-field">
              <label for="contactName">Nombre <span class="form-field__req" aria-hidden="true">*</span></label>
              <input id="contactName" name="name" type="text" autocomplete="name" placeholder="Tu nombre o equipo" required aria-describedby="contactNameError">
              <span id="contactNameError" class="form-field__error" aria-live="polite"></span>
            </div>

            <div class="form-field">
              <label for="contactEmail">Correo electrónico <span class="form-field__req" aria-hidden="true">*</span></label>
              <input id="contactEmail" name="email" type="email" autocomplete="email" placeholder="nombre@organizacion.com" required aria-describedby="contactEmailError">
              <span id="contactEmailError" class="form-field__error" aria-live="polite"></span>
            </div>

            <div class="form-field">
              <label for="contactSubject">Asunto <span class="form-field__req" aria-hidden="true">*</span></label>
              <input id="contactSubject" name="subject" type="text" placeholder="Ej. Análisis de datos / Automatización / FÚTEA" required aria-describedby="contactSubjectError">
              <span id="contactSubjectError" class="form-field__error" aria-live="polite"></span>
            </div>

            <div class="form-field">
              <label for="contactMessage">Mensaje <span class="form-field__req" aria-hidden="true">*</span></label>
              <textarea id="contactMessage" name="message" rows="5" placeholder="Describe el contexto, objetivo o consulta." required aria-describedby="contactMessageError"></textarea>
              <span id="contactMessageError" class="form-field__error" aria-live="polite"></span>
            </div>

            <div id="formStatus" class="form-status" role="status" aria-live="polite"></div>

            <button type="submit" id="contactSubmitBtn" class="btn btn--primary btn--full">Enviar mensaje</button>
            <p class="form-note">
              Si prefieres no usar el formulario, puedes escribir directamente a <a href="mailto:${escapeHtml(contact.email)}" style="text-decoration:underline;">${escapeHtml(contact.email)}</a>.
            </p>
          </form>
        </div>
      </div>
    </section>
  `;
}

export function ProjectCaseStudy(project) {
  const cs = project.caseStudy;
  const processItems = cs.process.map((step) => `<li>${escapeHtml(step)}</li>`).join("");
  const resultsItems = cs.verifiableResults.available.map((r) => `<li>${escapeHtml(r)}</li>`).join("");
  const learningItems = cs.learnings.map((l) => `<li>${escapeHtml(l)}</li>`).join("");
  const techTags = project.technologies.map((t) => `<span class="tag-item">${escapeHtml(t)}</span>`).join("");
  const gallerySlots = cs.gallery
    .map(
      (g) => `
      <div class="gallery-slot">
        <span class="gallery-slot__label">${escapeHtml(g.slot)}</span>
        <p class="gallery-slot__desc">${escapeHtml(g.note)}</p>
      </div>
    `
    )
    .join("");
  const productModules = project.relatedProducts
    .map(
      (m) => `
      <div class="module-box">
        <strong>${escapeHtml(m.name)}</strong>
        <span>${escapeHtml(m.summary)}</span>
      </div>
    `
    )
    .join("");
  const linksHtml = cs.links
    .map((l) =>
      Button({
        label: l.label,
        href: l.href,
        variant: "primary",
        icon: l.external ? icons.arrowUpRight : icons.arrowRight,
        external: l.external
      })
    )
    .join("");

  return `
    <section class="section case-hero" aria-labelledby="case-title">
      <div class="container">
        <nav class="breadcrumb" aria-label="Ruta de navegación">
          <a href="/">Inicio</a>
          <span class="breadcrumb__sep" aria-hidden="true">/</span>
          <a href="/#proyectos">Proyectos</a>
          <span class="breadcrumb__sep" aria-hidden="true">/</span>
          <span aria-current="page">${escapeHtml(project.name)}</span>
        </nav>

        <div class="project-card__meta">
          ${Badge({ label: project.category, variant: "accent" })}
          ${Badge({ label: project.status, variant: "subtle" })}
        </div>

        <h1 id="case-title" class="case-hero__title">${escapeHtml(project.name)}</h1>
        <p class="section-header__lead">${escapeHtml(project.shortDescription)}</p>

        <dl class="case-meta-grid">
          <div class="case-meta-item">
            <dt>Categoría</dt>
            <dd>${escapeHtml(project.category)}</dd>
          </div>
          <div class="case-meta-item">
            <dt>Tipo</dt>
            <dd>${escapeHtml(project.type)}</dd>
          </div>
          <div class="case-meta-item">
            <dt>Estado</dt>
            <dd>${escapeHtml(project.status)}</dd>
          </div>
          <div class="case-meta-item">
            <dt>Módulos relacionados</dt>
            <dd>${project.relatedProducts.map((p) => escapeHtml(p.name)).join(" · ")}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="section">
      <div class="container case-sections-grid">
        <aside class="case-toc" aria-label="Contenido del caso de estudio">
          <span class="case-toc__title">Estructura</span>
          <a href="#contexto">Contexto y Problema</a>
          <a href="#objetivo">Objetivo y Solución</a>
          <a href="#tecnologias">Tecnologías</a>
          <a href="#proceso">Proceso</a>
          <a href="#resultados">Resultados comprobables</a>
          <a href="#galeria">Galería verificada</a>
          <a href="#aprendizajes">Aprendizajes</a>
          <a href="#enlaces">Enlaces</a>
        </aside>

        <div class="case-article">
          <div class="case-block" id="contexto">
            <h2>Contexto</h2>
            <p>${escapeHtml(cs.context)}</p>
            <h2 style="margin-top:24px;">Problema</h2>
            <p>${escapeHtml(cs.problem)}</p>
          </div>

          <div class="case-block" id="objetivo">
            <h2>Objetivo</h2>
            <p>${escapeHtml(cs.objective)}</p>
            <h2 style="margin-top:24px;">Solución y relación con datos</h2>
            <p>${escapeHtml(cs.solution)}</p>
            <p><strong>Enfoque de datos:</strong> ${escapeHtml(project.dataRelation)}</p>
            <div class="project-card__modules" style="margin-top:16px;">${productModules}</div>
          </div>

          <div class="case-block" id="tecnologias">
            <h2>Tecnologías</h2>
            <div class="tag-list">${techTags}</div>
          </div>

          <div class="case-block" id="proceso">
            <h2>Proceso</h2>
            <ul class="skill-group__list">${processItems}</ul>
          </div>

          <div class="case-block" id="resultados">
            <h2>Resultados comprobables</h2>
            <ul class="skill-group__list" style="margin-bottom:16px;">${resultsItems}</ul>
            <div class="case-editable-note">${escapeHtml(cs.verifiableResults.editableNote)}</div>
          </div>

          <div class="case-block" id="galeria">
            <h2>Galería</h2>
            <div class="gallery-placeholder-grid">${gallerySlots}</div>
          </div>

          <div class="case-block" id="aprendizajes">
            <h2>Aprendizajes</h2>
            <ul class="skill-group__list">${learningItems}</ul>
          </div>

          <div class="case-block" id="enlaces" style="border-bottom:none;">
            <h2>Enlaces y seguimiento</h2>
            <div class="project-card__actions">
              ${linksHtml}
              ${Button({ label: "Volver al inicio", href: "/", variant: "secondary" })}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function Footer(site) {
  const year = new Date().getFullYear();
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-top">
          ${PersonalLogo(site)}
          <nav class="footer-nav" aria-label="Navegación de pie de página">
            <a href="/">Inicio</a>
            <a href="/#especialidades">Especialidades</a>
            <a href="/#proyectos">Proyectos</a>
            <a href="/proyectos/futea/">Caso FÚTEA</a>
            <a href="/#perfil">Perfil</a>
            <a href="/#contacto">Contacto</a>
          </nav>
        </div>
        <div class="footer-bottom">
          <span>&copy; <span class="numeric">${year}</span> ${escapeHtml(site.ownerName)}. Marca personal independiente.</span>
          <span>${escapeHtml(site.location)} · Optimizado para Cloudflare Pages</span>
        </div>
      </div>
    </footer>
  `;
}
