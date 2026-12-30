import { buildSitemapXml } from './src/data/seoRoutes';

interface WorkerEnv {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

const CANONICAL_ORIGIN = 'https://zyvoria.app';

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname;
    if (url.hostname === 'www.zyvoria.app') {
      return Response.redirect(`${CANONICAL_ORIGIN}${pathname}${url.search}`, 301);
    }
    const siteOrigin = url.hostname === 'zyvoria.app' ? url.origin : CANONICAL_ORIGIN;

    if (pathname === '/sitemap.xml/' || pathname === '/sitemap' || pathname === '/sitemap/') {
      return Response.redirect(`${siteOrigin}/sitemap.xml`, 301);
    }
    if (pathname === '/robots.txt/') {
      return Response.redirect(`${siteOrigin}/robots.txt`, 301);
    }
    if (pathname === '/ads.txt/') {
      return Response.redirect(`${siteOrigin}/ads.txt`, 301);
    }

    if (pathname === '/sitemap.xml') {
      const xml = buildSitemapXml(siteOrigin);
      return new Response(request.method === 'HEAD' ? null : xml, {
        status: 200,
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'X-Content-Type-Options': 'nosniff',
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    if (pathname === '/robots.txt') {
      const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`;
      return new Response(request.method === 'HEAD' ? null : robots, {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    if (pathname === '/ads.txt') {
      const adsTxt = 'google.com, pub-1164659683908154, DIRECT, f08c47fec0942fa0\n';
      return new Response(request.method === 'HEAD' ? null : adsTxt, {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Content-Type-Options': 'nosniff',
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    return env.ASSETS.fetch(request);
  },
};
