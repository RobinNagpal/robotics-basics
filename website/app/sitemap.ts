import type { MetadataRoute } from 'next';
import { getLibrary } from '@/lib/content';
import { checkPageDates, pageDatesFor, latest } from '@/lib/pageDates';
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
//
// Each <lastmod> is the page's "modified" date from docs/page-dates.json. This
// is also where the build checks that file, because the sitemap is built
// exactly once.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const library = getLibrary();
  checkPageDates(library);

  const entries: MetadataRoute.Sitemap = [];
  const bookDates: (string | undefined)[] = [];

  for (const book of library.books) {
    const sectionEntries = book.chapters.flatMap((c) =>
      c.sections.map((s) => ({ url: absoluteUrl(s.url), lastModified: pageDatesFor(s.url)?.modified })),
    );
    // A book's page lists its chapters and sections, so it changes whenever one of them does.
    const bookDate = latest(sectionEntries.map((e) => e.lastModified));
    bookDates.push(bookDate);
    entries.push({ url: absoluteUrl(book.url), lastModified: bookDate }, ...sectionEntries);
  }

  return [{ url: absoluteUrl('/'), lastModified: latest(bookDates) }, ...entries];
}
