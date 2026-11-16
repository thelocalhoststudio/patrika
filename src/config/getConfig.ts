import { getCollection } from 'astro:content';
import { defaultAuthorConfig } from './defaults';
import type { AuthorConfig, RawAuthorConfig } from '@/types/config';

export async function getConfig(): Promise<AuthorConfig> {
  const entries = await getCollection('siteConfig');
  const userConfig = (entries.find((e) => e.id === 'config')?.data ?? {}) as RawAuthorConfig;

  return {
    ...defaultAuthorConfig,
    ...userConfig,

    // Deep merge author so partial overrides don't wipe sibling defaults
    author: {
      ...defaultAuthorConfig.author,
      ...(userConfig.author ?? {}),
    },

    // Arrays: replace with author-provided array if defined; preserve explicitly empty arrays
    navigation: Array.isArray(userConfig.navigation)
      ? userConfig.navigation
      : defaultAuthorConfig.navigation,

    footerLinks: Array.isArray(userConfig.footerLinks)
      ? userConfig.footerLinks
      : defaultAuthorConfig.footerLinks,

    social: Array.isArray(userConfig.social)
      ? userConfig.social
      : defaultAuthorConfig.social,

    // Discovery settings: preserve unspecified defaults
    browse: {
      years:
        userConfig.browse?.years !== undefined
          ? userConfig.browse.years
          : defaultAuthorConfig.browse.years,
      indexes: Array.isArray(userConfig.browse?.indexes)
        ? userConfig.browse.indexes
        : defaultAuthorConfig.browse.indexes,
    },

    // Editorial annotations & marginalia overrides
    annotations: {
      enabled:
        userConfig.annotations?.enabled !== undefined
          ? userConfig.annotations.enabled
          : defaultAuthorConfig.annotations.enabled,
      marginFloat:
        userConfig.annotations?.marginFloat !== undefined
          ? userConfig.annotations.marginFloat
          : defaultAuthorConfig.annotations.marginFloat,
    },
  };
}

