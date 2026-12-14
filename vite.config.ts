import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import {
  getAllPublicRoutes,
  getRouteSeoMeta,
  getTabPath,
  type RouteSeoMeta,
} from './src/data/seoRoutes';
import { HOME_FAQS, getToolGuide } from './src/data/seoGuides';
import type { NavTab } from './src/types';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteHtml(
  templateHtml: string,
  meta: RouteSeoMeta,
  siteOrigin: string,
  extraSchemas: Record<string, unknown>[]
): string {
  const canonicalUrl = `${siteOrigin}${meta.canonicalPath}`;
  const esUrl = `${siteOrigin}${meta.esPath}`;
  const enUrl = `${siteOrigin}${meta.enPath}`;
  const ogImageUrl = `${siteOrigin}/og-cover.png`;

  const headTags = [
    `<title>${escapeHtmlAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(meta.robots)}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="es" href="${escapeHtmlAttr(esUrl)}" />`,
    `<link rel="alternate" hreflang="en" href="${escapeHtmlAttr(enUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(esUrl)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="EVERYTOOL" />`,
    `<meta property="og:locale" content="${escapeHtmlAttr(meta.ogLocale)}" />`,
    `<meta property="og:locale:alternate" content="${escapeHtmlAttr(meta.ogAlternateLocale)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
  ];

  const allSchemas = [...meta.jsonLd, ...extraSchemas];
  if (allSchemas.length > 0) {
    const serialized = JSON.stringify(allSchemas).replace(/</g, '\\u003c');
    headTags.push(`<script type="application/ld+json" id="everytool-jsonld">${serialized}</script>`);
  }

  // Strip existing dynamic SEO tags from template before injecting route-specific tags
  let html = templateHtml
    .replace(/<html\s+lang="[^"]*"/, `<html lang="${meta.lang}"`)
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name="(?:description|robots|twitter:[^"]+)"[^>]*>\s*/gi, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="(?:canonical|alternate)"[^>]*>\s*/gi, '')
    .replace(/<script[^>]*id="everytool-jsonld"[^>]*>[\s\S]*?<\/script>\s*/gi, '');

  return html.replace('</head>', `    ${headTags.join('\n    ')}\n  </head>`);
}

function buildSitemapXml(siteOrigin: string): string {
  const routes = getAllPublicRoutes();
  const lastmod = new Date().toISOString().split('T')[0];

  const urlEntries = routes.map((route) => {
    const meta = getRouteSeoMeta(
      {
        lang: route.lang,
        tab: route.tab,
        category: route.category,
        toolId: route.toolId,
      },
      siteOrigin
    );
    const loc = `${siteOrigin}${route.path}`;
    const esHref = `${siteOrigin}${meta.esPath}`;
    const enHref = `${siteOrigin}${meta.enPath}`;
    const priority = route.toolId
      ? '0.8'
      : route.category !== 'all'
      ? '0.85'
      : route.path === '/' || route.path === '/en/'
      ? '1.0'
      : '0.9';

    return [
      '  <url>',
      `    <loc>${escapeHtmlAttr(loc)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      '    <changefreq>weekly</changefreq>',
      `    <priority>${priority}</priority>`,
      `    <xhtml:link rel="alternate" hreflang="es" href="${escapeHtmlAttr(esHref)}" />`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${escapeHtmlAttr(enHref)}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(esHref)}" />`,
      '  </url>',
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urlEntries,
    '</urlset>',
    '',
  ].join('\n');
}

function seoStaticRoutesPlugin(): Plugin {
  return {
    name: 'everytool-seo-prerender-and-sitemap',
    apply: 'build',
    closeBundle(error?: Error): void {
      if (error) return;
      const distDir = path.resolve(__dirname, 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const templateHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
      const envUrl = process.env.VITE_SITE_URL || process.env.APP_URL || '';
      const rawOrigin =
        envUrl && !envUrl.includes('ais-dev-') ? envUrl : 'https://everytool.app';
      const siteOrigin = rawOrigin.replace(/\/+$/, '');

      // 1. Pre-render every public indexable route into dist/<route>/index.html
      const publicRoutes = getAllPublicRoutes();
      for (const route of publicRoutes) {
        const meta = getRouteSeoMeta(
          {
            lang: route.lang,
            tab: route.tab,
            category: route.category,
            toolId: route.toolId,
          },
          siteOrigin
        );

        const extraSchemas: Record<string, unknown>[] = [];
        if (route.toolId) {
          const guide = getToolGuide(route.toolId);
          if (guide) {
            extraSchemas.push({
              '@context': 'https://schema.org',
              '@type': 'HowTo',
              name:
                route.lang === 'en'
                  ? `How to use ${meta.title.replace(/\s*\|\s*EVERYTOOL$/, '')}`
                  : `Cómo usar ${meta.title.replace(/\s*\|\s*EVERYTOOL$/, '')}`,
              description: guide.overview[route.lang],
              step: guide.steps[route.lang].map((stepText, idx) => ({
                '@type': 'HowToStep',
                position: idx + 1,
                text: stepText,
              })),
            });
            extraSchemas.push({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: guide.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.q[route.lang],
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.a[route.lang],
                },
              })),
            });
          }
        } else if (route.tab === 'home') {
          extraSchemas.push({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: HOME_FAQS.map((faq) => ({
              '@type': 'Question',
              name: faq.q[route.lang],
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a[route.lang],
              },
            })),
          });
        }

        const routeHtml = buildRouteHtml(templateHtml, meta, siteOrigin, extraSchemas);
        const cleanSegment = route.path.replace(/^\/+|\/+$/g, '');
        const outFile = cleanSegment
          ? path.join(distDir, cleanSegment, 'index.html')
          : indexHtmlPath;

        fs.mkdirSync(path.dirname(outFile), { recursive: true });
        fs.writeFileSync(outFile, routeHtml, 'utf-8');
      }

      // 2. Also emit direct HTML entry points for utility tabs (noindex) so direct URLs never 404
      const utilityTabs: NavTab[] = ['favorites', 'history', 'settings'];
      for (const tab of utilityTabs) {
        for (const lang of ['es', 'en'] as const) {
          const utilPath = getTabPath(tab, lang);
          const meta = getRouteSeoMeta({ lang, tab, category: 'all', toolId: null }, siteOrigin);
          const utilHtml = buildRouteHtml(templateHtml, meta, siteOrigin, []);
          const cleanSegment = utilPath.replace(/^\/+|\/+$/g, '');
          const outFile = path.join(distDir, cleanSegment, 'index.html');
          fs.mkdirSync(path.dirname(outFile), { recursive: true });
          fs.writeFileSync(outFile, utilHtml, 'utf-8');
        }
      }

      // 3. Write up-to-date sitemap.xml and robots.txt
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemapXml(siteOrigin), 'utf-8');
      fs.writeFileSync(
        path.join(distDir, 'robots.txt'),
        `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`,
        'utf-8'
      );
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'icon.svg',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
          'og-cover.png',
        ],
        manifest: {
          id: '/',
          name: 'EVERYTOOL — Digital Toolbox',
          short_name: 'EVERYTOOL',
          description: 'All the digital tools you need in one fast, private app.',
          theme_color: '#7957E8',
          background_color: '#F7F8FC',
          display: 'standalone',
          orientation: 'portrait-primary',
          start_url: '/',
          scope: '/',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}'],
          navigateFallbackDenylist: [/^\/sitemap\.xml$/, /^\/robots\.txt$/],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
      seoStaticRoutesPlugin(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." still resolve in production builds.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules/pdfjs-dist')) return 'vendor-pdfjs';
            if (id.includes('node_modules/pdf-lib')) return 'vendor-pdflib';
            if (id.includes('node_modules/xlsx')) return 'vendor-xlsx';
            if (id.includes('node_modules/pptxgenjs')) return 'vendor-pptx';
            if (id.includes('node_modules/docx') || id.includes('node_modules/mammoth')) {
              return 'vendor-docx';
            }
            if (id.includes('node_modules/jszip')) return 'vendor-jszip';
            if (id.includes('node_modules/qrcode') || id.includes('node_modules/jsqr')) {
              return 'vendor-qr';
            }
            if (id.includes('node_modules/lucide-react')) return 'vendor-icons';
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
