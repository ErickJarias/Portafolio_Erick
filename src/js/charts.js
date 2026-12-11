/**
 * Componente interactivo DataVisualization.
 * Renderiza vistas de Barras, Líneas, Distribución y Tabla usando un dataset
 * de demostración técnica con ejes, escalas, unidades y contraste accesible.
 */
(function initDataVisualization() {
  const container = document.getElementById("dataVizContainer");
  const dataScript = document.getElementById("dataVizPayload");
  const tabs = document.querySelectorAll(".viz-tab");

  if (!container || !dataScript || !tabs.length) return;

  let dataset;
  try {
    dataset = JSON.parse(dataScript.textContent || "{}");
  } catch {
    return;
  }

  const renderBars = () => {
    const rows = dataset.stages || [];
    const maxVal = 10; // Escala explícita 0–10 horas/semana
    const width = 760;
    const height = 290;
    const pad = { top: 28, right: 24, bottom: 52, left: 52 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;
    const groupW = plotW / rows.length;
    const barW = Math.min(34, groupW * 0.28);

    const gridTicks = [0, 2, 4, 6, 8, 10];
    const gridLines = gridTicks
      .map((tick) => {
        const y = pad.top + plotH - (tick / maxVal) * plotH;
        return `
          <line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="var(--border-hairline)" stroke-width="1"/>
          <text x="${pad.left - 10}" y="${y + 4}" text-anchor="end" fill="var(--ink-muted)" font-family="Oswald, sans-serif" font-size="11">${tick}h</text>
        `;
      })
      .join("");

    const bars = rows
      .map((row, idx) => {
        const cx = pad.left + idx * groupW + groupW / 2;
        const hManual = (row.manual / maxVal) * plotH;
        const hAuto = (row.automated / maxVal) * plotH;
        const yManual = pad.top + plotH - hManual;
        const yAuto = pad.top + plotH - hAuto;
        return `
          <g>
            <rect x="${cx - barW - 3}" y="${yManual}" width="${barW}" height="${hManual}" rx="3" fill="var(--border-strong)"/>
            <text x="${cx - barW / 2 - 3}" y="${yManual - 6}" text-anchor="middle" fill="var(--ink-secondary)" font-family="Oswald, sans-serif" font-size="11">${row.manual.toFixed(1)}</text>

            <rect x="${cx + 3}" y="${yAuto}" width="${barW}" height="${hAuto}" rx="3" fill="var(--accent)"/>
            <text x="${cx + barW / 2 + 3}" y="${yAuto - 6}" text-anchor="middle" fill="var(--accent-ink)" font-family="Oswald, sans-serif" font-size="11">${row.automated.toFixed(1)}</text>

            <text x="${cx}" y="${height - 18}" text-anchor="middle" fill="var(--ink-secondary)" font-family="Satoshi, sans-serif" font-size="12">${row.stage}</text>
          </g>
        `;
      })
      .join("");

    container.innerHTML = `
      <svg class="viz-chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Gráfico de barras comparando horas semanales manuales frente a automatizadas por etapa">
        ${gridLines}
        ${bars}
        <g transform="translate(${pad.left}, 14)">
          <rect x="0" y="-9" width="12" height="8" rx="2" fill="var(--border-strong)"/>
          <text x="18" y="-1" fill="var(--ink-secondary)" font-family="Satoshi, sans-serif" font-size="11">Flujo manual (h/sem)</text>
          <rect x="165" y="-9" width="12" height="8" rx="2" fill="var(--accent)"/>
          <text x="183" y="-1" fill="var(--ink-secondary)" font-family="Satoshi, sans-serif" font-size="11">Flujo automatizado (h/sem)</text>
        </g>
      </svg>
    `;
  };

  const renderLine = () => {
    const pts = dataset.trend || [];
    const maxVal = 32; // Escala 0–32 horas
    const width = 760;
    const height = 290;
    const pad = { top: 28, right: 34, bottom: 52, left: 54 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const coords = pts.map((p, idx) => ({
      ...p,
      x: pad.left + (idx / Math.max(pts.length - 1, 1)) * plotW,
      y: pad.top + plotH - (p.hours / maxVal) * plotH
    }));

    const gridTicks = [0, 8, 16, 24, 32];
    const grid = gridTicks
      .map((tick) => {
        const y = pad.top + plotH - (tick / maxVal) * plotH;
        return `
          <line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="var(--border-hairline)" stroke-width="1"/>
          <text x="${pad.left - 10}" y="${y + 4}" text-anchor="end" fill="var(--ink-muted)" font-family="Oswald, sans-serif" font-size="11">${tick}h</text>
        `;
      })
      .join("");

    const pathD = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
    const nodes = coords
      .map(
        (c) => `
        <g>
          <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4.5" fill="var(--surface-card)" stroke="var(--accent)" stroke-width="2"/>
          <text x="${c.x.toFixed(1)}" y="${(c.y - 11).toFixed(1)}" text-anchor="middle" fill="var(--ink-primary)" font-family="Oswald, sans-serif" font-size="11">${c.hours.toFixed(1)}h</text>
          <text x="${c.x.toFixed(1)}" y="${height - 18}" text-anchor="middle" fill="var(--ink-secondary)" font-family="Satoshi, sans-serif" font-size="12">${c.period}</text>
        </g>
      `
      )
      .join("");

    container.innerHTML = `
      <svg class="viz-chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Gráfico de líneas mostrando evolución de horas semanales durante seis semanas en el dataset de demostración">
        ${grid}
        <path d="${pathD}" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        ${nodes}
      </svg>
    `;
  };

  const renderDistribution = () => {
    const items = dataset.distribution || [];
    const width = 760;
    const height = 270;
    const barStart = 250;
    const barMaxW = 420;

    const rows = items
      .map((item, idx) => {
        const y = 34 + idx * 56;
        const w = (item.share / 100) * barMaxW;
        return `
          <g>
            <text x="0" y="${y + 15}" fill="var(--ink-secondary)" font-family="Satoshi, sans-serif" font-size="13">${item.category}</text>
            <rect x="${barStart}" y="${y}" width="${barMaxW}" height="22" rx="3" fill="var(--surface-elevated)" stroke="var(--border-hairline)"/>
            <rect x="${barStart}" y="${y}" width="${w.toFixed(1)}" height="22" rx="3" fill="${idx === 0 ? "var(--accent)" : "var(--border-strong)"}"/>
            <text x="${barStart + barMaxW + 14}" y="${y + 16}" fill="var(--ink-primary)" font-family="Oswald, sans-serif" font-size="13">${item.share}% (${item.hours.toFixed(1)}h)</text>
          </g>
        `;
      })
      .join("");

    container.innerHTML = `
      <svg class="viz-chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Distribución porcentual del tiempo en el flujo automatizado de demostración">
        ${rows}
      </svg>
    `;
  };

  const renderTable = () => {
    const rows = dataset.stages || [];
    const body = rows
      .map((r) => {
        const diff = (r.manual - r.automated).toFixed(1);
        return `
          <tr>
            <td>${r.stage}</td>
            <td class="num">${r.manual.toFixed(1)} h</td>
            <td class="num">${r.automated.toFixed(1)} h</td>
            <td class="num">-${diff} h</td>
          </tr>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="viz-table-wrap">
        <table class="viz-table">
          <thead>
            <tr>
              <th scope="col">Etapa del flujo</th>
              <th scope="col">Manual (h/sem)</th>
              <th scope="col">Automatizado (h/sem)</th>
              <th scope="col">Diferencia</th>
            </tr>
          </thead>
          <tbody>${body}</tbody>
        </table>
      </div>
    `;
  };

  const renderView = (view) => {
    tabs.forEach((tab) => {
      tab.setAttribute("aria-selected", String(tab.dataset.vizView === view));
    });
    if (view === "line") renderLine();
    else if (view === "distribution") renderDistribution();
    else if (view === "table") renderTable();
    else renderBars();
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => renderView(tab.dataset.vizView || "bars"));
  });

  renderView("bars");
})();
