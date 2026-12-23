# Lecce — Attività Storiche e di Tradizione

Interactive map of recognized historic and traditional businesses (*botteghe artigiane, negozi e locali storici*) in the Municipality of Lecce, built with **OpenFreeMap** vector tiles and **MapLibre GL JS**.

## Overview

Under **Legge Regionale Puglia n. 30/2021** (*"Promozione e valorizzazione delle attività storiche e di tradizione della Puglia"*), the Puglia Region recognizes long-standing retail shops, artisan workshops, and food/hospitality venues that preserve local heritage, historic furnishings, and traditional craftsmanship.

This project geocodes the Municipality of Lecce entries from the official regional open-data register into GeoJSON and displays them on a zero-build static web map.

### Features

- **Map and list**: OpenFreeMap vector tiles with MapLibre GL JS (Liberty, Positron and Bright styles). The list and business details also work without WebGL.
- **Search and filters**: accent-insensitive search across names, streets, trades and histories, plus filters for sector, recognition level (30+, 40+, 70+ years) and founding year (**1886–1993**).
- **Business details**: history and its source, directions, phone, website and regional register data. Shown as a popup on desktop and a bottom panel on phones.
- **Plaque guide**: explains the plaque and the three recognition levels under L.R. 30/2021, with links to the official sources. The 30+/40+/70+ badges are this project's own symbols, not official artwork.
- **Italian and English** throughout, including the histories.

### Links

- `?id=2536-2023` opens a business (register ID, with `-` in place of `/`).
- `?settore=Commercio&fascia=70%2B&dal=1900&al=1950&q=...` applies filters.
- `?lang=en` selects English. `#targhe` opens the plaque guide.

## Running Locally

Serve the repository root with any static HTTP server, for example using Python:

```bash
python -m http.server 8123
```

Then open `http://127.0.0.1:8123/` in your browser.

## Regenerating the GeoJSON Data

To rebuild `data/attivita_storiche.geojson` from the source CSV (using cached coordinates in `scripts/geocode_cache.json`, and the contacts and histories in `scripts/attivita_info.json`):

```bash
python scripts/generate_geojson.py
```

## Data & Map Credits

- **Dataset**: [Elenco regionale delle attività storiche e di tradizione della Puglia (L.R. n. 30/2021)](https://dati.puglia.it/v2/dataset/elenco-regionale-delle-attivita-storiche-e-di-tradizione-della-puglia-l-r-n-30-2021-e-s-m-i) — Regione Puglia Open Data (`dati.puglia.it`).
- **Map Tiles & Rendering**: [OpenFreeMap](https://openfreemap.org/), [MapLibre GL JS](https://maplibre.org/maplibre-gl-js/docs/), and [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
