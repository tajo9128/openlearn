import type { MetadataRoute } from 'next';

export const dynamic = 'force-dynamic';

const BASE = 'https://learn.biodockify.com';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Private app areas + author-only tooling: stay out of the index
        disallow: [
          '/dashboard',
          '/auth/',
          '/api/',
          '/admin',
          '/settings',
          '/profile',
          '/editor',
          '/eval',
          '/classroom',
          '/generation-preview',
        ],
      },
    ],
    sitemap: `${BASE}/sitemap.xml`,
  };
}
