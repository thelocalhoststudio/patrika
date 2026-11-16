// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from "@astrojs/sitemap";
import { templateConfig } from './src/template.config.ts';

import { wikilinkResolver, directiveToHtml, obsidianTextFormatting, blockquoteAttribution } from './src/plugins/satteri.ts';
import { resolveVaultImagePaths, imageAttributes, galleryGrouping, imageCaption } from './src/plugins/satteri-gallery.ts';
import { collectFootnotes, renderMarginNotes } from './src/plugins/satteri-footnotes.ts';

// https://astro.build/config
export default defineConfig({
  site: templateConfig.site.url,

  vite: {
    plugins: [tailwindcss()],
    build: {
      cssCodeSplit: true,
      minify: 'esbuild',
    },
  },

  integrations: [mdx(), sitemap()],

  experimental: {
    contentIntellisense: true,
  },
  
  fonts: [
    {
      name: "Literata",
      cssVariable: "--font-serif",
      provider: fontProviders.fontsource(),
      weights: [300, 400, 500, 600, 700],
      fallbacks: ["serif"],
      formats: ["woff", "ttf"],
    },
    {
      name: "DM Mono",
      cssVariable: "--font-mono",
      provider: fontProviders.fontsource(),
      weights: [400, 500, 600, 700],
      fallbacks: ["monospace"],
      formats: ["woff", "ttf"],
    },
    {
      name: "Patrick Hand",
      cssVariable: "--font-hand",
      provider: fontProviders.fontsource(),
      weights: [400, 500, 600, 700],
      fallbacks: ["serif"],
      formats: ["woff", "ttf"],
    },
    {
      name: "Caveat",
      cssVariable: "--font-caveat",
      provider: fontProviders.fontsource(),
      weights: [400, 500, 600, 700],
      fallbacks: ["cursive", "Patrick Hand", "serif"],
      formats: ["woff", "ttf"],
    },
  ],

  markdown: {
    processor: satteri({
      mdastPlugins: [directiveToHtml, obsidianTextFormatting, resolveVaultImagePaths],
      hastPlugins: [wikilinkResolver, imageAttributes, galleryGrouping, imageCaption, collectFootnotes, renderMarginNotes, blockquoteAttribution],
      features: {
        wikilinks: true,
        directive: true,
        smartPunctuation: { quotes: true, dashes: true, ellipses: true },
        gfm: {
          footnotes: {
            label: "Footnotes",
            backContent: "↑",
            backLabel: "Back to reference {reference}",
          }
        },
        subscript: true,
        superscript: true,
      }
    })
  }
});