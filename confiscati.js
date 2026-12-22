const OPENFREEMAP_STYLES = {
  liberty: "https://tiles.openfreemap.org/styles/liberty",
  positron: "https://tiles.openfreemap.org/styles/positron",
  bright: "https://tiles.openfreemap.org/styles/bright",
};

const LECCE_CENTER = [18.188, 40.395];
const MIN_YEAR = 1998;
const MAX_YEAR = 2017;

const state = {
  confiscatiAll: [],
  finalitaFilter: "all",
  beneFilter: "all",
  onlyInagibile: false,
  onlyDocumentati: false,
  yearMin: MIN_YEAR,
  yearMax: MAX_YEAR,
  sortBy: "numero",
  searchQuery: "",
  currentStyle: "liberty",
  selectedId: null,
  activePopup: null,
};

const map = new maplibregl.Map({
  container: "map",
  style: OPENFREEMAP_STYLES.liberty,
  center: LECCE_CENTER,
  zoom: 11.4,
  attributionControl: true,
});

map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");
map.addControl(new maplibregl.ScaleControl({ maxWidth: 120, unit: "metric" }), "bottom-right");

map.on("styleimagemissing", (e) => {
  if (!map.hasImage(e.id)) {
    map.addImage(e.id, { width: 1, height: 1, data: new Uint8Array([0, 0, 0, 0]) });
  }
});

function escapeHtml(val) {
  if (val === null || val === undefined) return "";
  return String(val)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getFeatureYear(feature) {
  const y = Number(feature.properties.anno_decreto);
  return Number.isFinite(y) && y > 0 ? y : null;
}

function matchesYearRange(feature) {
  const isFullRange = state.yearMin <= MIN_YEAR && state.yearMax >= MAX_YEAR;
  if (isFullRange) return true;
  const y = getFeatureYear(feature);
  if (y === null) return false;
  return y >= state.yearMin && y <= state.yearMax;
}

function spreadCoincidentFeatures(features) {
  const groups = new Map();
  for (const feat of features) {
    const [lon, lat] = feat.geometry.coordinates;
    const key = `${lon.toFixed(5)},${lat.toFixed(5)}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(feat);
  }

  for (const group of groups.values()) {
    if (group.length <= 1) continue;
    const radius = 0.00014;
    group.forEach((feat, idx) => {
      const angle = (2 * Math.PI * idx) / group.length;
      const [lon, lat] = feat.geometry.coordinates;
      feat.geometry = {
        type: "Point",
        coordinates: [
          Number((lon + radius * Math.cos(angle)).toFixed(7)),
          Number((lat + radius * Math.sin(angle) * 0.76).toFixed(7)),
        ],
      };
    });
  }
  return features;
}

function getFilteredFeatures() {
  const q = state.searchQuery.trim().toLowerCase();

  return state.confiscatiAll.filter((f) => {
    const p = f.properties;
    if (state.finalitaFilter !== "all" && p.categoria_finalita !== state.finalitaFilter) {
      return false;
    }
    if (state.beneFilter !== "all" && p.categoria_bene !== state.beneFilter) {
      return false;
    }
    if (state.onlyInagibile && !p.inagibile) {
      return false;
    }
    if (state.onlyDocumentati && !p.caso_documentato) {
      return false;
    }
    if (!matchesYearRange(f)) {
      return false;
    }
    if (!q) return true;
    const hay = [
      p.numero,
      p.tipologia_bene,
      p.categoria_bene,
      p.categoria_finalita,
      p.indirizzo,
      p.finalita_decreto,
      p.assegnatario,
      p.utilizzo,
      p.note,
      p.data_decreto,
      p.anbsc_id,
      p.catasto,
      p.consistenza,
      p.stato_2022,
      p.provenienza_documentata,
      p.contesto_penale,
      ...getReati(p).flatMap((r) => [r.data, r.titolo, r.testo, r.esito]),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

function registerSourcesAndLayers() {
  const confiscati = getFilteredFeatures();

  if (!map.getSource("confiscati-source")) {
    map.addSource("confiscati-source", {
      type: "geojson",
      data: { type: "FeatureCollection", features: confiscati },
    });
  } else {
    map.getSource("confiscati-source").setData({
      type: "FeatureCollection",
      features: confiscati,
    });
  }

  if (!map.getLayer("confiscati-halo")) {
    map.addLayer({
      id: "confiscati-halo",
      type: "circle",
      source: "confiscati-source",
      paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 10, 9, 14, 13, 17, 16],
        "circle-color": [
          "match",
          ["get", "categoria_finalita"],
          "Emergenza Abitativa",
          "#059669",
          "Finalità Istituzionali",
          "#2563eb",
          "#0e7490",
        ],
        "circle-opacity": 0.2,
      },
    });
  }

  if (!map.getLayer("confiscati-points")) {
    map.addLayer({
      id: "confiscati-points",
      type: "circle",
      source: "confiscati-source",
      paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 10, 5.5, 14, 8, 17, 10.5],
        "circle-color": [
          "match",
          ["get", "categoria_finalita"],
          "Emergenza Abitativa",
          "#059669",
          "Finalità Istituzionali",
          "#2563eb",
          "#0e7490",
        ],
        "circle-stroke-width": 2.2,
        "circle-stroke-color": "#ffffff",
      },
    });
  }

  // Amber highlight ring around properties with documented SCU judicial/press records
  if (!map.getLayer("confiscati-judicial-ring")) {
    map.addLayer({
      id: "confiscati-judicial-ring",
      type: "circle",
      source: "confiscati-source",
      filter: ["==", ["get", "caso_documentato"], true],
      paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 10, 10.5, 14, 14.5, 17, 18.5],
        "circle-color": "rgba(180, 83, 9, 0.12)",
        "circle-stroke-width": 2.6,
        "circle-stroke-color": "#b45309",
      },
    });
  }

  // Red warning ring around properties flagged "Immobile inagibile"
  if (!map.getLayer("confiscati-inagibile-ring")) {
    map.addLayer({
      id: "confiscati-inagibile-ring",
      type: "circle",
      source: "confiscati-source",
      filter: ["==", ["get", "inagibile"], true],
      paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 10, 10, 14, 14, 17, 18],
        "circle-color": "rgba(220, 38, 38, 0.12)",
        "circle-stroke-width": 3,
        "circle-stroke-color": "#dc2626",
      },
    });
  }
}

function streetViewUrl(lat, lon) {
  return `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lon}`;
}

function streetViewCoords(p) {
  const lat = Number(p.sv_lat);
  const lon = Number(p.sv_lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  return { lat, lon };
}

function finalitaSlug(cat) {
  if (cat === "Emergenza Abitativa") return "abitativa";
  if (cat === "Finalità Istituzionali") return "istituzionali";
  return "sociali";
}

// MapLibre returns nested properties as JSON strings when a feature is clicked on the map
function getReati(p) {
  if (Array.isArray(p.reati)) return p.reati;
  if (typeof p.reati !== "string") return [];
  try {
    const parsed = JSON.parse(p.reati);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function reatoHtml(r) {
  return `<li class="reato-item">
    <span class="reato-date">${escapeHtml(r.data)}</span>
    <strong>${escapeHtml(r.titolo)}</strong>
    <span>${escapeHtml(r.testo)}</span>
    <span><em>Esito:</em> ${escapeHtml(r.esito)}</span>
    <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener">${escapeHtml(r.fonte)} ↗</a>
  </li>`;
}

function reatiPopupHtml(p) {
  const reati = getReati(p);
  if (!reati.length) return "";
  const note = reati.some((r) => r.legame === "proprietario")
    ? `<div class="reato-note">Fatti attribuiti all'ex proprietario, non avvenuti nell'immobile.</div>`
    : "";
  return `<details class="popup-reati">
    <summary>Reati e processi collegati (${reati.length})</summary>
    ${note}
    <ul class="reati-list">${reati.map(reatoHtml).join("")}</ul>
  </details>`;
}

function renderReatiTimeline() {
  const seen = new Set();
  const rows = [];
  for (const f of state.confiscatiAll) {
    if (seen.has(f.properties.numero)) continue;
    seen.add(f.properties.numero);
    for (const r of getReati(f.properties)) {
      if (r.anno) rows.push({ ...r, data: `${r.data} · Bene #${f.properties.numero}` });
    }
  }
  rows.sort((a, b) => a.anno - b.anno);
  document.getElementById("reati-timeline").innerHTML = rows.map(reatoHtml).join("");
}

function buildPopupHtml(feature) {
  const p = feature.properties;
  return `
    <div class="popup-header popup-confiscati">
      <div class="popup-kicker">${escapeHtml(p.categoria_finalita || "Immobile Confiscato")} · Bene #${escapeHtml(p.numero || "—")}</div>
      <h3 class="popup-title">${escapeHtml(p.tipologia_bene || "Bene confiscato")}</h3>
    </div>
    <div class="popup-body">
      ${
        p.inagibile
          ? `<div class="popup-alert-inagibile"><strong>⚠ Immobile inagibile</strong> — segnalato come non agibile ${
              p.note && p.note.toLowerCase().includes("inagibil")
                ? "nel dataset regionale"
                : "nella Relazione sul Patrimonio Immobiliare 2022 del Comune di Lecce"
            }.</div>`
          : ""
      }
      ${
        p.caso_documentato
          ? `<div class="popup-alert-judicial">
              <div class="judicial-box-title">⚖ Provenienza &amp; Cronaca Giudiziaria: ${escapeHtml(p.provenienza_documentata || "Sacra Corona Unita")}</div>
              <div>${escapeHtml(p.contesto_penale)}</div>
              ${p.fonte_cronaca ? `<div class="judicial-box-source">Fonti: ${escapeHtml(p.fonte_cronaca)}</div>` : ""}
            </div>`
          : ""
      }
      ${reatiPopupHtml(p)}
      <div class="popup-row">
        <span class="popup-label">Indirizzo</span>
        <span class="popup-val">${escapeHtml(p.indirizzo || "—")}, Lecce</span>
      </div>
      ${(() => {
        const sv = streetViewCoords(p);
        if (!sv) return "";
        if (p.coordinate_source === "approximate") {
          return `<span class="sv-note">⚠ Posizione approssimativa. ${escapeHtml(p.nota_posizione)}</span>`;
        }
        const approx = p.coordinate_source === "geocoded"
          ? `<span class="sv-note">Posizione stimata dall'indirizzo: la vista potrebbe non mostrare l'edificio esatto.</span>`
          : "";
        return `<a class="sv-btn" href="${streetViewUrl(sv.lat, sv.lon)}" target="_blank" rel="noopener">📍 Apri in Google Street View</a>${approx}`;
      })()}
      ${
        p.catasto || p.anbsc_id
          ? `<div class="popup-catasto-box">
              <div class="popup-label">Registro Catastale &amp; ANBSC (Pre-Confisca / Art. 48)</div>
              ${p.anbsc_id ? `<div class="popup-val"><strong>ID Nazionale ANBSC:</strong> <code>${escapeHtml(p.anbsc_id)}</code></div>` : ""}
              ${p.catasto ? `<div class="popup-val"><strong>Catasto Lecce:</strong> ${escapeHtml(p.catasto)}</div>` : ""}
              ${p.consistenza ? `<div class="popup-val"><strong>Consistenza:</strong> ${escapeHtml(p.consistenza)}</div>` : ""}
              ${
                p.volturato_comune
                  ? `<div class="popup-val"><strong>Volturato al Comune in Catasto (2022):</strong> ${escapeHtml(p.volturato_comune)}</div>`
                  : ""
              }
              <button type="button" class="popup-plaque-btn" onclick="window.openJudicialModal()">Come risalire agli intestatari pre-confisca &rarr;</button>
            </div>`
          : ""
      }
      ${
        p.finalita_decreto
          ? `<div class="popup-row"><span class="popup-label">Finalità Decreto</span><span class="popup-val">${escapeHtml(p.finalita_decreto)}</span></div>`
          : ""
      }
      ${
        p.assegnatario
          ? `<div class="popup-row"><span class="popup-label">Soggetto Assegnatario</span><span class="popup-val">${escapeHtml(p.assegnatario)}</span></div>`
          : ""
      }
      ${
        p.utilizzo
          ? `<div class="popup-row"><span class="popup-label">Utilizzo Attuale</span><span class="popup-val">${escapeHtml(p.utilizzo)}</span></div>`
          : ""
      }
      ${
        p.data_decreto || p.protocollo_decreto
          ? `<div class="popup-row"><span class="popup-label">Decreto di Destinazione</span><span class="popup-val">${escapeHtml(
              [p.protocollo_decreto ? `Prot. ${p.protocollo_decreto}` : null, p.data_decreto].filter(Boolean).join(" del ")
            )}</span></div>`
          : ""
      }
      ${
        p.provvedimento_assegnazione || p.data_documento
          ? `<div class="popup-row"><span class="popup-label">Atto di Assegnazione</span><span class="popup-val">${escapeHtml(
              [
                p.provvedimento_assegnazione,
                p.numero_protocollo ? `n. ${p.numero_protocollo}` : null,
                p.data_documento ? `del ${p.data_documento}` : null,
              ]
                .filter(Boolean)
                .join(" ")
            )}</span></div>`
          : ""
      }
      ${
        p.stato_2022
          ? `<div class="popup-row"><span class="popup-label">Aggiornamento Patrimonio 2022–2026</span><span class="popup-val">${escapeHtml(p.stato_2022)}</span></div>`
          : ""
      }
      ${
        p.note
          ? `<div class="popup-row"><span class="popup-label">Note Storiche CSV</span><span class="popup-val">${escapeHtml(p.note)}</span></div>`
          : ""
      }
    </div>
  `;
}

function openFeaturePopup(feature, fly = false) {
  const coords = feature.geometry.coordinates.slice();
  state.selectedId = feature.properties.id;
  highlightSelectedCard();

  if (state.activePopup) {
    state.activePopup.remove();
  }

  if (fly) {
    map.flyTo({
      center: coords,
      zoom: Math.max(map.getZoom(), 15.5),
      speed: 1.35,
      essential: true,
    });
  }

  state.activePopup = new maplibregl.Popup({
    offset: 14,
    maxWidth: "345px",
    focusAfterOpen: false,
  })
    .setLngLat(coords)
    .setHTML(buildPopupHtml(feature))
    .addTo(map);
}

function highlightSelectedCard() {
  document.querySelectorAll(".feature-card").forEach((el) => {
    el.classList.toggle("active", el.dataset.id === String(state.selectedId));
  });
}

function sortFeatures(features) {
  const copy = features.slice();
  if (state.sortBy === "oldest") {
    return copy.sort((a, b) => (getFeatureYear(a) ?? 9999) - (getFeatureYear(b) ?? 9999));
  }
  if (state.sortBy === "newest") {
    return copy.sort((a, b) => (getFeatureYear(b) ?? -1) - (getFeatureYear(a) ?? -1));
  }
  return copy.sort(
    (a, b) => (Number(a.properties.numero) || 999) - (Number(b.properties.numero) || 999)
  );
}

function renderSidebarList() {
  const filtered = sortFeatures(getFilteredFeatures());

  document.getElementById("results-summary").textContent =
    `${filtered.length} di ${state.confiscatiAll.length} beni confiscati`;

  const listEl = document.getElementById("feature-list");
  listEl.innerHTML = "";

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="empty-state">Nessun bene confiscato corrisponde ai filtri selezionati.</div>`;
    return;
  }

  const fragment = document.createDocumentFragment();
  for (const feature of filtered) {
    const p = feature.properties;
    const slug = finalitaSlug(p.categoria_finalita);
    const card = document.createElement("article");

    card.className = `feature-card card-${slug}${p.inagibile ? " card-inagibile" : ""}`;
    card.dataset.id = String(p.id);
    card.setAttribute("role", "listitem");

    card.innerHTML = `
      <div class="card-top">
        <div class="card-badges">
          <span class="card-tag tag-${slug}">${escapeHtml(p.categoria_finalita || "Sociale")}</span>
          <span class="plaque-pill plaque-pill-bene">${escapeHtml(p.categoria_bene || "Immobile")}</span>
          ${p.caso_documentato ? `<span class="badge-judicial">⚖ Caso SCU</span>` : ""}
          ${getReati(p).length ? `<span class="badge-judicial">${getReati(p).length} ${getReati(p).length === 1 ? "episodio" : "episodi"}</span>` : ""}
          ${p.inagibile ? `<span class="badge-inagibile">⚠ Inagibile</span>` : ""}
        </div>
        <span class="card-year">${escapeHtml(p.data_decreto || "Senza data")}</span>
      </div>
      <h2 class="card-title">#${escapeHtml(p.numero || "")} · ${escapeHtml(p.tipologia_bene)}</h2>
      <p class="card-address">${escapeHtml(p.indirizzo)}${p.catasto ? ` · <span class="card-catasto-ref">${escapeHtml(p.catasto.split(",")[0])}</span>` : ""}</p>
      ${p.provenienza_documentata ? `<p class="card-judicial-line">⚖ ${escapeHtml(p.provenienza_documentata)}</p>` : ""}
      <p class="card-desc">${escapeHtml(p.utilizzo || p.finalita_decreto || p.assegnatario || "")}</p>
      ${(() => {
        const sv = streetViewCoords(p);
        return sv && p.coordinate_source !== "approximate"
          ? `<a class="card-sv-link" href="${streetViewUrl(sv.lat, sv.lon)}" target="_blank" rel="noopener">Street View ↗</a>`
          : "";
      })()}
    `;

    const svLink = card.querySelector(".card-sv-link");
    if (svLink) {
      svLink.addEventListener("click", (ev) => ev.stopPropagation());
    }

    card.addEventListener("click", () => {
      document.getElementById("sidebar").classList.remove("open");
      openFeaturePopup(feature, true);
    });
    fragment.appendChild(card);
  }

  listEl.appendChild(fragment);
  highlightSelectedCard();
}

function updateRangeTrackUI() {
  const minPct = ((state.yearMin - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100;
  const maxPct = ((state.yearMax - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100;
  const fill = document.getElementById("range-track-fill");
  fill.style.left = `${minPct}%`;
  fill.style.width = `${Math.max(0, maxPct - minPct)}%`;

  document.getElementById("year-min-range").value = state.yearMin;
  document.getElementById("year-max-range").value = state.yearMax;
  document.getElementById("year-min-input").value = state.yearMin;
  document.getElementById("year-max-input").value = state.yearMax;

  const isDefault = state.yearMin === MIN_YEAR && state.yearMax === MAX_YEAR;
  document.getElementById("btn-reset-dates").classList.toggle("hidden", isDefault);

  document.querySelectorAll(".era-chip").forEach((chip) => {
    const cMin = Number(chip.dataset.min);
    const cMax = Number(chip.dataset.max);
    chip.classList.toggle("active", cMin === state.yearMin && cMax === state.yearMax);
  });
}

function setYearRange(minVal, maxVal) {
  let lo = Math.max(MIN_YEAR, Math.min(MAX_YEAR, Number(minVal) || MIN_YEAR));
  let hi = Math.max(MIN_YEAR, Math.min(MAX_YEAR, Number(maxVal) || MAX_YEAR));
  if (lo > hi) {
    [lo, hi] = [hi, lo];
  }
  state.yearMin = lo;
  state.yearMax = hi;
  updateRangeTrackUI();
  updateAll();
}

function updateAll() {
  if (map.isStyleLoaded()) {
    registerSourcesAndLayers();
  }
  renderSidebarList();
}

function fitVisibleBounds() {
  const filtered = getFilteredFeatures();
  if (filtered.length === 0) return;

  const bounds = new maplibregl.LngLatBounds();
  for (const f of filtered) {
    bounds.extend(f.geometry.coordinates);
  }
  map.fitBounds(bounds, { padding: 56, maxZoom: 15, duration: 900 });
}

function bindMapInteractions() {
  map.on("click", "confiscati-points", (e) => {
    if (!e.features || !e.features.length) return;
    openFeaturePopup(e.features[0], false);
  });

  map.on("mouseenter", "confiscati-points", () => {
    map.getCanvas().style.cursor = "pointer";
  });

  map.on("mouseleave", "confiscati-points", () => {
    map.getCanvas().style.cursor = "";
  });
}

async function initData() {
  try {
    const res = await fetch("data/immobili_confiscati.geojson");
    const geo = await res.json();

    const features = geo.features || [];
    // Keep the true coordinates for Street View before nudging overlapping markers apart
    for (const f of features) {
      const [lon, lat] = f.geometry.coordinates;
      f.properties.sv_lat = lat;
      f.properties.sv_lon = lon;
    }
    spreadCoincidentFeatures(features);
    state.confiscatiAll = features;
    renderReatiTimeline();

    document.getElementById("count-inagibile").textContent = features.filter(
      (f) => f.properties.inagibile
    ).length;
    document.getElementById("count-documentati").textContent = features.filter(
      (f) => f.properties.caso_documentato
    ).length;

    if (map.isStyleLoaded()) {
      registerSourcesAndLayers();
    }
    renderSidebarList();
  } catch (err) {
    console.error("Failed to load GeoJSON file:", err);
    document.getElementById("results-summary").textContent =
      "Errore nel caricamento del file GeoJSON.";
  }
}

map.on("load", () => {
  registerSourcesAndLayers();
  bindMapInteractions();
});

map.on("style.load", () => {
  registerSourcesAndLayers();
});

document.getElementById("search-input").addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  updateAll();
});

document.getElementById("finalita-chips").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll("#finalita-chips .chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  state.finalitaFilter = btn.dataset.filter;
  updateAll();
});

document.getElementById("tipologia-chips").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll("#tipologia-chips .chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  state.beneFilter = btn.dataset.bene;
  updateAll();
});

document.getElementById("toggle-documentati").addEventListener("change", (e) => {
  state.onlyDocumentati = e.target.checked;
  updateAll();
  if (state.onlyDocumentati) fitVisibleBounds();
});

document.getElementById("toggle-inagibile").addEventListener("change", (e) => {
  state.onlyInagibile = e.target.checked;
  updateAll();
  if (state.onlyInagibile) fitVisibleBounds();
});

document.getElementById("year-min-range").addEventListener("input", (e) => {
  const val = Math.min(Number(e.target.value), state.yearMax);
  setYearRange(val, state.yearMax);
});

document.getElementById("year-max-range").addEventListener("input", (e) => {
  const val = Math.max(Number(e.target.value), state.yearMin);
  setYearRange(state.yearMin, val);
});

document.getElementById("year-min-input").addEventListener("change", (e) => {
  setYearRange(e.target.value, state.yearMax);
});

document.getElementById("year-max-input").addEventListener("change", (e) => {
  setYearRange(state.yearMin, e.target.value);
});

document.getElementById("btn-reset-dates").addEventListener("click", () => {
  setYearRange(MIN_YEAR, MAX_YEAR);
});

document.getElementById("era-presets").addEventListener("click", (e) => {
  const btn = e.target.closest(".era-chip");
  if (!btn) return;
  setYearRange(btn.dataset.min, btn.dataset.max);
});

document.getElementById("sort-select").addEventListener("change", (e) => {
  state.sortBy = e.target.value;
  renderSidebarList();
});

document.getElementById("btn-fit-bounds").addEventListener("click", fitVisibleBounds);

document.querySelectorAll(".style-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const nextStyle = btn.dataset.style;
    if (nextStyle === state.currentStyle) return;
    state.currentStyle = nextStyle;
    document.querySelectorAll(".style-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    map.setStyle(OPENFREEMAP_STYLES[nextStyle]);
  });
});

document.getElementById("mobile-sidebar-btn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

function initJudicialModal() {
  const modal = document.getElementById("judicial-modal");
  const openModal = () => modal.classList.remove("hidden");
  const closeModal = () => modal.classList.add("hidden");
  window.openJudicialModal = openModal;

  document.getElementById("btn-open-judicial").addEventListener("click", openModal);
  document.getElementById("btn-close-judicial").addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });

  document.querySelectorAll("[data-jump-numero]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const num = btn.dataset.jumpNumero;
      // Reset restrictive filters if needed so the target asset is visible
      state.finalitaFilter = "all";
      state.beneFilter = "all";
      state.onlyInagibile = false;
      state.onlyDocumentati = false;
      state.searchQuery = "";
      state.yearMin = MIN_YEAR;
      state.yearMax = MAX_YEAR;

      document.getElementById("search-input").value = "";
      document.getElementById("toggle-inagibile").checked = false;
      document.getElementById("toggle-documentati").checked = false;
      document.querySelectorAll("#finalita-chips .chip").forEach((c) => {
        c.classList.toggle("active", c.dataset.filter === "all");
      });
      document.querySelectorAll("#tipologia-chips .chip").forEach((c) => {
        c.classList.toggle("active", c.dataset.bene === "all");
      });
      updateRangeTrackUI();
      updateAll();

      const target = state.confiscatiAll.find((f) => String(f.properties.numero) === String(num));
      closeModal();
      if (target) {
        openFeaturePopup(target, true);
      }
    });
  });
}

initJudicialModal();
updateRangeTrackUI();
initData();
