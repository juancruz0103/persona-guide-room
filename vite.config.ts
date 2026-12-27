/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';

// Las tipografías principales se piden junto con la página (no recién cuando llega el CSS):
// el texto aparece antes y no salta al cambiar de letra provisoria a la definitiva.
const PRELOAD_FONTS = [
  'inter-latin-400-normal',
  'anton-latin-400-normal',
  'barlow-condensed-latin-700-normal',
  'barlow-condensed-latin-800-normal',
  'barlow-condensed-latin-800-italic',
];
function preloadFonts(): Plugin {
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml(html, ctx) {
      const files = Object.keys(ctx.bundle ?? {}).filter((f) => f.endsWith('.woff2') && PRELOAD_FONTS.some((n) => f.includes(`/${n}-`)));
      return files.map((f) => ({
        tag: 'link',
        attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `${ctx.server ? '' : base}${f}`, crossorigin: '' },
        injectTo: 'head' as const,
      }));
    },
  };
}
const base = process.env.CF_PAGES || process.env.WORKERS_CI ? '/' : '/persona-guide-room/';

// En Cloudflare (Pages: CF_PAGES=1, Workers: WORKERS_CI=1) el sitio vive en la raíz del dominio.
// En GitHub Pages `base` debe coincidir con el nombre del repositorio:
// https://juancruz0103.github.io/persona-guide-room/
export default defineConfig({
  base,
  plugins: [react(), preloadFonts()],
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', 'scripts/**/*.test.mjs'],
  },
});
