# InduSense AI

## Overview

**InduSense AI** transforms fragmented industrial product information into structured, validated, enriched, and trustworthy product data. From scattered manufacturer datasheets, supplier catalogs, and technical specifications, InduSense AI creates a single source of truth with transparent trust scoring.

**Tagline:** From scattered industrial data to trusted product intelligence.

## Problem

Industrial companies manage product information across many disconnected sources: manufacturer websites, product catalogs, technical datasheets, PDFs, Excel spreadsheets, and supplier documents. This creates inconsistent specifications, missing product attributes, duplicate information, conflicting values, and low confidence in product data.

## Solution

InduSense AI creates a trusted product intelligence layer that:

- Extracts product information from multiple sources
- Normalizes specifications into a consistent format
- Validates data across sources to detect conflicts
- Identifies missing critical attributes
- Ranks source reliability
- Calculates a transparent Product Trust Score
- Supports human verification of AI recommendations
- Produces catalog-ready product intelligence

## Key Features

- **AI Product Extraction** — Convert technical documents into structured product information
- **Data Normalization** — Standardize specifications across all sources
- **Cross-source Validation** — Compare values across multiple sources
- **Conflict Detection** — Identify and resolve conflicting specifications
- **Source Reliability** — Rank sources by trustworthiness (manufacturer > supplier > third-party)
- **Missing Information Detection** — Flag critical, recommended, and optional missing attributes
- **AI Enrichment** — Source-backed enrichment with clear provenance; never invents specifications
- **Product Trust Score** — Transparent scoring: 35% completeness + 30% source reliability + 20% consistency + 15% extraction confidence
- **Human Verification** — Accept or reject AI recommendations with persistent state
- **Product Catalog** — Browse and manage trusted industrial product information
- **Natural Language Search** — Query your catalog in plain English (e.g., "Find stainless steel hydraulic pumps above 250 bar")

## Architecture

```
Sources → Extraction → Normalization → Validation → Enrichment → Trust Score → Catalog → Search
```

The application uses a service abstraction (`analyzeProductSources()`) that can connect to a real AI API when configured, or fall back to a deterministic demo engine when no API key is present. The demo mode is the guaranteed fallback and works without any external dependencies.

## Tech Stack

- React 18
- Vite 5
- TypeScript
- Tailwind CSS 3
- Recharts (data visualization)
- Lucide React (icons)
- React Router (navigation)
- AI API abstraction layer (optional — demo mode works without it)

## Demo

The application includes a **Demo Mode** that works without any API key or backend service. Click **Analyze Demo Product** on the Analyze page to run the full pipeline on the HydroMax HP-300 hydraulic pump with 3 pre-loaded sources:

1. Manufacturer Datasheet (300 bar, 95% reliability)
2. Supplier Catalog (250 bar, 75% reliability)
3. Technical Specification (-20°C to 80°C, 85% reliability)

The demo detects the pressure conflict (300 bar vs 250 bar), recommends 300 bar at 91% confidence, shows missing attributes (Port Size), and calculates a Trust Score of 87/100.

## Installation

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Build

```bash
npm run build
```

The production build is output to the `dist/` directory.

## Deployment

### Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Vercel auto-detects Vite — no configuration needed.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

The project includes no Bolt-specific hosting dependencies and can be deployed to Vercel, Netlify, or any static hosting platform without modification.

### Other Platforms

The build output in `dist/` is static and can be served by any web server or CDN.

## Environment Variables

See `.env.example` for available environment variables. The application works fully in Demo Mode without any environment configuration.

```bash
cp .env.example .env
```

## License

MIT — Hackathon Prototype
