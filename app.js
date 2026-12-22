const OPENFREEMAP_STYLES = {
  liberty: "https://tiles.openfreemap.org/styles/liberty",
  positron: "https://tiles.openfreemap.org/styles/positron",
  bright: "https://tiles.openfreemap.org/styles/bright",
};

const LECCE_CENTER = [18.1724, 40.3529];
const MIN_YEAR = 1886;
const MAX_YEAR = 1993;

const state = {
  storicheAll: [],
  categoryFilter: "all",
  tierFilter: "all",
  yearMin: MIN_YEAR,
  yearMax: MAX_YEAR,
  sortBy: "alpha",
  searchQuery: "",
  currentStyle: "liberty",
  selectedId: null,
  activePopup: null,
};

const map = new maplibregl.Map({
  container: "map",
  style: OPENFREEMAP_STYLES.liberty,
  center: LECCE_CENTER,
  zoom: 13.5,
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

/**
 * Generates an SVG replica of the official Regione Puglia arched enamel plaque
 * (modeled directly on the embossed Antiche Insegne - Torino metal plaque).
 */
function buildRegionePlaqueSvg(lines = ["ATTIVITA'", "STORICHE"], tier = "30+") {
  const palettes = {
    "30+": { fieldTop: "#6a93ba", fieldBot: "#537ca3", rim: "#f0c300", rimStroke: "#c59b00", text: "#f3c600" },
    "40+": { fieldTop: "#557fa7", fieldBot: "#3e678e", rim: "#f0c300", rimStroke: "#c59b00", text: "#f5cc1a" },
    "70+": { fieldTop: "#2f5378", fieldBot: "#1f3c5a", rim: "#eab308", rimStroke: "#a16207", text: "#fde047" },
  };
  const pal = palettes[tier] || palettes["30+"];
  const line1 = escapeHtml(lines[0] || "ATTIVITA'");
  const line2 = escapeHtml(lines[1] || "STORICHE");
  const fs1 = line1.length > 14 ? 17 : line1.length > 10 ? 21 : 26;
  const fs2 = line2.length > 16 ? 15.5 : line2.length > 11 ? 19 : 25;
  const gradId = `plq-${tier.replace("+", "")}-${Math.random().toString(36).slice(2, 7)}`;

  const shieldPath =
    "M 24,58 C 24,14 176,14 176,58 L 188,60 Q 194,61 194,68 L 194,182 Q 194,191 184,192 L 100,186 L 16,192 Q 6,191 6,182 L 6,68 Q 6,61 12,60 Z";

  return `
    <svg viewBox="0 0 200 202" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Targa Regione Puglia ${line1} ${line2}">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stop-color="${pal.fieldTop}" />
          <stop offset="100%" stop-color="${pal.fieldBot}" />
        </linearGradient>
      </defs>
      <path d="${shieldPath}" fill="url(#${gradId})" stroke="${pal.rim}" stroke-width="8" stroke-linejoin="round" />
      <path d="${shieldPath}" fill="none" stroke="${pal.rimStroke}" stroke-width="1.5" stroke-linejoin="round" />

      <circle cx="13" cy="67" r="2.6" fill="#d6d3d1" stroke="#57534e" stroke-width="0.8" />
      <circle cx="187" cy="67" r="2.6" fill="#d6d3d1" stroke="#57534e" stroke-width="0.8" />
      <circle cx="14" cy="184" r="2.6" fill="#d6d3d1" stroke="#57534e" stroke-width="0.8" />
      <circle cx="186" cy="184" r="2.6" fill="#d6d3d1" stroke="#57534e" stroke-width="0.8" />

      <g transform="translate(52, 34)">
        <rect x="0" y="0" width="28" height="28" rx="5" fill="#ffffff" />
        <circle cx="7" cy="7" r="3.2" fill="#eab308" />
        <circle cx="21" cy="7" r="3.2" fill="#eab308" />
        <circle cx="7" cy="21" r="3.2" fill="#eab308" />
        <circle cx="21" cy="21" r="3.2" fill="#eab308" />
        <polygon points="14,3 25,14 14,25 3,14" fill="none" stroke="#1d4ed8" stroke-width="1.8" />
        <circle cx="14" cy="14" r="5.5" fill="none" stroke="#15803d" stroke-width="1.5" />
        <rect x="10.8" y="10.8" width="6.4" height="6.4" fill="#dc2626" />
        <rect x="12.3" y="12.3" width="3.4" height="3.4" fill="#facc15" />
      </g>

      <text x="87" y="46" fill="#ffffff" font-family="'Plus Jakarta Sans', sans-serif" font-size="12.5" font-weight="700">Regione</text>
      <text x="87" y="60" fill="#ffffff" font-family="'Plus Jakarta Sans', sans-serif" font-size="14.5" font-weight="700">Puglia</text>

      <text x="100" y="114" text-anchor="middle" fill="${pal.text}" font-family="'Antonio', 'Arial Narrow', sans-serif" font-size="${fs1}" font-weight="700" letter-spacing="0.6">${line1}</text>
      <text x="100" y="149" text-anchor="middle" fill="${pal.text}" font-family="'Antonio', 'Arial Narrow', sans-serif" font-size="${fs2}" font-weight="700" letter-spacing="0.6">${line2}</text>

      ${
        tier === "70+"
          ? `<text x="100" y="172" text-anchor="middle" fill="#fef08a" font-family="'Plus Jakarta Sans', sans-serif" font-size="8.5" font-weight="700" letter-spacing="1.4">★ OLTRE 70 ANNI ★</text>`
          : tier === "40+"
          ? `<text x="100" y="172" text-anchor="middle" fill="#e2e8f0" font-family="'Plus Jakarta Sans', sans-serif" font-size="8" font-weight="700" letter-spacing="1.1">OLTRE 40 ANNI · DI TRADIZIONE</text>`
          : ""
      }
    </svg>
  `;
}

function getFeatureYear(feature) {
  const y = Number(feature.properties.anno_inizio);
  return Number.isFinite(y) ? y : null;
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
    const radius = 0.00011;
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

  return state.storicheAll.filter((f) => {
    const p = f.properties;
    if (state.categoryFilter !== "all" && p.settore !== state.categoryFilter) {
      return false;
    }
    if (state.tierFilter !== "all" && p.fascia_riconoscimento !== state.tierFilter) {
      return false;
    }
    if (!matchesYearRange(f)) {
      return false;
    }
    if (!q) return true;
    const hay = [
      p.insegna,
      p.ragione_sociale,
      p.indirizzo,
      p.settore,
      p.attivita,
      p.riconoscimento,
      p.anno_inizio,
      p.storia,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

function registerSourcesAndLayers() {
  const storiche = getFilteredFeatures();

  if (!map.getSource("storiche-source")) {
    map.addSource("storiche-source", {
      type: "geojson",
      data: { type: "FeatureCollection", features: storiche },
    });
  } else {
    map.getSource("storiche-source").setData({
      type: "FeatureCollection",
      features: storiche,
    });
  }

  if (!map.getLayer("storiche-halo")) {
    map.addLayer({
      id: "storiche-halo",
      type: "circle",
      source: "storiche-source",
      paint: {
        "circle-radius": [
          "match",
          ["get", "fascia_riconoscimento"],
          "70+",
          13,
          10.5,
        ],
        "circle-color": [
          "match",
          ["get", "fascia_riconoscimento"],
          "70+",
          "#eab308",
          "30+",
          "#567fa6",
          "#c86419",
        ],
        "circle-opacity": 0.22,
      },
    });
  }

  if (!map.getLayer("storiche-points")) {
    map.addLayer({
      id: "storiche-points",
      type: "circle",
      source: "storiche-source",
      paint: {
        "circle-radius": [
          "interpolate",
          ["linear"],
          ["zoom"],
          10,
          ["match", ["get", "fascia_riconoscimento"], "70+", 6, 4.5],
          14,
          ["match", ["get", "fascia_riconoscimento"], "70+", 9, 7.5],
          17,
          ["match", ["get", "fascia_riconoscimento"], "70+", 11.5, 10],
        ],
        "circle-color": [
          "match",
          ["get", "settore"],
          "Artigianato",
          "#b45309",
          "Somministrazione/Ristorazione",
          "#dc2626",
          "Commercio",
          "#d97706",
          "#c86419",
        ],
        "circle-stroke-width": [
          "match",
          ["get", "fascia_riconoscimento"],
          "70+",
          2.8,
          2,
        ],
        "circle-stroke-color": [
          "match",
          ["get", "fascia_riconoscimento"],
          "70+",
          "#fde047",
          "#ffffff",
        ],
      },
    });
  }
}

function parsePlaqueLines(rawLines) {
  if (Array.isArray(rawLines)) return rawLines;
  if (typeof rawLines === "string") {
    try {
      const parsed = JSON.parse(rawLines);
      if (Array.isArray(parsed)) return parsed;
    } catch (_) {}
  }
  return ["ATTIVITA'", "STORICHE"];
}

function tierBadgeLabel(tier) {
  if (tier === "70+") return "70+ Patrimonio";
  if (tier === "40+") return "40+ Tradizione";
  return "30+ Targa Storica";
}

function mapsSearchUrl(p) {
  const q = `${p.insegna || p.ragione_sociale}, ${p.indirizzo}, Lecce`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

function infoPopupHtml(p) {
  const link = (url, text) =>
    `<a class="info-link" href="${escapeHtml(url)}" target="_blank" rel="noopener">${text} ↗</a>`;
  const links = [
    p.sito ? link(p.sito, "Sito web") : "",
    p.social ? link(p.social, "Facebook") : "",
    p.telefono
      ? `<a class="info-link" href="tel:+39${escapeHtml(p.telefono.replace(/\s/g, ""))}">${escapeHtml(p.telefono)}</a>`
      : "",
    link(mapsSearchUrl(p), "Cerca su Google Maps"),
  ].join("");
  return `
    <div class="popup-row">
      <span class="popup-label">Contatti e sito</span>
      <span class="info-links">${links}</span>
      ${p.sito_stato === "non_raggiunto" ? `<span class="info-note">Sito indicato da elenchi o social, non raggiungibile durante la verifica del 22/12/2026.</span>` : ""}
      ${p.nota_indirizzo ? `<span class="info-note">⚠ ${escapeHtml(p.nota_indirizzo)}</span>` : ""}
    </div>
    ${
      p.storia
        ? `<div class="popup-row"><span class="popup-label">Storia</span><span class="popup-val">${escapeHtml(p.storia)}</span></div>`
        : ""
    }
    ${p.fonte_info ? `<div class="info-note">${link(p.fonte_info, "Fonte")}</div>` : ""}`;
}

function buildPopupHtml(feature) {
  const p = feature.properties;
  const tier = p.fascia_riconoscimento || "30+";
  const tierClass = tier === "70+" ? "popup-tier-70" : tier === "30+" ? "popup-tier-30" : "";
  const lines = parsePlaqueLines(p.targa_righe);
  const plaqueSvg = buildRegionePlaqueSvg(lines, tier);

  return `
    <div class="popup-header popup-header-with-plaque ${tierClass}">
      <div class="popup-plaque-svg" onclick="window.openSignageModal()" title="Clicca per scoprire come funziona la targa storica">
        ${plaqueSvg}
      </div>
      <div>
        <div class="popup-kicker">${escapeHtml(p.riconoscimento || "Attività Storica")}</div>
        <h3 class="popup-title">${escapeHtml(p.insegna || p.ragione_sociale)}</h3>
      </div>
    </div>
    <div class="popup-body">
      ${
        p.ragione_sociale && p.ragione_sociale !== p.insegna
          ? `<div class="popup-row"><span class="popup-label">Ragione Sociale</span><span class="popup-val">${escapeHtml(p.ragione_sociale)}</span></div>`
          : ""
      }
      <div class="popup-row">
        <span class="popup-label">Indirizzo</span>
        <span class="popup-val">${escapeHtml(p.indirizzo)}, ${escapeHtml(p.cap || "73100")} ${escapeHtml(p.comune || "Lecce")}</span>
      </div>
      <div class="popup-row">
        <span class="popup-label">Settore &amp; Anno Fondazione</span>
        <span class="popup-val">${escapeHtml(p.settore || "—")} · Dal <strong>${escapeHtml(p.anno_inizio || "—")}</strong> (${escapeHtml(tierBadgeLabel(tier))})</span>
      </div>
      ${
        p.attivita
          ? `<div class="popup-row"><span class="popup-label">Attività</span><span class="popup-val">${escapeHtml(p.attivita)}</span></div>`
          : ""
      }
      ${
        p.atto_dirigenziale
          ? `<div class="popup-row"><span class="popup-label">Atto d'Iscrizione</span><span class="popup-val">${escapeHtml(p.atto_dirigenziale)} (ID ${escapeHtml(p.id)})</span></div>`
          : ""
      }
      ${infoPopupHtml(p)}
      <button type="button" class="popup-plaque-btn" onclick="window.openSignageModal()">
        Vedi guida alla targa storica regionale &rarr;
      </button>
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
      zoom: Math.max(map.getZoom(), 16),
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
  return copy;
}

function renderSidebarList() {
  const filtered = sortFeatures(getFilteredFeatures());

  document.getElementById("results-summary").textContent =
    `${filtered.length} di ${state.storicheAll.length} attività storiche`;

  const listEl = document.getElementById("feature-list");
  listEl.innerHTML = "";

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="empty-state">Nessuna attività storica corrisponde ai filtri o all'intervallo di date selezionato.</div>`;
    return;
  }

  const fragment = document.createDocumentFragment();
  for (const feature of filtered) {
    const p = feature.properties;
    const card = document.createElement("article");
    const tier = p.fascia_riconoscimento || "30+";
    const tierNum = tier.replace("+", "");

    card.className = `feature-card card-tier-${tierNum}`;
    card.dataset.id = String(p.id);
    card.setAttribute("role", "listitem");

    const sectorShort =
      p.settore === "Somministrazione/Ristorazione" ? "Ristorazione" : p.settore || "Storica";

    card.innerHTML = `
      <div class="card-top">
        <div class="card-badges">
          <span class="card-tag">${escapeHtml(sectorShort)}</span>
          <span class="plaque-pill plaque-pill-${tierNum}">${escapeHtml(tierBadgeLabel(tier))}</span>
        </div>
        <span class="card-year">${p.anno_inizio ? `dal ${escapeHtml(p.anno_inizio)}` : ""}</span>
      </div>
      <h2 class="card-title">${escapeHtml(p.insegna || p.ragione_sociale)}</h2>
      <p class="card-address">${escapeHtml(p.indirizzo)}</p>
      <p class="card-desc">${escapeHtml(p.attivita || p.riconoscimento || "")}</p>
      ${p.sito && p.sito_stato === "verificato" ? `<a class="card-sv-link" href="${escapeHtml(p.sito)}" target="_blank" rel="noopener">Sito web ↗</a>` : ""}
    `;

    const siteLink = card.querySelector(".card-sv-link");
    if (siteLink) siteLink.addEventListener("click", (ev) => ev.stopPropagation());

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
  const storiche = getFilteredFeatures();
  if (storiche.length === 0) return;

  const bounds = new maplibregl.LngLatBounds();
  for (const f of storiche) {
    bounds.extend(f.geometry.coordinates);
  }
  map.fitBounds(bounds, { padding: 56, maxZoom: 15.5, duration: 900 });
}

function bindMapInteractions() {
  map.on("click", "storiche-points", (e) => {
    if (!e.features || !e.features.length) return;
    openFeaturePopup(e.features[0], false);
  });

  map.on("mouseenter", "storiche-points", () => {
    map.getCanvas().style.cursor = "pointer";
  });

  map.on("mouseleave", "storiche-points", () => {
    map.getCanvas().style.cursor = "";
  });
}

function initSignageModal() {
  document.getElementById("modal-plaque-30").innerHTML = buildRegionePlaqueSvg(
    ["ATTIVITA'", "STORICHE"],
    "30+"
  );
  document.getElementById("modal-plaque-40").innerHTML = buildRegionePlaqueSvg(
    ["BOTTEGHE", "STORICHE"],
    "40+"
  );
  document.getElementById("modal-plaque-70").innerHTML = buildRegionePlaqueSvg(
    ["PATRIMONIO", "DI PUGLIA"],
    "70+"
  );

  const modal = document.getElementById("signage-modal");
  const openModal = () => modal.classList.remove("hidden");
  const closeModal = () => modal.classList.add("hidden");
  window.openSignageModal = openModal;

  document.getElementById("btn-open-signage").addEventListener("click", openModal);
  document.getElementById("btn-inline-signage").addEventListener("click", openModal);
  document.getElementById("btn-close-signage").addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });

  document.querySelectorAll("[data-select-tier]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTier = btn.dataset.selectTier;
      state.tierFilter = targetTier;
      document.querySelectorAll("#tier-chips .chip").forEach((c) => {
        c.classList.toggle("active", c.dataset.tier === targetTier);
      });
      closeModal();
      updateAll();
      fitVisibleBounds();
    });
  });
}

async function initData() {
  try {
    const storicheRes = await fetch("data/attivita_storiche.geojson");
    const storicheGeo = await storicheRes.json();

    const features = storicheGeo.features || [];
    spreadCoincidentFeatures(features);

    state.storicheAll = features.sort((a, b) =>
      String(a.properties.insegna || "").localeCompare(String(b.properties.insegna || ""), "it")
    );

    const tierCounts = { "30+": 0, "40+": 0, "70+": 0 };
    for (const f of state.storicheAll) {
      const t = f.properties.fascia_riconoscimento || "30+";
      tierCounts[t] = (tierCounts[t] || 0) + 1;
    }
    document.getElementById("modal-count-30").textContent = tierCounts["30+"];
    document.getElementById("modal-count-40").textContent = tierCounts["40+"];
    document.getElementById("modal-count-70").textContent = tierCounts["70+"];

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

document.getElementById("sector-chips").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll("#sector-chips .chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  state.categoryFilter = btn.dataset.filter;
  updateAll();
});

document.getElementById("tier-chips").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll("#tier-chips .chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  state.tierFilter = btn.dataset.tier;
  updateAll();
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

initSignageModal();
updateRangeTrackUI();
initData();
