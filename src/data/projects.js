/**
 * PORTAFOLIO DE PROYECTOS Y CASOS DE ESTUDIO
 * FÚTEA como proyecto inicial destacado (producto digital propio, independiente de la marca personal).
 * Campos pendientes identificados explícitamente sin inventar resultados.
 */
export const projectsData = {
  featuredSlug: "futea",
  items: [
    {
      slug: "futea",
      name: "FÚTEA",
      category: "Sports Technology",
      type: "Producto digital propio",
      status: "En desarrollo activo",
      shortDescription:
        "Iniciativa de tecnología aplicada al deporte centrada en estructurar información de torneos, resultados, estadísticas y perfiles de jugadores mediante productos propios como Score y Scout.",
      dataRelation:
        "Captura, organización y visualización de eventos de partido, resultados, estadísticas competitivas y perfiles de jugadores.",
      relatedProducts: [
        {
          name: "Score",
          summary: "Enfocado en marcadores digitales, registro de eventos y seguimiento estructurado de partidos."
        },
        {
          name: "Scout",
          summary: "Orientado a la organización de perfiles de jugadores y lectura de información deportiva."
        }
      ],
      technologies: ["JavaScript", "Node.js", "Estructuración de Datos", "WebSockets", "Cloudflare"],
      caseStudyUrl: "/proyectos/futea/",
      caseStudy: {
        context:
          "En torneos locales y fútbol formativo, la gestión de partidos, tablas y perfiles de jugadores suele depender de planillas dispersas, mensajes informales y hojas de cálculo difíciles de mantener actualizadas.",
        problem:
          "La información generada en cada jornada se pierde o queda fragmentada: organizadores dedican tiempo excesivo a consolidar resultados manualmente, mientras equipos y jugadores carecen de un historial estructurado y verificable.",
        objective:
          "Diseñar un producto digital propio que centralice la información de torneos, facilite el seguimiento de marcadores y siente las bases de datos limpias para estadísticas y perfiles deportivos.",
        solution:
          "Desarrollo progresivo del ecosistema FÚTEA con una arquitectura modular compuesta por dos líneas principales: Score (seguimiento de partidos y marcadores digitales) y Scout (estructura de perfiles y lectura analítica de jugadores).",
        process: [
          "Levantamiento directo de necesidades en escenarios reales de torneos y transmisiones deportivas.",
          "Definición del modelo de datos base: torneos, equipos, partidos, eventos y perfiles de jugadores.",
          "Construcción iterativa de interfaces enfocadas en claridad operativa durante el desarrollo de los encuentros.",
          "Estandarización visual y documentación técnica para escalar módulos de forma independiente."
        ],
        verifiableResults: {
          available: [
            "Definición de la arquitectura funcional del producto propio separando operación en vivo (Score) y perfilamiento/datos (Scout).",
            "Validación práctica de flujos de registro y seguimiento de partidos en contexto real de competición."
          ],
          editableNote:
            "Campo editable: agregar aquí únicamente métricas comprobables y documentadas (ej. torneos cubiertos con evidencia, partidos registrados o tiempos verificados) antes de publicarlas."
        },
        gallery: [
          {
            slot: "Captura real 01 — FÚTEA Score",
            note: "Pendiente de adjuntar captura auténtica en producción del módulo Score (sin dashboards ficticios)."
          },
          {
            slot: "Captura real 02 — FÚTEA Scout / Estructura de datos",
            note: "Pendiente de adjuntar captura auténtica de perfiles o tabla estructurada del módulo Scout."
          }
        ],
        learnings: [
          "La calidad del dato deportivo depende de reducir al mínimo la fricción en el momento exacto de captura durante el partido.",
          "Separar la marca personal del producto propio permite presentar FÚTEA con objetividad técnica como caso de estudio de producto y datos.",
          "Construir por módulos pequeños y verificables evita complejidad innecesaria y acelera la validación real."
        ],
        links: [
          {
            label: "Solicitar presentación privada de FÚTEA",
            href: "/#contacto",
            external: false
          }
        ]
      }
    }
  ],

  // Estructura lista para incorporar futuros casos verificados de Data y Automatización
  upcomingSlots: [
    {
      category: "Data Analytics",
      status: "Espacio preparado",
      title: "Casos de Análisis Exploratorio y Reportes",
      description:
        "Estructura lista en src/data/projects.js para publicar análisis documentados en Python, Pandas y SQL con notebooks y datasets verificables."
    },
    {
      category: "Software & Automation",
      status: "Espacio preparado",
      title: "Automatización de Procesos y Flujos de Datos",
      description:
        "Plantilla preparada para documentar integraciones, pipelines automatizados y herramientas web con contexto, proceso y resultados comprobables."
    }
  ]
};
