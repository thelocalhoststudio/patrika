# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased] - Upcoming Release

### Added

- **Note Accent Palette & Card System**:
  - Restored 8 warm editorial note accent colors (`fig`, `olive`, `sky`, `clay`, `cactus`, `oat`, `heather`, `coral`) in `tokens.css`.
  - Added tinted paper surface washes and subtle borders on note cards via `data-color`.
  - Wired rubber stamp SVG ink to dynamically adopt the note's accent color via `currentColor`.
- **Comprehensive Documentation Suite & Release Preparation**:
  - Authored complete 8-guide documentation directory in `docs/` (`getting-started.md`, `configuration.md`, `content-authoring.md`, `markdown-and-editorial.md`, `features.md`, `deployment.md`, `customization.md`, `troubleshooting.md`).
  - Added Astro Themes Directory release readiness checklist (`docs/RELEASE_CHECKLIST.md`).
  - Streamlined `README.md` as primary project landing page with copy-ready quickstart, feature overview, and direct links to topic guides.
  - Added full package metadata (repository, bugs, homepage, description, author, license, keywords) to `package.json`.
- **Circular Rubber Stamp Engine**:
  - Introduced `NoteStamp.astro` rendering a circular rubber stamp lightly pressed onto a notebook page.
  - Implemented deterministic pseudo-random physical variations in `src/utils/stamp.ts` (Mulberry32 PRNG seeded by FNV-1a hash of note slug) providing organic rotation (-4.5° to +4.0°), positional offset (-3.5px to +3.5px X, -2.5px to +2.5px Y), ink pressure, micro-blur, and procedural ink absorption (`<feTurbulence>`).
  - Integrated dynamic category text curved along an upper SVG `<textPath>` and centered tabular DM Mono publication date, with automatic fallback to date-only rendering.
- **Shared Paper System & Ruled Paper Presentation**:
  - Introduced unified vertical rhythm system anchored to `--paper-rhythm: 2rem` across dot-grid and ruled paper modes.
  - Added baseline-aligned ruled notebook paper presentation (`[data-paper="ruled"]`, `.paper-ruled`) with customizable line spacing, horizontal rule line color (`--paper-rule`), and optional red/pink vertical margin line (`.has-margin-line` / `marginLine: true`).
  - Added frontmatter controls `paper: 'dot-grid' | 'ruled'` and `marginLine: boolean` to `posts` and `notes` schemas in `src/content.config.ts`.
- **Handwritten Editorial Marks Expansion**:
  - Added `:squiggle[text]` transforming to `.editorial-squiggle` for organic notebook emphasis with seamless repeating wavy under-strokes.
  - Added `:sparkle[text]` transforming to `.editorial-sparkle` for celebratory notation with radiating hand-drawn starburst / asterisk marks.
  - Refined `:circle[text]` with an authentic open-loop hand-drawn circle SVG mask.
  - Refined `++underline++` with an organic tapered pencil stroke.
  - Added full accessibility and high-contrast support (`forced-colors: active`, `prefers-reduced-motion: reduce`) across all editorial marks.
- **Architectural Editorial Image Frame**:
  - Implemented an open 4-rule draftsman image frame (`.editorial-frame`) with intersecting hairline rules extending 18px past image corners, generous inner whitespace, and centered image alignment.
  - Applied frame across single-image paragraphs (`p:has(> img:only-child)`), `figure` wrappers (`ImageWrapper.astro`), and Sätteri galleries (`.gallery-single`, `.gallery-grid`).
  - Implemented responsive mobile full-width bleed (`margin-inline: calc(50% - 50vw); width: 100vw`) with clean overflow protection while keeping desktop frames centered within the editorial column.
- **Related Content Engine**:
  - Implemented `getRelatedEntries()` in `src/utils/content.ts` providing deterministic, multi-factor companion writing discovery across posts and notes (+2 points per shared tag, +2 points per shared metadata pair, +1 point for matching category; minimum qualifying score threshold of 2).
  - Added `RelatedContent.astro` rendering contextual reading suggestions below essays and notes with aligned editorial headers (`.related-content__title`).
- **Cross-Content Backlinks**:
  - Expanded `buildBacklinkMap()` to parse bidirectional references across both essays and notes from Obsidian wikilinks (`[[Target]]`) and markdown links, with automatic stripping of code blocks and inline spans to prevent false positives.
- **Marker & Analog Visual Treatments**:
  - Added `.marker` for organic, translucent marker strokes behind text with irregular clipping.
  - Added interactive link hover treatments (`.marker-hover`, `.marker-hover-flow`) simulating dynamic marker draws.
  - Added analog paper textures (`.analog`, `.analog-soft`, `.analog-grain`).
- **Pencil Editorial Syntaxes**:
  - Native Sätteri AST transformations for hand-drawn circles (`:circle[text]`), organic underlines (`++text++`), yellow highlights (`==text==`), graphite strikethrough (`~~text~~`), and centered hand-drawn dividers (`:::pencil-divider`).
- **Footnotes as Inline Margin Notes**:
  - Implemented `satteri-footnotes.ts` transforming standard markdown footnotes (`[^ref]`) into floating desktop margin notes (`.margin-note`) with compact styling for citations exceeding 200 characters.
- **Contrast Verification**:
  - Added `scripts/check-contrast.mjs` wired to `pnpm check:contrast` to validate WCAG AA contrast compliance across all semantic tokens in light and dark modes.

### Changed

- **Astro & Tailwind Upgrade**:
  - Upgraded core framework to Astro v7.4.7 with Static Site Generation (SSG) mode.
  - Upgraded styling pipeline to Tailwind CSS v4 using `@tailwindcss/vite` and `@tailwindcss/typography`.
- **Styling Architecture Consolidation**:
  - Consolidated styling into a 3-file system (`tokens.css`, `global.css`, `typography.css`).
  - Migrated design tokens to semantic `light-dark()` pairs with Tailwind v4 `@theme inline` mappings.
- **Note Card Presentation**:
  - Refined `NoteCard.astro` layout with a balanced two-column header: title on the left and circular rubber stamp on the right, followed by handwritten context notes in Patrick Hand pencil blue.
- **Taxonomy Engine (`/browse`)**:
  - Enhanced `metaValuesOf()` in `src/utils/browse.ts` to inspect `entry.data.meta[key]` first and cleanly fall back to top-level `entry.data[key]`, supporting top-level `category` and `tags` as browse indexes.

### Fixed

- **Scoped Ruled Paper Presentation**: Confined repeating ruled lines specifically to the note content sheet (`.paper-ruled`) rather than full-page `body`, ensuring the site header, title, stamps, and footer remain on clean paper.
- **Notebook Red Margin Line**: Restored visible pencil-red vertical margin line (`--paper-margin-line`) positioned with positive container padding (`padding-left: 3.25rem`) to prevent boundary clipping across viewports.
- **Text Baseline Rhythm Alignment**: Calibrated `--paper-rule-offset: 26px` and locked body line-height to `32px` (`var(--paper-rhythm)`) with strict integer multiple rhythm blocks so Literata text sits squarely on background rules.
- **Related Writing Heading Typography**: Fixed an issue where `.markdown-content h2` prose sizing inadvertently enlarged the "Related Writing" section header; introduced `.related-content__title` in `typography.css` matching `.backlinks__title`.
- **Colophon Documentation Accuracy**: Corrected typeface attribution from "Space Mono" to DM Mono and added Patrick Hand documentation for handwritten annotations.
- **Backlink Parsing Edge Cases**: Eliminated false-positive backlink matches by stripping fenced code blocks and inline code spans before link extraction.

### Removed

- **Legacy Styling File**: Removed `src/styles/theme.css` in favor of `tokens.css`.
- **Static Note Date Badges**: Replaced rectangular `<time>` pill badges on note cards with the circular rubber stamp impression.

---

## Breaking Changes

### 1. Configuration Architecture Split (`config.yaml` vs `template.config.ts`)

- **What Changed**: Technical template configuration (site URL, locale, SEO defaults, feature toggles, analytics, annotation layout) was separated from author configuration (`src/content/siteConfig/config.yaml`) and moved to `src/template.config.ts`.
- **Affected Users**: Anyone upgrading from earlier versions that defined `url`, `locale`, or feature flags inside `config.yaml`.
- **What No Longer Works**: Specifying `url`, `locale`, or `features` in `config.yaml` is no longer supported by the author schema.
- **Migration Required**: Move technical settings into `src/template.config.ts`. `src/content/siteConfig/config.yaml` is now reserved strictly for publication metadata, navigation, branding, and taxonomy rules.

#### Before (`src/content/siteConfig/config.yaml`):
```yaml
url: https://example.com
locale: en
features:
  darkMode: false
  search: true
  lightbox: true
```

#### After (`src/template.config.ts`):
```typescript
import type { TemplateConfig } from '@/types/config';

export const templateConfig: TemplateConfig = {
  site: {
    url: 'https://example.com',
    locale: 'en',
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

### 2. CSS Architecture Consolidation (`theme.css` Removed)

- **What Changed**: `src/styles/theme.css` has been removed. All design tokens are now consolidated in `src/styles/tokens.css` using CSS `light-dark()` functions and Tailwind CSS v4 `@theme inline` blocks.
- **Affected Users**: Anyone who directly imported or modified `src/styles/theme.css`.
- **What No Longer Works**: Importing or referencing `src/styles/theme.css` will result in a build failure.
- **Migration Required**: Direct styling overrides to `src/styles/tokens.css` (for design tokens and colors) or `src/styles/typography.css` (for reading and prose styling).

#### Before:
```css
@import './theme.css';
```

#### After (`src/styles/global.css`):
```css
@import "tailwindcss";
@import "./tokens.css";
@import "./typography.css";
```

---

### 3. Declarative Browse Index Configuration (`browse.indexes`)

- **What Changed**: The browse taxonomy engine (`src/utils/browse.ts`) requires all browsable dimensions to be explicitly declared under `browse.indexes` in `src/content/siteConfig/config.yaml`.
- **Affected Users**: Sites expecting arbitrary top-level metadata or undeclared frontmatter keys to automatically generate `/browse/[slug]` taxonomy routes.
- **What No Longer Works**: Dynamic taxonomy routes are no longer generated for undeclared frontmatter keys.
- **Migration Required**: Declare each desired browse index under `browse.indexes` with its `key`, `title`, and `slug`.

#### Before:
```yaml
# Implicit or unconfigured taxonomy routes
```

#### After (`src/content/siteConfig/config.yaml`):
```yaml
browse:
  years: true
  indexes:
    - key: place
      title: Places
      slug: places
    - key: tags
      title: Tags
      slug: tags
```

---

### 4. Node.js Engine & Astro v7 Requirements

- **What Changed**: Upgraded minimum Node.js engine requirement to `>=22.12.0` (with `>=22.23.4` recommended for full Astro v7.4+ SSG compatibility).
- **Affected Users**: Users building or deploying on Node.js 18.x or Node.js 20.x runtimes.
- **What No Longer Works**: Running `pnpm dev` or `pnpm build` on Node.js runtimes prior to 22.12.0 will fail engine checks.
- **Migration Required**: Upgrade your local Node.js environment and CI/CD deployment configuration to Node.js 22.x or later.

---

### 5. Note Card Layout & NoteStamp Integration

- **What Changed**: `NoteCard.astro` replaced the top-aligned `<time>` badge with a two-column header featuring the title and the circular rubber stamp (`NoteStamp.astro`).
- **Affected Users**: Anyone targeting the legacy date badge or card header with custom CSS selectors.
- **What No Longer Works**: Selectors targeting `.time` badges in note cards will have no effect.
- **Migration Required**: Update custom note card styling to target `.note-stamp` or customize `src/components/NoteStamp.astro`.
