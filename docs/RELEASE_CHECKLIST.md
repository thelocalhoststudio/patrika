# Patrika — Astro Themes Directory Release Checklist

This document tracks release readiness for public distribution and official submission to the [Astro Themes Directory](https://astro.build/themes).

---

## Submission Guidelines & Official Sources

Official Astro theme submissions are processed through the **Astro Developer Portal**:
- **Astro Developer Portal**: [portal.astro.build](https://portal.astro.build/)
- **Themes Directory Catalog**: [astro.build/themes](https://astro.build/themes/)
- **Astro Documentation**: [docs.astro.build](https://docs.astro.build/)

### Core Submission Criteria
1. **Public GitHub Repository**: Must be hosted publicly with clean history, committed lockfile (`pnpm-lock.yaml`), and clear setup instructions.
2. **Live Demo URL**: A fully operational, publicly accessible demonstration site (e.g. deployed to Cloudflare Pages, Vercel, or Netlify).
3. **English Directory Description**: Theme descriptions submitted to the Developer Portal must be in English.
4. **Theme Card Preview Image**: High-resolution 16:9 banner preview image (1280×720 or 1200×630) representing the theme card.
5. **No Broken Links or Critical Bugs**: All core routes, navigation links, and searches must function cleanly out of the box.

---

## Status Legend

- `[x] VERIFIED`: Tested, confirmed with empirical evidence.
- `[x] COMPLETED`: Completed in the codebase; awaiting maintainer final check.
- `[ ] PENDING AUTHOR ACTION`: Requires action by repository maintainer (e.g. GitHub settings, portal login).
- `[—] NOT APPLICABLE`: Not required for this release.

---

## 1. Repository Readiness

| Item | Status | Notes / Evidence |
| :--- | :---: | :--- |
| **Public repository visibility** | `[ ] PENDING AUTHOR ACTION` | Maintainer must confirm the GitHub repository `thelocalhoststudio/patrika` is public. |
| **Repository description & topics** | `[x] COMPLETED` | Tagline and topics prepared: `astro`, `astro-theme`, `notebook`, `commonplace-book`, `markdown`, `obsidian`, `satteri`, `minimal`, `editorial`. |
| **README complete & verified** | `[x] VERIFIED` | `README.md` provides an introduction, feature overview, tech stack, quick installation, and links to detailed `docs/`. |
| **Documentation suite complete** | `[x] VERIFIED` | Full 8-topic guide suite created in `docs/` covering setup, config, authoring, syntax, features, deployment, customization, and troubleshooting. |
| **License confirmed** | `[x] COMPLETED` | MIT License present in `LICENSE` with copyright attributed to The Localhost Studio. |
| **Preview images available** | `[x] COMPLETED` | Dynamic build-time OG image cards generated at `/og/*.png` (1200×630). Card screenshots available for portal listing. |
| **Live demo verified** | `[ ] PENDING AUTHOR ACTION` | Maintainer must deploy and verify the public live demo URL (default target: `https://patrika.pages.dev`). |
| **No private/temporary files** | `[x] VERIFIED` | Git status verified; `.gitignore` covers `.env`, `.astro/`, `dist/`, `.DS_Store`, and local state. |

---

## 2. Template Readiness

| Item | Status | Notes / Evidence |
| :--- | :---: | :--- |
| **Node.js & engine constraints** | `[x] VERIFIED` | `package.json` specifies `"node": ">=22.12.0"`. Verified running on Node `v22.23.5`. |
| **Clean installation verified** | `[x] VERIFIED` | Verified dependencies install via `pnpm-lock.yaml` with zero peer dependency conflicts. |
| **Development server verified** | `[x] VERIFIED` | `pnpm dev` launches Astro dev server cleanly on `localhost:4321`. |
| **Production build verified** | `[x] VERIFIED` | `pnpm build` executes cleanly (`astro build && pagefind --site dist && cp -r dist/pagefind public/`). |
| **All core routes generated** | `[x] VERIFIED` | 26 static routes generated including `/`, `/posts`, `/notes`, `/archive`, `/browse`, `/browse/years`, `/about`, `/colophon`, `/now`. |
| **Pagefind search verified** | `[x] VERIFIED` | Search index builds at build time; indexed 12 content pages, 928 words, 2 filters. Bundle cached in `public/pagefind/`. |
| **RSS feed & XML sitemap** | `[x] VERIFIED` | `/rss.xml` and `/sitemap-index.xml` statically generated in `dist/`. |
| **Open Graph image generation** | `[x] VERIFIED` | Dynamic PNG generation via Satori + Resvg generates 1200×630 cards for all routes without browser dependencies. |
| **Contrast & accessibility** | `[x] VERIFIED` | `pnpm check:contrast` passes 20/20 token pairs (WCAG AA compliant across light and dark modes). |
| **Content authoring verified** | `[x] VERIFIED` | Frontmatter schemas in `src/content.config.ts` validate with Zod; sample posts, notes, and pages render cleanly. |
| **Deployment instructions** | `[x] VERIFIED` | Cloudflare Pages, Vercel, Netlify, and GitHub Pages workflows documented in `docs/deployment.md`. |

---

## 3. Directory Submission Steps (For Maintainer)

When ready to submit Patrika to the official directory:

1. **Deploy the Live Demo**:
   Deploy the template to Cloudflare Pages, Vercel, or Netlify and verify the public demo URL (e.g. `https://patrika.pages.dev`).
2. **Log into Astro Developer Portal**:
   Visit [portal.astro.build](https://portal.astro.build/) and authenticate with your GitHub account.
3. **Submit New Theme**:
   - **Theme Title**: `Patrika`
   - **Tagline**: `A notebook-inspired personal publishing theme for essays, notes, and personal knowledge.`
   - **Categories**: Select `Blog`, `Minimal`, `Portfolio` / `Personal`.
   - **Repository URL**: `https://github.com/thelocalhoststudio/patrika`
   - **Demo URL**: Enter your verified live demo URL.
   - **Description (English)**:
     > Patrika is a calm, notebook-inspired personal publishing theme built with Astro. Designed for essays, field notes, and commonplace books, it features dual content models, native Obsidian-flavored Markdown (Sätteri), hand-drawn pencil editorial marks, circular rubber stamps with deterministic physical variations, client-side Pagefind search, dynamic Open Graph images, and zero client-side JavaScript for layout.
   - **Preview Image**: Upload a 1280×720 or 1200×630 banner screenshot of the homepage or reading view.
4. **Submit for Review**:
   Click Submit. Submissions enter the Astro core review queue and sync to [astro.build/themes](https://astro.build/themes) upon approval.
