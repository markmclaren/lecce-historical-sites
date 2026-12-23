const OPENFREEMAP_STYLES = {
  liberty: "https://tiles.openfreemap.org/styles/liberty",
  positron: "https://tiles.openfreemap.org/styles/positron",
  bright: "https://tiles.openfreemap.org/styles/bright",
};

const LECCE_CENTER = [18.1724, 40.3529];
const MIN_YEAR = 1886;
const MAX_YEAR = 1993;
const TIERS = ["30+", "40+", "70+"];

// Stessi colori in storiche.css: arancio, blu e magenta restano distinguibili anche con daltonismo
const SECTOR_COLORS = {
  Artigianato: "#c2570c",
  Commercio: "#1d5f91",
  "Somministrazione/Ristorazione": "#a3195b",
};

const I18N = {
  it: {
    docTitle: "Lecce — Attività Storiche e di Tradizione",
    eyebrow: "Progetto indipendente · Lecce",
    pageTitle: "Attività Storiche & di Tradizione",
    pageSubtitle:
      "Botteghe, negozi e locali di Lecce riconosciuti dalla Regione Puglia per la loro lunga storia.",
    guideBannerTitle: "Hai visto questa targa?",
    guideBannerText: "Scopri cosa significa",
    filtersLabel: "Ricerca e filtri",
    searchPlaceholder: "Cerca nome, via, attività, storia...",
    sectorLabel: "Settore",
    sectorCraft: "Artigianato",
    sectorCommerce: "Commercio",
    sectorFood: "Ristorazione",
    chipAllSectors: "Tutti",
    tierLabel: "Anni di attività riconosciuti",
    howItWorks: "Cosa significano?",
    chipAllTiers: "Tutti",
    chipTier70: "70+ Patrimonio di Puglia",
    yearLabel: "Anno di fondazione",
    eraAll: "Tutti",
    ariaYearMin: "Anno minimo",
    ariaYearMax: "Anno massimo",
    ariaYearMinSlider: "Cursore anno minimo",
    ariaYearMaxSlider: "Cursore anno massimo",
    ariaSort: "Ordina risultati",
    ariaBasemap: "Stile della mappa",
    ariaMap: "Mappa delle attività storiche di Lecce",
    ariaDetail: "Scheda dell'attività",
    ariaClose: "Chiudi",
    resetAll: "Azzera filtri",
    loading: "Caricamento dati...",
    loadError: "Non è stato possibile caricare i dati. Ricarica la pagina per riprovare.",
    mapUnavailable:
      "La mappa non è disponibile su questo dispositivo. L'elenco funziona comunque.",
    resultsSummary: (shown, total) => (shown === total ? `${total} attività` : `${shown} di ${total} attività`),
    emptyState: "Nessuna attività corrisponde alla ricerca e ai filtri scelti.",
    sortAlpha: "A–Z",
    sortOldest: "Più antichi",
    sortNewest: "Più recenti",
    fitBtn: "Inquadra",
    fitBtnTitle: "Inquadra tutte le attività visibili",
    sourceLabel: "Fonte:",
    sourceLinkText: "Elenco regionale (Dati Puglia)",
    mobileOpenList: "Elenco e filtri",
    mobileShowMap: "Mostra la mappa",
    sinceYear: (y) => `dal ${y}`,
    tierPill: (tier) => (tier === "70+" ? "70+ Patrimonio" : `${tier} anni`),
    yearsOpen: (n) => `${n} anni`,
    tierBadgeUnit: "anni",
    popupTierHint: "Cosa significa questo riconoscimento?",
    popupHistory: "La storia",
    popupHistorySource: "Fonte",
    popupAddress: "Indirizzo",
    popupApprox: "Posizione approssimativa: nel registro o nella mappa manca il numero civico esatto.",
    popupCheck: "Da verificare",
    popupDirections: "Indicazioni",
    popupCall: "Chiama",
    popupWebsite: "Sito web",
    popupFacebook: "Facebook",
    popupShare: "Condividi",
    popupCopied: "Link copiato",
    popupCopyFailed: "Copia non riuscita",
    popupRegistry: "Dati del registro regionale",
    popupRecognition: "Riconoscimento",
    popupRegisteredName: "Ragione sociale",
    popupActivity: "Attività",
    popupAct: "Atto d'iscrizione",
    showOnMap: (n) => `Mostra le ${n} attività`,

    guideEyebrow: "Guida alle targhe",
    guideTitle: "Cosa significa la targa “Attività Storiche”?",
    guideLead:
      "Indica un'attività che la <strong>Regione Puglia</strong> ha iscritto nel proprio elenco delle attività storiche e di tradizione, dopo averne verificato i requisiti. Servono almeno <strong>30 anni</strong> di attività continuativa.",
    guidePhotoAlt: "Targa blu con bordo giallo e la scritta Regione Puglia, Attività Storiche",
    guidePhotoCaption: "Fotografata a Lecce, dicembre 2026",
    guideKey1:
      "<strong>Regione Puglia</strong> Il riconoscimento è regionale: lo prevede la L.R. 30/2021 e non è una classifica turistica né un premio privato.",
    guideKey2:
      "<strong>Attività storiche</strong> È il nome dell'intera iniziativa. Da solo non dice quale dei tre livelli ha ottenuto il locale: per saperlo, cercalo sulla mappa.",
    guideKey3:
      "<strong>Blu, giallo e profilo ad arco</strong> Aiutano a riconoscerla dalla strada. Non tutte sono uguali: alcune attività espongono una targhetta più piccola o una vetrofania.",
    guideTiersHeading: "I tre livelli di riconoscimento",
    guideTier30Title: "Attività storica",
    guideTier30List:
      "<li>Almeno 30 anni di attività continuativa</li><li>Stessa insegna e stesso tipo di prodotti o servizi</li><li>Stessa sede, oppure un'altra nello stesso quartiere</li>",
    guideTier40Title: "Negozio, bottega o locale storico",
    guideTier40List:
      "<li>Almeno 40 anni di attività, sempre nella stessa sede</li><li>In un centro storico, un contesto urbano o un edificio di pregio</li><li>Almeno un altro elemento: legame con la tradizione locale, arredi o strumenti storici, architettura originale, citazioni in opere artistiche, legame con il nome del luogo</li>",
    guideTier70Title: "Patrimonio di Puglia",
    guideTier70List:
      "<li>Tutti i requisiti del livello 40+</li><li>Almeno 70 anni di attività continuativa</li><li>È il livello più alto</li>",
    guideAgeNote: (older, total) =>
      `<strong>L'età da sola non basta.</strong> Delle ${total} attività di Lecce nel livello 30+, ${older} risultano fondate nel 1986 o prima. Per il livello successivo contano anche la sede, il contesto e gli altri requisiti.`,
    guideHeritageHeading: (n) => `I ${n} Patrimoni di Puglia a Lecce`,
    guideHeritageText: "In ordine di fondazione, secondo il registro regionale. Scegline uno per aprire la scheda.",
    guideFaqHeading: "Altre domande",
    faqItemsQ: "Tutti ricevono la stessa targa?",
    faqItemsA:
      "No. Alla <a href=\"https://www.regione.puglia.it/web/press-regione/-/la-regione-puglia-celebra-le-attivit%C3%A0-storiche-e-i-maestri-artigiani-al-via-il-tour-nelle-cinque-province\" target=\"_blank\" rel=\"noopener\">cerimonia del 2024</a> la Regione ha consegnato attestati, targhette, vetrofanie e, dove previsto, una maiolica “Patrimonio di Puglia”. In vetrina puoi quindi trovare oggetti diversi.",
    faqContinuityQ: "Se cambia il proprietario, il riconoscimento resta?",
    faqContinuityA:
      "Il cambio di titolare o di forma societaria non interrompe la continuità, se l'insegna resta sostanzialmente la stessa. È ammessa anche una pausa fino a un anno.",
    faqLoseQ: "Il riconoscimento si può perdere?",
    faqLoseA:
      "Sì. La Regione lo revoca se cambiano in modo sostanziale le caratteristiche che lo giustificavano: per esempio con la chiusura definitiva, un diverso tipo di prodotti o servizi, o un cambio di destinazione d'uso dei locali.",
    faqApplyQ: "Ho un'attività storica: come faccio domanda?",
    faqApplyA:
      "Tramite un Centro di Assistenza Tecnica autorizzato: <strong>CAT</strong>, oppure <strong>CATA</strong> per l'artigianato. Dal 21 ottobre 2024 è il centro a inviare la domanda online. Le informazioni sono nella <a href=\"https://cai.regione.puglia.it/-/avviso-per-manifestazione-di-interesse-per-il-riconoscimento-delle-attivit%C3%A0-storiche-e-di-tradizione-della-puglia\" target=\"_blank\" rel=\"noopener\">pagina della Regione</a>.",
    faqMissingQ: "Ho visto una targa che non è sulla mappa",
    faqMissingA:
      "La mappa usa l'elenco aggiornato all'A.D. n. 196 del 24/09/2026, con 68 attività nel Comune di Lecce e 273 in provincia. I riconoscimenti successivi non compaiono ancora.",
    guideSources: "Fonti:",
    guideSourceNotice: "Avviso 2022",
    guideSourceApply: "Domande online 2024",
  },
  en: {
    docTitle: "Lecce — Historic & Traditional Businesses",
    eyebrow: "Independent project · Lecce",
    pageTitle: "Historic & Traditional Businesses",
    pageSubtitle:
      "Workshops, shops, cafés and restaurants in Lecce that the Puglia Region recognises for their long history.",
    guideBannerTitle: "Seen this plaque?",
    guideBannerText: "Find out what it means",
    filtersLabel: "Search and filters",
    searchPlaceholder: "Search name, street, trade, history...",
    sectorLabel: "Sector",
    sectorCraft: "Crafts",
    sectorCommerce: "Shops",
    sectorFood: "Food & drink",
    chipAllSectors: "All",
    tierLabel: "Recognised years in business",
    howItWorks: "What do these mean?",
    chipAllTiers: "All",
    chipTier70: "70+ Heritage of Puglia",
    yearLabel: "Year founded",
    eraAll: "All",
    ariaYearMin: "Earliest year",
    ariaYearMax: "Latest year",
    ariaYearMinSlider: "Earliest year slider",
    ariaYearMaxSlider: "Latest year slider",
    ariaSort: "Sort results",
    ariaBasemap: "Map style",
    ariaMap: "Map of historic businesses in Lecce",
    ariaDetail: "Business details",
    ariaClose: "Close",
    resetAll: "Clear filters",
    loading: "Loading data...",
    loadError: "The data could not be loaded. Reload the page to try again.",
    mapUnavailable: "The map isn't available on this device. The list still works.",
    resultsSummary: (shown, total) => (shown === total ? `${total} businesses` : `${shown} of ${total} businesses`),
    emptyState: "No businesses match your search and filters.",
    sortAlpha: "A–Z",
    sortOldest: "Oldest first",
    sortNewest: "Newest first",
    fitBtn: "Fit map",
    fitBtnTitle: "Fit the map to all visible businesses",
    sourceLabel: "Source:",
    sourceLinkText: "Regional register (Dati Puglia)",
    mobileOpenList: "List and filters",
    mobileShowMap: "Show the map",
    sinceYear: (y) => `since ${y}`,
    tierPill: (tier) => (tier === "70+" ? "70+ Heritage" : `${tier} years`),
    yearsOpen: (n) => `${n} years`,
    tierBadgeUnit: "years",
    popupTierHint: "What does this recognition mean?",
    popupHistory: "The story",
    popupHistorySource: "Source",
    popupAddress: "Address",
    popupApprox: "Approximate position: the exact street number is missing from the register or the map.",
    popupCheck: "To be checked",
    popupDirections: "Directions",
    popupCall: "Call",
    popupWebsite: "Website",
    popupFacebook: "Facebook",
    popupShare: "Share",
    popupCopied: "Link copied",
    popupCopyFailed: "Couldn't copy",
    popupRegistry: "Regional register details",
    popupRecognition: "Recognition",
    popupRegisteredName: "Registered name",
    popupActivity: "Trade",
    popupAct: "Decree",
    showOnMap: (n) => `Show the ${n} businesses`,

    guideEyebrow: "Plaque guide",
    guideTitle: "What does the “Attività Storiche” plaque mean?",
    guideLead:
      "It marks a business that the <strong>Puglia Region</strong> has checked and entered in its register of historic and traditional businesses. The minimum is <strong>30 years</strong> of continuous trading.",
    guidePhotoAlt: "Blue plaque with a yellow rim, reading Regione Puglia, Attività Storiche",
    guidePhotoCaption: "Photographed in Lecce, December 2026",
    guideKey1:
      "<strong>Regione Puglia</strong> The recognition comes from the regional government under Regional Law 30/2021. It isn't a tourist rating or a private award.",
    guideKey2:
      "<strong>Attività storiche</strong> This means “historic businesses” and names the whole scheme. On its own it doesn't tell you which of the three levels a place holds: look it up on the map.",
    guideKey3:
      "<strong>Blue, yellow and an arched top</strong> These make it easy to spot from the street. Not all signs are alike: some businesses show a smaller plaque or a window sticker.",
    guideTiersHeading: "The three levels of recognition",
    guideTier30Title: "Historic business",
    guideTier30List:
      "<li>At least 30 years of continuous trading</li><li>Same shop name and same kind of goods or services</li><li>Same premises, or others in the same neighbourhood</li>",
    guideTier40Title: "Historic shop, workshop or venue",
    guideTier40List:
      "<li>At least 40 years, always in the same premises</li><li>In a historic centre, or a valued urban setting or building</li><li>At least one more feature: ties to local tradition, historic furnishings or tools, original architecture, mentions in works of art, or a link with the local place name</li>",
    guideTier70Title: "Heritage of Puglia",
    guideTier70List:
      "<li>Everything required for the 40+ level</li><li>At least 70 years of continuous trading</li><li>This is the highest level</li>",
    guideAgeNote: (older, total) =>
      `<strong>Age alone isn't enough.</strong> Of the ${total} Lecce businesses at the 30+ level, ${older} are recorded as founded in 1986 or earlier. The next level also depends on the premises, the setting and the other requirements.`,
    guideHeritageHeading: (n) => `Lecce's ${n} Heritage of Puglia businesses`,
    guideHeritageText: "In order of founding, according to the regional register. Choose one to open its details.",
    guideFaqHeading: "More questions",
    faqItemsQ: "Does everyone get the same plaque?",
    faqItemsA:
      "No. At the <a href=\"https://www.regione.puglia.it/web/press-regione/-/la-regione-puglia-celebra-le-attivit%C3%A0-storiche-e-i-maestri-artigiani-al-via-il-tour-nelle-cinque-province\" target=\"_blank\" rel=\"noopener\">2024 ceremony</a> the Region handed out certificates, small plaques, window stickers and, where applicable, a “Patrimonio di Puglia” majolica tile. So you may see different items on display.",
    faqContinuityQ: "Does the recognition survive a change of owner?",
    faqContinuityA:
      "A new owner or company form doesn't break continuity, as long as the shop name stays substantially the same. A pause of up to one year is also allowed.",
    faqLoseQ: "Can a business lose its recognition?",
    faqLoseA:
      "Yes. The Region withdraws it if the features behind it change substantially: for example if the business closes for good, sells a different kind of goods or services, or the premises change use.",
    faqApplyQ: "I run a historic business. How do I apply?",
    faqApplyA:
      "Through an authorised technical assistance centre: a <strong>CAT</strong>, or a <strong>CATA</strong> for craft businesses. Since 21 October 2024 the centre has submitted applications online. See the <a href=\"https://cai.regione.puglia.it/-/avviso-per-manifestazione-di-interesse-per-il-riconoscimento-delle-attivit%C3%A0-storiche-e-di-tradizione-della-puglia\" target=\"_blank\" rel=\"noopener\">Region's page</a> (in Italian).",
    faqMissingQ: "I've seen a plaque that isn't on the map",
    faqMissingA:
      "The map uses the register as updated by decree A.D. 196 of 24/09/2026, with 68 businesses in the city of Lecce and 273 in the province. Later recognitions don't appear yet.",
    guideSources: "Sources (in Italian):",
    guideSourceNotice: "2022 notice",
    guideSourceApply: "2024 online applications",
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

// --- Stato e indirizzo della pagina ---------------------------------------

const params = new URLSearchParams(window.location.search);

function getInitialLang() {
  const urlLang = params.get("lang");
  if (urlLang === "en" || urlLang === "it") return urlLang;
  try {
    const saved = localStorage.getItem("lecce_lang");
    if (saved === "en" || saved === "it") return saved;
  } catch (_) {}
  return "it"; // Default to Italian
}

function clampYear(value, fallback) {
  const y = Number(value);
  return y ? Math.max(MIN_YEAR, Math.min(MAX_YEAR, Math.round(y))) : fallback;
}

const state = {
  lang: getInitialLang(),
  all: [],
  loadFailed: false,
  sector: params.get("settore") in SECTOR_COLORS ? params.get("settore") : "all",
  tier: TIERS.includes(params.get("fascia")) ? params.get("fascia") : "all",
  yearMin: clampYear(params.get("dal"), MIN_YEAR),
  yearMax: clampYear(params.get("al"), MAX_YEAR),
  sortBy: "alpha",
  query: params.get("q") || "",
  style: "liberty",
  selected: null, // la feature aperta nella scheda
};
if (state.yearMin > state.yearMax) [state.yearMin, state.yearMax] = [state.yearMax, state.yearMin];

let map = null;
let popup = null;

const $ = (id) => document.getElementById(id);
const isSmallScreen = () => window.matchMedia("(max-width: 820px)").matches;
const urlId = (feature) => String(feature.properties.id).replace("/", "-");

function buildUrl({ onlySelected = false } = {}) {
  const p = new URLSearchParams();
  if (state.lang !== "it") p.set("lang", state.lang);
  if (!onlySelected) {
    if (state.query.trim()) p.set("q", state.query.trim());
    if (state.sector !== "all") p.set("settore", state.sector);
    if (state.tier !== "all") p.set("fascia", state.tier);
    if (state.yearMin !== MIN_YEAR) p.set("dal", state.yearMin);
    if (state.yearMax !== MAX_YEAR) p.set("al", state.yearMax);
  }
  if (state.selected) p.set("id", urlId(state.selected));
  const qs = p.toString();
  return `${window.location.pathname}${qs ? `?${qs}` : ""}`;
}

function syncUrl() {
  const hash = $("guide-dialog").open ? "#targhe" : "";
  try {
    history.replaceState(null, "", buildUrl() + hash);
  } catch (_) {}
}

// --- Testi -----------------------------------------------------------------

function t(key) {
  return I18N[state.lang][key] ?? I18N.it[key] ?? key;
}

function localizeSector(settore) {
  if (state.lang === "en") return { Artigianato: t("sectorCraft"), Commercio: t("sectorCommerce") }[settore] || t("sectorFood");
  return settore === "Somministrazione/Ristorazione" ? "Ristorazione" : settore;
}

function localizeRecognition(ric) {
  return state.lang === "en" ? RECOGNITION_EN[ric] || ric : ric.replace(/A'/g, "À");
}

function localizeActivity(act) {
  if (!act) return "";
  if (state.lang === "en") return ACTIVITY_EN_MAP[act.trim().toLowerCase()] || act;
  const clean = act.trim().replace(/[\s-]+$/, "");
  const text = clean === clean.toUpperCase() ? clean.toLowerCase() : clean;
  return (text.charAt(0).toUpperCase() + text.slice(1)).replace(/caffe'/gi, "caffè");
}

function localizedField(p, field) {
  return (state.lang === "en" && p[`${field}_en`]) || p[field] || "";
}

function escapeHtml(val) {
  if (val === null || val === undefined) return "";
  return String(val)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// "Caffè", "CAFFE'" e "caffe" devono trovare le stesse attività
function normalizeText(val) {
  return String(val ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’`".]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function safeUrl(url) {
  return /^https?:\/\//i.test(url || "") ? url : "";
}

function applyStaticTranslations() {
  document.documentElement.lang = state.lang;
  document.title = t("docTitle");

  const each = (attr, fn) =>
    document.querySelectorAll(`[${attr}]`).forEach((el) => fn(el, t(el.getAttribute(attr))));
  each("data-i18n", (el, val) => (el.textContent = val));
  each("data-i18n-html", (el, val) => (el.innerHTML = val));
  each("data-i18n-placeholder", (el, val) => (el.placeholder = val));
  each("data-i18n-title", (el, val) => (el.title = val));
  each("data-i18n-aria", (el, val) => el.setAttribute("aria-label", val));
  each("data-i18n-alt", (el, val) => (el.alt = val));

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === state.lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  updateMobileButton();
  renderGuideData();
}

function setLanguage(lang) {
  state.lang = lang;
  try {
    localStorage.setItem("lecce_lang", lang);
  } catch (_) {}
  applyStaticTranslations();
  renderFilters();
  renderList();
  if (state.selected) refreshDetail();
  syncUrl();
}

// --- Filtri ----------------------------------------------------------------

function getYear(feature) {
  const y = Number(feature.properties.anno_inizio);
  return Number.isFinite(y) && y > 0 ? y : null;
}

function buildSearchText(p) {
  return normalizeText(
    [
      p.insegna,
      p.ragione_sociale,
      p.indirizzo,
      p.settore,
      SECTOR_EN[p.settore],
      p.attivita,
      ACTIVITY_EN_MAP[(p.attivita || "").trim().toLowerCase()],
      p.riconoscimento,
      RECOGNITION_EN[p.riconoscimento],
      p.storia,
      p.storia_en,
      p.anno_inizio,
    ]
      .filter(Boolean)
      .join(" | ")
  );
}

function getFiltered() {
  const words = normalizeText(state.query).split(" ").filter(Boolean);
  const allYears = state.yearMin === MIN_YEAR && state.yearMax === MAX_YEAR;

  return state.all.filter((f) => {
    const p = f.properties;
    if (state.sector !== "all" && p.settore !== state.sector) return false;
    if (state.tier !== "all" && p.fascia_riconoscimento !== state.tier) return false;
    if (!allYears) {
      const y = getYear(f);
      if (y === null || y < state.yearMin || y > state.yearMax) return false;
    }
    return words.every((w) => f.searchText.includes(w));
  });
}

function hasActiveFilters() {
  return (
    state.query.trim() !== "" ||
    state.sector !== "all" ||
    state.tier !== "all" ||
    state.yearMin !== MIN_YEAR ||
    state.yearMax !== MAX_YEAR
  );
}

function renderFilters() {
  const mark = (selector, isActive) =>
    document.querySelectorAll(selector).forEach((btn) => {
      const active = isActive(btn);
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  mark("#sector-chips .chip", (b) => b.dataset.filter === state.sector);
  mark("#tier-chips .chip", (b) => b.dataset.tier === state.tier);
  mark(".era-chip", (b) => Number(b.dataset.min) === state.yearMin && Number(b.dataset.max) === state.yearMax);

  const pct = (y) => ((y - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100;
  $("range-track-fill").style.left = `${pct(state.yearMin)}%`;
  $("range-track-fill").style.width = `${pct(state.yearMax) - pct(state.yearMin)}%`;
  $("year-min-range").value = $("year-min-input").value = state.yearMin;
  $("year-max-range").value = $("year-max-input").value = state.yearMax;
  $("year-current").textContent = `${state.yearMin}–${state.yearMax}`;
  $("btn-reset-all").classList.toggle("hidden", !hasActiveFilters());
}

function applyFilters() {
  // Chiude la scheda se l'attività aperta non rientra più nei filtri
  if (state.selected && !getFiltered().includes(state.selected)) closeDetail();
  renderFilters();
  renderList();
  syncMapData();
  syncUrl();
}

function setYearRange(minVal, maxVal) {
  const lo = clampYear(minVal, MIN_YEAR);
  const hi = clampYear(maxVal, MAX_YEAR);
  state.yearMin = Math.min(lo, hi);
  state.yearMax = Math.max(lo, hi);
  applyFilters();
}

function resetFilters() {
  state.query = $("search-input").value = "";
  state.sector = state.tier = "all";
  state.yearMin = MIN_YEAR;
  state.yearMax = MAX_YEAR;
}

// --- Elenco ----------------------------------------------------------------

function sortFeatures(features) {
  if (state.sortBy === "alpha") return features;
  const dir = state.sortBy === "oldest" ? 1 : -1;
  return features.slice().sort((a, b) => dir * ((getYear(a) ?? 9999) - (getYear(b) ?? 9999)));
}

function renderList() {
  const summary = $("results-summary");
  if (state.loadFailed) {
    summary.textContent = t("loadError");
    return;
  }
  if (!state.all.length) {
    summary.textContent = t("loading");
    return;
  }

  const filtered = sortFeatures(getFiltered());
  summary.textContent = t("resultsSummary")(filtered.length, state.all.length);

  $("feature-list").innerHTML = filtered.length
    ? filtered
        .map((f) => {
          const p = f.properties;
          const tier = p.fascia_riconoscimento;
          const year = getYear(f);
          return `
      <li>
        <button type="button" class="feature-card" data-id="${escapeHtml(p.id)}" style="border-left-color:${SECTOR_COLORS[p.settore]}">
          <span class="card-title" translate="no">${escapeHtml(p.insegna)}</span>
          <span class="card-desc">${escapeHtml(localizeActivity(p.attivita))}</span>
          <span class="card-address" translate="no">${escapeHtml(p.indirizzo)}</span>
          <span class="card-meta">
            <span class="plaque-pill plaque-pill-${tier.replace("+", "")}">${escapeHtml(t("tierPill")(tier))}</span>
            ${year ? `<span class="card-year">${escapeHtml(t("sinceYear")(year))}</span>` : ""}
          </span>
        </button>
      </li>`;
        })
        .join("")
    : `<li class="empty-state">${escapeHtml(t("emptyState"))}</li>`;
  highlightSelectedCard();
}

function highlightSelectedCard(scroll = false) {
  const id = state.selected ? String(state.selected.properties.id) : null;
  document.querySelectorAll(".feature-card").forEach((el) => {
    const active = el.dataset.id === id;
    el.classList.toggle("active", active);
    if (active) {
      el.setAttribute("aria-current", "true");
      if (scroll) el.scrollIntoView({ block: "nearest" });
    } else {
      el.removeAttribute("aria-current");
    }
  });
}

// --- Scheda dell'attività (popup su desktop, pannello su telefono) ----------

function buildTierBadge(tier) {
  return `<span class="tier-badge tier-badge-${tier.replace("+", "")}" aria-hidden="true"><b>${tier}</b><i>${escapeHtml(t("tierBadgeUnit"))}</i></span>`;
}

function buildDetailHtml(feature) {
  const p = feature.properties;
  const tier = p.fascia_riconoscimento;
  const year = getYear(feature);
  const age = year ? new Date().getFullYear() - year : null;
  const story = localizedField(p, "storia");
  const note = localizedField(p, "nota_indirizzo");
  const source = safeUrl(p.fonte_info);
  const website = p.sito_stato === "verificato" ? safeUrl(p.sito) : "";
  const social = safeUrl(p.social);
  const phone = (p.telefono || "").replace(/[^\d+]/g, "");
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${p.insegna}, ${p.indirizzo}, ${p.cap || "73100"} Lecce`
  )}`;

  const link = (href, label, extra = "") =>
    `<a class="detail-action ${extra}" href="${escapeHtml(href)}"${href.startsWith("tel:") ? "" : ' target="_blank" rel="noopener"'}>${escapeHtml(label)}</a>`;
  const row = (label, value) =>
    value ? `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>` : "";

  return `
    <article class="detail">
      <header class="detail-header">
        <button type="button" class="detail-badge" data-open-guide title="${escapeHtml(t("popupTierHint"))}" aria-label="${escapeHtml(`${t("tierPill")(tier)}. ${t("popupTierHint")}`)}">${buildTierBadge(tier)}</button>
        <div>
          <h2 class="detail-title" translate="no">${escapeHtml(p.insegna)}</h2>
          <p class="detail-kicker"><span class="dot" style="background:${SECTOR_COLORS[p.settore]}" aria-hidden="true"></span>${escapeHtml(localizeSector(p.settore))}${year ? ` · ${escapeHtml(t("sinceYear")(year))} (${escapeHtml(t("yearsOpen")(age))})` : ""}</p>
        </div>
      </header>
      <div class="detail-body">
        ${
          story
            ? `<p class="detail-story">${escapeHtml(story)}${source ? ` <a href="${escapeHtml(source)}" target="_blank" rel="noopener">${escapeHtml(t("popupHistorySource"))}: ${escapeHtml(new URL(source).hostname.replace(/^www\./, ""))}</a>` : ""}</p>`
            : `<p class="detail-story">${escapeHtml(localizeActivity(p.attivita))}</p>`
        }
        <p class="detail-address" translate="no">${escapeHtml(p.indirizzo)}, ${escapeHtml(p.cap || "73100")} Lecce</p>
        ${p.coordinate_source === "approximate" ? `<p class="detail-note">${escapeHtml(t("popupApprox"))}</p>` : ""}
        ${note ? `<p class="detail-note"><strong>${escapeHtml(t("popupCheck"))}.</strong> ${escapeHtml(note)}</p>` : ""}
        <div class="detail-actions">
          ${link(directions, t("popupDirections"), "detail-action-main")}
          ${phone ? link(`tel:${phone.startsWith("+") ? phone : `+39${phone}`}`, t("popupCall")) : ""}
          ${website ? link(website, t("popupWebsite")) : social ? link(social, /facebook\.com/i.test(social) ? t("popupFacebook") : t("popupWebsite")) : ""}
          <button type="button" class="detail-action" data-share>${escapeHtml(t("popupShare"))}</button>
        </div>
        <details class="detail-registry">
          <summary>${escapeHtml(t("popupRegistry"))}</summary>
          <dl>
            ${row(t("popupRecognition"), localizeRecognition(p.riconoscimento))}
            ${p.ragione_sociale !== p.insegna ? row(t("popupRegisteredName"), p.ragione_sociale) : ""}
            ${story ? row(t("popupActivity"), localizeActivity(p.attivita)) : ""}
            ${row(t("popupAct"), `${p.atto_dirigenziale} (ID ${p.id})`)}
          </dl>
        </details>
      </div>
    </article>`;
}

function usePanel() {
  return !map || isSmallScreen();
}

function refreshDetail() {
  if (popup) popup.setHTML(buildDetailHtml(state.selected));
  else $("detail-sheet-content").innerHTML = buildDetailHtml(state.selected);
}

function removeDetailContainers() {
  if (popup) {
    // Azzera prima il riferimento: l'evento "close" non deve cancellare la nuova selezione
    const old = popup;
    popup = null;
    old.remove();
  }
  $("detail-sheet").classList.add("hidden");
}

function openDetail(feature, { fly = false } = {}) {
  removeDetailContainers();
  state.selected = feature;
  closeSidebar();
  highlightSelectedCard(true);
  highlightSelectedPoint();

  const center = feature.geometry.coordinates;
  if (usePanel()) {
    $("detail-sheet").classList.remove("hidden");
    refreshDetail();
    $("detail-sheet").scrollTop = 0;
    $("detail-sheet").focus({ preventScroll: true });
  } else {
    const opened = new maplibregl.Popup({ offset: 16, maxWidth: "360px", focusAfterOpen: false })
      .setLngLat(center)
      .setHTML(buildDetailHtml(feature))
      .addTo(map);
    popup = opened;
    opened.on("close", () => {
      if (popup === opened) closeDetail();
    });
  }

  if (map && fly) {
    // Lascia spazio alla scheda: sopra il punto su desktop, sotto su telefono
    const offsetY = usePanel() ? -$("detail-sheet").offsetHeight / 2 : 150;
    map.flyTo({ center, zoom: Math.max(map.getZoom(), 16), speed: 1.35, offset: [0, offsetY] });
  }
  syncUrl();
}

function closeDetail() {
  const wasInPanel = $("detail-sheet").contains(document.activeElement);
  removeDetailContainers();
  state.selected = null;
  highlightSelectedCard();
  highlightSelectedPoint();
  if (wasInPanel) $("mobile-sidebar-btn").focus({ preventScroll: true });
  syncUrl();
}

async function shareSelected(btn) {
  const url = new URL(buildUrl({ onlySelected: true }), window.location.href).href;
  if (navigator.share && isSmallScreen()) {
    try {
      await navigator.share({ title: state.selected.properties.insegna, url });
    } catch (_) {}
    return;
  }
  let message = t("popupCopied");
  try {
    await navigator.clipboard.writeText(url);
  } catch (_) {
    message = t("popupCopyFailed");
  }
  btn.textContent = message;
  setTimeout(() => (btn.textContent = t("popupShare")), 2000);
}

// --- Mappa -----------------------------------------------------------------

function featureCollection() {
  return { type: "FeatureCollection", features: getFiltered().map(({ type, geometry, properties }) => ({ type, geometry, properties })) };
}

// Aggiorna sempre la sorgente, anche mentre le tile sono in caricamento:
// map.isStyleLoaded() è false in quei momenti e il filtro andrebbe perso.
function syncMapData() {
  const source = map && map.getStyle() && map.getSource("storiche-source");
  if (source) source.setData(featureCollection());
}

function highlightSelectedPoint() {
  if (!map || !map.getStyle() || !map.getLayer("storiche-selected")) return;
  map.setFilter("storiche-selected", ["==", ["get", "id"], state.selected ? state.selected.properties.id : ""]);
}

function addMapLayers() {
  if (map.getSource("storiche-source")) return;
  map.addSource("storiche-source", { type: "geojson", data: featureCollection() });

  const isHeritage = ["==", ["get", "fascia_riconoscimento"], "70+"];
  map.addLayer({
    id: "storiche-selected",
    type: "circle",
    source: "storiche-source",
    filter: ["==", ["get", "id"], ""],
    paint: { "circle-radius": 19, "circle-color": "#1f1b16", "circle-opacity": 0.16, "circle-stroke-width": 2, "circle-stroke-color": "#1f1b16" },
  });
  map.addLayer({
    id: "storiche-points",
    type: "circle",
    source: "storiche-source",
    layout: { "circle-sort-key": ["case", isHeritage, 1, 0] },
    paint: {
      "circle-radius": ["interpolate", ["linear"], ["zoom"], 10, ["case", isHeritage, 6, 4.5], 14, ["case", isHeritage, 9, 7.5], 17, ["case", isHeritage, 12, 10]],
      "circle-color": ["match", ["get", "settore"], ...Object.entries(SECTOR_COLORS).flat(), "#665d52"],
      "circle-stroke-width": ["case", isHeritage, 3.5, 2],
      "circle-stroke-color": ["case", isHeritage, "#f0c300", "#ffffff"],
    },
  });
  highlightSelectedPoint();
}

function initMap() {
  try {
    map = new maplibregl.Map({
      container: "map",
      style: OPENFREEMAP_STYLES[state.style],
      center: LECCE_CENTER,
      zoom: 13.5,
    });
  } catch (err) {
    // Senza WebGL (o senza MapLibre) l'elenco e le schede restano utilizzabili
    console.error("Map unavailable:", err);
    map = null;
    $("map").classList.add("hidden");
    $("map-unavailable").classList.remove("hidden");
    $("btn-fit-bounds").classList.add("hidden");
    document.querySelector(".basemap-switcher").classList.add("hidden");
    return;
  }

  map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");
  map.addControl(new maplibregl.GeolocateControl({ positionOptions: { enableHighAccuracy: true } }), "top-right");
  map.addControl(new maplibregl.ScaleControl({ maxWidth: 120, unit: "metric" }), "bottom-right");

  map.on("styleimagemissing", (e) => {
    if (!map.hasImage(e.id)) map.addImage(e.id, { width: 1, height: 1, data: new Uint8Array([0, 0, 0, 0]) });
  });
  map.on("style.load", addMapLayers); // anche dopo ogni cambio di stile

  map.on("click", "storiche-points", (e) => {
    const id = e.features[0].properties.id;
    const feature = state.all.find((f) => f.properties.id === id);
    if (feature) openDetail(feature, { fly: isSmallScreen() });
  });
  map.on("mouseenter", "storiche-points", () => (map.getCanvas().style.cursor = "pointer"));
  map.on("mouseleave", "storiche-points", () => (map.getCanvas().style.cursor = ""));
}

function fitVisibleBounds() {
  const features = getFiltered();
  if (!map || !features.length) return;
  const bounds = new maplibregl.LngLatBounds();
  features.forEach((f) => bounds.extend(f.geometry.coordinates));
  map.fitBounds(bounds, { padding: 56, maxZoom: 15.5, duration: 900 });
}

// Sposta di poco i punti che cadono esattamente nello stesso posto
function spreadCoincidentFeatures(features) {
  const groups = new Map();
  for (const f of features) {
    const key = f.geometry.coordinates.map((c) => c.toFixed(5)).join(",");
    groups.set(key, [...(groups.get(key) || []), f]);
  }
  for (const group of groups.values()) {
    if (group.length < 2) continue;
    group.forEach((f, i) => {
      const angle = (2 * Math.PI * i) / group.length;
      const [lon, lat] = f.geometry.coordinates;
      f.geometry.coordinates = [lon + 0.00011 * Math.cos(angle), lat + 0.00011 * 0.76 * Math.sin(angle)];
    });
  }
}

// --- Guida alle targhe -------------------------------------------------------

function renderGuideData() {
  document.querySelectorAll("[data-tier-badge]").forEach((el) => (el.innerHTML = buildTierBadge(el.dataset.tierBadge)));
  if (!state.all.length) return;

  const inTier = (tier) => state.all.filter((f) => f.properties.fascia_riconoscimento === tier);
  document.querySelectorAll("[data-select-tier]").forEach((btn) => {
    btn.textContent = t("showOnMap")(inTier(btn.dataset.selectTier).length);
  });

  const base = inTier("30+");
  const older = base.filter((f) => getYear(f) && getYear(f) <= 1986).length;
  $("guide-age-note").innerHTML = t("guideAgeNote")(older, base.length);

  const heritage = inTier("70+").sort((a, b) => getYear(a) - getYear(b));
  $("heritage-heading").textContent = t("guideHeritageHeading")(heritage.length);
  $("heritage-line").innerHTML = heritage
    .map(
      (f) =>
        `<li><button type="button" data-open-id="${escapeHtml(f.properties.id)}"><b>${getYear(f)}</b><span translate="no">${escapeHtml(f.properties.insegna)}</span></button></li>`
    )
    .join("");
}

function openGuide() {
  const dialog = $("guide-dialog");
  if (dialog.open) return;
  dialog.showModal(); // gestisce focus, Esc e contenuto sottostante
  dialog.querySelector(".guide-body").scrollTop = 0;
  syncUrl();
}

function initGuide() {
  const dialog = $("guide-dialog");
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-guide]")) openGuide();
    const share = e.target.closest("[data-share]");
    if (share && state.selected) shareSelected(share);
  });
  $("btn-close-guide").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", syncUrl);
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) return dialog.close(); // clic sullo sfondo

    const tierBtn = e.target.closest("[data-select-tier]");
    if (tierBtn) {
      dialog.close();
      resetFilters();
      state.tier = tierBtn.dataset.selectTier;
      applyFilters();
      fitVisibleBounds();
      if (!map) openSidebar();
    }
    const item = e.target.closest("[data-open-id]");
    if (item) {
      dialog.close();
      resetFilters();
      applyFilters();
      openDetail(state.all.find((f) => String(f.properties.id) === item.dataset.openId), { fly: true });
    }
  });
  window.addEventListener("hashchange", () => {
    if (window.location.hash === "#targhe") openGuide();
  });
}

// --- Pannello laterale su telefono --------------------------------------------

function updateMobileButton() {
  const open = $("sidebar").classList.contains("open");
  $("mobile-sidebar-btn").textContent = t(open ? "mobileShowMap" : "mobileOpenList");
  $("mobile-sidebar-btn").setAttribute("aria-expanded", String(open));
}

function openSidebar() {
  $("sidebar").classList.add("open");
  updateMobileButton();
}

function closeSidebar() {
  $("sidebar").classList.remove("open");
  updateMobileButton();
}

// --- Avvio -------------------------------------------------------------------

function bindControls() {
  document.querySelectorAll(".lang-btn").forEach((btn) => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));

  $("search-input").value = state.query;
  $("search-input").addEventListener("input", (e) => {
    state.query = e.target.value;
    applyFilters();
  });
  $("sector-chips").addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    state.sector = btn.dataset.filter;
    applyFilters();
  });
  $("tier-chips").addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    state.tier = btn.dataset.tier;
    applyFilters();
  });

  $("year-min-range").addEventListener("input", (e) => setYearRange(Math.min(e.target.value, state.yearMax), state.yearMax));
  $("year-max-range").addEventListener("input", (e) => setYearRange(state.yearMin, Math.max(e.target.value, state.yearMin)));
  $("year-min-input").addEventListener("change", (e) => setYearRange(e.target.value, state.yearMax));
  $("year-max-input").addEventListener("change", (e) => setYearRange(state.yearMin, e.target.value));
  $("era-presets").addEventListener("click", (e) => {
    const btn = e.target.closest(".era-chip");
    if (btn) setYearRange(btn.dataset.min, btn.dataset.max);
  });
  $("year-filter").open = state.yearMin !== MIN_YEAR || state.yearMax !== MAX_YEAR;

  $("btn-reset-all").addEventListener("click", () => {
    resetFilters();
    applyFilters();
    $("search-input").focus();
  });
  $("sort-select").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderList();
  });
  $("btn-fit-bounds").addEventListener("click", () => {
    closeSidebar();
    fitVisibleBounds();
  });
  $("feature-list").addEventListener("click", (e) => {
    const card = e.target.closest(".feature-card");
    if (card) openDetail(state.all.find((f) => String(f.properties.id) === card.dataset.id), { fly: true });
  });

  document.querySelectorAll(".style-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      if (!map || btn.dataset.style === state.style) return;
      state.style = btn.dataset.style;
      document.querySelectorAll(".style-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      map.setStyle(OPENFREEMAP_STYLES[state.style], { diff: false });
    })
  );

  $("btn-close-sheet").addEventListener("click", closeDetail);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.selected && !$("guide-dialog").open) closeDetail();
  });
  $("mobile-sidebar-btn").addEventListener("click", () => {
    if ($("sidebar").classList.contains("open")) return closeSidebar();
    if (state.selected) closeDetail();
    openSidebar();
  });

  // Passando da telefono a desktop (o viceversa) la scheda cambia contenitore
  window.matchMedia("(max-width: 820px)").addEventListener("change", () => {
    if (state.selected) openDetail(state.selected);
  });
}

async function initData() {
  try {
    const res = await fetch("data/attivita_storiche.geojson");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { features } = await res.json();
    spreadCoincidentFeatures(features);
    features.forEach((f) => (f.searchText = buildSearchText(f.properties)));
    // Ordina ignorando le virgolette iniziali ("LU FURNU..." va sotto la L)
    const sortKey = (f) => f.properties.insegna.replace(/^["“”]+/, "");
    state.all = features.sort((a, b) => sortKey(a).localeCompare(sortKey(b), "it"));
  } catch (err) {
    console.error("Failed to load GeoJSON file:", err);
    state.loadFailed = true;
    renderList();
    return;
  }

  renderGuideData();
  renderList();
  syncMapData();
  const requested = state.all.find((f) => urlId(f) === params.get("id"));
  if (requested) {
    if (!getFiltered().includes(requested)) {
      resetFilters();
      applyFilters();
    }
    openDetail(requested, { fly: true });
  }
}

const openGuideAtStart = window.location.hash === "#targhe";
initGuide();
bindControls();
applyStaticTranslations();
renderFilters();
initMap();
initData();
if (openGuideAtStart) openGuide();
