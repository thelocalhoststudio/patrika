import { z } from 'astro/zod';

export type SocialIcon =
  | 'github'
  | 'mastodon'
  | 'twitter'
  | 'rss'
  | 'email'
  | 'instagram'
  | 'youtube';

export interface NavItem {
  title: string;
  url: string;
}

export interface SocialItem {
  title: string;
  url: string;
  icon?: SocialIcon;
}

/** One browsable dimension, sourced from `meta[key]` on posts/notes. */
export interface BrowseIndexConfig {
  key: string; // child key inside an entry's `meta` object
  title: string; // display title, e.g. "Places"
  slug: string; // URL segment, e.g. "places" -> /browse/places
}

export interface BrowseConfig {
  years?: boolean;
  indexes?: BrowseIndexConfig[];
}

// ── Author Config Schema (Zod) ────────────────────────────────────────────────

export const authorSchema = z.object({
  name: z.string(),
  bio: z.string().optional(),
  url: z.string().optional(),
  avatar: z.string().optional(),
});

export const navItemSchema = z.object({
  title: z.string(),
  url: z.string(),
});

export const socialItemSchema = z.object({
  title: z.string(),
  url: z.string(),
  icon: z
    .enum(['github', 'mastodon', 'twitter', 'rss', 'email', 'instagram', 'youtube'])
    .optional(),
});

export const browseIndexSchema = z.object({
  key: z.string(),
  title: z.string(),
  slug: z.string(),
});

export const browseSchema = z.object({
  years: z.boolean().optional(),
  indexes: z.array(browseIndexSchema).optional(),
});

export const annotationsSchema = z.object({
  enabled: z.boolean().optional(),
  marginFloat: z.boolean().optional(),
});

export const authorConfigSchema = z.object({
  // Site identity
  title: z.string().optional(),
  description: z.string().optional(),
  author: authorSchema.optional(),

  // Branding
  logo: z.string().optional(),
  ogImage: z.string().optional(),
  showLogo: z.boolean().optional(),

  // Navigation
  navigation: z.array(navItemSchema).optional(),
  footerLinks: z.array(navItemSchema).optional(),
  social: z.array(socialItemSchema).optional(),

  // Homepage
  heroText: z.string().optional(),
  tagline: z.string().optional(),
  notebookQuote: z.string().optional(),

  // Content display
  postsPerPage: z.number().int().positive().optional(),
  recentPosts: z.number().int().positive().optional(),
  footerCredits: z.string().optional(),

  // Discovery
  browse: browseSchema.optional(),

  // Editorial annotations & marginalia overrides
  annotations: annotationsSchema.optional(),

  // Compatibility / deprecated fields (now managed by TemplateConfig)
  url: z.string().optional(),
  locale: z.string().optional(),
});

export type RawAuthorConfig = z.infer<typeof authorConfigSchema>;

/** Fully resolved Author Configuration with guaranteed defaults */
export interface AuthorConfig {
  title: string;
  description: string;
  author: {
    name: string;
    bio?: string;
    url?: string;
    avatar?: string;
  };
  logo?: string;
  ogImage?: string;
  showLogo: boolean;
  navigation: NavItem[];
  footerLinks: NavItem[];
  social: SocialItem[];
  heroText?: string;
  tagline?: string;
  notebookQuote?: string;
  postsPerPage: number;
  recentPosts: number;
  footerCredits?: string;
  browse: {
    years: boolean;
    indexes: BrowseIndexConfig[];
  };
  annotations: {
    enabled: boolean;
    marginFloat: boolean;
  };
}

// ── Template Config Interfaces ────────────────────────────────────────────────

export type AnalyticsProvider = 'plausible' | 'ga4' | 'umami' | 'disabled';

export interface SiteTemplateConfig {
  url: string;
  locale: string;
}

export interface SeoTemplateConfig {
  titleTemplate: (pageTitle?: string, siteTitle?: string) => string;
  defaultOgImage: string;
  jsonLd: {
    enabled: boolean;
  };
}

export interface FeaturesTemplateConfig {
  darkMode: boolean;
  search: boolean;
  lightbox: boolean;
}

export interface AnalyticsTemplateConfig {
  provider: AnalyticsProvider;
  trackingId?: string;
  host?: string;
}

export interface AnnotationsTemplateConfig {
  enabled: boolean;
  font: string;
  fallbackFont: string;
  marginFloat: boolean;
  labels: {
    aside: string;
    annotation: string;
  };
}

export interface UiTemplateConfig {
  defaultFooterCredits: string;
  searchPlaceholder: string;
  emptyMessage: string;
  typeLabels: {
    essay: string;
    note: string;
    page: string;
  };
  navigation: {
    backToEssays: string;
    backToNotes: string;
    backToBrowse: string;
    backToYears: string;
    readMore: string;
    viewAll: string;
  };
  dateFormat: Intl.DateTimeFormatOptions;
  monthYearFormat: Intl.DateTimeFormatOptions;
  wordsPerMinute: number;
  readingTime: (minutes: number) => string;
}

export interface TemplateConfig {
  site: SiteTemplateConfig;
  seo: SeoTemplateConfig;
  features: FeaturesTemplateConfig;
  analytics: AnalyticsTemplateConfig;
  annotations: AnnotationsTemplateConfig;
  ui: UiTemplateConfig;
}

