/**
 * Browse utilities.
 *
 * Purely mechanical: these functions read whatever key they're given out of
 * an entry's `meta` object or top-level properties and compare slugs.
 * They assign no meaning to any key — "place", "trip", or anything else is
 * only ever a config value passed in by the caller (see config.yaml's `browse.indexes`).
 */

import type { Post, Note } from "./content";
import { slugify } from "./text";
import { getAssetPath } from "./url";
import type { BrowseIndexConfig } from "@/types/config";

export type Entry = Post | Note;

export interface BrowseValue {
  value: string;
  slug:  string;
}

export interface TaxonomyTermLink {
  key: string;            // dimension key, e.g. "place"
  dimensionTitle: string; // e.g. "Places"
  dimensionSlug: string;  // e.g. "places"
  value: string;          // e.g. "Osaka"
  valueSlug: string;      // e.g. "osaka"
  href: string;           // e.g. "/browse/places/osaka"
}

/**
 * Extracts values for a given key from an entry.
 * Checks `entry.data.meta[key]` first, then falls back to top-level `entry.data[key]`.
 * Trims strings and filters out empty values.
 */
export function metaValuesOf(entry: Entry, key: string): string[] {
  // 1. Check entry.data.meta?.[key] first
  const metaVal = entry.data.meta?.[key];
  if (metaVal !== undefined && metaVal !== null) {
    const rawArr = Array.isArray(metaVal) ? metaVal : [metaVal];
    const cleaned = rawArr
      .map((v) => (v !== undefined && v !== null ? String(v).trim() : ""))
      .filter((v) => v.length > 0);
    if (cleaned.length > 0) {
      return cleaned;
    }
  }

  // 2. Fall back to top-level entry.data[key] (e.g. for category or tags)
  const directVal = (entry.data as Record<string, any>)[key];
  if (directVal !== undefined && directVal !== null) {
    const rawArr = Array.isArray(directVal) ? directVal : [directVal];
    return rawArr
      .map((v) => (v !== undefined && v !== null ? String(v).trim() : ""))
      .filter((v) => v.length > 0);
  }

  return [];
}

/**
 * Every unique value configured `key` takes across the given entries,
 * sorted alphabetically. Each value carries its slug (for linking to
 * /browse/<indexSlug>/<valueSlug>).
 */
export function getMetaValues(entries: Entry[], key: string): BrowseValue[] {
  const bySlug = new Map<string, string>();

  for (const entry of entries) {
    for (const value of metaValuesOf(entry, key)) {
      const slug = slugify(value);
      if (slug && !bySlug.has(slug)) {
        bySlug.set(slug, value);
      }
    }
  }

  return Array.from(bySlug, ([slug, value]) => ({ slug, value })).sort(
    (a, b) => a.value.localeCompare(b.value)
  );
}

/** Entries whose `meta[key]` or top-level `[key]` (flattened) includes the given value slug. */
export function filterByMetaSlug(
  entries: Entry[],
  key: string,
  valueSlug: string
): Entry[] {
  return entries.filter((entry) =>
    metaValuesOf(entry, key).some((value) => slugify(value) === valueSlug)
  );
}

/** Unique publication years across the given entries, newest first. */
export function getYears(entries: Entry[]): string[] {
  const years = new Set(
    entries.map((entry) => String(entry.data.published.getFullYear()))
  );

  return Array.from(years).sort((a, b) => Number(b) - Number(a));
}

/** Entries published in the given year. */
export function filterByYear(entries: Entry[], year: string): Entry[] {
  return entries.filter(
    (entry) => String(entry.data.published.getFullYear()) === year
  );
}

/**
 * Returns all configured taxonomy links for a given entry.
 * Only returns links for dimensions explicitly configured in browse.indexes.
 */
export function getEntryTaxonomyLinks(
  entry: Entry,
  configuredIndexes: BrowseIndexConfig[] = []
): TaxonomyTermLink[] {
  const links: TaxonomyTermLink[] = [];
  const seen = new Set<string>();

  for (const index of configuredIndexes) {
    const values = metaValuesOf(entry, index.key);
    for (const val of values) {
      const valSlug = slugify(val);
      const linkKey = `${index.key}:${valSlug}`;
      if (valSlug && !seen.has(linkKey)) {
        seen.add(linkKey);
        links.push({
          key: index.key,
          dimensionTitle: index.title,
          dimensionSlug: index.slug,
          value: val,
          valueSlug: valSlug,
          href: getAssetPath(`browse/${index.slug}/${valSlug}`),
        });
      }
    }
  }

  return links;
}
