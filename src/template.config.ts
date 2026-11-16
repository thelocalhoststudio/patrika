import type { TemplateConfig } from '@/types/config';

export const templateConfig: TemplateConfig = {
  // ── Site ──────────────────────────────────────────────────────────────────
  site: {
    url: 'https://patrika.pages.dev',
    locale: 'en',
  },

  // ── SEO ───────────────────────────────────────────────────────────────────
  seo: {
    titleTemplate: (pageTitle?: string, siteTitle?: string) =>
      pageTitle ? `${pageTitle} · ${siteTitle ?? 'Patrika'}` : siteTitle ?? 'Patrika',
    defaultOgImage: '/og/home.png',
    jsonLd: {
      enabled: true,
    },
  },

  // ── Features ──────────────────────────────────────────────────────────────
  features: {
    darkMode: false,
    search: true,
    lightbox: true,
  },

  // ── Analytics ─────────────────────────────────────────────────────────────
  analytics: {
    provider: 'disabled',
    trackingId: '',
    host: '',
  },

  // ── Annotations ───────────────────────────────────────────────────────────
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

  // ── UI & Editorial Texts ──────────────────────────────────────────────────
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

