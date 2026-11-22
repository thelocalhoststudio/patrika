# Content Authoring Guide

Patrika organizes writing into three dedicated content collections under `src/content/`:

1. **`posts`**: Reflective, long-form essays (`src/content/posts/*.{md,mdx}`).
2. **`notes`**: Brief, interconnected notebook notes (`src/content/notes/*.{md,mdx}`).
3. **`pages`**: Enduring standalone pages (`src/content/pages/*.{md,mdx}`).

---

## 1. Essays (`src/content/posts/`)

Essays represent complete, polished writing. They feature reading time estimation, automatic table of contents generation (when an essay contains 3 or more headings), optional series grouping, and floating desktop marginalia.

### Frontmatter Schema

| Field | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `string` | **Yes** | — | Title of the essay. |
| `description` | `string` | **Yes** | — | Brief summary used in feeds, card snippets, and SEO meta. |
| `published` | `date` | **Yes** | — | Publication date (`YYYY-MM-DD` or ISO date). |
| `updated` | `date` | No | — | Optional revision date. |
| `category` | `string` | No | `'Travels'` | Primary thematic category. |
| `tags` | `string[]` | No | `[]` | List of keywords (automatically deduplicated and lowercased). |
| `cover` | `string` | No | — | Optional cover image path. |
| `featured` | `boolean` | No | `false` | Highlighted on homepage lead section. |
| `draft` | `boolean` | No | `false` | Excludes entry from production build when `true`. |
| `lang` | `string` | No | `'en'` | BCP 47 language code. |
| `series` | `string` | No | — | Name of multi-part essay series. |
| `seriesOrder`| `number` | No | — | Sequential position in the series (positive integer). |
| `paper` | `'dot-grid' \| 'ruled'` | No | `'dot-grid'` | Paper presentation override. |
| `rules` | `boolean` | No | `false` | Shorthand for `paper: 'ruled'`. |
| `marginLine` | `boolean` | No | `true` | Toggles traditional red vertical margin line in ruled mode. |
| `meta` | `Record<string, string \| string[]>` | No | `{}` | Extensible metadata map for browse dimensions (e.g. `place`, `trip`). |

### Example Essay

Create `src/content/posts/a-short-defense-of-marginalia.md`:

```markdown
---
title: "A Short Defense of Marginalia"
description: "Why reading with a pencil changes how books work."
published: 2026-03-15
category: "Reading"
tags: ["books", "marginalia", "attention"]
featured: true
draft: false
meta:
  place: "Oxford"
---

A book read without a pencil is an argument witnessed, not joined.

When you write in the margin, the printed word yields its authority. The text stops being a monument and becomes a conversation.

:::aside
Coleridge covered thousands of pages with marginal notes, treating other authors' books as his personal working canvas.
:::

## The Pencil as a Tool of Attention

Underlining a sentence is an acknowledgment. Writing an objection in the margin is an act of intellectual courage.

Field notebooks have served writers for centuries.[^1]

[^1]: From Renaissance commonplace books to contemporary pocket notebooks.
```

---

## 2. Notes (`src/content/notes/`)

Notes are brief, provisional entries, field observations, or reading excerpts. Notes feature a natural circular rubber stamp with category and date, an optional handwritten context annotation under the title, and bidirectional backlinks.

### Frontmatter Schema

| Field | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `string` | **Yes** | — | Note title. |
| `published` | `date` | **Yes** | — | Date authored (`YYYY-MM-DD`). |
| `updated` | `date` | No | — | Optional revision date. |
| `description` | `string` | No | — | Optional description for SEO. |
| `category` | `string` | No | — | Text curved along the upper arc of the rubber stamp. |
| `tags` | `string[]` | No | `[]` | List of tags. |
| `note` | `string` | No | — | Handwritten context line (max 140 chars) styled in Patrick Hand blue. |
| `color` | `string` | No | — | Note accent palette wash: `'fig'`, `'olive'`, `'sky'`, `'clay'`, `'cactus'`, `'oat'`, `'heather'`, or `'coral'`. |
| `paper` | `'dot-grid' \| 'ruled'` | No | `'dot-grid'` | Paper presentation override. |
| `rules` | `boolean` | No | `false` | Shorthand for `paper: 'ruled'`. |
| `draft` | `boolean` | No | `false` | Exclude from production build when `true`. |
| `meta` | `Record<string, string \| string[]>` | No | `{}` | Extensible browse metadata (e.g. `place`, `trip`). |

### Example Note

Create `src/content/notes/the-habit-of-underlining.md`:

```markdown
---
title: "The Habit of Underlining"
published: 2026-04-02
category: "Practices"
color: "fig"
paper: "ruled"
tags: ["reading", "tools"]
note: "Underlining is less about remembering than about marking where you paused."
meta:
  place: "Edinburgh"
---

I noticed today that I underline not what is most important in an objective sense, but what intersects with a question I already carry.

The mark is an index to the reader, not to the book.

Read more in [[A Short Defense of Marginalia]].
```

---

## 3. Standalone Pages (`src/content/pages/`)

Standalone pages are served at the root URL (e.g. `/about`, `/colophon`, `/now`).

### Frontmatter Schema

| Field | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `string` | **Yes** | — | Page title. |
| `updated` | `date` | No | — | Last updated timestamp. |
| `lang` | `string` | No | `'en'` | Language code. |

### Example Page

Create `src/content/pages/now.md`:

```markdown
---
title: "Now"
updated: 2026-04-10
---

*What I am focusing on at this moment.*

- **Writing**: Assembling observations from spring travels.
- **Reading**: Returning to Montaigne's essays.
- **Craft**: Refining physical notebook practices.
```

---

## Visibility and Publication Rules

Patrika enforces deterministic draft and future-date visibility:

- **In Development (`pnpm dev`)**: All drafts (`draft: true`) and future-dated posts/notes are visible so you can review work in progress.
- **In Production (`pnpm build`)**:
  - Any entry where `draft: true` is strictly omitted from routes, archives, search, RSS feeds, and sitemaps.
  - Any entry where `published > Date.now()` is held until the publication date is reached.

---

## Attachments & Image Handling

Place images and media files in `src/content/posts/attachments/` or next to your markdown file.

Patrika automatically normalizes image paths:
- Bare filenames (`![Mist](mist.jpg)`) resolve to `./attachments/mist.jpg`.
- Relative vault paths (`![Mist](posts/attachments/mist.jpg)`) resolve seamlessly.
- Standard Markdown image syntax (`![Alt text](./attachments/image.jpg "Caption")`) receives lazy loading, async decoding, and automated lightbox clustering.
