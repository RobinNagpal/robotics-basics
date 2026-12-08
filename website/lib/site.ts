import type { Metadata } from 'next';

// Where the site is served, and who publishes it. Search engines are given
// absolute addresses built from SITE_URL, so this is the one place to change if
// the site ever moves to another domain.
export const SITE_URL = 'https://docs.dodao.io';
export const SITE_NAME = 'Robotics Docs';
export const ORG_NAME = 'DoDAO';
export const ORG_URL = 'https://dodao.io';

// DoDAO's logo, the round mark from the wordmark that dodao.io shows, cut to a
// square because Google shows an organization's logo in a square. It is served
// from public/dodao-logo.png.
export const ORG_LOGO = { url: `${SITE_URL}/dodao-logo.png`, width: 512, height: 512 };

// DoDAO's own profiles elsewhere, the same two that dodao.io's footer links to.
// They let a search engine tie this site's publisher to the same company.
export const ORG_SAME_AS = ['https://x.com/dodao_io', 'https://www.linkedin.com/company/dodao/'];

type ShareImage = { url: string; width: number; height: number; alt: string };

/** The share picture of the whole library, drawn at build time by app/og.png/route.tsx. */
export const OG_IMAGE: ShareImage = { url: '/og.png', width: 1200, height: 630, alt: `${SITE_NAME} by ${ORG_NAME}` };

/**
 * The share picture of one book, drawn at build time by app/og/[image]/route.tsx.
 * The book's own page and every section in it use it, so a shared link shows
 * which book it comes from.
 */
export function bookImage(book: { slug: string; title: string }): ShareImage {
  return { url: `/og/${book.slug}.png`, width: 1200, height: 630, alt: `${book.title}, a book in ${SITE_NAME} by ${ORG_NAME}` };
}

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
  image?: ShareImage;
  /** The page's authors, for the author meta tags. Omitted, the layout's DoDAO stays. */
  authors?: { name: string; url: string }[];
};

/**
 * The metadata every indexable page carries: its canonical address and the
 * Open Graph and Twitter tags that decide how a shared link looks.
 *
 * Next merges metadata one key deep, so a page that sets `openGraph` replaces
 * the layout's `openGraph` entirely instead of adding to it. That is why each
 * page gets the whole set from here rather than only the parts that differ.
 */
export function pageMetadata({ title, description, path, type = 'website', image = OG_IMAGE, authors }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    ...(authors?.length ? { authors } : {}),
    alternates: { canonical: url },
    openGraph: { type, url, title, description, siteName: `${SITE_NAME} by ${ORG_NAME}`, locale: 'en_US', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}
