/**
 * ESPECIALIDADES Y PILARES TÉCNICOS (SIN BARRAS DE PORCENTAJE ARBITRARIAS)
 * Enfoque principal: DATA. Conocimientos exploratorios identificados con honestidad.
 */
export const specialtiesData = [
  {
    id: "data-analytics",
    code: "A",
    maturity: "Enfoque principal",
    title: "Data Analytics",
    description:
      "Análisis exploratorio, limpieza, transformación e interpretación de información para construir indicadores comprensibles y accionables.",
    problemsSolved: [
      "Datos dispersos en hojas de cálculo sin estructura ni trazabilidad.",
      "Falta de visibilidad clara sobre el comportamiento operativo o comercial.",
      "Reportes manuales lentos que dificultan tomar decisiones a tiempo."
    ],
    technologies: ["Python", "Pandas", "SQL", "Visualización de Datos", "Reportes e Indicadores"],
    applicationExamples:
      "Limpieza de registros, análisis exploratorio de cohortes o rendimiento y construcción de reportes claros con métricas contextualizadas.",
    relatedProject: { label: "FÚTEA — Datos deportivos", href: "/proyectos/futea/" }
  },
  {
    id: "data-engineering",
    code: "B",
    maturity: "Base técnica",
    title: "Data Engineering",
    description:
      "Estructuración de datos, organización de bases de datos, integración de fuentes y automatización de flujos de procesamiento.",
    problemsSolved: [
      "Duplicación de registros e inconsistencias entre múltiples fuentes.",
      "Procesos repetitivos de consolidación manual de archivos.",
      "Modelos de información difíciles de consultar o escalar."
    ],
    technologies: ["SQL", "Bases de Datos Relacionales", "ETL / Pipelines", "Python", "Integración de Fuentes"],
    applicationExamples:
      "Diseño de esquemas para torneos, partidos y perfiles, así como rutinas automatizadas de consolidación y validación de datos.",
    relatedProject: { label: "FÚTEA — Arquitectura de datos", href: "/proyectos/futea/" }
  },
  {
    id: "software-automation",
    code: "C",
    maturity: "Implementación",
    title: "Software & Automation",
    description:
      "Desarrollo de aplicaciones web, interfaces ligeras, servicios con JavaScript/Node.js y automatización de procesos desplegados en Cloudflare.",
    problemsSolved: [
      "Operaciones manuales propensas a error humano que pueden sistematizarse.",
      "Sitios o aplicaciones lentas con arquitecturas innecesariamente complejas.",
      "Necesidad de integrar formularios, APIs y flujos en tiempo real."
    ],
    technologies: ["JavaScript", "Node.js", "HTML5 & CSS3", "Cloudflare Pages / Workers", "APIs & WebSockets"],
    applicationExamples:
      "Interfaces de control y marcadores digitales, sitios estáticos rápidos con diseño editorial y automatizaciones ligeras entre servicios.",
    relatedProject: { label: "FÚTEA — Score & Plataforma", href: "/proyectos/futea/" }
  },
  {
    id: "ai-experimental",
    code: "D",
    maturity: "Exploratorio / Experimental",
    title: "Inteligencia Artificial",
    description:
      "Exploración práctica de modelos de machine learning, procesamiento de datos y prototipos experimentales claramente diferenciados de producción madura.",
    problemsSolved: [
      "Experimentación inicial para segmentación o agrupación de perfiles.",
      "Prototipado de asistencia analítica sobre conjuntos de datos estructurados."
    ],
    technologies: ["Scikit-learn", "Python", "Preprocesamiento", "Prototipos Experimentales"],
    applicationExamples:
      "Ejercicios exploratorios de clustering y clasificación sobre datos deportivos y análisis de comportamiento (en fase experimental).",
    relatedProject: null
  }
];
