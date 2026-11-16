import { templateConfig } from '@/template.config';

export function getSeason(date: Date): 'Spring' | 'Summer' | 'Monsoon' | 'Winter' {
  const m = date.getMonth() + 1;
  if (m === 3 || m === 4) return 'Spring';
  if (m === 5 || m === 6) return 'Summer';
  if (m >= 7 && m <= 9)  return 'Monsoon';
  return 'Winter';
}

export function readingTime(body: string): number {
  const words = body.trim().split(/\s+/).length;
  return Math.ceil(words / templateConfig.ui.wordsPerMinute);
}

export function formatSeriesTitle(slug: string): string {
  return slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
}

export function formatDate(date: Date, locale = templateConfig.site.locale): string {
  return date.toLocaleDateString(locale, templateConfig.ui.dateFormat);
}

export function formatMonthYear(date: Date, locale = templateConfig.site.locale): string {
  return date.toLocaleDateString(locale, templateConfig.ui.monthYearFormat);
}

/**
 * Convert a string into a URL-safe slug.
 *
 * Example:
 * "Tokyo Beyond Places" -> "tokyo-beyond-places"
 */
export function slugify(str?: string): string {
  if (!str) return "";

  return str
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Humanize a string (convert slugs/underscores to readable text)
 */
export function humanize(content: string): string {
  return content
    .replace(/^[\s_]+|[\s_]+$/g, '')
    .replace(/[_\s]+/g, ' ')
    .replace(/[-\s]+/g, ' ')
    .replace(/^[a-z]/, (m) => m.toUpperCase());
}

/**
 * Title case a string (capitalize first letter of each word)
 */
export function titleify(content: string): string {
  const humanized = humanize(content);
  return humanized
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// ── Reading time ───────────────────────────────────────────────────────────────

export interface ReadingTime {
  text: string;
  minutes: number;
  time: number;
  words: number;
}

export function calculateReadingTime(
  content: string,
  wordsPerMinute = templateConfig.ui.wordsPerMinute
): ReadingTime {
  if (!content || typeof content !== "string") {
    return { text: templateConfig.ui.readingTime(1), minutes: 1, time: 60000, words: 0 };
  }

  const plainText = content
    .replace(/^---\n[\s\S]*?\n---\n/, "") // frontmatter
    .replace(/%%[\s\S]*?%%/g, "") // obsidian comments
    .replace(/^:::[a-z]+.*$/gm, "") // directives
    .replace(/^:::$/gm, "")
    .replace(/^\[\^[^\]]+\]:.*$/gm, "") // footnote definitions
    .replace(/!\[.*?\]\(.*?\)/g, "") // markdown images
    .replace(/!\[\[.*?\]\]/g, "") // obsidian image embeds
    .replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g, "$1") // wikilinks
    .replace(/\[.*?\]\(.*?\)/g, "$1") // markdown links
    .replace(/```[\s\S]*?```/g, "") // fenced code blocks
    .replace(/`{1,3}.*?`{1,3}/gs, "") // inline code
    .replace(/#{1,6}\s+/g, "") // headings
    .replace(/[*_~`=]/g, "") // emphasis & highlights
    .replace(/\+\+([^\+\n]+)\+\+/g, "$1") // underlines
    .replace(/\n+/g, " ")
    .trim();

  const words = plainText.split(/\s+/).filter((w) => w.length > 0);
  const wordCount = words.length;
  const minutes = Math.max(1, Math.ceil(wordCount / wordsPerMinute));

  return {
    text: templateConfig.ui.readingTime(minutes),
    minutes,
    time: minutes * 60 * 1000,
    words: wordCount,
  };
}

// ── Table of contents extraction ───────────────────────────────────────────────

export interface TocHeading {
  title: string;
  slug: string;
}

/**
 * Extracts H2 headings for articles containing 3 or more H2 headings.
 * Ignores code blocks and markdown formatting inside heading text.
 */
export function extractTocHeadings(content: string): TocHeading[] {
  if (!content || typeof content !== "string") return [];

  // Strip code blocks so comments/code with ## are ignored
  const clean = content
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`[^`\n]+`/g, "");

  const matches = [...clean.matchAll(/^##\s+(.+)$/gm)];
  if (matches.length < 3) return [];

  return matches.map((m) => {
    const raw = m[1].trim();
    const title = raw
      .replace(/[*_~`=]/g, "")
      .replace(/\+\+([^\+\n]+)\+\+/g, "$1")
      .trim();
    const slug = slugify(title);
    return { title, slug };
  });
}
