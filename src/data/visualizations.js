/**
 * VISUALIZACIÓN DE DATOS — DATASET DE DEMOSTRACIÓN EXPLÍCITAMENTE IDENTIFICADO
 * Regla: Nunca presentar cifras ficticias como resultados reales de clientes.
 * Este componente demuestra criterio de diseño analítico: escalas correctas,
 * unidades explícitas, contraste WCAG AA, tabla accesible y contexto claro.
 */
export const visualizationData = {
  eyebrow: "Criterio Analítico",
  title: "Visualización de datos con contexto",
  lead:
    "Un gráfico útil comunica escala, unidad y lectura sin ruido decorativo. A continuación se muestra un componente interactivo construido con un dataset de demostración técnica claramente identificado.",
  badge: "Dataset de demostración técnica",
  chartTitle: "Distribución y evolución del tiempo operativo antes y después de automatizar un flujo de reportes",
  chartSubtitle:
    "Ejemplo demostrativo (no corresponde a un cliente real) que ilustra cómo estructurar comparaciones por etapa, evolución semanal y distribución porcentual con escalas consistentes.",
  unit: "horas / semana",
  sourceNote:
    "Nota metodológica: Datos de demostración interna creados para exhibir capacidades de visualización (barras, líneas, distribución y tabla). No representan métricas de una empresa o cliente específico.",

  // Vista 1: Barras comparativas por etapa del flujo de datos (horas/semana)
  stages: [
    { stage: "Extracción", manual: 6.5, automated: 1.0 },
    { stage: "Limpieza", manual: 8.0, automated: 1.8 },
    { stage: "Consolidación", manual: 5.5, automated: 0.9 },
    { stage: "Validación", manual: 4.0, automated: 1.5 },
    { stage: "Reporte", manual: 5.0, automated: 0.8 }
  ],

  // Vista 2: Evolución en 6 semanas (tiempo total de ciclo en horas)
  trend: [
    { period: "Sem 1", hours: 29.0, note: "Proceso base manual" },
    { period: "Sem 2", hours: 24.5, note: "Estandarización de esquema" },
    { period: "Sem 3", hours: 18.0, note: "Scripts de limpieza en Python" },
    { period: "Sem 4", hours: 12.0, note: "Consultas SQL reutilizables" },
    { period: "Sem 5", hours: 7.5, note: "Generación automática de vistas" },
    { period: "Sem 6", hours: 6.0, note: "Flujo estabilizado" }
  ],

  // Vista 3: Distribución de esfuerzo en el flujo automatizado (total = 100%)
  distribution: [
    { category: "Validación y criterio analítico", share: 42, hours: 2.5 },
    { category: "Limpieza y control de calidad", share: 30, hours: 1.8 },
    { category: "Extracción e integración", share: 17, hours: 1.0 },
    { category: "Publicación de reporte", share: 11, hours: 0.7 }
  ]
};
