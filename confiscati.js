const OPENFREEMAP_STYLES = {
  liberty: "https://tiles.openfreemap.org/styles/liberty",
  positron: "https://tiles.openfreemap.org/styles/positron",
  bright: "https://tiles.openfreemap.org/styles/bright",
};

const LECCE_CENTER = [18.188, 40.395];
const MIN_YEAR = 1998;
const MAX_YEAR = 2017;

const I18N = {
  it: {
    docTitle: "Lecce — Immobili Confiscati alla Criminalità Organizzata",
    navStoriche: "Attività Storiche",
    navConfiscati: "Beni Confiscati",
    eyebrow: "Comune di Lecce · Open Data Puglia",
    judicialBtn: "⚖ Catasto & Casi SCU",
    judicialBtnTitle: "Registri catastali pre-confisca e casi giudiziari documentati",
    pageTitle: "Immobili Confiscati & Riuso Civico",
    pageSubtitle:
      "Mappa dei beni confiscati alla criminalità organizzata nel territorio di Lecce e destinati a finalità sociali, abitative e istituzionali.",
    finSociali: "Finalità Sociali",
    finAbitativa: "Emergenza Abitativa",
    finIstituzionali: "Istituzionali",
    legInagibile: "Inagibile",
    legCasoScu: "Caso SCU",
    searchPlaceholder: "Cerca via, località, assegnatario, utilizzo...",
    finalitaLabel: "Finalità del Decreto",
    chipAllFem: "Tutte",
    chipAllMasc: "Tutti",
    tipologiaLabel: "Tipologia Immobile",
    typeResidenziale: "Residenziale",
    typeFabbricato: "Fabbricato & Terreno",
    typeTerreno: "Terreno",
    typeBox: "Box",
    toggleJudicialTitle: "Casi con cronaca giudiziaria",
    toggleJudicialSub: "Beni con provenienza SCU / reati documentati",
    toggleInagibileTitle: "Solo immobili inagibili",
    toggleInagibileSub: "Segnalati inagibili nel CSV o nella Relazione Patrimonio 2022",
    yearLabel: "Anno del Decreto",
    resetBtn: "Reset",
    eraAll: "Tutti (1998–2017)",
    loading: "Caricamento dati...",
    loadError: "Errore nel caricamento del file GeoJSON.",
    resultsSummary: (shown, total) => `${shown} di ${total} beni confiscati`,
    emptyState: "Nessun bene confiscato corrisponde ai filtri selezionati.",
    sortNumero: "Ordine: # Bene",
    sortOldest: "Decreto più antico",
    sortNewest: "Decreto più recente",
    fitBtn: "Inquadra",
    sourcesLabel: "Fonti:",
    catastoLink: "Catasto Art. 48",
    mobileBtn: "Elenco & Filtri",
    noDate: "Senza data",
    badgeCasoScu: "⚖ Caso SCU",
    badgeInagibile: "⚠ Inagibile",
    assetWord: "Bene",
    popupInagibileCsv:
      "<strong>⚠ Immobile inagibile</strong> — segnalato come non agibile nel dataset regionale.",
    popupInagibile2022:
      "<strong>⚠ Immobile inagibile</strong> — segnalato come non agibile nella Relazione sul Patrimonio Immobiliare 2022 del Comune di Lecce.",
    popupJudicialTitle: "⚖ Provenienza & Cronaca Giudiziaria:",
    popupSourcesPrefix: "Fonti:",
    popupAddress: "Indirizzo",
    popupSvBtn: "📍 Apri in Google Street View",
    popupSvApprox:
      "Posizione stimata dall'indirizzo: la vista potrebbe non mostrare l'edificio esatto.",
    popupCatastoHeader: "Registro Catastale & ANBSC (Pre-Confisca / Art. 48)",
    popupAnbscId: "ID Nazionale ANBSC:",
    popupCatasto: "Catasto Lecce:",
    popupConsistenza: "Consistenza:",
    popupVolturato: "Volturato al Comune in Catasto (2022):",
    popupPreOwnerLink: "Come risalire agli intestatari pre-confisca →",
    popupFinalita: "Finalità Decreto",
    popupAssegnatario: "Soggetto Assegnatario",
    popupUtilizzo: "Utilizzo Attuale",
    popupDecreto: "Decreto di Destinazione",
    popupAtto: "Atto di Assegnazione",
    popupUpdate2022: "Aggiornamento Patrimonio 2022–2026",
    popupNotes: "Note Storiche CSV",
    modalEyebrow: "Codice Antimafia (D.Lgs. 159/2011, Art. 48) · Catasto & Conservatoria",
    modalTitle: "Registri Pre-Confisca, Catasto e Casi Documentati",
    modalIntroHeading:
      "Perché i dataset pubblici non elencano l’ex proprietario mafioso — e dove si trova la registrazione pre-confisca?",
    modalIntroP:
      "Le tabelle open data comunali e dell’<strong>ANBSC</strong> omettono per legge e per scelta antimafia i nomi dei condannati: sia per la normativa sui dati giudiziari (spesso gli immobili erano intestati a <em>prestanome</em> o familiari), sia per spezzare l’identificazione simbolica del bene con il boss.",
    modalBullet1:
      "<strong>La traccia catastale e ipotecaria pre-confisca esiste:</strong> in Italia ogni sequestro e confisca viene trascritto nei <strong>Registri Immobiliari (Conservatoria di Lecce)</strong> contro il precedente intestatario, agganciato a <strong>Foglio, Particella e Subalterno</strong> del Catasto.",
    modalBullet2:
      "<strong>Identificativi Catastali e codici ANBSC integrati sulla mappa:</strong> incrociando il dataset con il registro <em>Art. 48 L. 161/2017</em> del Comune di Lecce, abbiamo associato a <strong>22 voci su 27</strong> il codice nazionale <code>I-LE-...</code> e gli estremi catastali esatti. Con questi estremi chiunque (tramite SPID/CIE su <em>Agenzia delle Entrate / SISTER</em>) può richiedere una <strong>Visura Catastale Storica</strong> o un’<strong>Ispezione Ipotecaria</strong> che mostra l’intera catena dei proprietari precedenti e il decreto del Tribunale.",
    modalBullet3:
      "<strong>Volture catastali non ancora aggiornate:</strong> nel monitoraggio comunale 2022, ben <strong>15 immobili su 20</strong> risultavano ancora con <em>“Intestato/volturato in Catasto all’Ente destinatario: NO”</em>, a conferma della complessità burocratica dei passaggi post-confisca.",
    modalCasesHeading: "Casi Giudiziari, Revoche e Riusi Simbolici Documentati a Lecce",
    case1Title: "Masseria Cuti / Ghermi — Angelo Vincenti (SCU)",
    case1Desc:
      "Complesso rurale di <strong>29.746 m²</strong> confiscato negli anni ’90 ad <strong>Angelo Vincenti</strong>, capo storico della <em>Sacra Corona Unita</em>, condannato per art. 416-bis c.p. e come mandante del fallito attentato dinamitardo del 6 gennaio 1992 al treno Lecce–Zurigo. Nel dicembre 2021 è stato assegnato alla <strong>Croce Rossa Italiana – Puglia</strong>.",
    case1Btn: "Vai al Bene #1 sulla mappa →",
    case13Title: "Villa di Via Melica 4 — Filippo Cerfeda (SCU)",
    case13Desc:
      "Ex villa del boss SCU <strong>Filippo Cerfeda</strong> (perseguito per art. 416-bis c.p., narcotraffico internazionale, omicidi, estorsioni e usura; catturato ad Amsterdam nel 2003). Dopo un raid vandalico e furto di materiali edili durante i lavori, è stata finanziata con oltre <strong>232.000 €</strong> (PNRR) come casa per l’autonomia di persone con disabilità.",
    case13Btn: "Vai al Bene #13 sulla mappa →",
    case2Title: "Via Terracina — Caso Giovanni Dell’Anna (Assolto)",
    case2Desc:
      "Scomparso dai registri comunali 2021–2022: documenta il clamoroso caso di <strong>Giovanni Dell’Anna</strong>, accusato dal pentito Cerfeda di essere il “cassiere” delle bische SCU, con sequestro (2004) e confisca fino al 2010 a Torre Rinalda. Assolto nel <strong>2018</strong> dopo 14 anni (dimostrata una vincita di 450.000 € al casinò di Venezia), nel <strong>2019</strong> il Tribunale ha revocato la confisca restituendogli i beni.",
    case2Btn: "Vai al Bene #2 sulla mappa →",
    case18Title: "San Cataldo & Cucchiarari — SCU & Abusi Demoliti",
    case18Desc:
      "Immobile costiero in Via Recanati (<strong>Foglio 167, Part. 331</strong>) e terreno (<strong>Foglio 185, Part. 213</strong>) confiscati alla <em>Sacra Corona Unita</em>: due dei tre corpi edilizi erano abusivi e sono stati demoliti dal Comune nel progetto PON Legalità <em>“Faro di Comunità”</em>.",
    case18Btn: "Vai al Bene #18 sulla mappa →",
    case7Title: "Viale Grassi 111/A — Richiesto dalla Guardia di Finanza",
    case7Desc:
      "Abitazione di <strong>210 m²</strong> con terreno sottratta alla criminalità organizzata: dopo una prima destinazione a emergenza abitativa / Croce Rossa, nella <em>Relazione Patrimonio 2022</em> risulta oggetto di formale richiesta di utilizzo istituzionale da parte del <strong>Comando della Guardia di Finanza</strong>.",
    case7Btn: "Vai al Bene #7 sulla mappa →",
    case19Title: "Via delle Acacie — Casa Rifugio Antiviolenza PNRR",
    case19Desc:
      "Abitazione con 887 m² di terreni confiscata nel 2017 e finanziata con <strong>390.000 € PNRR</strong> per il progetto <em>“Ricomincio da me”</em>: riconvertita in <strong>Casa Rifugio protetta</strong> di secondo livello per donne vittime di violenza e i loro figli.",
    case19Btn: "Vai al Bene #19 sulla mappa →",
  },
  en: {
    docTitle: "Lecce — Confiscated Mafia Properties & Civic Reuse",
    navStoriche: "Historic Businesses",
    navConfiscati: "Confiscated Assets",
    eyebrow: "Municipality of Lecce · Puglia Open Data",
    judicialBtn: "⚖ Cadastre & SCU Cases",
    judicialBtnTitle: "Pre-confiscation land registries and documented judicial cases",
    pageTitle: "Confiscated Assets & Civic Reuse",
    pageSubtitle:
      "Map of properties confiscated from organized crime in Lecce and allocated to social, housing-emergency, and institutional purposes.",
    finSociali: "Social Purposes",
    finAbitativa: "Housing Emergency",
    finIstituzionali: "Institutional",
    legInagibile: "Uninhabitable",
    legCasoScu: "SCU Case",
    searchPlaceholder: "Search street, locality, assignee, use...",
    finalitaLabel: "Allocation Purpose",
    chipAllFem: "All",
    chipAllMasc: "All",
    tipologiaLabel: "Property Type",
    typeResidenziale: "Residential",
    typeFabbricato: "Building & Land",
    typeTerreno: "Land",
    typeBox: "Garage / Box",
    toggleJudicialTitle: "Documented judicial cases",
    toggleJudicialSub: "Assets with sourced SCU provenance / crime records",
    toggleInagibileTitle: "Uninhabitable properties only",
    toggleInagibileSub: "Flagged uninhabitable in CSV or 2022 Municipal Audit",
    yearLabel: "Allocation Decree Year",
    resetBtn: "Reset",
    eraAll: "All (1998–2017)",
    loading: "Loading data...",
    loadError: "Error loading GeoJSON dataset.",
    resultsSummary: (shown, total) => `${shown} of ${total} confiscated properties`,
    emptyState: "No confiscated properties match the selected filters.",
    sortNumero: "Sort: Asset #",
    sortOldest: "Oldest decree",
    sortNewest: "Newest decree",
    fitBtn: "Fit map",
    sourcesLabel: "Sources:",
    catastoLink: "Art. 48 Cadastre",
    mobileBtn: "List & Filters",
    noDate: "Undated",
    badgeCasoScu: "⚖ SCU Case",
    badgeInagibile: "⚠ Uninhabitable",
    assetWord: "Asset",
    popupInagibileCsv:
      "<strong>⚠ Uninhabitable building</strong> — flagged as unusable in the regional open-data table.",
    popupInagibile2022:
      "<strong>⚠ Uninhabitable building</strong> — recorded as uninhabitable in Comune di Lecce's 2022 Real-Estate Audit.",
    popupJudicialTitle: "⚖ Provenance & Judicial Record:",
    popupSourcesPrefix: "Sources:",
    popupAddress: "Address",
    popupSvBtn: "📍 Open in Google Street View",
    popupSvApprox: "Location geocoded from street address: Street View may not show the exact building.",
    popupCatastoHeader: "Cadastral Registry & ANBSC (Pre-Confiscation / Art. 48)",
    popupAnbscId: "National ANBSC ID:",
    popupCatasto: "Lecce Cadastre:",
    popupConsistenza: "Area & Specification:",
    popupVolturato: "Title Transferred to Municipality in Cadastre (2022):",
    popupPreOwnerLink: "How to trace pre-confiscation registered owners →",
    popupFinalita: "Allocation Decree Purpose",
    popupAssegnatario: "Assigned Entity",
    popupUtilizzo: "Current Use",
    popupDecreto: "Allocation Decree (Decreto di Destinazione)",
    popupAtto: "Municipal Assignment Act",
    popupUpdate2022: "2022–2026 Municipal Audit Update",
    popupNotes: "Historical CSV Notes",
    modalEyebrow: "Anti-Mafia Code (D.Lgs. 159/2011, Art. 48) · Cadastre & Title Registry",
    modalTitle: "Pre-Confiscation Registries, Cadastre & Documented Cases",
    modalIntroHeading:
      "Why don't public open-data tables name the former mafia owner — and where does the pre-confiscation registration live?",
    modalIntroP:
      "Municipal and <strong>ANBSC</strong> open-data tables omit convicted defendants' names both under judicial-privacy rules (properties were often titled to <em>prestanome</em> straw owners or relatives) and as an anti-mafia principle so reused public spaces are no longer identified with a clan boss.",
    modalBullet1:
      "<strong>The pre-confiscation title trail exists:</strong> in Italy, every seizure and final confiscation decree is transcribed in the <strong>Real-Estate Title Registry (Conservatoria di Lecce)</strong> directly against the prior registered owner, keyed to <strong>Foglio, Particella, and Subalterno</strong> in the Cadastre.",
    modalBullet2:
      "<strong>Cadastral parcels & ANBSC IDs integrated on this map:</strong> cross-referencing the CSV with Comune di Lecce's <em>Art. 48 L. 161/2017</em> register matched <strong>22 of 27 entries</strong> to their national <code>I-LE-...</code> code and exact parcel identifiers. Anyone with SPID/CIE on <em>Agenzia delle Entrate / SISTER</em> can request a <strong>Historical Cadastral Search (Visura Storica)</strong> or <strong>Title Search (Ispezione Ipotecaria)</strong> showing the full pre-confiscation ownership chain.",
    modalBullet3:
      "<strong>Pending cadastral title updates:</strong> in the 2022 municipal audit, <strong>15 out of 20 tracked parcels</strong> still showed <em>“Transferred to Municipality in Cadastre: NO”</em>, illustrating the bureaucratic complexity of post-confiscation handovers.",
    modalCasesHeading: "Documented Judicial Cases, Revocations & Symbolic Reuses in Lecce",
    case1Title: "Masseria Cuti / Ghermi — Angelo Vincenti (SCU)",
    case1Desc:
      "A <strong>29,746 m²</strong> rural estate confiscated in the 1990s from <strong>Angelo Vincenti</strong>, historic <em>Sacra Corona Unita</em> boss convicted under Art. 416-bis c.p. and as mastermind of the failed January 6, 1992 dynamite bombing of the Lecce–Zurich express train. Assigned in December 2021 to the <strong>Italian Red Cross – Puglia</strong>.",
    case1Btn: "Jump to Asset #1 on map →",
    case13Title: "Via Melica 4 Villa — Filippo Cerfeda (SCU)",
    case13Desc:
      "Former villa of SCU boss <strong>Filippo Cerfeda</strong> (prosecuted for Art. 416-bis mafia association, international drug trafficking, murders, extortion, and usury; captured in Amsterdam in 2003). After a vandalism and building-materials theft raid, over <strong>€232,000</strong> (PNRR) funded its conversion into an independent-living home for people with disabilities.",
    case13Btn: "Jump to Asset #13 on map →",
    case2Title: "Via Terracina — Giovanni Dell’Anna Case (Acquitted)",
    case2Desc:
      "Absent from the 2021–2022 municipal registers: reflects the landmark case of <strong>Giovanni Dell’Anna</strong>, accused by turncoat Cerfeda of acting as SCU gambling treasurer, whose Torre Rinalda property was seized in 2004 and confiscated until 2010. Fully acquitted in <strong>2018</strong> after 14 years (proving a €450,000 Venice casino win), with all assets judicially returned in <strong>2019</strong>.",
    case2Btn: "Jump to Asset #2 on map →",
    case18Title: "San Cataldo & Cucchiarari — SCU & Demolished Illegal Builds",
    case18Desc:
      "Coastal building on Via Recanati (<strong>Foglio 167, Part. 331</strong>) and plot (<strong>Foglio 185, Part. 213</strong>) confiscated from the <em>Sacra Corona Unita</em>: two of the three structures had been built illegally and were demolished by the Municipality under the PON Legalità <em>“Faro di Comunità”</em> project.",
    case18Btn: "Jump to Asset #18 on map →",
    case7Title: "Viale Grassi 111/A — Requested by Guardia di Finanza",
    case7Desc:
      "A <strong>210 m²</strong> building and plot confiscated from organized crime: initially allocated to housing relief / Red Cross, Comune di Lecce's <em>2022 Real-Estate Report</em> records an official institutional-use request from the <strong>Guardia di Finanza Command</strong>.",
    case7Btn: "Jump to Asset #7 on map →",
    case19Title: "Via delle Acacie — PNRR Domestic-Violence Safe Shelter",
    case19Desc:
      "House with 887 m² of land confiscated in 2017 and awarded <strong>€390,000 in PNRR anti-mafia funds</strong> under project <em>“Ricomincio da me”</em> to become a protected second-stage shelter for women and children escaping domestic violence.",
    case19Btn: "Jump to Asset #19 on map →",
  },
};

const FINALITA_EN = {
  "Finalità Sociali": "Social Purposes",
  "Emergenza Abitativa": "Housing Emergency",
  "Finalità Istituzionali": "Institutional",
};

const BENE_EN = {
  "Residenziale / Unità": "Residential / Unit",
  "Fabbricato & Terreno": "Building & Land",
  Terreno: "Land",
  "Box / Deposito": "Garage / Box",
};

const JUDICIAL_CASE_EN_BY_NUMERO = {
  "1": {
    prov: "Angelo Vincenti (Sacra Corona Unita boss)",
    ctx: "Confiscated in the 1990s from Angelo Vincenti, historic Sacra Corona Unita boss in the Lecce–Surbo area, convicted in the SCU maxi-trials for mafia association (Art. 416-bis c.p.), illicit trafficking, and as mastermind of the failed January 6, 1992 dynamite bombing of the Lecce–Zurich express train.",
    stato:
      "Assigned by Municipal Council Resolution No. 387 of 23/12/2021 to the Italian Red Cross – Puglia Regional Committee (following the PON Sicurezza 'Koinè' shelter project).",
  },
  "2": {
    prov: "Torre Rinalda judicial case — Revoked confiscation (Giovanni Dell'Anna)",
    ctx: "Sole Torre Rinalda property in the pre-2018 dataset (decree 01/12/2009) and absent from the 2021–2022 municipal registers. Court reports document the 2004 seizure and confiscation (upheld through 2010) of a Torre Rinalda villa and land from merchant Giovanni Dell'Anna, accused by turncoat Filippo Cerfeda of acting as SCU gambling treasurer: after 14 years of trials, the Court of Appeal acquitted him in June 2018 (proving a legitimate €450,000 Venice casino win) and in June 2019 the Court of Lecce revoked the confiscation and returned all assets.",
    stato:
      "No longer listed in the 2021–2022 Municipal Art. 48 registers (consistent with the 2019 judicial revocation and restitution).",
  },
  "7": {
    prov: "Organized-crime asset — Requested by Guardia di Finanza Command",
    ctx: "A 210 m² urban residential building plus land confiscated from Salento organized crime (October 2006 decree). Following initial allocation to the Italian Red Cross, Comune di Lecce's 2022 Real-Estate Report records a formal institutional-use request by the Guardia di Finanza Command.",
    stato:
      "Recorded in the 2022 Real-Estate Report as under formal institutional-use request from the Guardia di Finanza Command.",
  },
  "13": {
    prov: "Filippo Cerfeda (former Sacra Corona Unita boss)",
    ctx: "Villa formerly owned by Sacra Corona Unita boss Filippo Cerfeda (captured in Amsterdam in March 2003 and later a justice collaborator; prosecuted for Art. 416-bis mafia association, international drug trafficking, murders, extortion, usury, and smuggling). After suffering a vandalism and building-materials theft raid during renovations, it was converted into an independent-living home for people with disabilities.",
    stato:
      "Funded with over €232,000 (PNRR 'Housing First' M5C2 1.3.1 / municipal funds) as an independent-living and job-inclusion home for people with disabilities (April 2026).",
  },
  "14": {
    prov: "Sacra Corona Unita (San Cataldo coast)",
    ctx: "Coastal plot confiscated from the Sacra Corona Unita and merged into the PON Legalità 2014–2020 'Faro di Comunità' coastal regeneration project alongside the Via Recanati property.",
    stato: "Integrated as outdoor community grounds in the PON Legalità 'Faro di Comunità' project.",
  },
  "18": {
    prov: "Sacra Corona Unita (with illegal structures demolished)",
    ctx: "Coastal building in San Cataldo confiscated from the Sacra Corona Unita: originally comprised three structures, two of which had been built illegally and were demolished by Comune di Lecce under the PON Legalità 2014–2020 'Faro di Comunità' project.",
    stato:
      "Redeveloped with PON Legalità 2014–2021 funds as the 'Faro di Comunità' civic and water-sports center in San Cataldo.",
  },
  "19": {
    prov: "Confiscated mafia property — PNRR Anti-Violence Safe Shelter",
    ctx: "House with two adjoining land parcels confiscated in November 2017 and awarded €390,000 in PNRR funds ('Ricomincio da me'), converting it into a protected second-stage shelter for women and children escaping domestic violence.",
    stato:
      "Funded with €390,000 under PNRR for project 'Ricomincio da me – Safe Shelter for Women Victims of Violence'.",
  },
  "20": {
    prov: "Coastal SCU clans in Casalabate (former Lecce district)",
    ctx: "Apartment confiscated in 2006 in Casalabate, a coastal strip heavily targeted by north-Salento Sacra Corona Unita real-estate investments (including the Cerfeda clan axis). Absent from Lecce's post-2012 registers because Casalabate was transferred administratively to Squinzano and Trepuzzi in May 2012.",
    stato:
      "Located in Casalabate (part of Lecce at the time of the 10/10/2006 decree; transferred in May 2012 to Squinzano and Trepuzzi).",
  },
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
  activeFeature: null,
};

function t(key) {
  return I18N[state.lang][key] ?? I18N.it[key] ?? key;
}

function localizeFinalita(cat) {
  if (!cat) return state.lang === "en" ? "Social" : "Sociale";
  return state.lang === "en" ? FINALITA_EN[cat] || cat : cat;
}

function localizeBene(cat) {
  if (!cat) return state.lang === "en" ? "Property" : "Immobile";
  return state.lang === "en" ? BENE_EN[cat] || cat : cat;
}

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
    const enExtra = JUDICIAL_CASE_EN_BY_NUMERO[p.numero] || {};
    const hay = [
      p.numero,
      p.tipologia_bene,
      p.categoria_bene,
      BENE_EN[p.categoria_bene],
      p.categoria_finalita,
      FINALITA_EN[p.categoria_finalita],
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
      enExtra.prov,
      enExtra.ctx,
      enExtra.stato,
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

function buildPopupHtml(feature) {
  const p = feature.properties;
  const enCase = state.lang === "en" ? JUDICIAL_CASE_EN_BY_NUMERO[p.numero] || {} : {};
  const provText = enCase.prov || p.provenienza_documentata || "Sacra Corona Unita";
  const ctxText = enCase.ctx || p.contesto_penale;
  const statoText = enCase.stato || p.stato_2022;
  const volturatoVal =
    state.lang === "en" && p.volturato_comune
      ? p.volturato_comune === "SÌ"
        ? "YES"
        : "NO"
      : p.volturato_comune;

  return `
    <div class="popup-header popup-confiscati">
      <div class="popup-kicker">${escapeHtml(localizeFinalita(p.categoria_finalita))} · ${escapeHtml(t("assetWord"))} #${escapeHtml(p.numero || "—")}</div>
      <h3 class="popup-title">${escapeHtml(p.tipologia_bene || "Bene confiscato")}</h3>
    </div>
    <div class="popup-body">
      ${
        p.inagibile
          ? `<div class="popup-alert-inagibile">${
              p.note && p.note.toLowerCase().includes("inagibil")
                ? t("popupInagibileCsv")
                : t("popupInagibile2022")
            }</div>`
          : ""
      }
      ${
        p.caso_documentato
          ? `<div class="popup-alert-judicial">
              <div class="judicial-box-title">${escapeHtml(t("popupJudicialTitle"))} ${escapeHtml(provText)}</div>
              <div>${escapeHtml(ctxText)}</div>
              ${p.fonte_cronaca ? `<div class="judicial-box-source">${escapeHtml(t("popupSourcesPrefix"))} ${escapeHtml(p.fonte_cronaca)}</div>` : ""}
            </div>`
          : ""
      }
      <div class="popup-row">
        <span class="popup-label">${escapeHtml(t("popupAddress"))}</span>
        <span class="popup-val" translate="no">${escapeHtml(p.indirizzo || "—")}, Lecce</span>
      </div>
      ${(() => {
        const sv = streetViewCoords(p);
        if (!sv) return "";
        const approx =
          p.coordinate_source === "geocoded"
            ? `<span class="sv-note">${escapeHtml(t("popupSvApprox"))}</span>`
            : "";
        return `<a class="sv-btn" href="${streetViewUrl(sv.lat, sv.lon)}" target="_blank" rel="noopener">${escapeHtml(t("popupSvBtn"))}</a>${approx}`;
      })()}
      ${
        p.catasto || p.anbsc_id
          ? `<div class="popup-catasto-box">
              <div class="popup-label">${escapeHtml(t("popupCatastoHeader"))}</div>
              ${p.anbsc_id ? `<div class="popup-val"><strong>${escapeHtml(t("popupAnbscId"))}</strong> <code>${escapeHtml(p.anbsc_id)}</code></div>` : ""}
              ${p.catasto ? `<div class="popup-val"><strong>${escapeHtml(t("popupCatasto"))}</strong> ${escapeHtml(p.catasto)}</div>` : ""}
              ${p.consistenza ? `<div class="popup-val"><strong>${escapeHtml(t("popupConsistenza"))}</strong> ${escapeHtml(p.consistenza)}</div>` : ""}
              ${
                volturatoVal
                  ? `<div class="popup-val"><strong>${escapeHtml(t("popupVolturato"))}</strong> ${escapeHtml(volturatoVal)}</div>`
                  : ""
              }
              <button type="button" class="popup-plaque-btn" onclick="window.openJudicialModal()">${escapeHtml(t("popupPreOwnerLink"))}</button>
            </div>`
          : ""
      }
      ${
        p.finalita_decreto
          ? `<div class="popup-row"><span class="popup-label">${escapeHtml(t("popupFinalita"))}</span><span class="popup-val">${escapeHtml(p.finalita_decreto)}</span></div>`
          : ""
      }
      ${
        p.assegnatario
          ? `<div class="popup-row"><span class="popup-label">${escapeHtml(t("popupAssegnatario"))}</span><span class="popup-val">${escapeHtml(p.assegnatario)}</span></div>`
          : ""
      }
      ${
        p.utilizzo
          ? `<div class="popup-row"><span class="popup-label">${escapeHtml(t("popupUtilizzo"))}</span><span class="popup-val">${escapeHtml(p.utilizzo)}</span></div>`
          : ""
      }
      ${
        p.data_decreto || p.protocollo_decreto
          ? `<div class="popup-row"><span class="popup-label">${escapeHtml(t("popupDecreto"))}</span><span class="popup-val">${escapeHtml(
              [p.protocollo_decreto ? `Prot. ${p.protocollo_decreto}` : null, p.data_decreto]
                .filter(Boolean)
                .join(state.lang === "en" ? " of " : " del ")
            )}</span></div>`
          : ""
      }
      ${
        p.provvedimento_assegnazione || p.data_documento
          ? `<div class="popup-row"><span class="popup-label">${escapeHtml(t("popupAtto"))}</span><span class="popup-val">${escapeHtml(
              [
                p.provvedimento_assegnazione,
                p.numero_protocollo ? `n. ${p.numero_protocollo}` : null,
                p.data_documento ? `${state.lang === "en" ? "of" : "del"} ${p.data_documento}` : null,
              ]
                .filter(Boolean)
                .join(" ")
            )}</span></div>`
          : ""
      }
      ${
        statoText
          ? `<div class="popup-row"><span class="popup-label">${escapeHtml(t("popupUpdate2022"))}</span><span class="popup-val">${escapeHtml(statoText)}</span></div>`
          : ""
      }
      ${
        p.note
          ? `<div class="popup-row"><span class="popup-label">${escapeHtml(t("popupNotes"))}</span><span class="popup-val">${escapeHtml(p.note)}</span></div>`
          : ""
      }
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
  return copy.sort(
    (a, b) => (Number(a.properties.numero) || 999) - (Number(b.properties.numero) || 999)
  );
}

function renderSidebarList() {
  const filtered = sortFeatures(getFilteredFeatures());

  if (state.confiscatiAll.length > 0) {
    document.getElementById("results-summary").textContent = I18N[state.lang].resultsSummary(
      filtered.length,
      state.confiscatiAll.length
    );
  } else {
    document.getElementById("results-summary").textContent = t("loading");
  }

  const listEl = document.getElementById("feature-list");
  listEl.innerHTML = "";

  if (state.confiscatiAll.length > 0 && filtered.length === 0) {
    listEl.innerHTML = `<div class="empty-state">${escapeHtml(t("emptyState"))}</div>`;
    return;
  }

  const fragment = document.createDocumentFragment();
  for (const feature of filtered) {
    const p = feature.properties;
    const slug = finalitaSlug(p.categoria_finalita);
    const enCase = state.lang === "en" ? JUDICIAL_CASE_EN_BY_NUMERO[p.numero] || {} : {};
    const provLine = enCase.prov || p.provenienza_documentata;
    const card = document.createElement("article");

    card.className = `feature-card card-${slug}${p.inagibile ? " card-inagibile" : ""}`;
    card.dataset.id = String(p.id);
    card.setAttribute("role", "listitem");

    card.innerHTML = `
      <div class="card-top">
        <div class="card-badges">
          <span class="card-tag tag-${slug}">${escapeHtml(localizeFinalita(p.categoria_finalita))}</span>
          <span class="plaque-pill plaque-pill-bene">${escapeHtml(localizeBene(p.categoria_bene))}</span>
          ${p.caso_documentato ? `<span class="badge-judicial">${escapeHtml(t("badgeCasoScu"))}</span>` : ""}
          ${p.inagibile ? `<span class="badge-inagibile">${escapeHtml(t("badgeInagibile"))}</span>` : ""}
        </div>
        <span class="card-year">${escapeHtml(p.data_decreto || t("noDate"))}</span>
      </div>
      <h2 class="card-title">#${escapeHtml(p.numero || "")} · ${escapeHtml(p.tipologia_bene)}</h2>
      <p class="card-address" translate="no">${escapeHtml(p.indirizzo)}${p.catasto ? ` · <span class="card-catasto-ref">${escapeHtml(p.catasto.split(",")[0])}</span>` : ""}</p>
      ${provLine ? `<p class="card-judicial-line">⚖ ${escapeHtml(provLine)}</p>` : ""}
      <p class="card-desc">${escapeHtml(enCase.stato || p.utilizzo || p.finalita_decreto || p.assegnatario || "")}</p>
      ${(() => {
        const sv = streetViewCoords(p);
        return sv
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
    for (const f of features) {
      const [lon, lat] = f.geometry.coordinates;
      f.properties.sv_lat = lat;
      f.properties.sv_lon = lon;
    }
    spreadCoincidentFeatures(features);
    state.confiscatiAll = features;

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
applyStaticTranslations();
updateRangeTrackUI();
initData();
