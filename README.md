# Patrika

A notebook-inspired personal publishing theme built with Astro.

Patrika is explicitly **not a blog theme**. The design draws inspiration from commonplace books, field notebooks, literary journals, printed magazines, index cards, and marginalia. The overarching goal is to create a calm, distraction-free reading experience where typography and whitespace take precedence over decoration, metrics, and application chrome.

---

## Table of Contents

1. [Project Introduction](#1-project-introduction)
2. [Design Philosophy & Key Characteristics](#2-design-philosophy--key-characteristics)
3. [Feature Overview](#3-feature-overview)
4. [Technology Stack](#4-technology-stack)
5. [Installation & Setup](#5-installation--setup)
6. [Development Commands](#6-development-commands)
7. [Configuration Architecture](#7-configuration-architecture)
8. [Content Authoring](#8-content-authoring)
9. [Posts, Notes & Pages](#9-posts-notes--pages)
10. [Taxonomies & Browse](#10-taxonomies--browse)
11. [Markdown & Obsidian Syntax](#11-markdown--obsidian-syntax)
12. [Search, Backlinks & Related Content](#12-search-backlinks--related-content)
13. [Styling & Customisation](#13-styling--customisation)
14. [Build & Deployment](#14-build--deployment)
15. [Release History & Migration](#15-release-history--migration)

---

## 1. Project Introduction

Patrika is designed for writers, researchers, and observers who value long-term reflection, quiet aesthetics, and deliberate reading. Rather than forcing all writing into reverse-chronological blog posts, Patrika distinguishes between long-form essays, interconnected working notes, and enduring standalone pages.

Its markdown pipeline supports Obsidian-flavored conventions natively, enabling authors to write directly in an Obsidian vault or markdown editor and publish without translation layers or brittle frontmatter hacks.

---

## 2. Design Philosophy & Key Characteristics

- **Content First**: Components exist solely to frame and present writing. Elements that compete with prose—such as floating share widgets, view counters, newsletter popups, and intrusive badges—are intentionally omitted.
- **Typography is Layout**: Visual hierarchy stems from editorial proportions, vertical rhythm, and three deliberate typefaces: Literata for serif prose, DM Mono for tabular metadata, and Patrick Hand for handwritten marginalia.
- **Quiet Interfaces**: Whitespace is an active design element. Structural division relies on subtle borders and natural margins rather than heavy card shadows or saturated accent colors.
- **Zero Client-Side JavaScript for Layout**: Interactive collection tabs and taxonomy filters rely on native CSS (`peer-checked` radio inputs). Client scripts are strictly limited to search dialogs and media lightboxes.
- **Editorial Notebook Marks**: Reusable pencil and marker treatments simulate physical reading and editing marks: hand-drawn circles (`:circle[text]`), underlines (`++underlines++`), strikethroughs (`~~strikethrough~~`), highlighter strokes (`.marker`), and hand-pressed rubber stamps.

---

## 3. Feature Overview

- **Dual Content Collections**: Dedicated collection schemas for long-form essays (`posts`) and provisional notebook notes (`notes`).
- **Obsidian-Flavored Markdown**: Built with [Sätteri](https://www.npmjs.com/package/satteri) for native AST transformation of wikilinks, image embeds, comments, highlights, underlines, and container directives.
- **Circular Rubber Stamp**: Reusable, hand-pressed stamp impression on note cards and note reader views with deterministic physical variations (rotation, translation, ink opacity, micro-blur, and procedural ink absorption) keyed to entry slugs.
- **Cross-Content Backlinks**: Bidirectional link mapping computed at build time from wikilinks and markdown links across both essays and notes.
- **Deterministic Related Content**: Multi-factor scoring (+2 shared tags, +2 shared metadata pairs, +1 matching category) that surfaces companion writing without third-party services.
- **Generic Browse Taxonomy (`/browse`)**: Fully decoupled taxonomy system driven by declarative rules in `config.yaml` supporting arbitrary frontmatter `meta` keys, categories, or tags.
- **Client-Side Search**: Build-time static indexing via [Pagefind](https://pagefind.app) with native custom element UI dialogs pre-cached for instant local development.
- **Automated Open Graph Images**: Dynamic build-time generation of 1200×630 PNG preview images for every route via Satori and Resvg.
- **Inline Photo Galleries**: Consecutive markdown image paragraphs automatically cluster into responsive photo grids paired with a lightweight lightbox (GLightbox).
- **Syndication**: Clean RSS 2.0 feed (`/rss.xml`) and automated XML sitemaps.

---

## 4. Technology Stack

- **Framework**: [Astro v7](https://astro.build) (Static Site Generation / SSG mode)
- **Markdown Pipeline**: [Sätteri](https://www.npmjs.com/package/satteri) (`@astrojs/markdown-satteri` v0.4+)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com) with `@tailwindcss/vite` and `@tailwindcss/typography`
- **Typography**: Literata, DM Mono, and Patrick Hand via `@fontsource/*`
- **Search**: [Pagefind](https://pagefind.app) v1.5+
- **Media Lightbox**: [GLightbox](https://biati-digital.github.io/glightbox/) v3.3+
- **OG Card Rendering**: [Satori](https://github.com/vercel/satori) and [@resvg/resvg-js](https://github.com/yisibl/resvg-js)
- **Package Manager**: `pnpm` (Node.js `>=22.12.0`, `>=22.23.4` recommended)

---

## 5. Installation & Setup

### Prerequisites

- **Node.js**: Version `22.12.0` or higher (`>=22.23.4` recommended for Astro v7.4+ SSG compatibility).
- **pnpm**: Version 9 or 10.

```bash
# Clone the repository
git clone https://github.com/thelocalhoststudio/patrika.git
cd patrika

# Install dependencies
pnpm install

# Start the local development server
pnpm dev
```

The site will be available at `http://localhost:4321`.

---

## 6. Development Commands

| Command | Action | Description |
| :--- | :--- | :--- |
| `pnpm dev` | Start development server | Runs `astro dev --host --background` at `localhost:4321`. |
| `pnpm build` | Production build | Compiles static site to `dist/`, indexes search with Pagefind, and syncs index to `public/pagefind/`. |
| `pnpm preview` | Preview production build | Starts local web server serving the compiled `dist/` directory. |
| `pnpm check:contrast` | Verify token contrast | Validates WCAG AA contrast compliance across light and dark mode color tokens. |
| `pnpm format` | Format source code | Formats markdown, styles, and code with Prettier. |
| `pnpm astro [cmd]` | Run Astro CLI | Executes Astro CLI utilities, such as `pnpm astro check`. |

---

## 7. Configuration Architecture

Patrika cleanly separates configuration into two distinct layers based on ownership:

```
src/
├── content/siteConfig/config.yaml   # Layer 1: Author Configuration (Personal content & branding)
└── template.config.ts               # Layer 2: Template Configuration (Developer mechanics & features)
```

### Layer 1: Author Config (`src/content/siteConfig/config.yaml`)

Managed by the publication author. Controls identity, branding, navigation, and discovery indexes:

```yaml
- id: config
  title: Patrika
  description: A field notebook, kept in the open

  author:
    name: The Localhost Studio
    bio: A short line about who you are and what you write about.
    url: https://amitkul.in

  showLogo: false

  navigation:
    - title: Articles
      url: /posts
    - title: Notes
      url: /notes
    - title: Archive
      url: /archive
    - title: Browse
      url: /browse
    - title: About
      url: /about

  footerLinks:
    - title: Now
      url: /now
    - title: Colophon
      url: /colophon
    - title: RSS
      url: /rss.xml

  heroText: Notes, observations, and the occasional long read.
  tagline: attention · craft · slowness

  postsPerPage: 8
  recentPosts: 4

  browse:
    years: true
    indexes:
      - key: place
        title: Places
        slug: places
      - key: trip
        title: Trips
        slug: trips
```

*Resolution*: Retrieved via `await getConfig()` from `@/config/getConfig`. Scalar fields fall back to `src/config/defaults.ts`, while arrays (e.g. navigation) are explicitly replaced.

### Layer 2: Template Config (`src/template.config.ts`)

Managed by the theme developer. Controls canonical site URLs, SEO defaults, feature flags, and UI text:

```typescript
import type { TemplateConfig } from '@/types/config';

export const templateConfig: TemplateConfig = {
  site: {
    url: 'https://patrika.pages.dev', // Canonical production domain
    locale: 'en',
  },
  seo: {
    titleTemplate: (pageTitle, siteTitle) =>
      pageTitle ? `${pageTitle} · ${siteTitle ?? 'Patrika'}` : siteTitle ?? 'Patrika',
    defaultOgImage: '/og/home.png',
    jsonLd: { enabled: true },
  },
  features: {
    darkMode: false,
    search: true,
    lightbox: true,
  },
  annotations: {
    enabled: true,
    font: 'Patrick Hand',
    fallbackFont: 'serif',
    marginFloat: true,
    labels: { aside: 'aside', annotation: 'annotation' },
  },
  ui: {
    searchPlaceholder: 'Search',
    emptyMessage: 'Nothing here yet.',
    navigation: {
      backToEssays: '← Essays',
      backToNotes: '← Notes',
      backToBrowse: '← Browse',
      backToYears: '← Years',
    },
  },
};
```

*Resolution*: Imported directly as a static constant (`import { templateConfig } from '@/template.config'`).

---

## 8. Content Authoring

All content is authored in Markdown or MDX within `src/content/`:

```
src/content/
├── posts/             # Long-form essays and articles
│   └── attachments/   # Local images and figures referenced by posts
├── notes/             # Short, interconnected notebook notes
└── pages/             # Standalone root pages (about.md, colophon.md, now.md)
```

### Visibility Rules
- **Development (`import.meta.env.DEV`)**: All drafts (`draft: true`) and future-dated posts/notes are visible.
- **Production (`pnpm build`)**: Drafts and entries with `published > Date.now()` are strictly filtered out of routes, archives, feeds, and search indexes.

---

## 9. Posts, Notes & Pages

### Essays (`src/content/posts/`)
Long-form writing intended for immersive reading. Essays support reading time, table of contents (when >= 3 headings), series navigation, and desktop marginalia floats.

```yaml
---
title: "A Short Defense of Marginalia"
description: "Why reading with a pencil changes how books work."
published: 2026-03-15
category: "Reading"
tags: ["books", "marginalia", "attention"]
featured: true
draft: false
meta:
  place: "Oxford"
---
```

### Notes (`src/content/notes/`)
Brief, provisional thoughts, reading excerpts, and field observations. Notes feature a circular rubber stamp with category and date, an optional handwritten context note, and cross-content backlinks.

```yaml
---
title: "The Habit of Underlining"
published: 2026-04-02
category: "Practices"
tags: ["reading", "tools"]
note: "Underlining is less about remembering than about marking where you paused."
meta:
  place: "Edinburgh"
---
```

### Pages (`src/content/pages/`)
Standalone root pages served at `/[slug]` (e.g. `/about`, `/colophon`, `/now`).

```yaml
---
title: "Colophon"
updated: 2026-04-10
---
```

---

## 10. Taxonomies & Browse

Patrika provides a completely generic taxonomy index at `/browse` driven by declarative configuration in `src/content/siteConfig/config.yaml`:

```yaml
browse:
  years: true
  indexes:
    - key: place      # Matches frontmatter: meta.place (or top-level place)
      title: Places
      slug: places    # Routes generated: /browse/places and /browse/places/[value]
    - key: tags       # Top-level tags array
      title: Tags
      slug: tags
```

- When an author defines an index, Patrika extracts unique values across both posts and notes.
- Automatic routing:
  - `/browse`: Top-level directory of all configured dimensions and years.
  - `/browse/[slug]`: Alphabetical list of terms for a dimension (e.g., `/browse/places`).
  - `/browse/[slug]/[value]`: Filtered archive of all posts and notes matching the term.
  - `/browse/years/[year]`: Automatic chronological index of writing for a given year.

---

## 11. Markdown & Obsidian Syntax

Patrika's markdown pipeline is powered by [Sätteri](https://www.npmjs.com/package/satteri), compiling Obsidian syntax directly into semantic AST structures:

### Wikilinks
Connect notes seamlessly with standard Obsidian wikilinks:
```markdown
Read more about [[The Habit of Underlining]] or check the section [[A Short Defense of Marginalia#The Living Margin|the living margin]].
```

### Pencil & Editorial Marks
- **Hand-Drawn Circle**: `:circle[word or phrase]` renders an organic pencil loop around the text.
- **Organic Underline**: `++underlined text++` renders a pencil underline stroke.
- **Highlighter**: `==highlighted text==` renders a semitransparent yellow marker highlight.
- **Marker Stroke**: Add class `.marker` to any element for an organic marker backdrop. Interactive links can use `.marker-hover` or `.marker-hover-flow`.
- **Pencil Strikethrough**: Standard `~~struck text~~` creates an organic graphite pencil strike through text.
- **Pencil Divider**: `:::pencil-divider` renders a centered, hand-drawn horizontal rule.

### Marginalia & Margin Notes
Use container directives for commentary that floats into the right margin on desktop (`>= 1024px`) and flows inline on mobile:

```markdown
:::aside
An editorial side thought that aligns with the neighboring paragraph.
:::

:::annotation
A handwritten personal note in Patrick Hand and pencil blue.
:::
```

### Footnotes as Margin Notes
Standard markdown footnotes (`[^1]`) automatically render as numbered margin notes in the desktop gutter:
```markdown
Field notebooks have served writers for centuries.[^fn-1]

[^fn-1]: From commonplace books to pocket journals.
```

### Image Galleries & Lightbox
Consecutive markdown image paragraphs automatically cluster into responsive photo grids:
```markdown
![Morning mist in the valley](./attachments/mist.jpg)
![Stone path leading to the ridge](./attachments/path.jpg)

*Photographs from the morning ascent.*
```
Clicking any gallery image opens GLightbox for full-resolution viewing.

---

## 12. Search, Backlinks & Related Content

### Static Search via Pagefind
- Built with Pagefind v1.5+ for fast, multilingual client-side search without server runtime costs.
- Press `Cmd + K` (or `Ctrl + K`) or click the search icon in the header to open the dialog.
- Articles index editorial prose while explicitly ignoring margin note references and navigation chrome.
- Pre-indexed bundle cached in `public/pagefind/` for immediate local development.

### Bidirectional Backlinks
`buildBacklinkMap()` parses wikilinks and markdown links across all posts and notes, rendering a "Backlinks" list on note pages displaying all companion pieces that reference the current note.

### Deterministic Related Content
`getRelatedEntries()` scores candidate companion writing across both collections:
- **+2 points** for each shared tag
- **+2 points** for each shared metadata pair (`meta`)
- **+1 point** for matching category
- Candidates must achieve a score of **>= 2** to qualify. Results are deterministically ordered by score, publication date, and ID.

---

## 13. Styling & Customisation

Patrika uses a consolidated, 3-file CSS architecture under `src/styles/`:

```
src/styles/
├── tokens.css       # Semantic tokens, pencil-blue primary, light-dark() pairs, @theme inline
├── global.css       # Tailwind v4 import, layout utilities, dot-grid canvas, focus rings
└── typography.css   # Markdown typography, footnotes, galleries, desktop marginalia floats
```

### Semantic Color System
Tokens use CSS `light-dark()` functions to seamlessly switch between light paper and dark slate:
- `--primary`: Restrained pencil blue (`#2a55a0` light / `#8fb0ea` dark).
- `--surface`: Paper-toned background (`#fbfaf7` light / `#15181d` dark).
- `--foreground`: High-contrast editorial text (`#1c1d20` light / `#eceae4` dark).
- `--border`: Muted structural dividing rules (`#e2ded4` light / `#2d3139` dark).
- `--dot-grid`: Subtle radial dot canvas on the page body.

### Design Tokens
Key layout dimensions can be modified in `src/styles/tokens.css`:
```css
:root {
  --wide-width: 72rem;     /* Maximum layout width */
  --content-width: 56rem;  /* Main reading column width */
  --margin-width: 14rem;   /* Desktop marginalia gutter width */
  --margin-gap: 2rem;      /* Gap between text and margin notes */
}
```

---

## 14. Build & Deployment

Patrika builds a 100% static output directory (`dist/`) suitable for deployment on any modern static hosting service:

```bash
# Build production site and search index
pnpm build
```

### Crucial Deployment Setting
Before deploying, set your canonical production domain in `src/template.config.ts`:

```typescript
export const templateConfig: TemplateConfig = {
  site: {
    url: 'https://your-domain.com', // Drives sitemap, canonical links, and OG cards
  },
  // ...
};
```

### Supported Hosting Providers
- **Cloudflare Pages**: Set build command `pnpm build` and output directory `dist`.
- **Vercel**: Framework preset "Astro", build command `pnpm build`, output directory `dist`.
- **Netlify**: Build command `pnpm build`, publish directory `dist`.
- **GitHub Pages**: Use the official Astro GitHub Actions deployment workflow.

---

## 15. Release History & Migration

For detailed release history, new features, and breaking change migration guides, see [CHANGELOG.md](CHANGELOG.md).

---

## License

MIT © [The Localhost Studio](https://amitkul.in)
