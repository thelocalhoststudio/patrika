# Configuration Guide

Patrika separates configuration into two distinct layers based on ownership:

1. **Layer 1: Author Configuration (`src/content/siteConfig/config.yaml`)**: Personal identity, site branding, navigation links, and taxonomy indexes.
2. **Layer 2: Template Configuration (`src/template.config.ts`)**: Technical settings, production canonical URL, SEO defaults, feature toggles, and UI microcopy.

---

## Layer 1 — Author Configuration (`config.yaml`)

- **File location**: `src/content/siteConfig/config.yaml`
- **Schema & Validation**: `authorConfigSchema` in `src/types/config.ts` validated via the Astro `siteConfig` content collection loader.
- **Default Fallbacks**: `src/config/defaults.ts`.
- **Runtime Access**: Presentation components access author config asynchronously via `await getConfig()` from `@/config/getConfig` (or `@/utils/config`).

Only include the fields you wish to customize. Missing properties fall back to the defaults.

### Complete Reference Example

```yaml
- id: config

  # ── Site Identity ───────────────────────────────────────────────────────────
  title: "Patrika"
  description: "A field notebook, kept in the open"

  author:
    name: "The Localhost Studio"
    bio: "A short line about who you are and what you write about."
    url: "https://amitkul.in"
    avatar: "/images/avatar.jpg"

  # ── Branding ────────────────────────────────────────────────────────────────
  showLogo: false
  # logo: "/images/logo.svg"
  # ogImage: "/images/og-default.jpg"

  # ── Navigation & Header ─────────────────────────────────────────────────────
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

  # ── Footer Links ────────────────────────────────────────────────────────────
  footerLinks:
    - title: "Now"
      url: "/now"
    - title: "Colophon"
      url: "/colophon"
    - title: "RSS"
      url: "/rss.xml"

  # ── Social Media Links ──────────────────────────────────────────────────────
  # Supported icons: github, mastodon, twitter, rss, email, instagram, youtube
  social:
    - title: "GitHub"
      url: "https://github.com/thelocalhoststudio"
      icon: "github"
    - title: "RSS"
      url: "/rss.xml"
      icon: "rss"

  # ── Homepage Configuration ──────────────────────────────────────────────────
  heroText: "Notes, observations, and the occasional long read."
  tagline: "attention · craft · slowness"
  notebookQuote: ""

  # ── Content Display ─────────────────────────────────────────────────────────
  postsPerPage: 8
  recentPosts: 4
  footerCredits: ""

  # ── Discovery & Browse System ───────────────────────────────────────────────
  browse:
    years: true
    indexes:
      - key: "place"
        title: "Places"
        slug: "places"
      - key: "trip"
        title: "Trips"
        slug: "trips"

  # ── Editorial Annotations ───────────────────────────────────────────────────
  annotations:
    enabled: true
    marginFloat: true
```

### Merging & Precedence Rules

When `await getConfig()` resolves:
- **Scalars & Strings**: Missing scalar fields automatically fall back to `defaultAuthorConfig` in `src/config/defaults.ts`.
- **Objects (`author`, `browse`, `annotations`)**: Deep-merged with defaults so partial overrides do not erase unspecified sibling keys.
- **Arrays (`navigation`, `footerLinks`, `social`)**: Completely replaced by author-provided arrays. Explicitly supplying an empty array (`navigation: []`) preserves an empty list.

---

## Layer 2 — Template Configuration (`template.config.ts`)

- **File location**: `src/template.config.ts`
- **Access**: Direct, static import (`import { templateConfig } from '@/template.config'`).

Controls technical site infrastructure, feature flags, and UI text strings.

### Annotated Reference

```typescript
import type { TemplateConfig } from '@/types/config';

export const templateConfig: TemplateConfig = {
  // ── Site & Domain ──────────────────────────────────────────────────────────
  site: {
    // Crucial: Set to your canonical domain (e.g. 'https://my-notebook.com')
    // Drives astro.config.mjs, sitemaps, canonical tags, and OG image URLs.
    url: 'https://patrika.pages.dev',
    locale: 'en',
  },

  // ── SEO & Meta ─────────────────────────────────────────────────────────────
  seo: {
    titleTemplate: (pageTitle?: string, siteTitle?: string) =>
      pageTitle ? `${pageTitle} · ${siteTitle ?? 'Patrika'}` : siteTitle ?? 'Patrika',
    defaultOgImage: '/og/home.png',
    jsonLd: {
      enabled: true,
    },
  },

  // ── Feature Toggles ────────────────────────────────────────────────────────
  features: {
    darkMode: false,  // Set true to enable user-facing dark mode toggle
    search: true,    // Enables Pagefind client-side search dialog
    lightbox: true,  // Enables GLightbox for inline photos and galleries
  },

  // ── Analytics ──────────────────────────────────────────────────────────────
  analytics: {
    provider: 'disabled', // 'plausible' | 'ga4' | 'umami' | 'disabled'
    trackingId: '',
    host: '',
  },

  // ── Marginalia Layout ──────────────────────────────────────────────────────
  annotations: {
    enabled: true,
    font: 'Patrick Hand',
    fallbackFont: 'serif',
    marginFloat: true,
    labels: {
      aside: 'aside',
      annotation: 'annotation',
    },
  },

  // ── UI Microcopy & Formatting ──────────────────────────────────────────────
  ui: {
    defaultFooterCredits: 'Astro · Tailwind',
    searchPlaceholder: 'Search',
    emptyMessage: 'Nothing here yet.',
    typeLabels: {
      essay: 'Essay',
      note: 'Note',
      page: 'Page',
    },
    navigation: {
      backToEssays: '← Essays',
      backToNotes: '← Notes',
      backToBrowse: '← Browse',
      backToYears: '← Years',
      readMore: 'Read →',
      viewAll: 'View All →',
    },
    dateFormat: {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    },
    monthYearFormat: {
      month: 'short',
      year: 'numeric',
    },
    wordsPerMinute: 200,
    readingTime: (minutes: number) => `${minutes} min read`,
  },
};

export default templateConfig;
```

---

## When to Rebuild vs Hot-Reload

| Configuration File | Change Type | Effect |
| :--- | :--- | :--- |
| `src/content/siteConfig/config.yaml` | Editing title, links, navigation, author bio | **Hot-reloads instantly** during `pnpm dev`. |
| `src/template.config.ts` | Changing `site.url` | Requires **restarting dev server** (`pnpm dev`) because `astro.config.mjs` consumes `templateConfig.site.url` on startup. |
| `src/template.config.ts` | Editing UI strings, formats | Hot-reloads on next page view. |
| `src/styles/tokens.css` | Changing CSS variables or design tokens | Hot-reloads instantly via Vite. |
