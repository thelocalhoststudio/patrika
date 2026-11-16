import { getCollection, type CollectionEntry } from "astro:content";
import { getAssetPath } from "./url";
import { slugify } from "./text";

import { POSTS_PATH, PAGES_PATH, NOTES_PATH } from "../content.config";
export type Post = CollectionEntry<"posts">;
export type Page = CollectionEntry<"pages">;
export type Note = CollectionEntry<"notes">;

export type AnyEntry = {
  id: string;
  published: Date;
  title: string;
  href: string;
  collection: 'posts' | 'notes';
  category?: string;
  tags?: string[];
  color?: string;
};

export type AnyCollectionEntry = Post | Note;

let postsCache: Post[] | null = null;
let pagesCache: Page[] | null = null;
let notesCache: Note[] | null = null;

function isVisiblePost(post: Post): boolean {
  // Show everything in development
  if (import.meta.env.DEV) {
    return true;
  }

  const isDraft = post.data.draft;

  const isFuturePost =
    new Date(post.data.published).getTime() >
    Date.now();

  return !isDraft && !isFuturePost;
}

function sortPosts(posts: Post[]): Post[] {
  return posts.sort((a, b) => {
    const aDate = new Date(
      a.data.updated ?? a.data.published
    ).getTime();

    const bDate = new Date(
      b.data.updated ?? b.data.published
    ).getTime();

    return bDate - aDate;
  });
}

export async function getAllPosts(): Promise<Post[]> {
  if (postsCache) {
    return postsCache;
  }

  const posts = await getCollection(
    "posts",
    isVisiblePost
  );

  postsCache = sortPosts(posts);

  return postsCache;
}

// ── Pages ──────────────────────────────────────────────────────────────────────

function sortPages(pages: Page[]): Page[] {
  return pages.sort((a, b) => {
    const aDate = new Date(a.data.updated ?? 0).getTime();
    const bDate = new Date(b.data.updated ?? 0).getTime();
    return bDate - aDate;
  });
}

export async function getAllPages(): Promise<Page[]> {
  if (pagesCache) {
    return pagesCache;
  }

  const pages = await getCollection("pages");

  pagesCache = sortPages(pages);

  return pagesCache;
}

// ── Notes ──────────────────────────────────────────────────────────────────────

function isVisibleNote(note: Note): boolean {
  if (import.meta.env.DEV) {
    return true;
  }

  const isFutureNote =
    new Date(note.data.published).getTime() > Date.now();

  return !isFutureNote;
}

function sortNotes(notes: Note[]): Note[] {
  return notes.sort((a, b) => {
    const aDate = new Date(
      a.data.updated ?? a.data.published
    ).getTime();

    const bDate = new Date(
      b.data.updated ?? b.data.published
    ).getTime();

    return bDate - aDate;
  });
}

export async function getAllNotes(): Promise<Note[]> {
  if (notesCache) {
    return notesCache;
  }

  const notes = await getCollection("notes", isVisibleNote);

  notesCache = sortNotes(notes);

  return notesCache;
}

/**
 * Posts and notes combined, sorted by published desc. The one shared source
 * of "every entry" for the archive and browse pages.
 */
export async function getAllEntries(): Promise<(Post | Note)[]> {
  const [posts, notes] = await Promise.all([getAllPosts(), getAllNotes()]);

  return [...posts, ...notes].sort(
    (a, b) => b.data.published.valueOf() - a.data.published.valueOf()
  );
}

/**
 * Remove hidden folders and normalize directory segments.
 *
 * Example:
 * posts/_2026/Japan Beyond Places.md
 * -> []
 *
 * posts/travel/Japan/Tokyo.md
 * -> ["travel", "japan"]
 */
export function getPostPathSegments(
  filePath?: string
): string[] {
  if (!filePath) {
    return [];
  }

  return filePath
    .replace(POSTS_PATH, "")
    .split("/")
    .filter(Boolean)
    .filter((segment) => !segment.startsWith("_"))
    .slice(0, -1)
    .map(slugify);
}

/**
 * Get the final slug segment from Astro content entry ID.
 *
 * Example:
 * "travel/tokyo-beyond-places"
 * -> "tokyo-beyond-places"
 */
export function getPostSlugSegment(id: string): string {
  const segments = id.split("/");

  return segments.at(-1) ?? id;
}

/**
 * Generate nested slug path from file structure.
 *
 * Example:
 * travel/japan/tokyo.md
 * -> "travel/japan/tokyo"
 */
export function getPostSlugPath(
  id: string,
  filePath?: string
): string {
  const segments = getPostPathSegments(filePath);

  const slug =
    slugify(getPostSlugSegment(id));

  return segments.length > 0
    ? [...segments, slug].join("/")
    : slug;
}

/**
 * Route param slug used in getStaticPaths().
 *
 * Example:
 * "/travel/japan/tokyo"
 */
export function getPostSlug(
  id: string,
  filePath?: string
): string {
  return `/${getPostSlugPath(id, filePath)}`;
}

export function getPagePathSegments(
  filePath?: string
): string[] {
  if (!filePath) {
    return [];
  }

  return filePath
    .replace(PAGES_PATH, "")
    .split("/")
    .filter(Boolean)
    .filter((segment) => !segment.startsWith("_"))
    .slice(0, -1)
    .map(slugify);
}

export function getPageSlugPath(
  id: string,
  filePath?: string
): string {
  const segments = getPagePathSegments(filePath);
  const slug = slugify(getPostSlugSegment(id));

  return segments.length > 0
    ? [...segments, slug].join("/")
    : slug;
}

export function getPageSlug(
  id: string,
  filePath?: string
): string {
  return `/${getPageSlugPath(id, filePath)}`;
}

/**
 * Full page URL — pages are served at the root (no /pages/ prefix).
 *
 * Example:
 * "about" -> "/about"
 */
export function getPageUrl(
  id: string,
  filePath?: string
): string {
  return getAssetPath(getPageSlugPath(id, filePath));
}

/**
 * Full post URL.
 *
 * Example:
 * "/posts/travel/japan/tokyo"
 */
export function getPostUrl(
  id: string,
  filePath?: string
): string {
  return getAssetPath(
    `posts/${getPostSlugPath(id, filePath)}`
  );
}

/**
 * Remove hidden folders and normalize directory segments for notes.
 *
 * Example:
 * notes/_drafts/on-attention.md
 * -> []
 *
 * notes/tech/self-hosting.md
 * -> ["tech"]
 */
export function getNotePathSegments(
  filePath?: string
): string[] {
  if (!filePath) {
    return [];
  }

  return filePath
    .replace(NOTES_PATH, "")
    .split("/")
    .filter(Boolean)
    .filter((segment) => !segment.startsWith("_"))
    .slice(0, -1)
    .map(slugify);
}

/**
 * Generate nested slug path from note file structure.
 *
 * Example:
 * tech/self-hosting.md
 * -> "tech/self-hosting"
 */
export function getNoteSlugPath(
  id: string,
  filePath?: string
): string {
  const segments = getNotePathSegments(filePath);
  const slug = slugify(getPostSlugSegment(id));

  return segments.length > 0
    ? [...segments, slug].join("/")
    : slug;
}

/**
 * Route param slug used in getStaticPaths() for notes.
 *
 * Example:
 * "/tech/self-hosting"
 */
export function getNoteSlug(
  id: string,
  filePath?: string
): string {
  return `/${getNoteSlugPath(id, filePath)}`;
}

/**
 * Full note URL.
 *
 * Example:
 * "/notes/tech/self-hosting"
 */
export function getNoteUrl(
  id: string,
  filePath?: string
): string {
  return getAssetPath(
    `notes/${getNoteSlugPath(id, filePath)}`
  );
}

export interface BacklinkEntry {
  title: string;
  slug: string;
  url: string;
  collection: "posts" | "notes";
  date: Date;
}

/**
 * Builds a build-time bidirectional link map across Posts and Notes.
 * Supports:
 * - Post -> Note
 * - Note -> Post
 * - Post -> Post
 * - Note -> Note
 *
 * Deduplicates references per source document, resolves canonical URLs,
 * and keys by both `collection:slug` and bare `slug`.
 */
export async function buildBacklinkMap(): Promise<Map<string, BacklinkEntry[]>> {
  const [posts, notes] = await Promise.all([getAllPosts(), getAllNotes()]);
  const allSources: (Post | Note)[] = [...posts, ...notes];

  const noteSlugSet = new Set(notes.map((n) => getNoteSlugPath(n.id, n.filePath)));
  const postSlugSet = new Set(posts.map((p) => getPostSlugPath(p.id, p.filePath)));

  const map = new Map<string, BacklinkEntry[]>();

  for (const source of allSources) {
    const isPost = source.collection === "posts";
    const sourceSlug = isPost
      ? getPostSlugPath(source.id, source.filePath)
      : getNoteSlugPath(source.id, source.filePath);
    const sourceUrl = isPost
      ? getPostUrl(source.id, source.filePath)
      : getNoteUrl(source.id, source.filePath);

    const sourceEntry: BacklinkEntry = {
      title: source.data.title,
      slug: sourceSlug,
      url: sourceUrl,
      collection: source.collection as "posts" | "notes",
      date: source.data.published,
    };

    const referencedKeys = new Set<string>();
    // Pre-strip fenced code blocks and inline code spans to avoid false-positive backlinks
    const rawBody = source.body ?? "";
    const cleanBody = rawBody
      .replace(/```[\s\S]*?```/g, "")
      .replace(/`[^`\n]+`/g, "");

    // 1. Wikilinks: [[Target]], [[Target|Alias]], [[Target#Heading]]
    for (const match of cleanBody.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)) {
      const target = match[1].split('#')[0].trim();
      if (!target) continue;
      const targetSlug = slugify(target);
      if (!targetSlug) continue;

      // Self-reference check
      if (sourceSlug === targetSlug) continue;

      // Only resolve against existing content targets (notes take precedence)
      if (noteSlugSet.has(targetSlug)) {
        referencedKeys.add(`notes:${targetSlug}`);
      } else if (postSlugSet.has(targetSlug)) {
        referencedKeys.add(`posts:${targetSlug}`);
      }
    }

    // 2. Markdown links targeting notes: [text](/notes/slug) or [text](../notes/slug)
    for (const match of cleanBody.matchAll(/\[([^\]]+)\]\((?:\/|\.\.\/)?notes\/([^)#?]+)/g)) {
      const targetSlug = match[2].trim().replace(/^\/+|\/+$/g, '').split('/').map(slugify).join('/');
      if (targetSlug && !(source.collection === "notes" && targetSlug === sourceSlug)) {
        if (noteSlugSet.has(targetSlug)) {
          referencedKeys.add(`notes:${targetSlug}`);
        }
      }
    }

    // 3. Markdown links targeting posts: [text](/posts/slug) or [text](../posts/slug)
    for (const match of cleanBody.matchAll(/\[([^\]]+)\]\((?:\/|\.\.\/)?posts\/([^)#?]+)/g)) {
      const targetSlug = match[2].trim().replace(/^\/+|\/+$/g, '').split('/').map(slugify).join('/');
      if (targetSlug && !(source.collection === "posts" && targetSlug === sourceSlug)) {
        if (postSlugSet.has(targetSlug)) {
          referencedKeys.add(`posts:${targetSlug}`);
        }
      }
    }

    // Populate backlink map with deduplicated entries
    for (const key of referencedKeys) {
      const parts = key.split(':');
      const bareSlug = parts[1] ?? key;

      // Key by specific collection:slug
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(sourceEntry);

      // Also key by bare slug for backward-compatible lookups
      if (!map.has(bareSlug)) map.set(bareSlug, []);
      const bareList = map.get(bareSlug)!;
      if (!bareList.some((e) => e.url === sourceEntry.url)) {
        bareList.push(sourceEntry);
      }
    }
  }

  // Deterministically sort incoming backlinks by date descending, then title
  for (const list of map.values()) {
    list.sort((a, b) => b.date.valueOf() - a.date.valueOf() || a.title.localeCompare(b.title));
  }

  return map;
}

export interface RelatedOptions {
  limit?: number; // default: 3
  types?: ("posts" | "notes")[]; // optional filter
}

export interface ScoredEntry {
  entry: Post | Note;
  score: number;
}

/**
 * Deterministically computes related entries based on shared taxonomy terms:
 * - Shared tags: +2 per matching tag
 * - Shared metadata values (e.g. place, trip): +2 per matching meta value
 * - Shared category: +1 if categories match
 *
 * Excludes:
 * - Current entry (by id)
 * - Candidates with zero score
 *
 * Deterministic ordering:
 * - Score descending (highest score first)
 * - Publication date descending (newest first)
 * - ID ascending (stable tie-breaker)
 */
export async function getRelatedEntries(
  currentEntry: Post | Note,
  allEntries?: (Post | Note)[],
  options: RelatedOptions = {}
): Promise<(Post | Note)[]> {
  const limit = options.limit ?? 3;
  if (limit <= 0) return [];

  const entries = allEntries ?? (await getAllEntries());

  // Normalize current entry tags
  const currentTags = new Set(
    (currentEntry.data.tags ?? []).map((t) => slugify(t)).filter(Boolean)
  );

  // Normalize current entry category
  const currentCategory = currentEntry.data.category
    ? slugify(currentEntry.data.category)
    : undefined;

  // Normalize current entry meta values (excluding "category" to avoid double-counting)
  const currentMetaMap = new Map<string, Set<string>>();
  if (currentEntry.data.meta && typeof currentEntry.data.meta === "object") {
    for (const [key, rawVal] of Object.entries(currentEntry.data.meta)) {
      if (key === "category" || slugify(key) === "category") continue;
      const vals = Array.isArray(rawVal) ? rawVal : [rawVal];
      const normSet = new Set(
        vals.map((v) => slugify(String(v))).filter(Boolean)
      );
      if (normSet.size > 0) {
        currentMetaMap.set(key, normSet);
      }
    }
  }

  const scored: ScoredEntry[] = [];
  const seenCandidateIds = new Set<string>();

  for (const candidate of entries) {
    // 1. Exclude self
    if (candidate.id === currentEntry.id) continue;

    // 2. Exclude drafts
    if (candidate.data.draft) continue;

    // 3. Exclude duplicate candidates
    if (seenCandidateIds.has(candidate.id)) continue;
    seenCandidateIds.add(candidate.id);

    // 4. Filter by type if requested
    if (options.types && !options.types.includes(candidate.collection as "posts" | "notes")) {
      continue;
    }

    let score = 0;

    // 5. Shared tags: +2 per distinct matching tag
    if (currentTags.size > 0 && candidate.data.tags) {
      const candidateTags = new Set(
        candidate.data.tags.map((t) => slugify(t)).filter(Boolean)
      );
      for (const tag of candidateTags) {
        if (currentTags.has(tag)) {
          score += 2;
        }
      }
    }

    // 6. Shared meta values: +2 per distinct matching meta value (exact key & value match)
    if (currentMetaMap.size > 0 && candidate.data.meta) {
      for (const [key, currentVals] of currentMetaMap.entries()) {
        const candidateRaw = candidate.data.meta[key];
        if (candidateRaw !== undefined && candidateRaw !== null) {
          const candidateVals = Array.isArray(candidateRaw) ? candidateRaw : [candidateRaw];
          const candidateNormVals = new Set(
            candidateVals.map((v) => slugify(String(v))).filter(Boolean)
          );
          for (const normCv of candidateNormVals) {
            if (currentVals.has(normCv)) {
              score += 2;
            }
          }
        }
      }
    }

    // 7. Shared category: +1 if match
    if (
      currentCategory &&
      candidate.data.category &&
      slugify(candidate.data.category) === currentCategory
    ) {
      score += 1;
    }

    // 8. Minimum qualifying score threshold: 2
    // Category only (+1) does not qualify; at least one shared tag (+2) or metadata pair (+2) is required.
    if (score >= 2) {
      scored.push({ entry: candidate, score });
    }
  }

  // Deterministic sort:
  // 1. Score descending
  // 2. Publication date descending
  // 3. Candidate ID ascending
  scored.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    const dateDiff = b.entry.data.published.valueOf() - a.entry.data.published.valueOf();
    if (dateDiff !== 0) {
      return dateDiff;
    }
    return a.entry.id.localeCompare(b.entry.id);
  });

  return scored.slice(0, limit).map((s) => s.entry);
}

export async function getSeriesArticles(series: string) {
  const posts = await getAllPosts();
  return posts
    .filter((p) => p.data.series === series)
    .sort((a, b) => {
      // 1. Explicit seriesOrder takes precedence
      if (a.data.seriesOrder !== undefined && b.data.seriesOrder !== undefined) {
        if (a.data.seriesOrder !== b.data.seriesOrder) {
          return a.data.seriesOrder - b.data.seriesOrder;
        }
      } else if (a.data.seriesOrder !== undefined) {
        return -1;
      } else if (b.data.seriesOrder !== undefined) {
        return 1;
      }

      // 2. Default ordering: publication date chronological ascending
      const dateDiff = a.data.published.valueOf() - b.data.published.valueOf();
      if (dateDiff !== 0) return dateDiff;

      // 3. Deterministic fallback
      return a.id.localeCompare(b.id);
    });
}

export async function getSeriesInfo(currentPostId: string, series: string) {
  const seriesPosts = await getSeriesArticles(series);
  const index = seriesPosts.findIndex((p) => p.id === currentPostId);
  return {
    posts: seriesPosts,
    index,
    total: seriesPosts.length,
    prev: index > 0 ? seriesPosts[index - 1] : undefined,
    next: index >= 0 && index < seriesPosts.length - 1 ? seriesPosts[index + 1] : undefined,
  };
}

// ── Grouping ───────────────────────────────────────────────────────────────────

export function getPostsGroupedByYear(
  entries: Post[]
): [string, Post[]][] {
  const grouped = entries.reduce<Record<string, Post[]>>((acc, entry) => {
    const year = entry.data.published.getFullYear().toString();
    (acc[year] ??= []).push(entry);
    return acc;
  }, {});

  for (const year in grouped) {
    grouped[year].sort(
      (a, b) => b.data.published.valueOf() - a.data.published.valueOf()
    );
  }

  return Object.entries(grouped).sort(
    ([a], [b]) => Number(b) - Number(a)
  );
}

export function getNotesGroupedByYear(
  entries: Note[]
): [string, Note[]][] {
  const grouped = entries.reduce<Record<string, Note[]>>((acc, entry) => {
    const year = entry.data.published.getFullYear().toString();
    (acc[year] ??= []).push(entry);
    return acc;
  }, {});

  for (const year in grouped) {
    grouped[year].sort(
      (a, b) => b.data.published.valueOf() - a.data.published.valueOf()
    );
  }

  return Object.entries(grouped).sort(
    ([a], [b]) => Number(b) - Number(a)
  );
}
