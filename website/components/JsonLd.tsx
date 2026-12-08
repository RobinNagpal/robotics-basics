import { authorPerson, type AuthorId } from '@/lib/authors';
import { ORG_LOGO, ORG_NAME, ORG_SAME_AS, ORG_URL, SITE_NAME, SITE_URL, absoluteUrl } from '@/lib/site';

// Structured data: a block of JSON, in the schema.org vocabulary, that tells a
// search engine what a page is in terms it does not have to guess from the
// layout. It is rendered into the static HTML like everything else, so a
// crawler reads it without running any script.

type Thing = Record<string, unknown>;

export default function JsonLd({ data }: { data: Thing | Thing[] }) {
  // JSON.stringify does not escape "<", so a title containing "</script>"
  // would end the tag early. Writing it as < keeps the JSON identical.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

/** DoDAO, the company behind the docs, named once and referred to by id. */
export const organization: Thing = {
  '@type': 'Organization',
  '@id': `${ORG_URL}/#organization`,
  name: ORG_NAME,
  url: ORG_URL,
  logo: { '@type': 'ImageObject', url: ORG_LOGO.url, width: ORG_LOGO.width, height: ORG_LOGO.height },
  sameAs: ORG_SAME_AS,
};

/**
 * The authors of a book or a page: the book's people, or DoDAO for a book that
 * names none, so a page is never left without an author.
 */
export function authorsOf(ids: AuthorId[]): Thing | Thing[] {
  return ids.length ? ids.map(authorPerson) : { '@id': organization['@id'] };
}

/** The docs site itself, published by DoDAO. */
export const website: Thing = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: absoluteUrl('/'),
  inLanguage: 'en',
  publisher: { '@id': organization['@id'] },
};

/** The trail from the library down to a page, as Google shows it under a result. */
export function breadcrumbs(trail: { name: string; path: string }[]): Thing {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: step.name,
      item: absoluteUrl(step.path),
    })),
  };
}

/** Wraps several things in one graph, so they can point at each other by id. */
export function graph(...things: Thing[]): Thing {
  return { '@context': 'https://schema.org', '@graph': things };
}
