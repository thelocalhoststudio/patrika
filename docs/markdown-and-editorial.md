# Markdown & Editorial Syntax

Patrika uses [Sätteri](https://www.npmjs.com/package/satteri) (`@astrojs/markdown-satteri`) as its Markdown processor. Transformations occur at the abstract syntax tree (AST) level, eliminating fragile regex text replacement and preserving clean, semantic HTML.

---

## 1. Wikilinks

Link notes and essays effortlessly using standard Obsidian wikilink conventions.

| Syntax | Rendered Target | Description |
| :--- | :--- | :--- |
| `[[Note Title]]` | `/notes/note-title` | Links to note by slugified title. |
| `[[Note Title\|Custom Label]]` | `/notes/note-title` | Links to note with custom display text. |
| `[[Note Title#Section Heading]]` | `/notes/note-title#section-heading` | Anchors to a specific heading in the target note. |
| `[[#Local Heading]]` | `#local-heading` | Same-page anchor jump. |

### Example

```markdown
Read my field notes on [[The Habit of Underlining]] or revisit [[A Short Defense of Marginalia#The Living Margin|the living margin]].
```

---

## 2. Text Formatting & Highlights

| Syntax | Output Tag | Class | Rendered Effect |
| :--- | :--- | :--- | :--- |
| `==highlighted text==` | `<mark>` | `.editorial-highlight` | Translucent yellow highlighter stroke. |
| `++underlined text++` | `<span>` | `.editorial-underline` | Organic tapered pencil underline stroke. |
| `%%comment text%%` | *(none)* | — | Stripped completely at compile time (Obsidian private comment). |
| `~~struck text~~` | `<del>` | — | Subtle organic graphite pencil strikethrough. |

---

## 3. Hand-Drawn Pencil Editorial Marks

Patrika provides custom text directives simulating an editor marking a manuscript with a soft graphite pencil:

### A. Pencil Circle (`:circle[...]`)
Draws an authentic, open-loop hand-drawn circle around a word or phrase.

```markdown
Always preserve the :circle[calm rhythm] of the layout.
```

### B. Pencil Squiggle (`:squiggle[...]`)
Draws a continuous, hand-drawn wavy underline that repeats seamlessly across long or multi-line phrases without breaking.

```markdown
Pay close attention to :squiggle[subtle typographic details].
```

### C. Radiating Sparkles (`:sparkle[...]`)
Renders delicate, radiating hand-drawn emphasis strokes above and below the text.

```markdown
A truly :sparkle[delightful discovery] in the notebook.
```

### D. Pencil Divider (`:::pencil-divider` or `::pencil-divider`)
Renders a centered, organic graphite divider rule:

```markdown
First section of observations.

:::pencil-divider

Second section continues here.
```

---

## 4. Marginalia & Margin Commentary

Container directives allow you to attach side thoughts and commentary that float into the right margin on desktop (`>= 1024px`) alongside the paragraph, flowing naturally inline on mobile devices.

### A. Editorial Aside (`:::aside`)
For reflective commentary or complementary context:

```markdown
A book read without a pencil is an argument witnessed, not joined.

:::aside
Coleridge covered thousands of pages with marginal notes, treating other authors' books as his personal working canvas.
:::
```

### B. Handwritten Annotation (`:::annotation`)
Renders personal notes in Patrick Hand pencil blue with optional timestamp:

```markdown
The margin becomes an intellectual ledger.

:::annotation{date="2026-05-12"}
Rereading this after three years: the central premise holds true.
:::
```

---

## 5. Footnotes as Desktop Margin Notes

Standard Markdown footnotes (`[^1]`) automatically render as numbered margin notes in the right desktop gutter:

```markdown
Field notebooks have served writers for centuries.[^1]

[^1]: From commonplace books to pocket journals.
```

On screens wider than `1024px`, the footnote floats beside the referenced text. On mobile, it displays cleanly as an expandable or inline footnote.

---

## 6. Open 4-Rule Editorial Image Frame & Lightbox

Images and galleries in Patrika feature an architectural draftsman frame: two horizontal and two vertical hairline rules that intersect and extend 18px past each corner.

### Single Images

```markdown
![Morning mist over the ridge](./attachments/mist.jpg "Early dawn in Kyoto")
```

- **Captions**: Set via image title (`"Early dawn in Kyoto"`), rendered beneath the frame in Literata serif.
- **Lightbox**: Powered by GLightbox. Clicking any image opens a full-screen, high-resolution modal.

### Consecutive Image Photo Galleries

When multiple image paragraphs appear consecutively in Markdown, Patrika automatically clusters them into a responsive photo grid (`.gallery-grid`):

```markdown
![Stone lantern on the path](./attachments/lantern.jpg "Stone lantern")
![Morning light filtering through bamboo](./attachments/bamboo.jpg "Bamboo grove")

*Photographs from the morning ascent.*
```

---

## 7. Ruled Paper Presentation & Vertical Rhythm

You can present any essay or note on ruled notebook paper by setting `paper: 'ruled'` or `rules: true` in the frontmatter:

```yaml
---
title: "Morning Notes"
paper: "ruled"
marginLine: true
---
```

When enabled:
- The content container receives soft horizontal rules aligned to a strict `32px` vertical rhythm.
- Text baselines sit directly on the rules.
- A traditional red notebook vertical margin rule (`--paper-margin-line`) appears on the left with a generous margin gutter.
- Headings, lists, and blockquotes automatically snap to exact integer multiples of 32px to ensure text never drifts off the lines.
