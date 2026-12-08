import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// Written to the export as out/robots.txt at build time. Every crawler may read
// every page, and the file says where the sitemap is, which is how a crawler
// that has never seen the site finds the full list of pages.
//
// Nothing is disallowed. The script and style files under /_next/ have to stay
// readable, because a search engine renders a page with them to judge it, and
// the pictures under /docs-assets/ are worth having in image search.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
