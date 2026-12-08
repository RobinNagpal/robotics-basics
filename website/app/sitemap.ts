import type { MetadataRoute } from 'next';
import { getLibrary } from '@/lib/content';
import { lastModifiedByRel, latest } from '@/lib/lastModified';
import { absoluteUrl } from '@/lib/site';

// The list of every page a search engine should index, written to the export
// as out/sitemap.xml at build time. It is built from the same library the site
// is, so a page added to docs/ is listed by the next build without anyone
// editing this file.
//
// Each address is written exactly as the page's canonical tag writes it, with
// the trailing slash, because a sitemap that names one address and a canonical
// that names another sends a search engine two conflicting answers.
//
// Chapter addresses are left out on purpose. A chapter has no page of its own:
// its address only forwards the browser to the chapter's first section, which
// is listed here under its own address.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const { books } = getLibrary();
  const modified = lastModifiedByRel();

  const entries: MetadataRoute.Sitemap = [];
  const bookDates: (Date | undefined)[] = [];

  for (const book of books) {
    const sectionEntries = book.chapters.flatMap((c) =>
      c.sections.map((s) => ({ url: absoluteUrl(s.url), lastModified: modified.get(s.rel) })),
    );
    // A book's page lists its chapters and sections, so it changes whenever one of them does.
    const bookDate = latest(sectionEntries.map((e) => e.lastModified));
    bookDates.push(bookDate);
    entries.push({ url: absoluteUrl(book.url), lastModified: bookDate }, ...sectionEntries);
  }

  return [{ url: absoluteUrl('/'), lastModified: latest(bookDates) }, ...entries];
}
