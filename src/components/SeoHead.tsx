import React, { useEffect } from 'react';
import type { CategoryId, Language, NavTab, ToolId } from '../types';
import { getRouteSeoMeta } from '../data/seoRoutes';
import { HOME_FAQS, getToolGuide } from '../data/seoGuides';

interface SeoHeadProps {
  lang: Language;
  tab: NavTab;
  category: CategoryId | 'all';
  toolId: ToolId | null;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

const PUBLIC_SITE_ORIGIN = 'https://zyvoria.ai.studio';

export const SeoHead: React.FC<SeoHeadProps> = ({ lang, tab, category, toolId }) => {
  useEffect(() => {
    const origin = PUBLIC_SITE_ORIGIN;
    const meta = getRouteSeoMeta({ lang, tab, category, toolId }, origin);

    document.documentElement.lang = meta.lang;
    document.title = meta.title;

    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'robots', meta.robots);

    const canonicalUrl = `${origin}${meta.canonicalPath}`;
    const esUrl = `${origin}${meta.esPath}`;
    const enUrl = `${origin}${meta.enPath}`;
    const ogImageUrl = `${origin}/og-cover.png`;

    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', esUrl, 'es');
    upsertLink('alternate', enUrl, 'en');
    upsertLink('alternate', esUrl, 'x-default');

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', 'Zyvoria');
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:locale', meta.ogLocale);
    upsertMeta('property', 'og:locale:alternate', meta.ogAlternateLocale);
    upsertMeta('property', 'og:image', ogImageUrl);
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('property', 'og:image:alt', meta.title);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', ogImageUrl);

    // Build full JSON-LD including visible FAQs & HowTo when on a tool or home page
    const schemas: Record<string, unknown>[] = [...meta.jsonLd];

    if (toolId) {
      const guide = getToolGuide(toolId);
      if (guide) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name:
            lang === 'en'
              ? `How to use ${meta.title.replace(/\s*\|\s*Zyvoria$/, '')}`
              : `Cómo usar ${meta.title.replace(/\s*\|\s*Zyvoria$/, '')}`,
          description: guide.overview[lang],
          step: guide.steps[lang].map((stepText, idx) => ({
            '@type': 'HowToStep',
            position: idx + 1,
            text: stepText,
          })),
        });
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: guide.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q[lang],
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.a[lang],
            },
          })),
        });
      }
    } else if (tab === 'home') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.q[lang],
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a[lang],
          },
        })),
      });
    }

    let scriptEl = document.head.querySelector<HTMLScriptElement>('script#zyvoria-jsonld');
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'zyvoria-jsonld';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    if (schemas.length > 0) {
      scriptEl.textContent = JSON.stringify(schemas).replace(/</g, '\\u003c');
    } else {
      scriptEl.textContent = '';
    }
  }, [lang, tab, category, toolId]);

  return null;
};
