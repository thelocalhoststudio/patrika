/**
 * Sätteri HAST plugins for rendering Markdown footnotes as editorial margin notes.
 *
 * collectFootnotes — scans <section data-footnotes>, extracts footnote definitions,
 *   strips backref links, measures content length (>200 chars triggers compact mode),
 *   stores definitions on ctx.data.footnoteDefs, and removes the bottom footnotes section.
 *
 * renderMarginNotes — finds each footnote reference <sup><a data-footnote-ref>num</a></sup>,
 *   retrieves the matching definition, and inserts an inline margin note right next to
 *   the reference.
 *   Repeated references reuse the original number without duplicating margin note content.
 *   Unmatched references are preserved safely.
 */

import type { Element, ElementContent } from 'hast';
import { templateConfig } from '@/template.config';

export interface FootnoteDef {
  id: string;
  children: ElementContent[];
  rawText: string;
  isLong: boolean;
  rendered: boolean;
}

function cleanFootnoteChildren(children: ElementContent[]): ElementContent[] {
  const result: ElementContent[] = [];

  for (const child of children) {
    if (child.type === 'text' && child.value.trim() === '') continue;

    if (child.type === 'element') {
      if (child.tagName === 'p') {
        // Strip the backref anchor (↩ / ↑)
        const nonBackrefChildren = child.children.filter((c) => {
          if (c.type === 'element' && c.tagName === 'a') {
            const props = c.properties ?? {};
            if (
              props.dataFootnoteBackref !== undefined ||
              props['data-footnote-backref'] !== undefined ||
              (Array.isArray(props.className) && props.className.includes('data-footnote-backref'))
            ) {
              return false;
            }
          }
          return true;
        });

        // Strip trailing whitespace from the end of the children array
        const cleanPChildren: ElementContent[] = [...nonBackrefChildren];
        while (cleanPChildren.length > 0) {
          const last = cleanPChildren[cleanPChildren.length - 1];
          if (last.type === 'text') {
            const trimmed = last.value.trimEnd();
            if (trimmed === '') {
              cleanPChildren.pop();
            } else {
              cleanPChildren[cleanPChildren.length - 1] = { ...last, value: trimmed };
              break;
            }
          } else {
            break;
          }
        }

        // Convert <p> to <span class="marginalia__p margin-note__p"> for valid phrasing nesting inside parent block
        result.push({
          type: 'element',
          tagName: 'span',
          properties: { className: ['marginalia__p', 'margin-note__p'] },
          children: cleanPChildren,
        });
      } else {
        result.push(child);
      }
    } else {
      result.push(child);
    }
  }

  return result;
}

function buildMarginNote(def: FootnoteDef, numText: string, refId: string | undefined): Element {
  const classes = ['marginalia', 'marginalia--footnote', 'margin-note'];
  if (def.isLong) {
    classes.push('marginalia--compact', 'margin-note--compact');
  }

  const numberNode: Element = {
    type: 'element',
    tagName: 'a',
    properties: {
      href: refId ? `#${refId}` : undefined,
      className: ['marginalia__number', 'margin-note__number'],
      'aria-label': `Back to reference ${numText}`,
      'data-pagefind-ignore': '',
    },
    children: [{ type: 'text', value: `${numText}. ` }],
  };

  const contentNode: Element = {
    type: 'element',
    tagName: 'span',
    properties: {
      className: ['marginalia__content', 'margin-note__content'],
    },
    children: def.children,
  };

  return {
    type: 'element',
    tagName: 'span',
    properties: {
      id: def.id,
      className: classes,
    },
    children: [numberNode, contentNode],
  };
}

export const collectFootnotes = {
  name: 'collect-footnotes',
  element: {
    filter: ['section'],
    visit(node: Element, ctx: any) {
      if (!templateConfig.annotations.enabled) return;

      const props = node.properties ?? {};
      if (
        props.dataFootnotes === undefined &&
        props['data-footnotes'] === undefined &&
        !(Array.isArray(props.className) && props.className.includes('footnotes'))
      ) {
        return;
      }

      const ol = node.children.find(
        (c): c is Element => c.type === 'element' && c.tagName === 'ol'
      );
      if (!ol) return;

      const map = new Map<string, FootnoteDef>();

      for (const li of ol.children) {
        if (li.type !== 'element' || li.tagName !== 'li') continue;
        const id = li.properties?.id as string | undefined;
        if (!id) continue;

        const rawText = ctx.textContent(li).replace(/[\s\n\r]*[↩↑][\s\S]*$/, '').trim();
        const cleanChildren = cleanFootnoteChildren(li.children);

        map.set(id, {
          id,
          children: cleanChildren,
          rawText,
          isLong: rawText.length > 200,
          rendered: false,
        });
      }

      ctx.data.footnoteDefs = map;
      ctx.removeNode(node);
    },
  },
};

export const renderMarginNotes = {
  name: 'render-margin-notes',
  element: {
    filter: ['sup'],
    visit(node: Element, ctx: any) {
      if (!templateConfig.annotations.enabled) return;

      const refLink = node.children.find(
        (c): c is Element =>
          c.type === 'element' &&
          c.tagName === 'a' &&
          (c.properties?.dataFootnoteRef !== undefined ||
            c.properties?.['data-footnote-ref'] !== undefined)
      );
      if (!refLink) return;

      const href = refLink.properties?.href as string | undefined;
      if (!href) return;

      const fnId = href.startsWith('#') ? href.slice(1) : href;
      const defs: Map<string, FootnoteDef> | undefined = ctx.data.footnoteDefs;
      const def = defs?.get(fnId);
      if (!def) return; // Unmatched reference: keep sup as-is without crashing

      ctx.setProperty(node, 'data-pagefind-ignore', '');

      const existingClass = Array.isArray(refLink.properties?.className)
        ? refLink.properties.className
        : [];
      ctx.setProperty(refLink, 'className', [...existingClass, 'marginalia__reference']);

      if (def.rendered) return; // Repeated reference: keep number, don't duplicate margin note
      def.rendered = true;

      const numText = ctx.textContent(refLink).trim();
      const refId = refLink.properties?.id as string | undefined;

      const marginNote = buildMarginNote(def, numText, refId);
      ctx.insertAfter(node, marginNote);
    },
  },
};
