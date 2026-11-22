# Features Architecture

This document describes the architectural features that make Patrika distinct.

---

## 1. Dual Content Models

Patrika avoids treating all personal writing as uniform reverse-chronological "blog posts":

- **Essays (`posts`)**: In-depth, finished reflections designed for uninterrupted reading. They include estimated reading time, optional series navigation, and automated table of contents generation.
- **Notes (`notes`)**: Field observations, marginal thoughts, and reading excerpts. Notes feature an organic circular rubber stamp impression, optional handwritten context line, and backlinks.
- **Pages (`pages`)**: Enduring standalone pages served at root routes (`/about`, `/colophon`, `/now`).

---

## 2. Circular Rubber Stamp Engine

Located in `src/components/NoteStamp.astro` and `src/utils/stamp.ts`.

Simulates a physical rubber stamp pressed onto paper:
- **Concentric Circles**: Two concentric rings with micro-eccentricity.
- **Curved Category Text**: Category name curved along the upper circular arc using an SVG `<textPath>`.
- **Centered Date**: Publication date in tabular DM Mono centered inside the inner ring.
- **Controlled Physical Variations**:
  - Driven by a deterministic Mulberry32 PRNG keyed with an FNV-1a hash of the note's slug.
  - Subtly randomized rotation (-4.5° to +4.0°).
  - Positional shift (-3.5px to +3.5px X, -2.5px to +2.5px Y).
  - Ink opacity (0.72 to 0.88).
  - Procedural ink absorption and micro-blur via SVG `<feTurbulence>` and `<feDisplacementMap>`.
  - Color tinting: When a note specifies `color: fig` (or any palette color), the stamp inherits that accent color automatically via `currentColor`.

---

## 3. Generic Browse Taxonomy Engine (`/browse`)

Located in `src/utils/browse.ts`.

The browse engine is completely decoupled from content domain semantics:
- Authors define browsable dimensions in `src/content/siteConfig/config.yaml` under `browse.indexes` (e.g. `key: place`, `title: Places`, `slug: places`).
- Posts and notes attach arbitrary metadata under frontmatter `meta`:
  ```yaml
  meta:
    place: Osaka
    trip: Japan 2026
  ```
- Patrika inspects `entry.data.meta[key]` first, then falls back to top-level `entry.data[key]` (supporting top-level `category` or `tags` as browse indexes).
- Dynamically generated routes:
  - `/browse`: Top-level index displaying years and configured dimensions.
  - `/browse/[slug]`: All terms for a dimension (e.g. `/browse/places`).
  - `/browse/[slug]/[value]`: Filtered archive for matching entries (e.g. `/browse/places/osaka`).
  - `/browse/years` & `/browse/years/[year]`: Automatic chronological publication index.

---

## 4. Cross-Content Backlinks Engine

Located in `src/utils/content.ts` (`buildBacklinkMap()`).

- Build-time scanning of raw markdown bodies across both essays and notes.
- Extracts Obsidian `[[Target]]` wikilinks and standard `[text](/notes/slug)` markdown links.
- Strips fenced code blocks and inline code spans to eliminate false positives.
- Maps destination slugs to referencing entries and renders them under "Backlinks" on note pages.

---

## 5. Deterministic Related Content

Located in `src/utils/content.ts` (`getRelatedEntries()`).

Surfaces companion writing across both essays and notes without external services or embeddings:
- **Scoring**:
  - `+2 points` for each shared tag
  - `+2 points` for each shared `meta` key-value pair
  - `+1 point` for matching category
- **Threshold**: Entries must score **>= 2** to qualify (category alone does not qualify).
- **Deterministic ordering**: Score descending, publication date descending, ID ascending.

---

## 6. Client-Side Static Search (Pagefind)

- Build-time static indexing via Pagefind v1.5+.
- Triggered by `Cmd + K` (or `Ctrl + K`) or the search icon in the header.
- Articles index editorial content within `<aside data-pagefind-body>` with metadata attributes (`data-pagefind-meta`, `data-pagefind-sort`, `data-pagefind-filter`).
- Navigation chrome and margin annotations are ignored by search indexing to prevent noisy search matches.
- The pre-indexed bundle is cached in `public/pagefind/` for immediate local dev search without rebuilding.

---

## 7. Automated Open Graph Images (Satori + Resvg)

- Dynamic build-time endpoint at `src/pages/og/[...path].png.ts` with `prerender = true`.
- Generates 1200×630 PNG preview images for all routes (home, archives, essays, notes, taxonomy terms) at build time.
- Uses bundled Literata and DM Mono fonts with zero runtime browser overhead.
- `BaseLayout.astro` maps canonical `<meta property="og:image">` URLs for every page.

---

## 8. Zero Client-Side JavaScript for Layout

- Interactive tab filtering on `/archive` and `/browse` relies solely on native CSS (`peer-checked` radio inputs).
- Client scripts are strictly limited to the search dialog (Pagefind web component) and the image lightbox (GLightbox).
