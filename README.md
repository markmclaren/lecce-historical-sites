# Lecce — Attività Storiche e di Tradizione

Interactive map of recognized historic and traditional businesses (*botteghe artigiane, negozi e locali storici*) in the Municipality of Lecce, built with **OpenFreeMap** vector tiles and **MapLibre GL JS**.

## Overview

Under **Legge Regionale Puglia n. 30/2021** (*"Promozione e valorizzazione delle attività storiche e di tradizione della Puglia"*), the Puglia Region recognizes long-standing retail shops, artisan workshops, and food/hospitality venues that preserve local heritage, historic furnishings, and traditional craftsmanship.

This project geocodes the Municipality of Lecce entries from the official regional open-data register into GeoJSON and displays them on a zero-build static web map.

### Features

- **OpenFreeMap + MapLibre GL JS**: Vector basemap with a live switcher between **Liberty**, **Positron**, and **Bright** styles.
- **Sector & Recognition Filtering**:
  - Filter by sector (*Artigianato*, *Commercio*, *Ristorazione*).
  - Filter by official **L.R. 30/2021 plaque tier**:
    - **30+ years** (*Attività Storica / Attività Artigiana Storica*)
    - **40+ years** (*Negozio, Bottega o Locale Storico e di Tradizione*)
    - **70+ years** (*Patrimonio di Puglia* — highlighted with a gold halo on the map)
- **Founding Year Filter & Sorting**: Dual-handle range slider and era presets (**1886–1993**), instant search, and alphabetical or chronological sorting.
- **Regional Signage Guide (`Targhe Storiche`)**: Interactive guide explaining how the embossed enameled Regione Puglia plaques work, complete with a real plaque photograph from Lecce and custom SVG plaque badges inside every business popup.

## Running Locally

Serve the repository root with any static HTTP server, for example using Python:

```bash
python -m http.server 8123
```

Then open `http://127.0.0.1:8123/` in your browser.

## Regenerating the GeoJSON Data

To rebuild `data/attivita_storiche.geojson` from the source CSV (using cached coordinates in `scripts/geocode_cache.json`):

```bash
python scripts/generate_geojson.py
```

## Data & Map Credits

- **Dataset**: [Elenco regionale delle attività storiche e di tradizione della Puglia (L.R. n. 30/2021)](https://dati.puglia.it/v2/dataset/elenco-regionale-delle-attivita-storiche-e-di-tradizione-della-puglia-l-r-n-30-2021-e-s-m-i) — Regione Puglia Open Data (`dati.puglia.it`).
- **Map Tiles & Rendering**: [OpenFreeMap](https://openfreemap.org/), [MapLibre GL JS](https://maplibre.org/maplibre-gl-js/docs/), and [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
