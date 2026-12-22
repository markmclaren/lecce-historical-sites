const OPENFREEMAP_STYLES = {
  liberty: "https://tiles.openfreemap.org/styles/liberty",
  positron: "https://tiles.openfreemap.org/styles/positron",
  bright: "https://tiles.openfreemap.org/styles/bright",
};

const LECCE_CENTER = [18.1724, 40.3529];
const MIN_YEAR = 1886;
const MAX_YEAR = 1993;

const I18N = {
  it: {
    docTitle: "Lecce — Attività Storiche e di Tradizione",
    eyebrow: "Comune di Lecce · Open Data Puglia",
    plaqueBtn: "Targhe Storiche",
    plaqueBtnTitle: "Scopri come funzionano le targhe storiche regionali",
    pageTitle: "Attività Storiche & di Tradizione",
    pageSubtitle:
      "Mappa interattiva delle botteghe artigiane, dei negozi e dei locali storici di Lecce riconosciuti dalla Regione Puglia (L.R. 30/2021).",
    sectorCraft: "Artigianato",
    sectorCommerce: "Commercio",
    sectorFood: "Ristorazione",
    legendHeritage: "70+ Patrimonio",
    searchPlaceholder: "Cerca insegna, via, attività, anno...",
    sectorLabel: "Settore",
    chipAllSectors: "Tutti",
    tierLabel: "Fascia Targa Storica (L.R. 30/2021)",
    howItWorks: "Come funziona?",
    chipAllTiers: "Tutte",
    chipTier30: "30+ Attività Storica",
    chipTier40: "40+ Di Tradizione",
    chipTier70: "70+ Patrimonio Puglia",
    yearLabel: "Anno di fondazione",
    resetBtn: "Reset",
    resetTitle: "Ripristina tutti gli anni",
    eraAll: "Tutti (1886–1993)",
    loading: "Caricamento dati...",
    loadError: "Errore nel caricamento del file GeoJSON.",
    resultsSummary: (shown, total) => `${shown} di ${total} attività storiche`,
    emptyState:
      "Nessuna attività storica corrisponde ai filtri o all'intervallo di date selezionato.",
    sortAlpha: "Ordine: A–Z",
    sortOldest: "Più antichi",
    sortNewest: "Più recenti",
    fitBtn: "Inquadra",
    fitBtnTitle: "Inquadra tutte le attività visibili",
    sourceLabel: "Fonte:",
    sourceLinkText: "Elenco Regionale Attività Storiche (Dati Puglia)",
    mobileBtn: "Elenco & Filtri",
    sinceYear: (y) => `dal ${y}`,
    tierBadge30: "30+ Targa Storica",
    tierBadge40: "40+ Tradizione",
    tierBadge70: "70+ Patrimonio",
    popupPlaqueHint: "Clicca per scoprire come funziona la targa storica",
    popupRegisteredName: "Ragione Sociale",
    popupAddress: "Indirizzo",
    popupSectorFounded: "Settore & Anno Fondazione",
    popupSince: "Dal",
    popupActivity: "Attività",
    popupAct: "Atto d'Iscrizione",
    popupGuideLink: "Vedi guida alla targa storica regionale →",
    modalEyebrow: "Legge Regionale Puglia n. 30/2021 · D.G.R. 2002/2021",
    modalTitle: "Come funzionano le Targhe delle Attività Storiche",
    modalFigcaption:
      "<strong>Targa ufficiale esposta a Lecce</strong> — Lamiera bombata e smaltata in blu Puglia e giallo ocra (realizzata da <em>Antiche Insegne – Torino</em> su disciplinare del <em>Manuale d’uso del marchio</em>, A.D. n. 187/2022).",
    modalIntroHeading: "Chi riceve la targa storica e cosa significa?",
    modalIntroP:
      "La targa storica non è una semplice insegna decorativa: viene concessa dalla <strong>Regione Puglia</strong> esclusivamente alle imprese iscritte nell’<strong>Elenco Regionale delle Attività Storiche e di Tradizione</strong> tramite specifico <em>Atto Dirigenziale</em>, previa istruttoria presentata attraverso i Centri di Assistenza Tecnica accreditati (<strong>CAT</strong> per il commercio e la ristorazione, <strong>CATA</strong> per l’artigianato).",
    modalBullet1:
      "<strong>Stemma istituzionale in alto:</strong> l’emblema ottagonale della Regione Puglia con l’ulivo e i colori regionali certifica l’iscrizione all’Albo ufficiale.",
    modalBullet2:
      "<strong>Tre macro-settori (Art. 2):</strong> <em>Negozi storici</em> (commercio al dettaglio), <em>Botteghe artigiane storiche</em> (produzione e vendita diretta) e <em>Locali storici</em> (ristorazione e bar).",
    modalBullet3:
      "<strong>Tre fasce di anzianità (30, 40 e 70+ anni):</strong> la dicitura attribuita nell’Elenco Regionale dipende dagli anni di attività ininterrotta e dalla conservazione di arredi, architetture e insegne d’epoca.",
    modalTiersHeading: "Le 3 Fasce di Riconoscimento a Lecce",
    modalPill30: "Fascia 30+ anni",
    modalTier30Title: "Attività Storica / Artigiana Storica",
    modalTier30Desc:
      "Almeno <strong>30 anni</strong> di continuità dell’insegna e del settore merceologico (ammesso il trasferimento di sede purché nello stesso quartiere). Corrisponde alla targa <em>“ATTIVITÀ STORICHE”</em> in foto.",
    modalPill40: "Fascia 40+ anni",
    modalTier40Title: "Negozio, Bottega o Locale Storico",
    modalTier40Desc:
      "Almeno <strong>40 anni</strong> continuativi nella <strong>stessa sede fisica</strong>, con conservazione di arredi, strumenti di lavoro, finiture architettoniche originali o testimonianze culturali documentate.",
    modalPill70: "Fascia 70+ anni · Eccellenza",
    modalTier70Title: "Patrimonio di Puglia",
    modalTier70Desc:
      "Almeno <strong>70 anni</strong> di attività ininterrotta con pregio storico-culturale d’eccellenza. A Lecce comprende 9 istituzioni storiche fondate tra il <strong>1886</strong> e il <strong>1939</strong>.",
    showOnMap: "Mostra sulla mappa",
    modalNote:
      "<strong>Hai visto una targa storica in città non ancora presente sulla mappa?</strong> L’Elenco Regionale viene aggiornato periodicamente con nuove Determine Dirigenziali (i dati attuali arrivano all’<em>A.D. n. 196 del 24/09/2026</em>, con 68 attività nel Comune di Lecce e 273 nell’intera provincia).",
  },
  en: {
    docTitle: "Lecce — Historic & Traditional Businesses",
    eyebrow: "Municipality of Lecce · Puglia Open Data",
    plaqueBtn: "Historic Plaques",
    plaqueBtnTitle: "Learn how the official regional historic plaques work",
    pageTitle: "Historic & Traditional Businesses",
    pageSubtitle:
      "Interactive map of Lecce's historic artisan workshops, shops, and venues officially recognized by the Puglia Region (Regional Law 30/2021).",
    sectorCraft: "Craftsmanship",
    sectorCommerce: "Commerce",
    sectorFood: "Food & Drink",
    legendHeritage: "70+ Heritage",
    searchPlaceholder: "Search name, street, activity, year...",
    sectorLabel: "Sector",
    chipAllSectors: "All",
    tierLabel: "Historic Plaque Tier (L.R. 30/2021)",
    howItWorks: "How does it work?",
    chipAllTiers: "All",
    chipTier30: "30+ Historic Business",
    chipTier40: "40+ Traditional",
    chipTier70: "70+ Puglia Heritage",
    yearLabel: "Year Founded",
    resetBtn: "Reset",
    resetTitle: "Reset year range",
    eraAll: "All (1886–1993)",
    loading: "Loading data...",
    loadError: "Error loading GeoJSON dataset.",
    resultsSummary: (shown, total) => `${shown} of ${total} historic businesses`,
    emptyState: "No historic businesses match the selected filters or founding-year range.",
    sortAlpha: "Sort: A–Z",
    sortOldest: "Oldest first",
    sortNewest: "Newest first",
    fitBtn: "Fit map",
    fitBtnTitle: "Fit map to all visible businesses",
    sourceLabel: "Source:",
    sourceLinkText: "Puglia Regional Historic Businesses Register",
    mobileBtn: "List & Filters",
    sinceYear: (y) => `est. ${y}`,
    tierBadge30: "30+ Historic Plaque",
    tierBadge40: "40+ Traditional",
    tierBadge70: "70+ Puglia Heritage",
    popupPlaqueHint: "Click to learn how the regional historic plaque works",
    popupRegisteredName: "Registered Business Name",
    popupAddress: "Address",
    popupSectorFounded: "Sector & Year Founded",
    popupSince: "Est.",
    popupActivity: "Activity",
    popupAct: "Regional Decree",
    popupGuideLink: "View regional historic plaque guide →",
    modalEyebrow: "Puglia Regional Law No. 30/2021 · D.G.R. 2002/2021",
    modalTitle: "How Puglia's Historic Business Plaques Work",
    modalFigcaption:
      "<strong>Official plaque photographed in Lecce</strong> — Domed, enameled metal sign in Puglia blue and ochre yellow (manufactured by <em>Antiche Insegne – Turin</em> under the regional <em>Brand Identity Manual</em>, A.D. No. 187/2022).",
    modalIntroHeading: "Who receives a historic plaque and what does it mean?",
    modalIntroP:
      "The plaque is not a decorative sign anyone can buy: it is granted by the <strong>Puglia Region</strong> exclusively to businesses admitted into the <strong>Regional Register of Historic and Traditional Businesses</strong> by formal <em>Executive Decree</em>, following verification through accredited Technical Assistance Centers (<strong>CAT</strong> for retail and hospitality, <strong>CATA</strong> for artisans).",
    modalBullet1:
      "<strong>Regional coat of arms at the top:</strong> Puglia's octagonal emblem featuring the olive tree certifies inscription in the official Regional Register.",
    modalBullet2:
      "<strong>Three macro-sectors (Art. 2):</strong> <em>Historic Shops</em> (retail commerce), <em>Historic Artisan Workshops</em> (craft production and direct sale), and <em>Historic Venues</em> (restaurants, cafés, and bars).",
    modalBullet3:
      "<strong>Three longevity tiers (30, 40, and 70+ years):</strong> the recognition awarded in the Regional Register reflects uninterrupted operating history and preservation of period furnishings, architecture, and signage.",
    modalTiersHeading: "The 3 Recognition Tiers in Lecce",
    modalPill30: "30+ Years Tier",
    modalTier30Title: "Historic Business / Artisan Business",
    modalTier30Desc:
      "At least <strong>30 years</strong> of continuous operation under the same sign and trade (relocation within the same neighborhood permitted). Matches the <em>“ATTIVITÀ STORICHE”</em> plaque pictured above.",
    modalPill40: "40+ Years Tier",
    modalTier40Title: "Historic Shop, Workshop, or Venue",
    modalTier40Desc:
      "At least <strong>40 continuous years</strong> in the <strong>same physical premises</strong>, preserving period furnishings, traditional tools, original architectural details, or documented cultural heritage.",
    modalPill70: "70+ Years Tier · Highest Honor",
    modalTier70Title: "Heritage of Puglia (Patrimonio di Puglia)",
    modalTier70Desc:
      "At least <strong>70 years</strong> of uninterrupted operation with outstanding historical and cultural value. In Lecce this comprises 9 landmark establishments founded between <strong>1886</strong> and <strong>1939</strong>.",
    showOnMap: "Show on map",
    modalNote:
      "<strong>Spotted a historic plaque in Lecce not yet on the map?</strong> The Regional Register is updated periodically through new Executive Decrees (current data covers up to <em>A.D. No. 196 of 24/09/2026</em>, listing 68 businesses in the Municipality of Lecce and 273 across the province).",
  },
};

const RECOGNITION_EN = {
  "ATTIVITA' STORICA": "Historic Business (30+ yrs)",
  "ATTIVITA' ARTIGIANA STORICA": "Historic Artisan Business (30+ yrs)",
  "NEGOZIO STORICO": "Historic Shop (40+ yrs)",
  "BOTTEGA ARTIGIANA STORICA E DI TRADIZIONE": "Historic & Traditional Artisan Workshop (40+ yrs)",
  "LOCALE STORICO": "Historic Venue (40+ yrs)",
  "NEGOZIO STORICO PATRIMONIO DI PUGLIA": "Historic Shop · Heritage of Puglia (70+ yrs)",
  "BOTTEGA ARTIGIANA STORICA PATRIMONIO DI PUGLIA":
    "Historic Artisan Workshop · Heritage of Puglia (70+ yrs)",
  "LOCALE STORICO PATRIMONIO DI PUGLIA": "Historic Venue · Heritage of Puglia (70+ yrs)",
};

const SECTOR_EN = {
  Artigianato: "Craftsmanship",
  Commercio: "Commerce",
  "Somministrazione/Ristorazione": "Food & Drink",
};

const ACTIVITY_EN_MAP = {
  "produzione pane e prodotti da forno": "Bakery and oven-baked goods production",
  "parrucchiere- barbiere": "Hairdresser and barber shop",
  "bar - tabacchi": "Café bar and tobacconist",
  "lavanderia a secco": "Dry cleaning and laundry",
  "commercio al minuto articoli di abbigliamento": "Retail clothing shop",
  "confezione abiti da sposa": "Bridal gown atelier and tailoring",
  "piante e fiori": "Plants and florist shop",
  "commercio al dettaglio di articoli di profumeria": "Retail perfumery and cosmetics",
  "commercio al dettaglio di frutta e verdura fresca": "Fresh fruit and greengrocer",
  panificio: "Artisan bakery",
  "commercio al dettaglio di orologi, forniture e utensileria per orologi":
    "Watches, clockmaking supplies, and precision tools",
  "bar caffe'": "Café and espresso bar",
  "gelateria e pasticceria": "Artisan gelateria and pastry shop",
  "ottico produzione lenti e montature. dal 13.3.1986 vendita al dettaglio di articoli ottici":
    "Optician, lens and frame crafting & optical retail (since 1986)",
  meccatronica: "Automotive mechatronics workshop",
  meccatronico: "Automotive mechatronics workshop",
  "corniciaio restauratore": "Picture framer and art restorer",
  bar: "Café bar",
  "vendita al dettaglio di articoli sportivi": "Sporting goods and fishing retail",
  cartapestaia: "Traditional Lecce papier-mâché workshop",
  "commercio al dettaglio di occhiali e materiale per ottica": "Eyewear and optical goods retail",
  "commercio al dettaglio di prodotti editoriali": "Bookshop and publishing retail",
  "duplicazione/vendita chiavi- riparazione serrature, lucchetti, casseforti - ferramenta":
    "Key cutting, locksmithing, safes, and hardware",
  "vendita e riparazione orologi": "Watch sales and horological repair",
  "commercio al dettaglio di articoli di cartoleria, colori, pennelli, vernici per quadri, tele":
    "Fine-art supplies, paints, brushes, canvases, and stationery",
  abbigliamento: "Clothing boutique",
  "pizzeria, paninoteca, rosticceria": "Pizzeria, sandwich bar, and rotisserie",
  pasticceria: "Artisan pastry shop",
  "commercio al dettaglio abbigliamento": "Retail clothing boutique",
  "pasticceria gelateria": "Pastry shop and artisan gelateria",
  "produzione artigianale di pasta fresca e piatti pronti da asporto":
    "Handmade fresh pasta and takeaway kitchen",
  "pasticceria, gelateria, cioccolateria, rosticceria e gastronomia":
    "Pastry shop, gelateria, chocolatier, and delicatessen",
  "lavorazioni dolciarie": "Traditional confectionery production",
  "lavorazione di lumi e paralumi": "Handcrafted lamps and lampshades",
  "vendita al dettaglio ed all'ingrosso di autoveicoli, furgoni, cicli, motocicli, imbarcazioni, motori marini e ricambi.":
    "Retail and wholesale vehicles, cycles, motorcycles, boats, marine engines, and parts",
  "lavorazione cartapesta": "Traditional Lecce papier-mâché craftsmanship",
  "laboratorio per realizzazione di cornici": "Custom picture-framing workshop",
  "bar ristorante": "Seaside café bar and restaurant",
  "abbigliamento al dettaglio": "Retail clothing store",
  "pasticceria - bar -": "Pastry shop and café bar",
  profumeria: "Perfumery",
  "commercio a dettaglio abbigliamento per adulti": "Adult clothing retail",
  "commercio al dettaglio abbigliamento e accessori": "Clothing and fashion accessories retail",
  "rosticceria, pizzeria, preparazione puccia leccese":
    "Rotisserie, pizzeria, and traditional Lecce puccia",
  "fabbricazione e incisione timbri e targhe": "Stamp manufacturing and plaque engraving",
  "bar e caffe'": "Café and espresso bar",
  "commercio al dettaglio di bevande alcoliche e analcoliche":
    "Wine shop, spirits, and beverages retail",
  lavanderia: "Laundry and dry cleaning",
  barberia: "Traditional barber shop",
  "cartapestaio-restauratore": "Sacred papier-mâché master and restorer",
  "commercio al dettaglio di oggetti preziosi e articoli da regalo":
    "Fine jewelry, precious objects, and gifts",
  "bar gelateria caffetteria pasticceria": "Historic café, gelateria, and pastry shop",
  osteria: "Traditional osteria and tavern",
  "commercio al dettaglio dolciumi. liquori": "Confectionery and liqueurs shop",
  "vendita al dettaglio abbiglliamento, accessori, calzature, articoli in pelle":
    "Clothing, footwear, leather goods, and accessories",
  "bar, pasticceria, rosticceria": "Café bar, pastry shop, and rotisserie",
  "tipografia - legatoria": "Historic printing press and bookbindery",
  ottica: "Optician",
  "vendita al dettaglio di pane": "Bread and bakery retail",
  "lavorazione cosmetici e prodotti chimici per parrucchieri":
    "Cosmetics and salon hair-care products manufacturing",
  "vendita al dettaglio di ceramiche e piastrelle": "Ceramics and tiles showroom",
  "confezione paralumi": "Bespoke lampshade workshop",
};

function getInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  if (urlLang === "en" || urlLang === "it") return urlLang;
  try {
    const saved = localStorage.getItem("lecce_lang");
    if (saved === "en" || saved === "it") return saved;
  } catch (_) {}
  return "it"; // Default to Italian
}

const state = {
  lang: getInitialLang(),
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
  activeFeature: null,
};

function t(key) {
  return I18N[state.lang][key] ?? I18N.it[key] ?? key;
}

function localizeSector(settore, short = false) {
  if (!settore) return state.lang === "en" ? "Historic" : "Storica";
  if (state.lang === "en") {
    return SECTOR_EN[settore] || settore;
  }
  if (short && settore === "Somministrazione/Ristorazione") return "Ristorazione";
  return settore;
}

function localizeRecognition(ric) {
  if (!ric) return state.lang === "en" ? "Historic Business" : "Attività Storica";
  if (state.lang === "en") {
    return RECOGNITION_EN[ric] || ric;
  }
  return ric;
}

function localizeActivity(act) {
  if (!act) return "";
  if (state.lang === "en") {
    const key = act.trim().toLowerCase();
    return ACTIVITY_EN_MAP[key] || act;
  }
  return act;
}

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
    const actKey = (p.attivita || "").trim().toLowerCase();
    const hay = [
      p.insegna,
      p.ragione_sociale,
      p.indirizzo,
      p.settore,
      SECTOR_EN[p.settore],
      p.attivita,
      ACTIVITY_EN_MAP[actKey],
      p.riconoscimento,
      RECOGNITION_EN[p.riconoscimento],
      p.anno_inizio,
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
  if (tier === "70+") return t("tierBadge70");
  if (tier === "40+") return t("tierBadge40");
  return t("tierBadge30");
}

function buildPopupHtml(feature) {
  const p = feature.properties;
  const tier = p.fascia_riconoscimento || "30+";
  const tierClass = tier === "70+" ? "popup-tier-70" : tier === "30+" ? "popup-tier-30" : "";
  const lines = parsePlaqueLines(p.targa_righe);
  const plaqueSvg = buildRegionePlaqueSvg(lines, tier);

  return `
    <div class="popup-header popup-header-with-plaque ${tierClass}">
      <div class="popup-plaque-svg" translate="no" onclick="window.openSignageModal()" title="${escapeHtml(t("popupPlaqueHint"))}">
        ${plaqueSvg}
      </div>
      <div>
        <div class="popup-kicker">${escapeHtml(localizeRecognition(p.riconoscimento))}</div>
        <h3 class="popup-title" translate="no">${escapeHtml(p.insegna || p.ragione_sociale)}</h3>
      </div>
    </div>
    <div class="popup-body">
      ${
        p.ragione_sociale && p.ragione_sociale !== p.insegna
          ? `<div class="popup-row"><span class="popup-label">${escapeHtml(t("popupRegisteredName"))}</span><span class="popup-val" translate="no">${escapeHtml(p.ragione_sociale)}</span></div>`
          : ""
      }
      <div class="popup-row">
        <span class="popup-label">${escapeHtml(t("popupAddress"))}</span>
        <span class="popup-val" translate="no">${escapeHtml(p.indirizzo)}, ${escapeHtml(p.cap || "73100")} ${escapeHtml(p.comune || "Lecce")}</span>
      </div>
      <div class="popup-row">
        <span class="popup-label">${escapeHtml(t("popupSectorFounded"))}</span>
        <span class="popup-val">${escapeHtml(localizeSector(p.settore, false))} · ${escapeHtml(t("popupSince"))} <strong>${escapeHtml(p.anno_inizio || "—")}</strong> (${escapeHtml(tierBadgeLabel(tier))})</span>
      </div>
      ${
        p.attivita
          ? `<div class="popup-row"><span class="popup-label">${escapeHtml(t("popupActivity"))}</span><span class="popup-val">${escapeHtml(localizeActivity(p.attivita))}</span></div>`
          : ""
      }
      ${
        p.atto_dirigenziale
          ? `<div class="popup-row"><span class="popup-label">${escapeHtml(t("popupAct"))}</span><span class="popup-val">${escapeHtml(p.atto_dirigenziale)} (ID ${escapeHtml(p.id)})</span></div>`
          : ""
      }
      <button type="button" class="popup-plaque-btn" onclick="window.openSignageModal()">
        ${escapeHtml(t("popupGuideLink"))}
      </button>
    </div>
  `;
}

function openFeaturePopup(feature, fly = false) {
  const coords = feature.geometry.coordinates.slice();
  state.selectedId = feature.properties.id;
  state.activeFeature = feature;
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

  state.activePopup.on("close", () => {
    state.activePopup = null;
    state.activeFeature = null;
  });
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

  if (state.storicheAll.length > 0) {
    document.getElementById("results-summary").textContent = I18N[state.lang].resultsSummary(
      filtered.length,
      state.storicheAll.length
    );
  } else {
    document.getElementById("results-summary").textContent = t("loading");
  }

  const listEl = document.getElementById("feature-list");
  listEl.innerHTML = "";

  if (state.storicheAll.length > 0 && filtered.length === 0) {
    listEl.innerHTML = `<div class="empty-state">${escapeHtml(t("emptyState"))}</div>`;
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

    card.innerHTML = `
      <div class="card-top">
        <div class="card-badges">
          <span class="card-tag">${escapeHtml(localizeSector(p.settore, true))}</span>
          <span class="plaque-pill plaque-pill-${tierNum}">${escapeHtml(tierBadgeLabel(tier))}</span>
        </div>
        <span class="card-year">${p.anno_inizio ? escapeHtml(I18N[state.lang].sinceYear(p.anno_inizio)) : ""}</span>
      </div>
      <h2 class="card-title" translate="no">${escapeHtml(p.insegna || p.ragione_sociale)}</h2>
      <p class="card-address" translate="no">${escapeHtml(p.indirizzo)}</p>
      <p class="card-desc">${escapeHtml(localizeActivity(p.attivita) || localizeRecognition(p.riconoscimento))}</p>
    `;

    card.addEventListener("click", () => {
      document.getElementById("sidebar").classList.remove("open");
      openFeaturePopup(feature, true);
    });
    fragment.appendChild(card);
  }

  listEl.appendChild(fragment);
  highlightSelectedCard();
}

function applyStaticTranslations() {
  document.documentElement.lang = state.lang;
  document.title = t("docTitle");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (typeof val === "string") el.textContent = val;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    const val = t(key);
    if (typeof val === "string") el.innerHTML = val;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === state.lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function setLanguage(nextLang) {
  if (nextLang !== "it" && nextLang !== "en") return;
  state.lang = nextLang;
  try {
    localStorage.setItem("lecce_lang", nextLang);
  } catch (_) {}

  applyStaticTranslations();
  renderSidebarList();

  if (state.activePopup && state.activeFeature) {
    state.activePopup.setHTML(buildPopupHtml(state.activeFeature));
  }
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
      const tKey = f.properties.fascia_riconoscimento || "30+";
      tierCounts[tKey] = (tierCounts[tKey] || 0) + 1;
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
    document.getElementById("results-summary").textContent = t("loadError");
  }
}

map.on("load", () => {
  registerSourcesAndLayers();
  bindMapInteractions();
});

map.on("style.load", () => {
  registerSourcesAndLayers();
});

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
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
applyStaticTranslations();
updateRangeTrackUI();
initData();
