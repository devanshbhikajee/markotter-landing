// @ts-check
import { defineConfig } from 'astro/config';

/** The brand sheet is an internal tool: served at /brand/ by `npm run dev`, left out of every build. */
const brandSheetInDevOnly = {
  name: 'brand-sheet-dev-only',
  hooks: {
    /** @param {{ command: string, injectRoute: (route: { pattern: string, entrypoint: string }) => void }} options */
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command === 'dev') injectRoute({ pattern: '/brand', entrypoint: './src/dev/brand.astro' });
    },
  },
};

/**
 * robots.txt and, once `site` is set, a sitemap of the home and privacy pages. Written after the build so there is no
 * extra dependency; a sitemap needs absolute URLs, so without a domain it is left out.
 */
/** @type {string | undefined} */
let site;
const robotsAndSitemap = {
  name: 'robots-and-sitemap',
  hooks: {
    /** @param {{ config: { site?: string } }} options */
    'astro:config:done': ({ config }) => {
      site = config.site;
    },
    /** @param {{ dir: URL }} options */
    'astro:build:done': async ({ dir }) => {
      const { writeFile } = await import('node:fs/promises');
      const lines = ['User-agent: *', 'Allow: /'];
      if (site) {
        const urls = ['/', '/privacy/'].map((path) => `<url><loc>${new URL(path, site).href}</loc></url>`);
        lines.push('', `Sitemap: ${new URL('/sitemap.xml', site).href}`);
        await writeFile(
          new URL('sitemap.xml', dir),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>\n`,
        );
      }
      await writeFile(new URL('robots.txt', dir), lines.join('\n') + '\n');
    },
  },
};

export default defineConfig({
  // Keep the privacy policy's text exactly as written (straight quotes), to match the Store's privacy answers.
  markdown: { smartypants: false },
  // Canonical, og:url, the absolute og:image and the sitemap use this address.
  site: 'https://markotter.app',
  build: { format: 'directory', inlineStylesheets: 'never' },
  integrations: [brandSheetInDevOnly, robotsAndSitemap],
  vite: {
    // Never inline scripts or assets: keeps the CSP in vercel.json strict, and the sprite
    // must stay a real URL because <use href="data:..."> doesn't work.
    build: { assetsInlineLimit: 0 },
  },
});
