/**
 * CONFIGURACIÓN CENTRAL DEL SITIO Y MARCA PERSONAL (EDITABLE)
 * Todos los datos personales, enlaces y backend de contacto se mantienen aquí.
 */
export const siteConfig = {
  // Identidad personal (independiente de FÚTEA)
  ownerName: "Erick Arias",
  monogram: "EA",
  tagline: "Data · Software & Automation",
  location: "Cúcuta, Colombia",

  // URL base para SEO, canonical, sitemap y Open Graph
  siteUrl: "https://portafolio-erick.parleycol.workers.dev",
  locale: "es_CO",
  lang: "es",

  // Preparado para futura versión en inglés (sin publicar traducciones incompletas)
  i18n: {
    defaultLocale: "es",
    plannedLocales: ["en"]
  },

  // Contacto centralizado (editable)
  contact: {
    email: "tatanarias13@gmail.com",
    linkedin: "https://www.linkedin.com/in/erick-arias-dev/",
    linkedinLabel: "linkedin.com/in/erick-arias-dev",
    github: "https://github.com/ErickJarias",
    githubLabel: "github.com/ErickJarias",
    whatsapp: "https://wa.me/573244996830",
    whatsappLabel: "+57 324 499 6830",
    // Endpoint real de Formspree ya presente en el repositorio.
    // Si se deja vacío (""), el formulario ofrece apertura directa por correo (mailto:) sin simular envío.
    formEndpoint: "https://formspree.io/f/xbjnopzk"
  },

  // Navegación consistente
  navigation: [
    { label: "Inicio", href: "/" },
    { label: "Especialidades", href: "/#especialidades" },
    { label: "Proyectos", href: "/#proyectos" },
    { label: "Datos", href: "/#visualizacion" },
    { label: "Perfil", href: "/#perfil" },
    { label: "Contacto", href: "/#contacto" }
  ],

  // SEO base
  seo: {
    homeTitle: "Erick Arias — Análisis de Datos, Desarrollo de Software y Automatización",
    homeDescription:
      "Portafolio profesional de Erick Arias. Análisis de datos con Python y SQL, desarrollo de software, automatización de procesos y producto digital propio (FÚTEA).",
    ogImage: "/EricArias.png"
  }
};
