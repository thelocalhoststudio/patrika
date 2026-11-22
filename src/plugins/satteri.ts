/**
 * Sätteri MDAST plugins for Patrika.
 *
 * wikilinkResolver — converts wikilink hrefs (raw title, URL-encoded) to /notes/slug paths.
 * directiveToHtml  — converts :::aside and :::annotation container directives to HTML divs.
 *
 * Both run as hastPlugins / mdastPlugins on the Sätteri processor.
 */

// ── Slugify (mirrors src/utils/text.ts#slugify exactly) ──────────────────────
function slugify(str: string): string {
  return str
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// ── HAST plugin: resolve wikilink hrefs ──────────────────────────────────────
// element visitor requires { filter, visit } shape per Sätteri HastFilteredVisitor API
export const wikilinkResolver = {
  name: 'wikilink-resolver',
  element: {
    filter: ['a'],
    visit(node: any, ctx: any) {
      const href = node.properties?.href as string | undefined;
      if (!href) return;
      // Skip absolute URLs, root-relative paths, mailto
      if (
        href.startsWith('http') ||
        href.startsWith('/') ||
        href.startsWith('mailto')
      ) return;
      // Bare same-page anchor: [[#Heading]] — lowercase/slug to match the
      // auto-generated heading id, but don't prefix a page path.
      if (href.startsWith('#')) {
        ctx.setProperty(node, 'href', `#${slugify(decodeURIComponent(href.slice(1)))}`);
        return;
      }
      // Sätteri emits wikilink href as raw URL-encoded title, optionally
      // carrying a #Heading suffix verbatim — split before slugifying so
      // the page and heading don't get merged into one slug.
      const decoded = decodeURIComponent(href);
      const hashIndex = decoded.indexOf('#');
      const page = hashIndex === -1 ? decoded : decoded.slice(0, hashIndex);
      const heading = hashIndex === -1 ? '' : decoded.slice(hashIndex + 1);
      const slug = slugify(page);
      const anchor = heading ? `#${slugify(heading)}` : '';
      ctx.setProperty(node, 'href', `/notes/${slug}${anchor}`);
    },
  },
};

// ── MDAST plugin: Obsidian text formatting & Pencil Underline ─────────────────
// Wikilinks and image embeds are handled natively by Sätteri's `wikilinks`
// feature; %%comments%%, ==highlights==, and ++underlines++ are handled here.

const FORMAT_REGEX = /(?<=^|[\s\p{P}\p{S}])(?:==([^\s=](?:[\s\S]*?[^\s=])?)==|\+\+([^\s\+](?:[\s\S]*?[^\s\+])?)\+\+)(?=[\s\p{P}\p{S}]|$)/gu;

/**
 * Splits a text run into text, mark, and pencil underline AST nodes.
 * Supports arbitrary mutual nesting (e.g., ==highlight with ++underline++==).
 */
export function splitMarks(value: string): any[] | null {
  const stripped = value.replace(/%%[\s\S]*?%%/g, '');
  const out: any[] = [];
  let last = 0;

  for (const m of stripped.matchAll(FORMAT_REGEX)) {
    if (m.index > last) {
      out.push({ type: 'text', value: stripped.slice(last, m.index) });
    }

    const isHighlight = m[1] !== undefined;
    const content = isHighlight ? m[1] : m[2];
    const innerChildren = splitMarks(content) ?? [{ type: 'text', value: content }];

    out.push({
      type: 'emphasis',
      data: isHighlight
        ? { hName: 'mark', hProperties: { className: ['editorial-highlight'] } }
        : { hName: 'span', hProperties: { className: ['editorial-underline'] } },
      children: innerChildren,
    });

    last = m.index + m[0].length;
  }

  if (last === 0) {
    if (stripped !== value) return [{ type: 'text', value: stripped }];
    return null;
  }

  if (last < stripped.length) {
    out.push({ type: 'text', value: stripped.slice(last) });
  }

  return out;
}

export const obsidianTextFormatting = {
  name: 'obsidian-text-formatting',
  text(node: any, ctx: any) {
    const parts = splitMarks(node.value ?? '');
    if (parts) {
      ctx.replaceNode(node, parts);
    }
  },
};

// ── MDAST plugin: Pencil underline (++underlined text++) ───────────────────────
// Backward-compatible alias for obsidianTextFormatting.
export const pencilUnderline = obsidianTextFormatting;

// ── HAST plugin: blockquote attribution ──────────────────────────────────────
// Detects if the final paragraph of a blockquote starts with an em dash (— or --)
// and tags it with .editorial-attribution for restrained typography.
export const blockquoteAttribution = {
  name: 'blockquote-attribution',
  element: {
    filter: ['blockquote'],
    visit(node: any, ctx: any) {
      const pElements = (node.children ?? []).filter(
        (c: any) => c.type === 'element' && c.tagName === 'p'
      );
      if (!pElements.length) return;
      const lastP = pElements[pElements.length - 1];
      const text = ctx.textContent(lastP).trim();
      if (text.startsWith('—') || text.startsWith('--')) {
        const existingClass = Array.isArray(lastP.properties?.className)
          ? lastP.properties.className
          : [];
        ctx.setProperty(lastP, 'className', [
          ...existingClass,
          'editorial-attribution',
          'blockquote__attribution',
        ]);
      }
    },
  },
};

// ── MDAST plugin: convert directives to AST container blocks & inline marks ──
export const directiveToHtml = {
  name: 'directive-to-html',
  textDirective(node: any, ctx: any) {
    if (node.name === 'circle') {
      ctx.replaceNode(node, {
        type: 'emphasis',
        data: {
          hName: 'span',
          hProperties: { className: ['editorial-circle'] },
        },
        children: node.children,
      });
      return;
    }
    if (node.name === 'squiggle') {
      ctx.replaceNode(node, {
        type: 'emphasis',
        data: {
          hName: 'span',
          hProperties: { className: ['editorial-squiggle'] },
        },
        children: node.children,
      });
      return;
    }
    if (node.name === 'sparkle') {
      ctx.replaceNode(node, {
        type: 'emphasis',
        data: {
          hName: 'span',
          hProperties: { className: ['editorial-sparkle'] },
        },
        children: node.children,
      });
      return;
    }
  },
  leafDirective(node: any, ctx: any) {
    if (node.name !== 'pencil-divider') return;
    ctx.replaceNode(node, {
      type: 'thematicBreak',
      data: {
        hName: 'hr',
        hProperties: { className: ['editorial-divider'] },
      },
    });
  },
  containerDirective(node: any, ctx: any) {
    if (node.name === 'pencil-divider') {
      ctx.replaceNode(node, {
        type: 'thematicBreak',
        data: {
          hName: 'hr',
          hProperties: { className: ['editorial-divider'] },
        },
      });
      return;
    }

    const name: string = node.name;
    if (name !== 'aside' && name !== 'annotation') return;

    const labelNode = {
      type: 'paragraph',
      data: {
        hName: 'span',
        hProperties: { className: ['marginalia__label', `${name}__label`] },
      },
      children: [{ type: 'text', value: name }],
    };

    const children: any[] = [labelNode, ...(Array.isArray(node.children) ? node.children : [])];

    const date: string | undefined = node.attributes?.date;
    if (date) {
      children.push({
        type: 'paragraph',
        data: {
          hName: 'span',
          hProperties: { className: ['marginalia__date', `${name}__date`] },
        },
        children: [{ type: 'text', value: String(date) }],
      });
    }

    ctx.replaceNode(node, {
      type: 'blockquote',
      data: {
        hName: 'div',
        hProperties: { className: ['marginalia', `marginalia--${name}`, name] },
      },
      children,
    });
  },
};
