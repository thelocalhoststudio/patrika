# Getting Started with Patrika

This guide walks you through setting up, developing, building, and previewing Patrika on your local machine.

---

## Prerequisites

Before installing Patrika, ensure your environment meets these requirements:

- **Node.js**: Version `22.12.0` or higher (`node -v`). Version `>=22.23.4` is recommended for optimal compatibility with Astro v7.4+.
- **Package Manager**: [pnpm](https://pnpm.io/) version 9 or 10 (`pnpm -v`).
- **Git**: Installed and configured.

---

## Installation

### Method 1: Astro CLI Starter (Recommended)

You can initialize a new project directly with the Astro CLI:

```bash
# Using pnpm
pnpm create astro@latest -- --template thelocalhoststudio/patrika my-notebook

# Using npm
npm create astro@latest -- --template thelocalhoststudio/patrika my-notebook

# Using yarn
yarn create astro --template thelocalhoststudio/patrika my-notebook

# Using bun
bun create astro@latest --template thelocalhoststudio/patrika my-notebook
```

### Method 2: Manual Clone

Clone the GitHub repository directly:

```bash
# Clone the repository
git clone https://github.com/thelocalhoststudio/patrika.git my-notebook
cd my-notebook

# Install dependencies
pnpm install
```

---

## Local Development

Start the local development server:

```bash
pnpm dev
```

The site will be available at `http://localhost:4321`.

In development mode:
- Astro watches files in `src/` and hot-reloads changes instantly.
- Draft posts (`draft: true`) and future-dated entries are rendered and visible for author review.
- Search dialog (`Cmd + K`) queries the pre-indexed Pagefind bundle cached in `public/pagefind/`.

---

## Production Build

To compile Patrika into an optimized, static production website:

```bash
pnpm build
```

The build process executes three sequential steps:
1. **`astro build`**: Compiles all Markdown, MDX, Astro components, and dynamic Open Graph PNG cards into static files in `dist/`.
2. **`pagefind --site dist`**: Scans the compiled static HTML pages and builds the client-side search index inside `dist/pagefind/`.
3. **`cp -r dist/pagefind public/`**: Synchronizes the fresh search index back into `public/pagefind/` so local development search stays up to date.

The final production bundle is written to `dist/`.

---

## Previewing Production Build

To test the compiled production site locally before deploying:

```bash
pnpm preview
```

This starts a local static web server serving the `dist/` directory at `http://localhost:4321`. In preview mode, all drafts and future-dated posts are strictly excluded, mirroring your live deployment.

---

## Available Scripts

| Command | Action | Description |
| :--- | :--- | :--- |
| `pnpm dev` | Start dev server | Launches Astro dev server at `http://localhost:4321`. |
| `pnpm build` | Production build | Builds static site to `dist/`, indexes search, and updates `public/pagefind/`. |
| `pnpm preview` | Preview build | Serves compiled `dist/` locally. |
| `pnpm check:contrast` | Verify contrast | Runs automated WCAG AA token contrast verification across light and dark modes. |
| `pnpm astro [cmd]` | Astro CLI | Runs native Astro CLI commands (e.g. `pnpm astro check`). |

---

## Project Structure Overview

```
.
├── astro.config.mjs               # Astro configuration (Vite, fonts, Sätteri, integrations)
├── package.json                   # Dependencies, scripts, package metadata
├── pnpm-lock.yaml                 # Pnpm lockfile
├── public/                        # Static assets served at site root
│   ├── favicon.ico
│   ├── favicon.svg
│   ├── robots.txt
│   └── pagefind/                  # Committed search bundle for dev server
├── src/
│   ├── content/                   # Content authoring directory
│   │   ├── posts/                 # Long-form essays (*.md, *.mdx) + attachments/
│   │   ├── notes/                 # Short notebook thoughts (*.md, *.mdx)
│   │   ├── pages/                 # Root pages (about.md, colophon.md, now.md)
│   │   └── siteConfig/
│   │       └── config.yaml        # Layer 1: Author configuration overrides
│   ├── template.config.ts         # Layer 2: Theme developer configuration
│   ├── content.config.ts          # Content collections & schemas
│   ├── styles/                    # Consolidated 3-file CSS architecture
│   │   ├── tokens.css             # Semantic tokens & light-dark() pairs
│   │   ├── global.css             # Tailwind v4 import & paper system
│   │   └── typography.css         # Prose typography & editorial marks
│   ├── layouts/
│   │   └── BaseLayout.astro       # Root HTML layout shell
│   ├── components/                # Presentation primitives (NoteStamp, NoteCard, etc.)
│   └── pages/                     # File-based routing & dynamic OG generation
└── docs/                          # Detailed topic documentation
```

---

## Next Steps

- [Configuration Guide](configuration.md): Set your author identity, site title, navigation links, and production domain.
- [Content Authoring Guide](content-authoring.md): Learn how to write essays, notes, and pages.
- [Markdown & Editorial Syntax](markdown-and-editorial.md): Explore wikilinks, margin notes, and hand-drawn pencil marks.
