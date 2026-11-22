# Deployment Guide

Patrika generates a 100% static output directory (`dist/`) during build, making it compatible with any modern static web host or CDN.

---

## Pre-Deployment Step: Set Production Domain

Before building for production, update your canonical production URL in `src/template.config.ts`:

```typescript
export const templateConfig: TemplateConfig = {
  site: {
    url: 'https://my-notebook.com', // Your live domain
    locale: 'en',
  },
  // ...
};
```

This single configuration drives:
- Canonical `<link rel="canonical">` tags.
- Open Graph card URLs (`og:image`).
- XML sitemaps (`sitemap-index.xml`).
- RSS feed URLs (`/rss.xml`).

---

## Build Command & Output

- **Build Command**: `pnpm build`
- **Output Directory**: `dist`
- **Node Version**: `>=22.12.0` (Recommended: `22.23.4` or higher)

The `pnpm build` command compiles the Astro site to `dist/`, indexes search with Pagefind, and syncs the index bundle to `public/pagefind/`.

---

## Platform Deployment Instructions

### 1. Cloudflare Pages (Recommended)

1. Connect your GitHub repository to Cloudflare Pages.
2. Select **Astro** as the framework preset (or None).
3. Configure build settings:
   - **Build command**: `pnpm build`
   - **Build output directory**: `dist`
4. In **Environment Variables**, set:
   - `NODE_VERSION`: `22`
5. Click **Save and Deploy**.

---

### 2. Vercel

1. Import your GitHub repository into Vercel.
2. Vercel detects Astro automatically.
3. Configure build settings:
   - **Framework Preset**: Astro
   - **Build Command**: `pnpm build`
   - **Output Directory**: `dist`
4. Under **Project Settings > General > Node.js Version**, ensure `22.x` is selected.
5. Deploy.

---

### 3. Netlify

1. Connect your repository in Netlify.
2. Build settings:
   - **Build command**: `pnpm build`
   - **Publish directory**: `dist`
3. In **Site configuration > Build & deploy > Environment**:
   - `NODE_VERSION`: `22`
4. Deploy.

---

### 4. GitHub Pages

You can deploy to GitHub Pages using the official Astro GitHub Actions workflow:

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Install pnpm
        uses: pnpm/action-setup@v4
        with:
          version: 10

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: 'pnpm'

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Build site
        run: pnpm build

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    needs: build
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

---

### 5. Static Web Server (Nginx, Caddy, Apache)

Copy the compiled `dist/` directory directly to your web server document root:

```nginx
# Example Nginx configuration
server {
    listen 80;
    server_name my-notebook.com;
    root /var/www/patrika/dist;
    index index.html;

    location / {
        try_files $uri $uri/ $uri/index.html =404;
    }

    # Cache static assets
    location ~* \.(css|js|woff2|avif|webp|png|jpg|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

---

## Environment Variables

Patrika has **no required environment variables or API keys**.

Optional environment variable:
- `ASTRO_TELEMETRY_DISABLED=1`: Set in containerized CI environments (such as Docker or sandboxes without a writable user home directory) to prevent Astro from attempting to write to `~/.config/astro`.
