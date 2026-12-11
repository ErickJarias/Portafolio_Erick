/**
 * Generador estático ligero (cero dependencias externas).
 * Compila las páginas HTML semánticas, JSON-LD, sitemap.xml, robots.txt y 404.html
 * desde la capa de datos centralizada (src/data/*) y componentes (src/components/*).
 *
 * Uso: node scripts/build.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { siteConfig } from "../src/data/site.js";
import { profileData } from "../src/data/profile.js";
import { specialtiesData } from "../src/data/specialties.js";
import { projectsData } from "../src/data/projects.js";
import { experienceData } from "../src/data/experience.js";
import { visualizationData } from "../src/data/visualizations.js";

import {
  escapeHtml,
  Navigation,
  HeroSection,
  SectionHeader,
  SkillGroup,
  ProjectCard,
  ProjectCaseStudy,
  DataVisualization,
  EducationCard,
  ExperienceTimeline,
  ContactSection,
  Footer,
  Badge,
  Button
} from "../src/components/ui.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function writeOut(relPath, content) {
  const target = path.join(rootDir, relPath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content, "utf8");
  console.log(`Generated: ${relPath}`);
}

function renderDocument({
  title,
  description,
  canonicalPath,
  currentPath,
  bodyHtml,
  jsonLd = [],
  scripts = [],
  noindex = false
}) {
  const canonicalUrl = `${siteConfig.siteUrl}${canonicalPath}`;
  const ogImageUrl = `${siteConfig.siteUrl}${siteConfig.seo.ogImage}`;
  const ldScripts = jsonLd
    .map(
      (obj) =>
        `  <script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`
    )
    .join("\n");

  const scriptTags = scripts
    .map((src) => `  <script src="${src}" defer></script>`)
    .join("\n");

  return `<!DOCTYPE html>
<html lang="${siteConfig.lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <script>
    (function(){
      try{
        var t = localStorage.getItem("ea-color-scheme");
        if(t === "dark" || t === "light"){
          document.documentElement.setAttribute("data-theme", t);
          var m = document.querySelector('meta[name="color-scheme"]');
          if(m) m.setAttribute("content", t);
        }
      }catch(e){}
    })();
  </script>
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="author" content="${escapeHtml(siteConfig.ownerName)}">
  ${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow">'}
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <link rel="alternate" hreflang="es" href="${escapeHtml(canonicalUrl)}">

  <!-- Open Graph & Twitter Cards -->
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${siteConfig.locale}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(ogImageUrl)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${escapeHtml(ogImageUrl)}">

  <!-- Tipografía Oficial: Satoshi (400, 500, 700, 900) y Oswald (500-700) -->
  <link rel="preconnect" href="https://api.fontshare.com" crossorigin>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&display=swap" rel="stylesheet">

  <!-- Sistema de Diseño Modular -->
  <link rel="stylesheet" href="/src/styles/tokens.css">
  <link rel="stylesheet" href="/src/styles/themes.css">
  <link rel="stylesheet" href="/src/styles/base.css">
  <link rel="stylesheet" href="/src/styles/components.css">

${ldScripts}
</head>
<body>
  <a href="#contenido-principal" class="skip-link">Saltar al contenido principal</a>
  <div class="editorial-grid-layer" aria-hidden="true"></div>
  ${Navigation(siteConfig, currentPath)}
  <main id="contenido-principal">
${bodyHtml}
  </main>
  ${Footer(siteConfig)}
${scriptTags}
</body>
</html>
`;
}

// 1. PÁGINA DE INICIO (/)
function buildHome() {
  const featuredProject = projectsData.items.find((p) => p.slug === projectsData.featuredSlug);
  const upcomingCards = projectsData.upcomingSlots
    .map(
      (slot) => `
      <article class="project-card project-card--compact">
        <div class="project-card__body">
          <div class="project-card__meta">
            ${Badge({ label: slot.category, variant: "subtle" })}
            ${Badge({ label: slot.status, variant: "default" })}
          </div>
          <h3 class="project-card__title">${escapeHtml(slot.title)}</h3>
          <p class="project-card__summary">${escapeHtml(slot.description)}</p>
        </div>
      </article>
    `
    )
    .join("");

  const methodologyCards = profileData.methodology
    .map(
      (step) => `
      <article class="method-step">
        <span class="method-step__num">${escapeHtml(step.step)}</span>
        <h3>${escapeHtml(step.title)}</h3>
        <p>${escapeHtml(step.description)}</p>
      </article>
    `
    )
    .join("");

  const educationHtml = experienceData.education.map(EducationCard).join("");
  const aboutParagraphs = profileData.about.paragraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("");

  const bodyHtml = `
    ${HeroSection(siteConfig, profileData)}

    <!-- Especialidades (4 Pilares con enfoque dominante en DATA) -->
    <section id="especialidades" class="section section--subtle" aria-labelledby="especialidades-heading">
      <div class="container">
        ${SectionHeader({
          eyebrow: "Especialidades",
          title: "Datos como eje central, respaldados por software y automatización.",
          lead: "Áreas de trabajo presentadas por problemas reales que resuelven, herramientas aplicadas y nivel de madurez honesto.",
          headingId: "especialidades-heading"
        })}
        <div class="specialties-grid">
          ${specialtiesData.map(SkillGroup).join("")}
        </div>
      </div>
    </section>

    <!-- Proyectos Destacados (FÚTEA + estructura preparada para nuevos casos) -->
    <section id="proyectos" class="section" aria-labelledby="proyectos-heading">
      <div class="container">
        ${SectionHeader({
          eyebrow: "Proyectos",
          title: "Producto digital propio y casos estructurados.",
          lead: "Cada proyecto se documenta desde el contexto, el problema, el enfoque de datos y los aprendizajes verificables.",
          headingId: "proyectos-heading"
        })}
        <div class="projects-layout">
          ${ProjectCard(featuredProject)}
          <div class="projects-secondary-grid">
            ${upcomingCards}
          </div>
        </div>
      </div>
    </section>

    <!-- Visualización de Datos Contextualizada -->
    <section id="visualizacion" class="section section--subtle" aria-labelledby="visualizacion-heading">
      <div class="container">
        ${SectionHeader({
          eyebrow: visualizationData.eyebrow,
          title: visualizationData.title,
          lead: visualizationData.lead,
          headingId: "visualizacion-heading"
        })}
        ${DataVisualization(visualizationData)}
      </div>
    </section>

    <!-- Metodología de Trabajo -->
    <section id="metodologia" class="section" aria-labelledby="metodologia-heading">
      <div class="container">
        ${SectionHeader({
          eyebrow: "Metodología",
          title: "Cómo abordo un problema de datos o software.",
          lead: "Un proceso directo, verificable y orientado a utilidad real antes que a complejidad decorativa.",
          headingId: "metodologia-heading"
        })}
        <div class="methodology-grid">
          ${methodologyCards}
        </div>
      </div>
    </section>

    <!-- Perfil: Sobre Mí, Formación y Experiencia -->
    <section id="perfil" class="section section--subtle" aria-labelledby="perfil-heading">
      <div class="container">
        <div class="profile-split">
          <div>
            ${SectionHeader({
              eyebrow: profileData.about.eyebrow,
              title: profileData.about.title,
              headingId: "perfil-heading"
            })}
            <div class="story-copy">${aboutParagraphs}</div>

            <div class="education-grid" aria-label="Formación académica">
              ${educationHtml}
            </div>
          </div>

          <div class="timeline-groups" aria-label="Experiencia y proyectos propios">
            ${ExperienceTimeline("Experiencia laboral", experienceData.workExperience)}
            ${ExperienceTimeline("Proyectos propios", experienceData.ownProjects)}
            ${ExperienceTimeline("Cursos y certificaciones", experienceData.coursesAndCertifications)}
          </div>
        </div>
      </div>
    </section>

    <!-- Contacto -->
    ${ContactSection(siteConfig)}
  `;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: siteConfig.ownerName,
      url: siteConfig.siteUrl,
      image: `${siteConfig.siteUrl}${siteConfig.seo.ogImage}`,
      jobTitle: "Análisis de Datos, Desarrollo de Software y Automatización",
      sameAs: [siteConfig.contact.linkedin, siteConfig.contact.github].filter(Boolean)
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: `${siteConfig.ownerName} — Portafolio Profesional`,
      url: siteConfig.siteUrl,
      inLanguage: "es"
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: siteConfig.seo.homeTitle,
      description: siteConfig.seo.homeDescription,
      url: `${siteConfig.siteUrl}/`
    }
  ];

  const html = renderDocument({
    title: siteConfig.seo.homeTitle,
    description: siteConfig.seo.homeDescription,
    canonicalPath: "/",
    currentPath: "/",
    bodyHtml,
    jsonLd,
    scripts: [
      "/src/js/theme.js",
      "/src/js/nav.js",
      "/src/js/avatar.js",
      "/src/js/charts.js",
      "/src/js/contact.js"
    ]
  });

  writeOut("index.html", html);
}

// 2. CASO DE ESTUDIO (/proyectos/futea/)
function buildProjectCaseStudies() {
  for (const project of projectsData.items) {
    const canonicalPath = `/proyectos/${project.slug}/`;
    const title = `${project.name} — Caso de Estudio | ${siteConfig.ownerName}`;
    const description = `${project.name} (${project.category}): ${project.shortDescription}`;

    const jsonLd = [
      {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.name,
        description: project.shortDescription,
        genre: project.category,
        creator: {
          "@type": "Person",
          name: siteConfig.ownerName,
          url: siteConfig.siteUrl
        },
        url: `${siteConfig.siteUrl}${canonicalPath}`
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${siteConfig.siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Proyectos", item: `${siteConfig.siteUrl}/#proyectos` },
          { "@type": "ListItem", position: 3, name: project.name, item: `${siteConfig.siteUrl}${canonicalPath}` }
        ]
      }
    ];

    const html = renderDocument({
      title,
      description,
      canonicalPath,
      currentPath: canonicalPath,
      bodyHtml: ProjectCaseStudy(project),
      jsonLd,
      scripts: ["/src/js/theme.js", "/src/js/nav.js"]
    });

    writeOut(`proyectos/${project.slug}/index.html`, html);
  }
}

// 3. PÁGINA 404 PERSONALIZADA
function build404() {
  const bodyHtml = `
    <section class="section section--flush-top error-404" aria-labelledby="error-404-heading">
      <div class="container">
        <span class="error-404__code numeric">404</span>
        <h1 id="error-404-heading" class="section-header__title" style="margin:16px 0 12px;">Página no encontrada</h1>
        <p class="section-header__lead" style="margin-bottom:28px;">
          La ruta solicitada no existe o fue reubicada. Puedes volver a la portada o consultar el caso de estudio de FÚTEA.
        </p>
        <div class="hero__actions">
          ${Button({ label: "Volver al inicio", href: "/", variant: "primary" })}
          ${Button({ label: "Ver caso FÚTEA", href: "/proyectos/futea/", variant: "secondary" })}
        </div>
      </div>
    </section>
  `;

  const html = renderDocument({
    title: `404 — Página no encontrada | ${siteConfig.ownerName}`,
    description: "La página solicitada no existe en este portafolio.",
    canonicalPath: "/404.html",
    currentPath: "/404.html",
    bodyHtml,
    noindex: true,
    scripts: ["/src/js/theme.js", "/src/js/nav.js"]
  });

  writeOut("404.html", html);
}

// 4. ROBOTS.TXT & SITEMAP.XML
function buildSeoFiles() {
  const today = new Date().toISOString().split("T")[0];
  const urls = [
    { loc: `${siteConfig.siteUrl}/`, priority: "1.0" },
    ...projectsData.items.map((p) => ({
      loc: `${siteConfig.siteUrl}/proyectos/${p.slug}/`,
      priority: "0.8"
    }))
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  const robots = `User-agent: *
Allow: /

Sitemap: ${siteConfig.siteUrl}/sitemap.xml
`;

  writeOut("sitemap.xml", sitemap);
  writeOut("robots.txt", robots);
}

buildHome();
buildProjectCaseStudies();
build404();
buildSeoFiles();
console.log("Build completed successfully.");
