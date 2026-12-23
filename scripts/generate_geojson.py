import csv
import json
import os
import re
import time
import urllib.parse
import urllib.request

WORKSPACE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(WORKSPACE, "data")
CACHE_PATH = os.path.join(WORKSPACE, "scripts", "geocode_cache.json")

CONFISCATI_CSV = os.path.join(
    WORKSPACE, "beni confiscati alla criminalità organizzata - Foglio1.csv"
)
STORICHE_CSV = os.path.join(
    WORKSPACE,
    "elenco_regionale_attivita_storiche_aggiornato_settembre_2026-elenco-agg.-settembre-2026.csv",
)

# Siti web, contatti e note raccolti a mano, per ID del registro regionale
ATTIVITA_INFO_PATH = os.path.join(WORKSPACE, "scripts", "attivita_info.json")

CONFISCATI_GEOJSON = os.path.join(DATA_DIR, "immobili_confiscati.geojson")
STORICHE_GEOJSON = os.path.join(DATA_DIR, "attivita_storiche.geojson")

LECCE_BBOX = (18.02, 40.28, 18.35, 40.52)
USER_AGENT = "LecceHistoricSitesGeoJSONGenerator/1.0 (local educational open-data map)"


def load_cache():
    if os.path.exists(CACHE_PATH):
        with open(CACHE_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    return {}


def save_cache(cache):
    with open(CACHE_PATH, "w", encoding="utf-8") as f:
        json.dump(cache, f, ensure_ascii=False, indent=2)


def in_lecce_bbox(lat, lon):
    return (
        LECCE_BBOX[1] <= lat <= LECCE_BBOX[3]
        and LECCE_BBOX[0] <= lon <= LECCE_BBOX[2]
    )


def clean_coord(raw_val, expected_prefix_range):
    if not raw_val:
        return None
    s = raw_val.strip().strip('"').strip()
    if s in ("", "-", "_"):
        return None

    if "," in s:
        parts = [p.strip() for p in s.split(",") if p.strip()]
        for part in parts:
            val = clean_coord(part, expected_prefix_range)
            if val is not None:
                return val
        return None

    try:
        val = float(s)
        if expected_prefix_range[0] <= val <= expected_prefix_range[1]:
            return round(val, 7)
    except ValueError:
        pass

    digits = re.sub(r"[^0-9]", "", s)
    if len(digits) >= 4:
        candidate = float(digits[:2] + "." + digits[2:])
        if expected_prefix_range[0] <= candidate <= expected_prefix_range[1]:
            return round(candidate, 7)

    return None


def http_get_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


def geocode_photon(query):
    params = urllib.parse.urlencode(
        {
            "q": query,
            "bbox": f"{LECCE_BBOX[0]},{LECCE_BBOX[1]},{LECCE_BBOX[2]},{LECCE_BBOX[3]}",
            "limit": 5,
        }
    )
    url = f"https://photon.komoot.io/api/?{params}"
    try:
        data = http_get_json(url)
        for feat in data.get("features", []):
            lon, lat = feat["geometry"]["coordinates"]
            props = feat.get("properties", {})
            if in_lecce_bbox(lat, lon):
                osm_value = props.get("osm_value", "")
                if osm_value in ("city", "town", "administrative"):
                    continue
                label = ", ".join(
                    filter(
                        None,
                        [
                            props.get("name"),
                            props.get("street"),
                            props.get("housenumber"),
                            props.get("city"),
                        ],
                    )
                )
                return round(lat, 7), round(lon, 7), f"photon ({label})"
    except Exception as e:
        print(f"  [photon error] {query}: {e}")
    return None


def geocode_nominatim(query):
    time.sleep(1.05)
    params = urllib.parse.urlencode(
        {
            "q": query,
            "format": "jsonv2",
            "limit": 5,
            "viewbox": f"{LECCE_BBOX[0]},{LECCE_BBOX[3]},{LECCE_BBOX[2]},{LECCE_BBOX[1]}",
            "bounded": 1,
        }
    )
    url = f"https://nominatim.openstreetmap.org/search?{params}"
    try:
        data = http_get_json(url)
        for item in data:
            lat = float(item["lat"])
            lon = float(item["lon"])
            if in_lecce_bbox(lat, lon):
                if item.get("type") in ("administrative", "city") and item.get("class") in ("boundary", "place"):
                    continue
                return round(lat, 7), round(lon, 7), f"nominatim ({item.get('display_name', '')[:70]})"
    except Exception as e:
        print(f"  [nominatim error] {query}: {e}")
    return None


def geocode_arcgis(query):
    params = urllib.parse.urlencode(
        {
            "SingleLine": query,
            "f": "json",
            "searchExtent": f"{LECCE_BBOX[0]},{LECCE_BBOX[1]},{LECCE_BBOX[2]},{LECCE_BBOX[3]}",
            "maxLocations": 5,
            "outFields": "Match_addr,Addr_type,Score",
        }
    )
    url = f"https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/findAddressCandidates?{params}"
    try:
        data = http_get_json(url)
        for cand in data.get("candidates", []):
            loc = cand.get("location", {})
            lat, lon = loc.get("y"), loc.get("x")
            addr_type = cand.get("attributes", {}).get("Addr_type", "")
            score = cand.get("score", 0)
            if lat and lon and in_lecce_bbox(lat, lon):
                if addr_type in ("Locality", "Postal") and score < 95:
                    continue
                if addr_type == "Locality" and cand.get("address", "").strip().lower() in ("lecce", "lecce, puglia"):
                    continue
                return (
                    round(lat, 7),
                    round(lon, 7),
                    f"arcgis:{addr_type}:{score} ({cand.get('address', '')})",
                )
    except Exception as e:
        print(f"  [arcgis error] {query}: {e}")
    return None


ABBREV_REPLACEMENTS = [
    (r"\bP\.zza\b", "Piazza"),
    (r"\bV\.le\b", "Viale"),
    (r"\bC\.so\b", "Corso"),
    (r"\bvie\b", "Via"),
    (r"\bS\.\s*Oronzo\b", "Sant'Oronzo"),
    (r"\bS\.\s*Trinchese\b", "Salvatore Trinchese"),
    (r"\bO\.\s*Massa\b", "Oronzo Massa"),
    (r"\bB\.\s*Mazzarella\b", "Bonaventura Mazzarella"),
    (r"\bB\.\s*Casale\b", "Bagnara Casale"),
    (r"\bPiazzetta\s+Castromediano\b", "Piazzetta Sigismondo Castromediano"),
    (r"\bAmbalagi\b", "Amba Alagi"),
    (r"\bB\.\s*Cairoli\b", "Benedetto Cairoli"),
    (r"\bM\.\s*Schipa\b", "Michelangelo Schipa"),
    (r"\bF\.\s*D'Amelio\b", "Filippo D'Amelio"),
    (r"\bC\.\s*Casetti\b", "Carlo Casetti"),
    (r"\bN\.\s*Sauro\b", "Nazario Sauro"),
    (r"\bG\.\s*Leopardi\b", "Giacomo Leopardi"),
    (r"\bV\.\s*Emanuele\b", "Vittorio Emanuele"),
    (r"\bNovantacinquesimo Reggimento fanteria\b", "95° Reggimento Fanteria"),
]


def normalize_street(raw_addr):
    s = raw_addr.strip()
    s = re.sub(r"\([^)]*\)", "", s)
    if " e Via " in s:
        s = s.split(" e Via ")[0]
    for pat, repl in ABBREV_REPLACEMENTS:
        s = re.sub(pat, repl, s, flags=re.IGNORECASE)
    s = re.sub(r"\b(SNC|S\.N\.|n\.)\b", "", s, flags=re.IGNORECASE)
    s = re.sub(r"\s+", " ", s).strip(" ,;-")
    s_clean_num = re.sub(r"(\d+)\s*(?:[/\-]\s*[0-9A-Za-z]+|\s+[A-Za-z](?:/[A-Za-z])?)+$", r"\1", s)
    return s, s_clean_num


def geocode_address(raw_addr, locality_hint="Lecce", cache=None):
    cache_key = f"{raw_addr} || {locality_hint}"
    if cache is not None and cache_key in cache:
        c = cache[cache_key]
        return c["lat"], c["lon"], c["source"]

    norm1, norm2 = normalize_street(raw_addr)
    street_only = re.sub(r"[,\s]+\d+[A-Za-z0-9/\-\s]*$", "", norm2).strip()

    queries = []
    for cand in [norm2, norm1, street_only]:
        if cand:
            q = f"{cand}, 73100 {locality_hint}, Lecce, Italia"
            if q not in queries:
                queries.append(q)

    for q in queries[:2]:
        res = geocode_arcgis(q)
        if res and ("PointAddress" in res[2] or "StreetAddress" in res[2] or "SubAdmin" in res[2] or "StreetName" in res[2]):
            if cache is not None:
                cache[cache_key] = {"lat": res[0], "lon": res[1], "source": res[2]}
                save_cache(cache)
            return res

    for q in [f"{norm2}, {locality_hint}", f"{street_only}, {locality_hint}"]:
        res = geocode_photon(q)
        if res:
            if cache is not None:
                cache[cache_key] = {"lat": res[0], "lon": res[1], "source": res[2]}
                save_cache(cache)
            return res

    for q in [f"{norm2}, {locality_hint}, Puglia, Italia", f"{street_only}, {locality_hint}, Puglia, Italia"]:
        res = geocode_nominatim(q)
        if res:
            if cache is not None:
                cache[cache_key] = {"lat": res[0], "lon": res[1], "source": res[2]}
                save_cache(cache)
            return res

    for q in queries:
        res = geocode_arcgis(q)
        if res:
            if cache is not None:
                cache[cache_key] = {"lat": res[0], "lon": res[1], "source": res[2]}
                save_cache(cache)
            return res

    return None, None, "UNRESOLVED"


def clean_prop(val):
    if val is None:
        return None
    s = str(val).replace("\xa0", " ").strip()
    if s in ("", "-", "_"):
        return None
    return s


def parse_it_date_and_year(raw_val):
    s = clean_prop(raw_val)
    if not s:
        return None, None
    m_fix = re.match(r"^(\d{1,2})/(\d{1,2})(\d{4})$", s)
    if m_fix:
        s = f"{m_fix.group(1)}/{m_fix.group(2)}/{m_fix.group(3)}"
    m_yr = re.search(r"(19\d{2}|20\d{2})", s)
    yr = int(m_yr.group(1)) if m_yr else None
    return s, yr


def classify_confiscato(tipologia, finalita, utilizzo):
    t = (tipologia or "").lower()
    f = (finalita or "").lower()
    u = (utilizzo or "").lower()

    if "istituzional" in f or "protezione civile" in f:
        categoria_finalita = "Finalità Istituzionali"
    elif "emergenz" in f or "emergenz" in u or "case parcheggio" in f:
        categoria_finalita = "Emergenza Abitativa"
    else:
        categoria_finalita = "Finalità Sociali"

    if any(k in t for k in ("terreno", "rurale")):
        if any(k in t for k in ("fabbricato", "abitazione")):
            categoria_bene = "Fabbricato & Terreno"
        else:
            categoria_bene = "Terreno"
    elif "box" in t and "fabbricato" not in t:
        categoria_bene = "Box / Deposito"
    else:
        categoria_bene = "Residenziale / Unità"

    return categoria_finalita, categoria_bene


# Official ANBSC IDs, Cadastral Registry identifiers (Comune di Lecce Art. 48 D.Lgs. 159/2011 Register, 2022),
# and publicly documented Sacra Corona Unita judicial/press records keyed by CSV 'Numero'.
CATASTO_AND_JUDICIAL_BY_NUMERO = {
    "1": {
        "anbsc_id": "I-LE-8231",
        "catasto": "C.T. Foglio 137, p.lle 6-7-259-558 (sub 1 e 3)",
        "consistenza": "Terreno esteso con fabbricato rurale, 29.746 m²",
        "volturato_comune": "SÌ",
        "stato_2022": "Assegnato con D.G.C. n. 387 del 23/12/2021 alla Croce Rossa Italiana – Comitato Regionale Puglia (dopo il progetto PON Sicurezza 'Koinè').",
        "provenienza_documentata": "Angelo Vincenti (boss Sacra Corona Unita)",
        "contesto_penale": (
            "Confiscato negli anni '90 ad Angelo Vincenti, capo storico della Sacra Corona Unita "
            "nell'area Lecce-Surbo, condannato nei maxiprocessi alla SCU per associazione mafiosa "
            "(art. 416-bis c.p.), traffici illeciti e come mandante del fallito attentato dinamitardo "
            "del gennaio 1992 al treno rapido Lecce-Zurigo. Più che una masseria erano ruderi degli anni '80, già usati per "
            "produrre blocchi di calcestruzzo. Un progetto di campo Rom si arenò per l'opposizione di Surbo e con esso andò perso "
            "un finanziamento di oltre un milione di euro. Nel 2016 vi aprì un dormitorio per 25 persone senza dimora."
        ),
        "fonte_cronaca": "La Gazzetta del Mezzogiorno · Il Sole 24 Ore · LeccePrima · TRNews · Quotidiano di Puglia · Relazione Patrimonio Comune di Lecce 2022",
    },
    "2": {
        "stato_2022": "Nel 2017 il Comune ne ipotizzava il recupero come sede dei comitati delle marine; non compare negli elenchi comunali Art. 48 del 2021–2022.",
    },
    "3": {
        "anbsc_id": "I-LE-104278",
        "catasto": "Foglio 195, p.lle 233-234-235",
        "consistenza": "Fabbricati (483 m² catastali) su lotto di 1.532 m²",
        "volturato_comune": "NO",
        "stato_2022": "Affidato con contratto di locazione attiva per attività commerciale (canone 331 €/mese reinvestito nel bilancio comunale; Lotto decreto 16/03/2010).",
    },
    "4": {
        "anbsc_id": "I-LE-104299",
        "catasto": "Foglio 108, p.lle 28-128-109",
        "consistenza": "Terreno agricolo, 23.433 m²",
        "volturato_comune": "SÌ",
        "stato_2022": "Riqualificato dal Comune di Lecce come area del nuovo Canile Sanitario Comunale in località Caracci-Repelle (Lotto decreto 16/03/2010).",
        "provenienza_documentata": "Ex deposito Matarrelli (vicino al clan Cerfeda)",
        "contesto_penale": (
            "Ex deposito di Giuseppe Mauro Matarrelli, condannato per concorso esterno in associazione mafiosa perché ritenuto "
            "vicino al clan Cerfeda; alla confisca contribuirono le dichiarazioni del pentito Filippo Cerfeda. L'area fu destinata "
            "a scuola comunale di motocross. Nel 2018 fu indicata come sede della nuova Cittadella della Giustizia, stimata "
            "317 milioni di euro a fronte di 70 disponibili: nel 2024 il progetto unitario risultava tramontato. "
            "Nota: l'abbinamento a questo bene è dedotto dall'uso motociclistico e dalla posizione, non da un dato catastale."
        ),
        "fonte_cronaca": "LeccePrima · Quotidiano di Puglia · Leccenews24",
    },
    "5": {
        "anbsc_id": "I-LE-104305",
        "catasto": "Foglio 108, p.lle 12-97-98-99-100",
        "consistenza": "Terreno agricolo, 33.797 m²",
        "volturato_comune": "NO",
        "stato_2022": "Polo ambientale/orto botanico e rifugio sanitario per cani in località Caracci-Repelle (Lotto decreto 07/02/2007 insieme a via Rupelle).",
    },
    "6": {
        "anbsc_id": "I-LE-180426 / I-LE-180493",
        "catasto": "Foglio 179, part. 326 (sub 1-2) e part. 325",
        "consistenza": "Abitazione allo stato rustico (172 m²) e terreno di 4.904 m² (San Ligorio)",
        "volturato_comune": "NO",
        "stato_2022": "Ubicato in località San Ligorio; registrato nella Relazione Patrimonio 2022 come assegnato ERP (Lotto decreto 01/12/2009).",
    },
    "7": {
        "anbsc_id": "I-LE-97749 / I-LE-97753",
        "catasto": "Foglio 238, p.lle 1107-1116",
        "consistenza": "Abitazione (210 m²) e terreno (86 m²)",
        "volturato_comune": "SÌ",
        "stato_2022": "Nella Relazione Patrimonio 2022 risulta oggetto di formale richiesta di utilizzo istituzionale da parte del Comando della Guardia di Finanza.",
    },
    "8": {
        "anbsc_id": "I-LE-11898",
        "catasto": "Foglio 227, part. 761, sub 45 (cat. A/3)",
        "consistenza": "Appartamento, 87 m² (stesso fabbricato del box Bene #9)",
        "volturato_comune": "NO",
        "stato_2022": "Assegnato ERP (edilizia residenziale pubblica per emergenza abitativa).",
    },
    "9": {
        "anbsc_id": "I-LE-91226",
        "catasto": "Foglio 227, part. 761, sub 81 (cat. C/6)",
        "consistenza": "Autorimessa / box, 17 m² (pertinenza nello stesso stabile del Bene #8)",
        "volturato_comune": "NO",
        "stato_2022": "Assegnato ERP / deposito comunale.",
    },
    "10": {
        "anbsc_id": "I-LE-77589",
        "catasto": "Foglio 196, part. 1214 (cat. A/2)",
        "consistenza": "Abitazione signorile/civile, 172 m²",
        "volturato_comune": "NO",
        "stato_2022": "Assegnata ERP per emergenza abitativa.",
    },
    "11": {
        "anbsc_id": "I-LE-11887",
        "catasto": "Foglio 46, part. 1866 (cat. A/3)",
        "consistenza": "Abitazione a Torre Chianca, 91 m²",
        "volturato_comune": "SÌ",
        "stato_2022": "Segnalato come INAGIBILE nella Relazione sul Patrimonio Immobiliare 2022 del Comune di Lecce (p. 12).",
        "inagibile_2022": True,
    },
    "12": {
        "anbsc_id": "I-LE-203149",
        "catasto": "Foglio 45, part. 377 (cat. A/7)",
        "consistenza": "Villino piano terra (108 m²) in lotto di 606 m²",
        "volturato_comune": "NO",
        "stato_2022": "Segnalato 'Immobile inagibile' nel dataset storico, risulta poi 'assegnato ERP' nella Relazione Patrimonio 2022 (p. 13).",
    },
    "13": {
        "anbsc_id": "I-LE-162304",
        "catasto": "Foglio 175, part. 440",
        "consistenza": "Villa in lotto di 1.280 m² (zona Borgo San Nicola)",
        "volturato_comune": "NO",
        "stato_2022": "Finanziata con oltre 232.000 € (PNRR 'Housing First' M5C2 1.3.1 / fondi comunali) come casa per l'autonomia e l'inclusione lavorativa di persone con disabilità (aprile 2026).",
        "provenienza_documentata": "Filippo Cerfeda (ex boss Sacra Corona Unita)",
        "contesto_penale": (
            "Villa appartenuta all'ex boss della Sacra Corona Unita Filippo Cerfeda (catturato ad Amsterdam nel marzo 2003 "
            "e poi collaboratore di giustizia; perseguito per associazione mafiosa ex art. 416-bis c.p., narcotraffico "
            "internazionale, omicidi, estorsioni, usura e contrabbando). Dopo aver subito un raid vandalico e un furto "
            "di materiali edili durante i lavori, è destinata a casa per l'autonomia delle persone con disabilità. Nel 2013 i giudici "
            "avevano proposto i terreni confiscati a Cerfeda vicino al carcere come sede della Cittadella della Giustizia."
        ),
        "fonte_cronaca": "Corriere Salentino (28/04/2026) · La Gazzetta del Mezzogiorno · Polizia di Stato · TRNews (02/10/2013)",
    },
    "14": {
        "anbsc_id": "I-LE-224309",
        "catasto": "Foglio 185, part. 213",
        "consistenza": "Terreno agricolo costiero, 750 m²",
        "volturato_comune": "NO",
        "stato_2022": "Integrato come area esterna attrezzata nel progetto PON Legalità 2014–2021 'Faro di Comunità'.",
        "provenienza_documentata": "Sacra Corona Unita (litorale San Cataldo)",
        "contesto_penale": (
            "Terreno costiero confiscato alla Sacra Corona Unita e accorpato al progetto PON Legalità "
            "2014-2020 'Faro di Comunità' insieme al compendio di via Recanati per la rigenerazione antimafia delle marine."
        ),
        "fonte_cronaca": "Comune di Lecce (Amministrazione Trasparente · PON Legalità)",
    },
    "15": {
        "anbsc_id": "I-LE-121316",
        "catasto": "Foglio 46, part. 1294 (cat. A/3)",
        "consistenza": "Villetta (124 m²) in lotto di 315 m² a Torre Chianca",
        "volturato_comune": "NO",
        "stato_2022": "Assegnata ERP a tre nuclei familiari in emergenza abitativa (determine nn. 129, 133 e 147).",
    },
    "16": {
        "anbsc_id": "I-LE-67606",
        "catasto": "Foglio 211, part. 6, sub 53 (cat. A/3)",
        "consistenza": "Appartamento 3° piano, 111 m²",
        "volturato_comune": "SÌ",
        "stato_2022": "Assegnata ERP per emergenza abitativa.",
    },
    "17": {
        "anbsc_id": "I-LE-250581",
        "catasto": "Foglio 196, part. 56, sub 2",
        "consistenza": "Abitazione, 75 m²",
        "volturato_comune": "NO",
        "stato_2022": "Assegnata ERP per scopi sociali.",
    },
    "18": {
        "anbsc_id": "I-LE-224294",
        "catasto": "Foglio 167, part. 331 (cat. A/4)",
        "consistenza": "Abitazione piano terra (118 m²) in lotto di 544 m²",
        "volturato_comune": "NO",
        "stato_2022": "Riqualificata con fondi PON Legalità 2014–2021 per il centro civico e sportivo 'Faro di Comunità' a San Cataldo.",
        "provenienza_documentata": "Sacra Corona Unita (con demolizione abusi edilizi)",
        "contesto_penale": (
            "Immobile costiero a San Cataldo confiscato alla Sacra Corona Unita: era composto da tre corpi "
            "di fabbrica, due dei quali costruiti abusivamente e demoliti dal Comune di Lecce nell'ambito "
            "del progetto PON Legalità 2014-2020 'Faro di Comunità'. Oggi ospita un centro giovanile e di sport acquatici; "
            "nel novembre 2026 i gestori si sono candidati a un bando da circa 400.000 euro, anche per un laboratorio "
            "che trasforma vecchie vele in borse e zaini."
        ),
        "fonte_cronaca": "Comune di Lecce · PON Legalità 2014-2020 · Corriere Salentino (07/11/2026)",
    },
    "19": {
        "anbsc_id": "I-LE-9837-S / I-LE-318768 / I-LE-318767",
        "catasto": "Foglio 126, p.lle 185 (cat. A/3), 44 e 74",
        "consistenza": "Abitazione piano terra (97 m²) e terreni pertinenziali (657 m² + 230 m²)",
        "volturato_comune": "NO",
        "stato_2022": "Acquisito al patrimonio comunale con decreto del 14/11/2017.",
    },
    "20": {
        "stato_2022": "Ubicato nella marina di Casalabate (frazione di Lecce all'epoca del decreto 10/10/2006, passata nel maggio 2012 ai comuni di Squinzano e Trepuzzi).",
    },
    "21": {
        "anbsc_id": "I-LE-224304",
        "catasto": "Foglio 259, part. 1107, sub 1 (cat. C/1)",
        "consistenza": "Locale commerciale piano strada, 46 m²",
        "volturato_comune": "NO",
        "stato_2022": "Locale commerciale (cat. C/1) nel patrimonio indisponibile comunale per usi sociali/istituzionali.",
    },
    "22": {
        "stato_2022": "Acquisito con decreto del 16/03/2010 (stesso lotto temporale dei beni #3 via Vecchia Surbo e #4 Località Caracci).",
    },
    "23": {
        "stato_2022": "Acquisito con decreto del 07/02/2007 nell'area rurale Caracci-Repelle (stesso lotto temporale del Bene #5).",
    },
    "24": {
        "stato_2022": "Acquisito con decreto prot. 47747 del 17/10/2017 (stesso lotto di confisca del Bene #25 in via Diaz 48, prot. 47757).",
    },
    "25": {
        "anbsc_id": "I-LE-317963",
        "catasto": "Foglio 259, part. 2783, sub 2",
        "consistenza": "Abitazione, 52 m²",
        "volturato_comune": "NO",
        "stato_2022": "Segnalato come INAGIBILE nella Relazione sul Patrimonio Immobiliare 2022 del Comune di Lecce (p. 13; stesso lotto del 17/10/2017 di via Amba Alagi 54).",
        "inagibile_2022": True,
    },
}


# Posizioni approssimative che sostituiscono coordinate errate, per 'Numero' del CSV
APPROX_COORDS_BY_NUMERO = {
    # Il CSV colloca via Caprera nell'entroterra: centro di Torre Chianca (Wikidata Q2133254)
    "11": (40.4626389, 18.1994500, "Via Caprera non localizzata: il segnaposto indica il centro di Torre Chianca."),
    # Per il Comune il terreno e' a pochi metri dall'immobile di via Recanati (bene #18)
    "14": (40.3811800, 18.2893500, "Il segnaposto è accanto al bene #18: secondo il Comune il terreno è a pochi metri."),
}

# Reati e procedimenti collegati agli ex proprietari, con esito e fonte consultabile.
# "legame": "proprietario" = riguarda l'ex proprietario, non l'immobile; "immobile" = riguarda l'immobile stesso.
REATI_BY_NUMERO = {
    "1": [
        {
            "anno": 1991, "data": "28 febbraio 1991", "legame": "proprietario",
            "titolo": "Il clan Vincenti e il Comune di Surbo",
            "testo": "Il Tribunale di Lecce applica ad Angelo Vincenti la sorveglianza speciale antimafia, descrivendo il controllo del clan sulle scelte politiche e amministrative di Surbo.",
            "esito": "Consiglio comunale di Surbo sciolto per mafia nel 1991; di nuovo nel 2018.",
            "fonte": "Gazzetta Ufficiale, 2 ottobre 1991",
            "url": "https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.progressivo=0&art.idArticolo=1&art.versione=1&art.codiceRedazionale=091A4360&art.dataPubblicazioneGazzetta=1991-10-02&art.idGruppo=0&art.idSottoArticolo1=10&art.idSottoArticolo=1&art.flagTipoArticolo=1",
        },
        {
            "anno": 1992, "data": "5–6 gennaio 1992 (le fonti divergono)", "legame": "proprietario",
            "titolo": "Bomba sulla ferrovia al passaggio del Lecce–Zurigo",
            "testo": "Un ordigno esplode sulla linea presso Surbo poco dopo il passaggio del treno. Vincenti viene arrestato come mandante nel gennaio 1993.",
            "esito": "Condannato a 22 anni per due attentati dinamitardi, tra cui questo; morto in carcere nel 2004.",
            "fonte": "Gazzetta Ufficiale n. 126, 1 giugno 2018",
            "url": "https://www.gazzettaufficiale.it/eli/gu/2018/06/01/126/sg/pdf",
        },
        {
            "anno": 1992, "data": "gennaio 1992 – oggi", "legame": "proprietario",
            "titolo": "La rivendicazione della Falange Armata",
            "testo": "L'attentato fu rivendicato dalla sigla Falange Armata. Un esposto del 2023 chiede alla Procura di Milano di chiarirne il movente.",
            "esito": "Indagine milanese sulla Falange Armata contro ignoti; la pista di Surbo è solo una richiesta dell'esposto.",
            "fonte": "Corriere della Calabria, 27 novembre 2026",
            "url": "https://www.corrieredellacalabria.it/2026/11/27/falange-armata-delitto-coniugi-aversa-lamezia-compagno-carcere-riina/",
        },
    ],
    "4": [
        {
            "anno": 2005, "data": "11 febbraio 2005", "legame": "proprietario",
            "titolo": "Estorsioni sul servizio di rimozione auto",
            "testo": "La Guardia di Finanza sequestra due aziende ritenute riconducibili a Matarrelli tramite prestanome. Era già stato rinviato a giudizio per presunte estorsioni alla società che gestiva servizi per il Comune, legate alla rimozione forzata dei veicoli.",
            "esito": "Esito di questo processo non reperito. La condanna per concorso esterno riportata da LeccePrima è un fatto distinto.",
            "fonte": "Adnkronos, 11 febbraio 2005",
            "url": "http://www1.adnkronos.com/Archivio/AdnAgenzia/2005/02/11/Cronaca/CRIMINALITA-LECCE-GDF-SEQUESTRA-DUE-DITTE-INTESTATE-A-PRESUNTI-PRESTANOME_144120.php",
        },
    ],
    "13": [
        {
            "anno": 2001, "data": "24 agosto 2001", "legame": "proprietario",
            "titolo": "Duplice omicidio di due ventenni a Surbo",
            "testo": "Due giovani vengono uccisi in auto a colpi di kalashnikov e mitra. Uno era il bersaglio per una parentela con un rivale; l'altro, incensurato, era solo un suo amico.",
            "esito": "Cerfeda, indicato tra i mandanti, condannato in sede civile nel 2015 a risarcire 460.000 € ai genitori di una vittima.",
            "fonte": "Corriere Salentino, settembre 2015",
            "url": "https://www.corrieresalentino.it/2015/09/delitto-di-mafia-nuova-condanna-per-filippo-cerfeda-storico-capo-della-scu-leccese/",
        },
        {
            "anno": 2002, "data": "febbraio 2002", "legame": "proprietario",
            "titolo": "Omicidio di due narcotrafficanti presso Utrecht",
            "testo": "Due trafficanti brasiliani vengono uccisi in Olanda durante una falsa compravendita di 20 kg di cocaina organizzata da Cerfeda.",
            "esito": "Cerfeda condannato come mandante a 5 anni (novembre 2015, primo grado, con riconoscimento della collaborazione). Esito dell'appello non verificato.",
            "fonte": "Corriere Salentino, febbraio 2016",
            "url": "https://www.corrieresalentino.it/2016/02/omicidi-in-olanda-per-il-gup-esecuzioni-compiute-da-unorganizzazione-senza-scrupoli/",
        },
        {
            "anno": 2003, "data": "marzo 2003", "legame": "proprietario",
            "titolo": "Cattura ad Amsterdam",
            "testo": "Latitante dal 2001, Cerfeda viene arrestato con l'accusa di associazione mafiosa, traffico di droga e omicidi.",
            "esito": "Estradato in Italia.",
            "fonte": "Polizia di Stato",
            "url": "https://www.poliziadistato.it/articolo/mafia--latitante-scu-arrestato-ad-amsterdam",
        },
        {
            "anno": 2003, "data": "agosto 2003", "legame": "proprietario",
            "titolo": "Il boss collabora e confessa 15 omicidi",
            "testo": "Cerfeda diventa collaboratore di giustizia e consegna agli inquirenti un diario scritto di suo pugno.",
            "esito": "Oltre cento arresti nel Leccese, secondo la Commissione parlamentare antimafia.",
            "fonte": "Quotidiano di Puglia",
            "url": "https://www.quotidianodipuglia.it/lecce/lecce_tar_lazio_riammette_protezione_pentito_filippo_cerfeda_ministero_interno_aveva_negato-6714905.html",
        },
    ],
    "18": [
        {
            "anno": None, "data": "Prima della confisca", "legame": "immobile",
            "titolo": "Probabile deposito di sigarette di contrabbando e droga",
            "testo": "Secondo LeccePrima l'edificio era con molta probabilità usato dal clan per nascondere sigarette di contrabbando e droga.",
            "esito": "Ricostruzione giornalistica; nessuna sentenza reperita. L'articolo indica il civico 6, il dataset il 35.",
            "fonte": "LeccePrima, novembre 2020",
            "url": "https://www.lecceprima.it/attualita/definitivo-progetto-faro-comunita-bene-confiscato-san-cataldo-lecce.html",
        },
    ],
}


def normalize_riconoscimento(raw_ric):
    s = re.sub(r"\s+", " ", (clean_prop(raw_ric) or "")).upper()
    s = s.replace("ATTVITA'", "ATTIVITA'").replace("ATTTIVITA'", "ATTIVITA'")
    if s == "BOTTEGA ARTIGIANA STORICA PATRIMONIO PUGLIA":
        s = "BOTTEGA ARTIGIANA STORICA PATRIMONIO DI PUGLIA"

    if "PATRIMONIO DI PUGLIA" in s:
        tier = "70+"
        if "BOTTEGA" in s:
            plaque_lines = ["BOTTEGA STORICA", "PATRIMONIO DI PUGLIA"]
        elif "LOCALE" in s:
            plaque_lines = ["LOCALE STORICO", "PATRIMONIO DI PUGLIA"]
        else:
            plaque_lines = ["NEGOZIO STORICO", "PATRIMONIO DI PUGLIA"]
    elif s in (
        "NEGOZIO STORICO",
        "LOCALE STORICO",
        "BOTTEGA ARTIGIANA STORICA E DI TRADIZIONE",
    ):
        tier = "40+"
        if "BOTTEGA" in s:
            plaque_lines = ["BOTTEGHE", "ARTIGIANE STORICHE"]
        elif "LOCALE" in s:
            plaque_lines = ["LOCALI", "STORICI"]
        else:
            plaque_lines = ["NEGOZI", "STORICI"]
    else:
        tier = "30+"
        if "ARTIGIANA" in s:
            plaque_lines = ["ATTIVITA' ARTIGIANE", "STORICHE"]
        else:
            plaque_lines = ["ATTIVITA'", "STORICHE"]

    return s, tier, plaque_lines


def normalize_settore(raw_set):
    s = clean_prop(raw_set)
    if not s:
        return None
    if s.lower() == "somministrazione/ristorazione":
        return "Somministrazione/Ristorazione"
    return s


def process_confiscati(cache):
    features = []
    unresolved = []
    with open(CONFISCATI_CSV, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for idx, row in enumerate(reader, start=1):
            lat = clean_coord(row.get("Lat."), (40.25, 40.55))
            lon = clean_coord(row.get("Lon."), (18.00, 18.36))

            indirizzo = clean_prop(row.get("indirizzo")) or ""
            civico = clean_prop(row.get("civico"))
            civico_alfa = clean_prop(row.get("Civico_Alfanumerico"))
            tipologia = clean_prop(row.get("Tipologia_bene")) or ""

            full_addr = indirizzo
            if civico:
                full_addr += f" {civico}"
            if civico_alfa:
                full_addr += f"/{civico_alfa}"

            locality_hint = "Lecce"
            low_tip = tipologia.lower()
            if "torre rinalda" in low_tip:
                locality_hint = "Torre Rinalda, Lecce"
            elif "torre chianca" in low_tip:
                locality_hint = "Torre Chianca, Lecce"
            elif "san cataldo" in low_tip:
                locality_hint = "San Cataldo, Lecce"

            coord_source = "csv_cleaned"
            if lat is None or lon is None:
                search_addr = full_addr
                low_addr = full_addr.lower()
                if "masseria cuti" in low_addr:
                    search_addr = "Strada Vicinale Ghermi"
                elif "vecchia surbo" in low_addr:
                    search_addr = "Via Vecchia Surbo"
                elif "località caracci" in low_addr or "rupelle" in low_addr:
                    lat, lon, coord_source = 40.4161873, 18.1668119, "osm (Via della Masseria Caracci / Repelle, Lecce)"
                elif "località cucchiari" in low_addr:
                    lat, lon, coord_source = 40.3802507, 18.2819547, "osm (Masseria Cucchiarari, Lecce)"
                elif "ambalagi" in low_addr:
                    search_addr = "Via Amba Alagi 54"

                if lat is None or lon is None:
                    lat, lon, coord_source = geocode_address(search_addr, locality_hint=locality_hint, cache=cache)

            if lat is None or lon is None:
                unresolved.append((idx, tipologia, full_addr))
                continue

            data_decreto_clean, anno_decreto = parse_it_date_and_year(row.get("Data_Decreto"))
            finalita_clean = clean_prop(row.get("Finalità_Decreto"))
            if finalita_clean:
                finalita_clean = finalita_clean.replace("Finalitò", "Finalità")
            utilizzo_clean = clean_prop(row.get("Utilizzo"))
            cat_finalita, cat_bene = classify_confiscato(tipologia, finalita_clean, utilizzo_clean)

            numero_clean = clean_prop(row.get("Numero"))
            extra = CATASTO_AND_JUDICIAL_BY_NUMERO.get(numero_clean or "", {})
            nota_posizione = None
            if numero_clean in APPROX_COORDS_BY_NUMERO:
                lat, lon, nota_posizione = APPROX_COORDS_BY_NUMERO[numero_clean]
                coord_source = "approximate"

            props = {
                "id": f"confiscato-{idx}",
                "numero": numero_clean,
                "anbsc_id": extra.get("anbsc_id"),
                "tipologia_bene": tipologia,
                "categoria_bene": cat_bene,
                "categoria_finalita": cat_finalita,
                "indirizzo": full_addr,
                "comune": "Lecce",
                "catasto": extra.get("catasto"),
                "consistenza": extra.get("consistenza"),
                "volturato_comune": extra.get("volturato_comune"),
                "stato_2022": extra.get("stato_2022"),
                "provenienza_documentata": extra.get("provenienza_documentata"),
                "contesto_penale": extra.get("contesto_penale"),
                "fonte_cronaca": extra.get("fonte_cronaca"),
                "caso_documentato": bool(extra.get("contesto_penale")),
                "reati": REATI_BY_NUMERO.get(numero_clean or "", []),
                "protocollo_decreto": clean_prop(row.get("Protocollo_Decreto")),
                "data_decreto": data_decreto_clean,
                "anno_decreto": anno_decreto,
                "finalita_decreto": finalita_clean,
                "assegnatario": clean_prop(row.get("Ente/associazione/soggetto assegnatario")),
                "utilizzo": utilizzo_clean,
                "provvedimento_assegnazione": clean_prop(row.get("Provvedimento_di_assegnazione ")),
                "data_documento": clean_prop(row.get("Data_Documento")),
                "numero_protocollo": clean_prop(row.get("Numero_Protocollo")),
                "note": clean_prop(row.get("note")),
                "inagibile": bool(
                    (clean_prop(row.get("note")) and "inagibil" in clean_prop(row.get("note")).lower())
                    or extra.get("inagibile_2022")
                ),
                "coordinate_source": {"csv_cleaned": "csv", "approximate": "approximate"}.get(coord_source, "geocoded"),
                "nota_posizione": nota_posizione,
            }
            features.append(
                {
                    "type": "Feature",
                    "geometry": {"type": "Point", "coordinates": [lon, lat]},
                    "properties": props,
                }
            )
    return {"type": "FeatureCollection", "features": features}, unresolved


def process_storiche(cache):
    with open(ATTIVITA_INFO_PATH, "r", encoding="utf-8") as f:
        attivita_info = json.load(f)
    features = []
    unresolved = []
    with open(STORICHE_CSV, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        lecce_idx = 0
        for row in reader:
            comune = (row.get("Comune") or "").strip()
            if comune.lower() != "lecce":
                continue
            lecce_idx += 1
            raw_id = clean_prop(row.get("ID "))
            ragione_sociale = clean_prop(row.get("Ragione Sociale"))
            insegna = clean_prop(row.get("Insegna"))
            if insegna and insegna.startswith('"') and insegna.endswith('"') and insegna.count('"') == 2:
                insegna = insegna[1:-1].strip()
            indirizzo = clean_prop(row.get("Indirizzo")) or ""

            locality_hint = "Lecce"
            if insegna and "LIDO YORK" in insegna.upper():
                locality_hint = "San Cataldo, Lecce"

            lat, lon, coord_source = geocode_address(indirizzo, locality_hint=locality_hint, cache=cache)
            if lat is None or lon is None:
                unresolved.append((lecce_idx, insegna or ragione_sociale, indirizzo))
                continue

            anno_raw = clean_prop(row.get("Anno inizio Attività "))
            anno_int = int(anno_raw) if anno_raw and anno_raw.isdigit() else anno_raw
            ric_norm, fascia_ric, plaque_lines = normalize_riconoscimento(
                row.get("Riconoscimento attribuito")
            )

            props = {
                "id": raw_id or f"storica-{lecce_idx}",
                "ragione_sociale": ragione_sociale,
                "insegna": insegna or ragione_sociale,
                "provincia": clean_prop(row.get("PROV")),
                "comune": "Lecce",
                "cap": clean_prop(row.get("CAP")),
                "indirizzo": indirizzo,
                "settore": normalize_settore(row.get("Settore")),
                "ateco": clean_prop(row.get("ATECO prevalente")),
                "attivita": clean_prop(row.get("ATTIVITA'")),
                "anno_inizio": anno_int,
                "riconoscimento": ric_norm,
                "fascia_riconoscimento": fascia_ric,
                "targa_righe": plaque_lines,
                "atto_dirigenziale": clean_prop(row.get("Atto dirigenziale")),
                # Solo la via, non il numero civico: posizione approssimativa sulla mappa
                "coordinate_source": "approximate" if "StreetName" in coord_source else "geocoded",
                **attivita_info.get(raw_id, {}),
            }
            features.append(
                {
                    "type": "Feature",
                    "geometry": {"type": "Point", "coordinates": [lon, lat]},
                    "properties": props,
                }
            )
    return {"type": "FeatureCollection", "features": features}, unresolved


def main():
    os.makedirs(DATA_DIR, exist_ok=True)
    cache = load_cache()

    confiscati_fc, unr_conf = process_confiscati(cache)
    with open(CONFISCATI_GEOJSON, "w", encoding="utf-8") as f:
        json.dump(confiscati_fc, f, ensure_ascii=False, indent=2)

    storiche_fc, unr_stor = process_storiche(cache)
    with open(STORICHE_GEOJSON, "w", encoding="utf-8") as f:
        json.dump(storiche_fc, f, ensure_ascii=False, indent=2)

    print(f"Confiscati features: {len(confiscati_fc['features'])} (unresolved: {len(unr_conf)})")
    print(f"Storiche features:   {len(storiche_fc['features'])} (unresolved: {len(unr_stor)})")


if __name__ == "__main__":
    main()
