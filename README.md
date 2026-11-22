# Patrika

A notebook-inspired personal publishing theme built with [Astro](https://astro.build).

Patrika is an editorial publishing theme for essays, notes, and personal knowledge. It combines an editorial reading experience with a flexible Markdown authoring workflow and a lightweight static publishing architecture.

The design draws inspiration from commonplace books, field notebooks, literary journals, index cards, and marginalia. The goal is a calm, distraction-free reading experience where typography and whitespace take precedence over application chrome and metrics.

[Live Demo](https://patrika.pages.dev) · [Documentation](docs/getting-started.md) · [Astro Themes Directory](https://astro.build/themes)

---

## Key Characteristics & Differentiators

- **Dual Content Collections**: Distinct, dedicated models for long-form essays (`posts`) and provisional notebook thoughts (`notes`), alongside root pages (`pages`).
- **Obsidian-Flavored Markdown**: Powered by [Sätteri](https://www.npmjs.com/package/satteri) (`@astrojs/markdown-satteri`) for AST-level transformations of wikilinks, image embeds, private comments, highlights, underlines, and container directives.
- **Handwritten Editorial Marks**: Organic pencil marks simulating physical manuscript editing: hand-drawn circles (`:circle[text]`), seamless wavy squiggles (`:squiggle[text]`), radiating starburst sparkles (`:sparkle[text]`), graphite strikethrough (`~~text~~`), and pencil dividers (`:::pencil-divider`).
- **Circular Rubber Stamp**: Natural hand-pressed stamp impression on note cards and note reader views with deterministic physical variations (micro-rotation, positional offset, ink pressure, micro-blur, and procedural ink absorption) keyed to entry slugs.
- **Shared Paper Presentation System**: Default quiet dot-grid paper canvas, with optional baseline-aligned ruled notebook paper (`paper: 'ruled'`) and red vertical margin rule.
- **Architectural 4-Rule Image Frames**: Hairline draftsman frames with intersecting corner rules and responsive mobile edge-to-edge bleed, paired with automatic photo gallery grouping and GLightbox zoom.
- **Zero Client-Side JavaScript for Layout**: Interactive collection filter tabs on archive and browse views rely on native CSS `peer-checked` radio inputs. Client JavaScript is strictly limited to search dialogs and media lightboxes.
- **Client-Side Search**: Instant, zero-config search powered by [Pagefind](https://pagefind.app), pre-indexed at build time and cached in `public/pagefind/` for local development.
- **Automated Open Graph Cards**: Static build-time generation of 1200×630 PNG preview images for all routes via Satori and Resvg with zero runtime browser overhead.

---

## Technology Stack

- **Framework**: [Astro v7](https://astro.build) (Static Site Generation / SSG mode)
- **Markdown Pipeline**: [Sätteri](https://www.npmjs.com/package/satteri) (`@astrojs/markdown-satteri` v0.4+)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com) (`@tailwindcss/vite` & `@tailwindcss/typography`)
- **Typography**: Literata (serif body), DM Mono (tabular metadata), Patrick Hand (handwritten annotations), and Caveat via `@fontsource/*`
- **Search**: [Pagefind](https://pagefind.app) v1.5+
- **Media Lightbox**: [GLightbox](https://biati-digital.github.io/glightbox/) v3.3+
- **OG Rendering**: [Satori](https://github.com/vercel/satori) and [@resvg/resvg-js](https://github.com/yisibl/resvg-js)
- **Package Manager**: `pnpm` (Node.js `>=22.12.0`, `>=22.23.4` recommended)

---

## Requirements & Prerequisites

- **Node.js**: Version `22.12.0` or higher (`node -v`).
- **pnpm**: Version 9 or 10 (`pnpm -v`).
- **Git**: Installed on your system.

---

## Quick Installation

### Method 1: Using the Astro CLI (Recommended)

```bash
# Using pnpm
pnpm create astro@latest -- --template thelocalhoststudio/patrika my-notebook

# Using npm
npm create astro@latest -- --template thelocalhoststudio/patrika my-notebook
```

### Method 2: Clone Repository

```bash
git clone https://github.com/thelocalhoststudio/patrika.git my-notebook
cd my-notebook
pnpm install
```

---

## Local Development

Start the development server:

```bash
pnpm dev
```

Visit `http://localhost:4321`. In development mode, drafts (`draft: true`) and future-dated entries are visible for author review.

### Available Scripts

| Command | Action | Description |
| :--- | :--- | :--- |
| `pnpm dev` | Start development server | Runs Astro dev server at `localhost:4321`. |
| `pnpm build` | Production build | Compiles static site to `dist/`, indexes search with Pagefind, and syncs `public/pagefind/`. |
| `pnpm preview` | Preview production build | Serves compiled `dist/` directory locally. |
| `pnpm check:contrast` | Verify token contrast | Validates WCAG AA contrast compliance across light and dark mode color tokens. |
| `pnpm astro [cmd]` | Run Astro CLI | Executes Astro CLI utilities (e.g. `pnpm astro check`). |

---

## Configuration Overview

Patrika cleanly separates configuration into two distinct layers based on ownership:

```
src/
├── content/siteConfig/config.yaml   # Layer 1: Author Configuration (Identity, branding, links)
└── template.config.ts               # Layer 2: Template Configuration (Canonical URL, SEO, features)
```

### Layer 1: Author Configuration (`src/content/siteConfig/config.yaml`)

Controls site identity, navigation, social links, and taxonomy dimensions:

```yaml
- id: config
  title: "Patrika"
  description: "A field notebook, kept in the open"

  author:
    name: "The Localhost Studio"
    bio: "A short line about who you are and what you write about."
    url: "https://amitkul.in"

  navigation:
    - title: "Articles"
      url: "/posts"
    - title: "Notes"
      url: "/notes"
    - title: "Archive"
      url: "/archive"
    - title: "Browse"
      url: "/browse"
    - title: "About"
      url: "/about"

  footerLinks:
    - title: "Now"
      url: "/now"
    - title: "Colophon"
      url: "/colophon"
    - title: "RSS"
      url: "/rss.xml"

  browse:
    years: true
    indexes:
      - key: "place"
        title: "Places"
        slug: "places"
      - key: "trip"
        title: "Trips"
        slug: "trips"
```

*See the [Configuration Guide](docs/configuration.md) for full options and merging rules.*

### Layer 2: Template Configuration (`src/template.config.ts`)

Controls technical infrastructure, canonical domain, SEO, and feature flags:

```typescript
import type { TemplateConfig } from '@/types/config';

export const templateConfig: TemplateConfig = {
  site: {
    url: 'https://patrika.pages.dev', // Set to your live production domain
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
  // ...
};
```

---

## Content Authoring Overview

All content is authored in Markdown or MDX under `src/content/`:

```
src/content/
├── posts/             # Long-form essays and articles (*.md, *.mdx)
│   └── attachments/   # Post images and figures
├── notes/             # Short notebook entries and excerpts (*.md, *.mdx)
└── pages/             # Standalone root pages (about.md, colophon.md, now.md)
```

### Writing an Essay (`src/content/posts/`)

```markdown
---
title: "A Short Defense of Marginalia"
description: "Why reading with a pencil changes how books work."
published: 2026-03-15
category: "Reading"
tags: ["books", "marginalia"]
featured: true
meta:
  place: "Oxford"
---

A book read without a pencil is an argument witnessed, not joined.

:::aside
Coleridge covered thousands of pages with marginal notes.
:::
```

### Writing a Note (`src/content/notes/`)

```markdown
---
title: "The Habit of Underlining"
published: 2026-04-02
category: "Practices"
color: "fig"
paper: "ruled"
tags: ["reading", "tools"]
note: "Underlining is less about remembering than marking where you paused."
meta:
  place: "Edinburgh"
---

I noticed today that I underline not what is most important, but what intersects with a question I carry.

Read more in [[A Short Defense of Marginalia]].
```

*See the [Content Authoring Guide](docs/content-authoring.md) for frontmatter schemas and visibility rules.*

---

## Markdown & Editorial Syntax Highlights

| Syntax | Rendered Result | Description |
| :--- | :--- | :--- |
| `[[Note Title]]` | `/notes/note-title` | Obsidian-style wikilink to note. |
| `==highlight==` | `<mark>` | Semitransparent yellow highlighter. |
| `++underline++` | `<span>` | Tapered pencil underline stroke. |
| `:circle[text]` | `<span>` | Open-loop hand-drawn pencil circle. |
| `:squiggle[text]`| `<span>` | Continuous wavy pencil underline. |
| `:sparkle[text]` | `<span>` | Radiating hand-drawn sparkles above/below. |
| `~~strikethrough~~`| `<del>` | Organic graphite pencil strike. |
| `:::pencil-divider`| `<hr>` | Centered hand-drawn divider rule. |
| `:::aside` | `<div>` | Floating editorial desktop margin note. |
| `:::annotation` | `<div>` | Handwritten personal note in Patrick Hand. |
| `[^1]` | `<aside>` | Footnotes rendered as desktop margin notes. |

*See the [Markdown & Editorial Syntax Guide](docs/markdown-and-editorial.md) for full syntax details.*

---

## Build & Deployment

Patrika compiles into a 100% static output directory (`dist/`) suitable for hosting on Cloudflare Pages, Vercel, Netlify, or GitHub Pages.

```bash
# Build production site and Pagefind search index
pnpm build
```

Before deploying, update `site.url` in `src/template.config.ts` to match your live domain.

*See the [Deployment Guide](docs/deployment.md) for step-by-step instructions across major hosts.*

---

## Documentation

Comprehensive guides are available in the [`docs/`](docs/) directory:

- [Getting Started](docs/getting-started.md) — Prerequisites, installation, scripts, and project structure.
- [Configuration](docs/configuration.md) — Author config (`config.yaml`), template config, and precedence rules.
- [Content Authoring](docs/content-authoring.md) — Writing essays, notes, pages, frontmatter schemas, and drafts.
- [Markdown & Editorial Syntax](docs/markdown-and-editorial.md) — Wikilinks, marginalia, pencil marks, and image frames.
- [Features & Architecture](docs/features.md) — Rubber stamp engine, backlinks, browse taxonomy, and search.
- [Deployment Guide](docs/deployment.md) — Cloudflare Pages, Vercel, Netlify, GitHub Pages, and static servers.
- [Customization & Theming](docs/customization.md) — Design tokens, 3-file CSS system, fonts, and accessibility contrast.
- [Troubleshooting](docs/troubleshooting.md) — Common questions, offline font notices, and verified solutions.
- [Release Checklist](docs/RELEASE_CHECKLIST.md) — Verification statuses and Astro Themes Directory submission guide.

---

## Release History & Changelog

See [CHANGELOG.md](CHANGELOG.md) for full release history, feature additions, and migration guides.

---

## Contributing

Contributions, issues, and feature suggestions are welcome. Please ensure any visual or stylistic additions adhere to Patrika's core philosophy of quiet editorial typography and zero client-side layout scripts.

---

## License

MIT © [The Localhost Studio](https://amitkul.in)
