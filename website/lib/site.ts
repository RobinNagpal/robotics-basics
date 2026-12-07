import type { Metadata } from 'next';

// Where the site is served, and who publishes it. Search engines are given
// absolute addresses built from SITE_URL, so this is the one place to change if
// the site ever moves to another domain.
export const SITE_URL = 'https://docs.dodao.io';
export const SITE_NAME = 'Robotics Docs';
export const ORG_NAME = 'DoDAO';
export const ORG_URL = 'https://dodao.io';

/** The share picture, drawn at build time by app/og.png/route.tsx. */
export const OG_IMAGE = { url: '/og.png', width: 1200, height: 630, alt: `${SITE_NAME} by ${ORG_NAME}` };

/**
 * The absolute address of a page on this site.
 *
 * The export writes every page as a folder with an index.html in it, and
 * CloudFront answers the address without the trailing slash with a 301 to the
 * address with it. So the slash form is the one that is actually served, and
 * the only one a canonical tag or a link in structured data may name.
 */
export function absoluteUrl(path: string): string {
  const [pathname, hash] = path.split('#');
  const withSlash = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return `${SITE_URL}${withSlash}${hash ? `#${hash}` : ''}`;
}

type PageMeta = {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
};

/**
 * The metadata every indexable page carries: its canonical address and the
 * Open Graph and Twitter tags that decide how a shared link looks.
 *
 * Next merges metadata one key deep, so a page that sets `openGraph` replaces
 * the layout's `openGraph` entirely instead of adding to it. That is why each
 * page gets the whole set from here rather than only the parts that differ.
 */
export function pageMetadata({ title, description, path, type = 'website' }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type, url, title, description, siteName: `${SITE_NAME} by ${ORG_NAME}`, locale: 'en_US', images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  };
}
