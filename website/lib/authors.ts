import { ORG_URL } from './site';

// The people who write the books. Each book names its authors in BOOK_INFO in
// lib/books.config.ts, and every page of the book shows them under its title
// and gives them to search engines as the article's authors. DoDAO stays the
// publisher, which is a different thing: the publisher puts the site out, and
// an author wrote the page.
//
// `url` is the page that identifies the person, which Google asks for: their
// LinkedIn profile where we have one, otherwise their GitHub profile. Every
// other profile goes in `sameAs`. GitHub is worth listing because it holds the
// code the books are written from.

export type AuthorId = 'robin' | 'hassaan';

export type Author = { name: string; url: string; sameAs: string[] };

export const AUTHORS: Record<AuthorId, Author> = {
  robin: {
    name: 'Robin Nagpal',
    url: 'https://www.linkedin.com/in/robin-nagpal-08498614/',
    sameAs: ['https://github.com/RobinNagpal'],
  },
  hassaan: {
    name: 'Hassaan Qaisar',
    url: 'https://www.linkedin.com/in/hassaan-qaisar/',
    sameAs: ['https://github.com/Hassaan-Qaisar'],
  },
};

/** One author as schema.org describes a person, for a page's structured data. */
export function authorPerson(id: AuthorId): Record<string, unknown> {
  const a = AUTHORS[id];
  return {
    '@type': 'Person',
    '@id': `${ORG_URL}/#person-${id}`,
    name: a.name,
    url: a.url,
    ...(a.sameAs.length ? { sameAs: a.sameAs } : {}),
    worksFor: { '@id': `${ORG_URL}/#organization` },
  };
}
