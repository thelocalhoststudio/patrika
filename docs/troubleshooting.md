# Troubleshooting Guide

Common questions, verified edge cases, and solutions when developing or deploying Patrika.

---

## 1. Pagefind search returns no results or fails in `pnpm dev`

### Symptom
Opening the search modal (`Cmd + K`) in local development shows an error or returns no results.

### Cause
Pagefind is a build-time static indexer. If you haven't built the site yet, `public/pagefind/` is empty or missing.

### Solution
Run the production build once:

```bash
pnpm build
```

This generates `dist/pagefind/` and automatically copies the bundle to `public/pagefind/`. Afterward, run `pnpm dev` and search will be fully operational.

---

## 2. `ENOENT: no such file or directory, mkdir '/.../.config/astro'`

### Symptom
When running `astro dev` or `astro build` inside a Docker container, CI runner, or sandboxed environment, the process crashes with:

```
ENOENT: no such file or directory, mkdir '/home/.../.config/astro'
```

### Cause
Astro's telemetry client attempts to write configuration to the user's home directory (`~/.config/astro`). In containerized or sandboxed environments, `~/.config` is either missing or read-only.

### Solution
Disable Astro telemetry via environment variable:

```bash
export ASTRO_TELEMETRY_DISABLED=1
```

Or pass it inline:

```bash
ASTRO_TELEMETRY_DISABLED=1 pnpm build
```

---

## 3. Node.js Version Error or Vite Syntax Errors

### Symptom
Running `pnpm install` or `pnpm dev` throws syntax errors or warnings about Node compatibility.

### Cause
Patrika uses Astro v7.4+ and Vite v6+, which require Node.js `>=22.12.0` (Node `>=22.23.4` recommended).

### Solution
Check your active Node version:

```bash
node -v
```

If it is below `22.12.0`, update using your Node version manager (nvm, fnm, or asdf):

```bash
nvm install 22
nvm use 22
```

---

## 4. Drafts or Future-Dated Posts Missing in Production

### Symptom
A post or note is visible during `pnpm dev` but does not appear in `pnpm build` or on the live website.

### Cause
This is intentional. Patrika enforces publishing rules in production (`src/utils/content.ts`):
- Entries with `draft: true` are filtered out.
- Entries with `published > Date.now()` are scheduled and held until that date is reached.

### Solution
In the entry's frontmatter:
- Set `draft: false`.
- Ensure `published` is set to today's date or earlier.

---

## 5. Offline Build Notice: Unifont / Fontsource 403

### Symptom
During build without an active internet connection, you may see:

```
Could not initialize provider fontsource. unifont will not be able to process fonts...
```

### Cause
Astro's experimental font provider attempts to verify remote font metadata if no cache exists.

### Solution
This is a non-fatal warning. Patrika bundles local `@fontsource/*` dependencies for Literata, DM Mono, Patrick Hand, and Caveat, so the fonts compile and render correctly offline regardless of this notice.

---

## 6. Markdown Image Embed Not Rendering

### Symptom
An image referenced in an essay or note renders as broken or missing.

### Cause
Markdown images must use valid relative paths.

### Solution
Place attachments inside `src/content/posts/attachments/` or adjacent to your Markdown file:

```markdown
<!-- Recommended: local relative path -->
![Photo description](./attachments/photo.jpg "Caption")

<!-- Vault-relative normalization also works -->
![Photo description](attachments/photo.jpg "Caption")
```
