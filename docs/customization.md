# Customization & Theming

Patrika uses a consolidated, 3-file CSS architecture under `src/styles/`:

```
src/styles/
├── tokens.css       # Semantic tokens, pencil-blue primary, light-dark() pairs, @theme inline
├── global.css       # Tailwind v4 import, layout utilities, dot-grid canvas, focus rings
└── typography.css   # Markdown typography, footnotes, galleries, desktop marginalia floats
```

---

## 1. File Responsibilities

| File | Purpose | When to Edit |
| :--- | :--- | :--- |
| `src/styles/tokens.css` | Color tokens, layout widths, typography roles, and CSS variables. | Changing colors, layout widths, font names, or marker styles. |
| `src/styles/global.css` | Tailwind v4 root, layout utilities (`layout-page`, `layout-prose`), paper background styles, and focus rings. | Modifying global wrappers, card surfaces, or paper styles. |
| `src/styles/typography.css` | Editorial typography, prose element sizing, marginalia layout, editorial marks, image frames, and footnotes. | Adjusting line-heights, prose heading styles, or editorial marks. |

---

## 2. Customizing Colors

Colors are defined using CSS `light-dark()` functions in `src/styles/tokens.css`:

```css
:root {
  /* Restrained pencil blue primary */
  --primary: light-dark(#2a55a0, #8fb0ea);
  --primary-hover: light-dark(#1d3d73, #abc5f5);

  /* Editorial canvas & surfaces */
  --background: light-dark(#f5f4ed, #15181d);
  --surface: light-dark(#fbfaf7, #1c2026);
  --foreground: light-dark(#1c1d20, #eceae4);
  --muted: light-dark(#6b6860, #9ba1ad);
  --border: light-dark(#e2ded4, #2d3139);
}
```

### Note Accent Palette Tokens

Notes support 8 warm editorial accent washes:
- `--color-clay`: Terracotta clay (`#B35446`)
- `--color-oat`: Warm parchment oat (`#C49A45`)
- `--color-olive`: Muted olive green (`#5F7051`)
- `--color-cactus`: Deep sage cactus (`#436B5E`)
- `--color-sky`: Soft daylight sky (`#4D7298`)
- `--color-heather`: Dusty heather purple (`#7D627A`)
- `--color-fig`: Deep plum fig (`#8C485A`)
- `--color-coral`: Sunbaked coral (`#C05842`)

---

## 3. Customizing Fonts

Patrika uses four intentional typefaces managed via `@fontsource/*` in `astro.config.mjs`:
- **Literata** (`--font-serif`): Body serif for immersive reading.
- **DM Mono** (`--font-mono`): Monospace for dates, metadata, and code.
- **Patrick Hand** (`--font-hand`): Handwritten annotations and margin notes.
- **Caveat** (`--font-caveat`): Secondary expressive cursive script.

To substitute a font, install the `@fontsource/<font-name>` package, register it in `astro.config.mjs` under `fonts`, and update the CSS variable in `src/styles/tokens.css`:

```css
:root {
  --font-serif: "Your Serif", Georgia, serif;
  --font-mono: "Your Mono", monospace;
  --font-hand: "Your Handwriting", cursive;
}
```

---

## 4. Layout Dimensions & Widths

Key structural proportions are configured in `src/styles/tokens.css`:

```css
:root {
  --wide-width: 72rem;     /* Maximum header, nav, and gallery width */
  --content-width: 56rem;  /* Reading prose column width */
  --margin-width: 14rem;   /* Desktop marginalia gutter width */
  --margin-gap: 2rem;      /* Spacing between main prose and marginalia */
}
```

---

## 5. Verifying Color Accessibility

After modifying color tokens, verify WCAG AA contrast compliance with the built-in script:

```bash
pnpm check:contrast
```

This automated validator checks contrast ratios across foreground, surface, background, and accent pairs in both light and dark modes.
