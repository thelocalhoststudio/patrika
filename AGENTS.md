# AGENTS.md

## Project Overview

**Patrika** is a notebook-inspired personal publishing theme built with Astro.

It is explicitly **not a blog theme**. The design draws inspiration from:
- commonplace books
- field notebooks
- literary journals
- printed magazines
- index cards
- marginalia

The overarching goal is to create a calm, distraction-free reading experience where typography and whitespace take precedence over decoration and application chrome.

### Core Capabilities
- **Dual Content Forms**: Separate, dedicated collection models for reflective, long-form essays (`posts`) and brief, provisional thoughts (`notes`), alongside standalone markdown pages (`pages`).
- **Obsidian-Flavored Markdown**: Native support for Obsidian conventions powered by [Sätteri](https://www.npmjs.com/package/satteri) (`@astrojs/markdown-satteri`):
  - Wikilinks (`[[Note Name]]`, `[[Note Name|Alias]]`, `[[Note Name#Section]]`, `[[#Anchor]]`).
  - Container directives for marginalia and side commentary (`:::aside`, `:::annotation`).
  - Text formatting (`%%comments%%` stripped, `==highlights==` converted to `<mark>`, `++underlines++` converted to `<span class="editorial-underline">`).
  - Pencil-written editorial marks (`:circle[text]` converted to `<span class="editorial-circle">`, `:squiggle[text]` converted to `<span class="editorial-squiggle">`, `:sparkle[text]` converted to `<span class="editorial-sparkle">`, `~~strikethrough~~` with organic pencil strike, `:::pencil-divider` converted to centered short `<hr class="editorial-divider">`).
  - Image embeds, open 4-rule editorial frames, and vault-relative asset path normalization.
  - Consecutive image grouping into responsive photo galleries.
- **Backlinks Engine**: Automatic bidirectional cross-content link mapping across both notes and essays computed at build time from wikilinks and markdown links.
- **Related Content Engine**: Deterministic taxonomy and tag scoring (`getRelatedEntries()`) surfacing relevant companion writing across posts and notes without external services.
- **Circular Rubber Stamp**: Reusable, natural hand-pressed stamp impression on note cards and note reader views with deterministic variations (rotation, translation, ink opacity, micro-blur, and procedural ink absorption) keyed to entry slugs.
- **Marker & Analog Visual Treatments**: Restrained highlighter strokes (`.marker`, `.marker-hover`, `.marker-hover-flow`) and subtle analog textures (`.analog`, `.analog-soft`, `.analog-grain`) for tactile editorial emphasis.
- **Generic Browse Index (`/browse`)**: A flexible taxonomy system driven entirely by declarative index rules in `config.yaml` (supporting arbitrary `meta` fields, categories, or tags) — requiring no hardcoded routes.
- **Client-Side Search**: Embedded [Pagefind](https://pagefind.app) search using native custom elements (`@pagefind/component-ui`), pre-indexed at build time and cached in `public/pagefind/` for zero-setup local dev.
- **Zero Client-Side JavaScript for Layout**: CSS-only interactive tab filtering (`peer-checked` radio inputs) on archive and browse views; client scripts are restricted solely to lightboxes and search dialogs.
- **Automated Open Graph (OG) Cards**: Build-time static generation of 1200×630 PNG preview images for all routes via Satori and Resvg, requiring zero runtime browser overhead.
- **Syndication & Discovery**: Built-in RSS 2.0 feed generation (`/rss.xml`) and XML sitemap (`@astrojs/sitemap`).

### Technology Stack
- **Framework**: [Astro](https://astro.build) (v7.x, Static Site Generation / SSG mode).
- **Markdown Pipeline**: [Sätteri](https://www.npmjs.com/package/satteri) (`@astrojs/markdown-satteri` v0.4+) with custom AST transformations.
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com) (`@tailwindcss/vite` v4.x and `@tailwindcss/typography`).
- **Typography & Fonts**: Literata (editorial serif body), DM Mono (metadata monospace), and Patrick Hand (handwritten margin annotations and footnotes) via `@fontsource/*` and `fontProviders.fontsource()`.
- **Search**: [Pagefind](https://pagefind.app) (v1.5+).
- **Media Lightbox**: [GLightbox](https://biati-digital.github.io/glightbox/) (v3.3+).
- **OG Rendering**: [Satori](https://github.com/vercel/satori) (v0.26+) and [@resvg/resvg-js](https://github.com/yisibl/resvg-js) (v2.6+).
- **Package Manager**: `pnpm` (v9+ / v10+ with workspace lockfile).

---

## Repository Structure

```
.
├── astro.config.mjs               # Astro configuration (Vite, fonts, Sätteri, integrations)
├── package.json                   # Dependencies, engines, build/dev scripts
├── pnpm-lock.yaml                 # Pnpm lockfile
├── pnpm-workspace.yaml            # Pnpm build and release exclusions
├── tsconfig.json                  # Strict TypeScript configuration with `@/*` path alias
├── AGENTS.md                      # Canonical coding agent documentation baseline
├── CLAUDE.md                      # Symlink pointing to AGENTS.md
├── CHANGELOG.md                   # Release history and migration guide
├── README.md                      # Quickstart and user documentation
├── LICENSE                        # MIT license
├── public/                        # Static assets served at site root
│   ├── favicon.ico
│   ├── favicon.svg
│   ├── robots.txt
│   └── pagefind/                  # Committed Pagefind bundle for dev server search
├── scripts/
│   └── check-contrast.mjs         # Color token WCAG AA contrast verification script
└── src/
    ├── template.config.ts         # Theme developer configuration (site, SEO, features, UI)
    ├── content.config.ts          # Content collections, schemas, and loader definitions
    ├── site.config.ts             # Compatibility re-export of author defaults
    ├── types.ts                   # Compatibility re-export of configuration types
    ├── config/
    │   ├── defaults.ts            # Default author configuration baseline
    │   └── getConfig.ts           # Author configuration resolution & deep-merge
    ├── types/
    │   └── config.ts              # Zod schemas and TypeScript interfaces for configs
    ├── layouts/
    │   └── BaseLayout.astro       # Root HTML shell, fonts, SEO/OG meta, Pagefind script
    ├── components/                # Presentation and editorial UI primitives
    │   ├── BrowseDimensions.astro # Tab panel listing years and browse dimensions
    │   ├── BrowseList.astro       # Archive list wrapper for filtered browse views
    │   ├── BrowseTabs.astro       # Zero-JS radio-driven collection filter tabs
    │   ├── BrowseValueList.astro  # Vertical list of links for browse taxonomy terms
    │   ├── Footer.astro           # Minimal footer with links and credits
    │   ├── GalleryLightbox.astro  # GLightbox client script loader for inline galleries
    │   ├── Header.astro           # Sticky nav header with search trigger
    │   ├── ImageWrapper.astro     # Responsive picture wrapper with caption support
    │   ├── NoteCard.astro         # Card element for notes grid display
    │   ├── NoteList.astro         # Shared responsive grid layout for note cards
    │   ├── NotesGrid.astro        # Backward-compatible proxy for NoteList
    │   ├── NoteStamp.astro        # Circular rubber stamp impression for note cards and detail
    │   ├── PageHeader.astro       # Standard editorial page header with eyebrow & lede
    │   ├── PostFeed.astro         # Vertical list of posts/notes with variant support
    │   ├── PostFeedItem.astro     # Individual post entry item (default, featured, archive)
    │   ├── RelatedContent.astro   # Contextual related essays/notes based on shared taxonomy
    │   ├── Section.astro          # Semantic section with uppercase mono heading & action
    │   └── StructuredData.astro   # JSON-LD Schema.org injector
    ├── content/
    │   ├── posts/                 # Long-form essays (Markdown/MDX + attachments)
    │   │   └── attachments/       # Post images and figures
    │   ├── notes/                 # Short, interconnected notebook notes
    │   ├── pages/                 # Standalone pages (about.md, colophon.md, now.md)
    │   └── siteConfig/
    │       └── config.yaml        # Author configuration overrides (loaded as collection)
    ├── pages/                     # File-based routing
    │   ├── index.astro            # Homepage (Lead entry, recent essays, recent notes)
    │   ├── archive.astro          # Reverse-chronological archive with CSS tab filter
    │   ├── [...slug].astro        # Standalone root pages (/about, /colophon, etc.)
    │   ├── posts/
    │   │   ├── index.astro        # All essays listing
    │   │   └── [...slug].astro    # Essay reader with marginalia layout & lightbox
    │   ├── notes/
    │   │   ├── index.astro        # All notes grid
    │   │   └── [...slug].astro    # Note reader with backlink listing, stamp & lightbox
    │   ├── browse/
    │   │   ├── index.astro        # Generic browse index overview
    │   │   ├── [slug]/
    │   │   │   ├── index.astro    # Dimension values listing (e.g. /browse/places)
    │   │   │   └── [value].astro  # Filtered entries for term (e.g. /browse/places/osaka)
    │   │   └── years/
    │   │       ├── index.astro    # Publication years index
    │   │       └── [year].astro   # Entries published in a specific year
    │   ├── og/
    │   │   └── [...path].png.ts   # Dynamic build-time OG image renderer (Satori+Resvg)
    │   └── rss.xml.ts             # RSS feed endpoint
    ├── plugins/                   # Custom AST plugins for Sätteri
    │   ├── satteri.ts             # Wikilink resolution, directives, obsidian formatting
    │   ├── satteri-footnotes.ts   # Footnote extraction and inline margin note generation
    │   ├── satteri-gallery.ts     # Image path resolution, lazy attributes, gallery grouping
    │   └── remark-external-links.ts # External link attributes helper
    ├── styles/                    # Consolidated 3-file CSS architecture
    │   ├── tokens.css             # Semantic tokens, pencil-blue primary, light-dark() pairs, @theme inline
    │   ├── global.css             # Tailwind v4 import, layout utilities, dot-grid canvas, selection, focus
    │   └── typography.css         # Prose typography, footnotes, Sätteri gallery, desktop marginalia floats
    └── utils/                     # Pure helpers and data processing
        ├── browse.ts              # Generic metadata extraction and filtering
        ├── config.ts              # Compatibility re-export for `getConfig()`
        ├── content.ts             # Content retrieval, sorting, slugification, backlinks, related content
        ├── image.ts               # Image glob resolution, cover extraction, gallery discovery
        ├── og-image.ts            # Satori SVG construction and Resvg rasterization
        ├── stamp.ts               # Deterministic seed & physical variation engine for rubber stamps
        ├── text.ts                # Slugify, reading time, date formatters, string utils
        └── url.ts                 # Asset paths, absolute URLs, OG image URL mapping
```

---

## Architecture

### 1. Configuration Architecture
Configuration is split into two cleanly separated layers with distinct ownership models:

#### A. Author Config (Site Owner)
- **Location**: `src/content/siteConfig/config.yaml`
- **Schema & Validation**: `authorConfigSchema` in `src/types/config.ts` validated via the Astro `siteConfig` content collection loader.
- **Defaults**: `defaultAuthorConfig` in `src/config/defaults.ts`.
- **Resolution**: `await getConfig()` from `@/config/getConfig` (or `@/utils/config`).
- **Merge Behavior**:
  - Missing scalar properties fall back to `defaultAuthorConfig`.
  - Nested objects (`author`, `browse`) support partial overrides without erasing sibling default fields.
  - Arrays (`navigation`, `footerLinks`, `social`) are completely replaced by author-provided values; explicitly supplied empty arrays remain empty.
- **Property Groups**:
  - **Site Identity**: `title`, `description`, `author` (`name`, `bio`, `url`, `avatar`).
  - **Branding**: `logo`, `ogImage`, `showLogo`.
  - **Navigation**: `navigation`, `footerLinks`, `social`.
  - **Homepage**: `heroText`, `tagline`, `notebookQuote`.
  - **Content Display**: `postsPerPage`, `recentPosts`, `footerCredits`.
  - **Discovery**: `browse.years`, `browse.indexes` (`key`, `title`, `slug`).

#### B. Template Config (Theme Developer)
- **Location**: `src/template.config.ts`
- **Access**: Direct, static import (`import { templateConfig } from '@/template.config'`). Does not pass through `getConfig()`.
- **Property Groups**:
  - **Site**: `url` (canonical production domain, also driving `astro.config.mjs`), `locale` (HTML lang and Intl formatting).
  - **SEO**: `titleTemplate` (`(pageTitle, siteTitle) => string`), `defaultOgImage`, `jsonLd.enabled`.
  - **Features**: `darkMode`, `search`, `lightbox`.
  - **Analytics**: `provider` (`'plausible' | 'ga4' | 'umami' | 'disabled'`), `trackingId`, `host`.
  - **Annotations**: Extensible configuration for margin annotation behavior (`enabled`, `font`, `fallbackFont`, `marginFloat`, `labels`). Layout and margin widths are managed directly by CSS design tokens in `tokens.css` (`--margin-width`, `--margin-gap`).
  - **UI & Editorial Texts**: Centralized interface strings (`searchPlaceholder`, `emptyMessage`, `defaultFooterCredits`, `typeLabels`, `navigation`), date/month formatting options, words-per-minute, reading time formatter.

#### C. Classification Rule for Future Options
- If a setting personalizes author identity, publication metadata, site branding, navigation links, or content taxonomy, it belongs in **Author Config** (`config.yaml`).
- If a setting controls rendering algorithms, layout mechanics, feature toggles, third-party script integrations, or centralized UI microcopy, it belongs in **Template Config** (`src/template.config.ts`).

> [!IMPORTANT]
> Always retrieve Author Config via `await getConfig()` from `@/config/getConfig`. Always retrieve Template Config via `import { templateConfig } from '@/template.config'`. Never import `defaults.ts` directly in presentation components.

### 2. Content Collections & Schemas
Defined in `src/content.config.ts`:
- **`posts`**: Loaded via `glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' })`.
  - Fields: `title` (str), `description` (str), `published` (date), `updated` (opt date), `category` (opt str, default `'Travels'`), `tags` (opt str[]), `cover` (opt str), `featured` (bool, default `false`), `draft` (bool, default `false`), `lang` (opt str), `series` (opt str), `seriesOrder` (opt int), `meta` (opt key-value record of strings or string arrays).
- **`notes`**: Loaded via `glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' })`.
  - Fields: `title` (str), `description` (opt str), `published` (date), `updated` (opt date), `draft` (bool, default `false`), `category` (opt str), `color` (opt str token, e.g. `'fig'`, `'olive'`), `tags` (opt str[]), `lang` (opt str), `meta` (opt key-value record).
- **`pages`**: Loaded via `glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' })`.
  - Fields: `title` (str), `updated` (opt date), `lang` (opt str). Served at root: `/about`, `/colophon`, `/now`.
- **`siteConfig`**: Loaded via `file('src/content/siteConfig/config.yaml')`.

**Visibility Rules**:
In development (`import.meta.env.DEV`), all drafts and future-dated posts/notes are visible. In production builds, `isVisiblePost` and `isVisibleNote` in `src/utils/content.ts` strictly filter out entries where `draft === true` or `published > Date.now()`.

### 3. Markdown Pipeline & Sätteri Plugins
Patrika does not use Remark/Rehype. It uses [Sätteri](https://www.npmjs.com/package/satteri) (`@astrojs/markdown-satteri`) configured in `astro.config.mjs`:
- **MDAST Plugins**:
  - `directiveToHtml` (`src/plugins/satteri.ts`): Transforms `:::aside` and `:::annotation` container directives into AST container blocks (`data.hName: 'div'`) tagged with `.marginalia`, `.marginalia--aside`, and `.marginalia--annotation` with labels and optional date attributes, preserving child markdown AST nodes (wikilinks, highlights, underlines, formatting). Also transforms `:circle[...]` text directives into inline `.editorial-circle` spans, `:squiggle[...]` into `.editorial-squiggle` spans, `:sparkle[...]` into `.editorial-sparkle` spans, and `:::pencil-divider` / `::pencil-divider` into centered `<hr class="editorial-divider">` thematic breaks.
  - `obsidianTextFormatting` (`src/plugins/satteri.ts`): Strips `%%comments%%` and transforms `==highlights==` into `<mark class="editorial-highlight">` and `++underlines++` into `<span class="editorial-underline">` as proper AST nodes (`splitMarks`), supporting arbitrary mutual nesting without raw HTML strings.
  - `pencilUnderline` (`src/plugins/satteri.ts`): Backward-compatible alias for `obsidianTextFormatting`.
  - `resolveVaultImagePaths` (`src/plugins/satteri-gallery.ts`): Normalizes vault-style image paths (e.g., bare filenames or `posts/attachments/...`) to relative `./attachments/...`.
- **HAST Plugins**:
  - `wikilinkResolver` (`src/plugins/satteri.ts`): Converts wikilink anchors (`[[Target]]`, `[[Target|Alias]]`, `[[Target#Heading]]`) to relative `/notes/<slug>#<heading>` URLs.
  - `imageAttributes` (`src/plugins/satteri-gallery.ts`): Ensures images have `loading="lazy"`, `decoding="async"`, and sets `data-caption` from `title`.
  - `galleryGrouping` (`src/plugins/satteri-gallery.ts`): Detects consecutive image-only paragraphs and merges them into `.gallery-single` or `.gallery-grid` structures with `.gallery-item` wrappers.
  - `imageCaption` (`src/plugins/satteri-gallery.ts`): Detects emphasis-only paragraphs immediately following images or galleries and tags them with `.editorial-caption`.
  - `collectFootnotes` and `renderMarginNotes` (`src/plugins/satteri-footnotes.ts`): Converts standard footnotes into `.marginalia .marginalia--footnote` inline margin notes.
  - `blockquoteAttribution` (`src/plugins/satteri.ts`): Tags terminal em dash paragraphs in blockquotes with `.editorial-attribution`.

### 4. Backlinks & Related Content
- **Cross-Content Backlinks**: `buildBacklinkMap()` in `src/utils/content.ts` parses the raw markdown body of both posts and notes (stripping code blocks/spans to avoid false positives):
  - Scans for `[[Target]]` wikilinks and standard `[text](/notes/slug)` markdown links.
  - Maps destination slugs to an array of referencing entry objects (`{ title, slug, url, collection, date }`).
  - Rendered on `src/pages/notes/[...slug].astro` in the "Backlinks" section.
- **Deterministic Related Content**: `getRelatedEntries()` in `src/utils/content.ts` scores candidate companion writing across both collections:
  - Scoring: +2 for each shared tag, +2 for each shared metadata pair (`meta`), +1 for matching category.
  - Threshold: entries must score >= 2 to qualify (category alone does not qualify).
  - Deterministic tie-breaking: score descending, publication date descending, candidate ID ascending.
  - Rendered via `RelatedContent.astro` using `.related-content__title` (styled in `typography.css` matching `.backlinks__title`).

### 5. Browse System (`/browse`)
The browse engine (`src/utils/browse.ts`) is completely decoupled from content domain semantics:
- Authors specify dimensions in `config.yaml` under `browse.indexes` (e.g. `key: place`, `title: Places`, `slug: places`).
- Posts and notes attach arbitrary metadata under the `meta` frontmatter map (`meta: { place: Osaka, trip: Japan 2026 }`).
- `metaValuesOf()` checks `entry.data.meta[key]` first, then falls back to top-level `entry.data[key]` (supporting top-level `category` or `tags` as browse indexes).
- `getMetaValues()` extracts distinct values across entries, generates slugs, and sorts them alphabetically.
- Routes dynamically generated:
  - `/browse`: Top-level index displaying years and configured dimensions.
  - `/browse/[slug]`: All terms for a dimension (e.g., `/browse/places`).
  - `/browse/[slug]/[value]`: Entries matching the term (e.g., `/browse/places/osaka`).
  - `/browse/years` & `/browse/years/[year]`: Automatic date-based index.

### 6. Static Search Architecture
- Search uses native Pagefind Component UI custom elements (`<pagefind-modal-trigger>`, `<pagefind-config>`, `<pagefind-modal>`).
- Articles in `posts/[...slug].astro`, `notes/[...slug].astro`, and `[...slug].astro` index their content within `<aside data-pagefind-body>` with metadata tags (`data-pagefind-meta`, `data-pagefind-sort`, `data-pagefind-filter`).
- The build script (`pnpm build`) builds the Astro site to `dist/`, indexes it with `pagefind --site dist`, and copies `dist/pagefind/` to `public/pagefind/` so local development has functioning search without needing a rebuild.

### 7. Automated Open Graph Images
- Dynamic endpoint: `src/pages/og/[...path].png.ts` with `export const prerender = true`.
- `getStaticPaths` mirrors every page route across the site (e.g., `home`, `posts`, `notes`, individual essays, individual notes, browse dimensions).
- `renderOgImage()` in `src/utils/og-image.ts` takes `{ eyebrow, title, site }`, builds an SVG tree with Satori using bundled Literata and DM Mono fonts, and rasterizes it to PNG with Resvg.
- `BaseLayout.astro` automatically generates the canonical `<meta property="og:image">` URL for every page via `getOgImagePath(activePath)`.

### 8. Circular Rubber Stamp Engine
- Located in `src/components/NoteStamp.astro` and `src/utils/stamp.ts`.
- Simulates a real rubber stamp lightly pressed onto a notebook page:
  - Two concentric circular outlines with subtle micro-eccentricity.
  - Category name curved along the upper arc using an SVG `<textPath>`.
  - Publication date (`DD MMM YYYY`) centered inside the inner circle in tabular DM Mono.
  - Date-only presentation when no category is present on the note.
- **Natural Physical Variations** (`src/utils/stamp.ts`):
  - Driven by a deterministic Mulberry32 PRNG keyed with an FNV-1a hash of the note slug.
  - Small rotation variations (-4.5° to +4.0°).
  - Positional shifts (-3.5px to +3.5px X, -2.5px to +2.5px Y).
  - Subtle ink pressure and opacity variations (0.72 to 0.88).
  - Restrained procedural ink absorption via SVG `<feTurbulence>` and `<feDisplacementMap>`.

### 9. Marker & Analog Visual Treatments
- Defined in `src/styles/tokens.css` and `src/styles/typography.css`:
  - Static marker: `.marker` applies a translucent, organic highlighter stroke behind text with irregular clipping.
  - Interactive link hover: `.marker-hover` and `.marker-hover-flow` create a natural pen-draw sweep across interactive links on `:hover`.
  - Analog textures: `.analog`, `.analog-soft`, and `.analog-grain` provide tactile paper feel.
  - Fully configurable via `--marker-color`, `--marker-opacity`, `--marker-height`, and `--marker-angle`.

---

## Principles & Design Philosophy

Always preserve these core principles when adding or modifying functionality:

### Content First
Content is the product. Components exist solely to present writing. Never introduce UI that competes with or distracts from the text.

### Editorial, Not Application
Patrika should feel edited rather than engineered. Avoid dashboards, heavy chrome, widgets, badges, counters, statistics, or application-like interfaces. Favor layouts inspired by printed books, field journals, and magazines.

### Quiet Interfaces
Every element must justify its existence. When uncertain, remove rather than add. Whitespace is an active design element.

### Typography is Layout
Hierarchy must stem primarily from:
- typography (serif body, mono metadata, handwriting accents)
- spacing and proportion
- rhythm
- alignment

Avoid relying on heavy borders, solid cards, box shadows, or loud accent colors to create structure.

### Components are Editorial Primitives
Components represent publishing and editorial concepts.
- **Good**: `Section`, `PageHeader`, `PostFeed`, `PostFeedItem`, `NoteList`, `NotesGrid`, `NoteCard`, `ImageWrapper`, `BrowseTabs`.
- **Avoid**: `HeroCard`, `FancyPost`, `FeatureWidget`, `ContentBox`, `StatCounter`.

Keep responsibilities focused:
```
Page
 └── Section
      └── PostFeed
            └── PostFeedItem
```

### Layout & Responsiveness
- Desktop layouts prefer CSS Grid to express editorial balance; use Flexbox for linear alignment inside components.
- Mobile is the default; desktop enhances composition. Never maintain separate markup for mobile and desktop.
- Responsive grids should collapse naturally into a single column.

### Metadata is Secondary
Dates, categories, and reading time must never visually compete with titles.
Metadata must use:
- DM Mono font (`font-mono`)
- uppercase tracking
- smaller size (`text-xs` or `text-[10px]`)
- muted colors (`text-muted`)

### Marginalia & Footnotes
- Marginalia uses a unified design token system (`--marginalia-text`, `--marginalia-label`, `--marginalia-accent`, `--marginalia-border`, `--marginalia-font-family`, `--marginalia-font-size`, `--marginalia-font-size-compact`, `--marginalia-line-height`, `--marginalia-spacing`).
- Both footnotes and asides render in pencil blue (`var(--marginalia-text): var(--primary)` / `#2a55a0`) and `Patrick Hand` (`font-hand`) for a consistent personal notebook aesthetic.
- Distinct semantics are preserved:
  - Footnotes carry numbered references (`margin-note__number`), connect with body reference markers (`a[data-footnote-ref]`), and compact when >200 chars (`margin-note--compact`).
  - Asides carry uppercase mono labels (`aside__label`, `annotation__label`) and optional dates (`aside__date`).
- Sätteri HAST plugins (`collectFootnotes` and `renderMarginNotes` in `src/plugins/satteri-footnotes.ts`) transform standard Markdown footnotes (`[^ref]`) into inline editorial margin notes (`.margin-note`):
  - Desktop (`min-width: 1024px`): When `marginFloat` is enabled, notes and asides float in the right margin gutter (`margin-right: calc(-1 * var(--margin-width)); float: right; clear: right; width: calc(var(--margin-width) - var(--margin-gap))`), horizontally aligned with the reference without disrupting vertical reading rhythm. `clear: right` natively prevents collisions with neighboring `.aside`, `.annotation`, or other margin notes.
  - Mobile & In-flow Fallback: When on mobile screens or when `marginFloat: false`, notes and asides flow directly within the article text bordered by `border-inline-start: 1px solid var(--marginalia-border)` with zero horizontal overflow.
  - Footnotes longer than 200 characters automatically receive compact styling (`.margin-note--compact`).
  - Repeated references reuse the original number without duplicating margin note content.
  - Superscript reference links and margin note numbers carry `data-pagefind-ignore` to ensure Pagefind indexes only editorial prose.
- Sätteri `:::aside` and `:::annotation` blocks share the same desktop margin float and mobile in-flow presentation.

### Static First & Zero Hydration
- Never introduce client-side frameworks (React, Vue, Svelte) unless strictly requested.
- Prioritize CSS-only interactions (such as the `peer-checked` radio navigation in `BrowseTabs.astro`).
- Client scripts must remain minimal and isolated (e.g. `GalleryLightbox.astro` loading GLightbox).

### The Four-Question Decision Rule
Before making an architectural or styling decision, ask:
1. *Does this improve reading?*
2. *Does this simplify the code?*
3. *Does this preserve editorial aesthetics?*
4. *Would this exist in a printed notebook?*

If the answer to any is "no", reconsider the approach.

---

## Development Conventions

### Component Organization
- All Astro components live in `src/components/`.
- Components should declare an explicit TypeScript `interface Props`.
- Avoid bloated props; prefer passing content collection entry objects (`CollectionEntry<"posts"> | CollectionEntry<"notes">`).

### Styling & Design System
- **Three-File Architecture**:
  - `src/styles/tokens.css`: Semantic design tokens using `light-dark()` pairs, pencil-blue primary (`#2a55a0` / `#8fb0ea`), yellow highlighter mark (`#f2e07a` / `#5a4e12`), pencil treatments (`--pencil-circle`, `--pencil-strike`, `--pencil-divider`, `--hand-line`), layout dimensions (`--wide-width: 72rem;`, `--content-width: 56rem;`, `--margin-width: 14rem;`, `--margin-gap: 2rem;`), and Tailwind v4 `@theme inline` mappings.
  - `src/styles/global.css`: Entry point importing Tailwind v4, `tokens.css`, and `typography.css`; defines global body styles, dot-grid canvas, text selection (`::selection`), focus visibility, layout utilities (`layout-page`, `layout-content`, `layout-prose`), and Pagefind CSS mappings.
  - `src/styles/typography.css`: Editorial reading typography via `@utility markdown-content`, footnotes, Sätteri inline gallery layout, handwritten marks (`.editorial-circle`, `.editorial-underline`, `.hand-u`, `.hand`, `mark`, `del`), short dividers (`hr.editorial-divider`), task lists, table of contents, and desktop marginalia floats (`.aside`, `.annotation`, `.margin-note`, `.toc`).
- **Background Grid**: A subtle dot-grid canvas is applied to `body` via `background-image: radial-gradient(circle, var(--dot-grid) 1px, transparent 1px)`.
- **Container Utilities**:
  - `layout-page`: Standard page container with `max-width: var(--wide-width)` (72rem).
  - `layout-content`: Outer section and content container with responsive gutters (`px-6 sm:px-12`) and `max-width: var(--wide-width)`.
  - `layout-prose`: Editorial reading and listing container with `max-width: var(--content-width)` (56rem).
  - `markdown-content`: Prose utility applying `@tailwindcss/typography` styles.

### Post-List Editorial Presentation
- Post lists across the site (`PostFeed` / `PostFeedItem`) adopt a clean, index-card layout:
  - Date on the left in tabular DM Mono.
  - Title in the center as primary text, with handwritten `note` line below when present.
  - **No description or excerpt** in list entries (reserved for reader header and SEO metadata).
  - Reading time and subtle directional arrow on the right.
  - Fine horizontal separators (`border-b border-border/40`).

### Notes Editorial Presentation
- Notes cards (`NoteCard.astro` within `NoteList.astro` (or `NotesGrid.astro`)) adopt a notebook index-card structure:
  - Two-column header layout: note title in editorial serif on the left (`min-w-0 flex-1`), circular rubber stamp (`NoteStamp.astro`) on the right.
  - Rubber stamp integrates the category (curved along upper arc) and date (centered DM Mono tabular) within two concentric rings.
  - Handwritten context (`note` frontmatter property) rendered below the title in Patrick Hand (`font-hand`) and pencil blue (`text-primary`), truncated to two lines (`line-clamp-2`).
  - Flexible card heights without artificial `min-h` constraints.
- Individual note pages (`src/pages/notes/[...slug].astro`) provide a quiet, uninterrupted short-form reading experience:
  - Back to Notes navigation link at the top.
  - Header with title, optional handwritten context, and metadata row (date, optional update date, category, and taxonomy terms) on the left, paired with the circular rubber stamp on the right.
  - Full Markdown content with complete AST pipeline support (marginalia, footnotes, galleries).
  - Backlinks and Related Writing sections appear below the content, using unified editorial headings (`.backlinks__title` and `.related-content__title`).
  - No reading time, table of contents, or series navigation.

### Editorial Syntaxes & Markdown Features
- **Hand-Drawn Circle**: `:circle[word or phrase]` transforms into `<span class="editorial-circle">` styled with open-loop `--pencil-circle`, supporting nested inline formatting and links.
- **Underline**: `++underlined text++` transforms into `<span class="editorial-underline">` (and `.hand-u`) with organic tapered pencil underline.
- **Squiggle Underline**: `:squiggle[text]` transforms into `<span class="editorial-squiggle">` with continuous hand-drawn wavy underline that repeats seamlessly and wraps multiline phrases.
- **Radiating Sparkle**: `:sparkle[text]` transforms into `<span class="editorial-sparkle">` with delicate radiating hand emphasis strokes above and below.
- **Highlights**: `==highlighted text==` transforms into `<mark>` with yellow highlighter mark.
- **Marker Treatments**: `.marker` provides a translucent, organic marker stroke behind text. Links can adopt `.marker-hover` or `.marker-hover-flow` for an organic draw animation on hover.
- **Strikethrough**: Standard Markdown `~~deleted text~~` produces semantic `<del>` styled with `--pencil-strike` organic graphite pencil strike across readable text.
- **Short Hand-Drawn Divider**: `:::pencil-divider` (or `::pencil-divider`) transforms into `<hr class="editorial-divider">` centered, ~4.5em wide pencil rule.
- **Editorial Image Frame**: Images, figures, and photo galleries are framed by an open 4-rule architectural/draftsman frame (`.editorial-frame`, `.gallery-single`, `.gallery-grid`) with corner extensions on desktop and full-width bleed on mobile.
- **Blockquote Attribution**: Final paragraph beginning with an em dash (`— Author`) receives `.blockquote__attribution` with mono typography.
- **Image Captions**: An italic-only paragraph following an image or gallery is automatically styled as an editorial caption.
- **Task Lists**: Styled with subtle pencil checkboxes and restrained checkmarks on `:checked`.
- **Table of Contents**: Automatically generated for articles with 3 or more H2 headings, floating in the right margin on desktop and in-flow on mobile.
- **Series Ordering**: Default ordering by publication date (chronological ascending), with `seriesOrder` allowing explicit author override. Series navigation box rendered at article end.

### Content Authoring Conventions
- **Essays (`src/content/posts/`)**:
  - Require `title`, `description`, and `published`.
  - Optional `cover`: accepts Obsidian brackets (`[[image.png]]`), markdown syntax (`[alt](image.png)`), or relative paths. Images must live in `src/content/posts/attachments/`.
  - Optional `meta`: arbitrary key-value metadata for taxonomy indexing.
- **Notes (`src/content/notes/`)**:
  - Require `title` and `published`.
  - Optional `note`: handwritten summary/context displayed in Patrick Hand pencil blue.
  - Optional `category`: string rendered along the rubber stamp upper arc and browsable index.
  - Optional `meta`: arbitrary key-value metadata for taxonomy indexing.
  - Can include wikilinks `[[Other Note]]` or markdown links `[text](/notes/slug)` to establish automatic backlinks.
- **Directives in Markdown**:
  ```markdown
  :::annotation
  A margin thought that stays aligned with this paragraph.
  :::
  ```

### TypeScript & Imports
- Path alias: `@/*` maps to `./src/*`. Always use `@/components/...`, `@/utils/...`, `@/styles/...`.
- Relative imports are used within utility and plugin folders when referencing siblings.
- Keep strict TypeScript compliance without resorting to `any` (except for raw Sätteri/MDAST AST visitor nodes where types are untyped upstream).

---

## Development Workflow

### Prerequisites
- **Node.js**: Requires Node.js `>=22.12.0` specified in `package.json` (`>=22.23.4` recommended for Astro v7.4+ engine compatibility).
- **Package Manager**: `pnpm` is the project's package manager (`pnpm-lock.yaml` is tracked).

### Commands

| Command | Action | Description |
| :--- | :--- | :--- |
| `pnpm install` | Install dependencies | Installs dependencies with pnpm. |
| `pnpm dev` | Start development server | Runs `astro dev --host --background`. Access at `http://localhost:4321`. |
| `pnpm build` | Production build | Builds Astro site to `./dist/`, generates the Pagefind index into `dist/pagefind`, and copies it to `public/pagefind/`. |
| `pnpm preview` | Preview production build | Runs `astro preview` to test the contents of `./dist/` locally. |
| `pnpm check:contrast` | Check token contrast | Verifies WCAG AA contrast compliance across all semantic tokens in light and dark modes. |
| `pnpm format` | Format codebase | Formats project source files using Prettier. |
| `pnpm astro [command]` | Run Astro CLI | Execute Astro subcommands, e.g. `pnpm astro check`. |

### Search Index Maintenance
When running in dev mode (`pnpm dev`), search queries the pre-built index inside `public/pagefind/`. Whenever substantial new sample content or schema changes are introduced, run `pnpm build` once to regenerate and update `public/pagefind/`.

### Deployment
- Patrika generates a purely static site (`dist/`).
- Deployable to Cloudflare Pages, Vercel, Netlify, GitHub Pages, or any static object storage/web server.
- **Crucial Deployment Setting**: Before deploying, update `site.url` in `src/template.config.ts`. This single setting configures `astro.config.mjs`, canonical URLs, Open Graph images, RSS feeds, and XML sitemaps.

---

## Agent Instructions

When implementing features, fixing bugs, or modifying Patrika:

### 1. Files to Inspect Before Changing Anything
- Modifying configuration or schemas: inspect `src/template.config.ts`, `src/types/config.ts`, `src/config/defaults.ts`, `src/content.config.ts`, and `src/content/siteConfig/config.yaml`.
- Modifying layout or visual styling: inspect `src/layouts/BaseLayout.astro`, `src/styles/tokens.css`, `src/styles/global.css`, and `src/styles/typography.css`.
- Modifying markdown rendering or Obsidian syntax: inspect `astro.config.mjs`, `src/plugins/satteri.ts`, and `src/plugins/satteri-gallery.ts`.
- Modifying archive or browsing behavior: inspect `src/utils/browse.ts` and `src/components/BrowseTabs.astro`.

### 2. Where New Functionality Belongs
- **New editorial component**: create in `src/components/` using semantic HTML, Tailwind utilities, and DM Mono / Literata typography.
- **New page/route**: create in `src/pages/`. If it is a full page, wrap it in `<BaseLayout>` and ensure it is registered in `src/pages/og/[...path].png.ts` if a custom OG card is required.
- **New data utility**: add pure functions to `src/utils/`.
- **New metadata taxonomy**: do NOT hardcode routes! Add the dimension to `browse.indexes` in `src/content/siteConfig/config.yaml`.
- **New configuration option**: follow the classification rule: Author content settings belong in `src/types/config.ts` (schema) and `src/config/defaults.ts`; theme/developer settings belong in `src/template.config.ts`.

### 3. What NOT to Modify Casually
- **Do not replace Sätteri with Remark/Rehype**: Wikilink resolution, directive-to-HTML transformation, and consecutive gallery grouping depend directly on Sätteri's AST pipeline.
- **Do not introduce client-side UI frameworks**: Keep the project free of React, Vue, or Svelte components.
- **Do not bypass `getConfig()`**: Never import `defaults.ts` directly in components; always retrieve author configuration via `await getConfig()` from `@/config/getConfig`.
- **Do not pass Template Config through `getConfig()`**: `templateConfig` is statically imported directly from `@/template.config`.
- **Do not break the desktop marginalia float**: The `.annotated` styling in `src/styles/typography.css` uses specific negative right margins to position margin notes flush with their originating paragraph without grid row misalignment.
- **Do not place permanent documentation in `docs/`**: The `docs/*` pattern is excluded from version control. Maintain canonical instructions in `AGENTS.md`.

### 4. Verification Checklist Before Completing Work
- [ ] Run `git status` to verify that only expected files were modified.
- [ ] Ensure no application source files are modified during documentation-only tasks.
- [ ] Check that any newly referenced files, components, or modules actually exist in the repository.
- [ ] Ensure that code examples follow the established editorial aesthetics and TypeScript standards.
