import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getLibrary, locate, type Book, type Chapter, type Section } from '@/lib/content';
import { audioFor } from '@/lib/audio';
import { renderSection } from '@/lib/markdown';
import BookSidebar, { type SidebarChapter } from '@/components/BookSidebar';
import Toc from '@/components/Toc';
import ReaderEffects from '@/components/ReaderEffects';
import MobileNavToggle from '@/components/MobileNavToggle';
import PageAudio from '@/components/PageAudio';
import JsonLd, { authorsOf, breadcrumbs, graph, organization } from '@/components/JsonLd';
import Byline from '@/components/Byline';
import { AUTHORS } from '@/lib/authors';
import { SITE_URL, absoluteUrl, bookImage, pageMetadata } from '@/lib/site';
import { formatDate, pageDatesFor } from '@/lib/pageDates';

type Params = { params: Promise<{ book: string; chapter: string; section: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getLibrary().books.flatMap((b) =>
    b.chapters.flatMap((c) => c.sections.map((s) => ({ book: b.slug, chapter: c.slug, section: s.slug }))),
  );
}

// A chapter with several sections names itself in the browser tab, because
// many section titles are only unique within their chapter: every solution
// chapter has a page called "What it is", and several books have an
// "Overview". The title alone would then be the same in a dozen tabs.
function baseTitle(chapter: Chapter, section: Section): string {
  return chapter.sections.length > 1 ? `${chapter.title} — ${section.title}` : section.title;
}

// The By Example books share their chapter plan, so the same chapter and
// section titles appear in more than one book. Search engines read two pages
// with one title as two copies of one page, so a title that is not unique in
// the whole library also names its book.
let titleCounts: Map<string, number> | undefined;
function pageTitle(book: Book, chapter: Chapter, section: Section): string {
  if (!titleCounts) {
    titleCounts = new Map();
    for (const b of getLibrary().books)
      for (const c of b.chapters)
        for (const s of c.sections) {
          const t = baseTitle(c, s);
          titleCounts.set(t, (titleCounts.get(t) ?? 0) + 1);
        }
  }
  const title = baseTitle(chapter, section);
  return (titleCounts.get(title) ?? 0) > 1 ? `${title} (${book.title})` : title;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = await params;
  const found = locate(p.book, p.chapter, p.section);
  if (!found) return {};
  const { book, chapter, section } = found;
  const title = pageTitle(book, chapter, section);
  return pageMetadata({
    title,
    description: section.summary || chapter.summary || book.description,
    path: section.url,
    type: 'article',
    image: bookImage(book),
    authors: book.authors.map((id) => AUTHORS[id]),
  });
}

export default async function SectionPage({ params }: Params) {
  const p = await params;
  const found = locate(p.book, p.chapter, p.section);
  if (!found) notFound();
  const { book, chapter, section, index, total, prev, next } = found;
  const { html, toc } = await renderSection(section);
  const sectionNumber = chapter.sections.indexOf(section) + 1;
  // Where this page's recording would be. Every page gets a player; the player
  // shows itself only if that file actually loads, so uploading a recording is
  // enough to make a page playable without rebuilding the site.
  const narration = audioFor(section.url);
  // The dates this page was published and last changed, from
  // docs/page-dates.json. The second is shown under the title and given to
  // search engines as dateModified, and Google asks for the two to be the same
  // date.
  const dates = pageDatesFor(section.url);
  const updated = dates?.modified;
  // Google asks for an article's image to come from the article rather than be
  // a logo, so the first picture in the section comes first. The book's share
  // picture follows it, and is the only one for a section with no pictures.
  const firstPicture = html.match(/<img[^>]*\ssrc="(\/[^"]+)"/)?.[1];
  const images = [...(firstPicture ? [`${SITE_URL}${firstPicture}`] : []), `${SITE_URL}${bookImage(book).url}`];

  const sidebar: SidebarChapter[] = book.chapters.map((c) => ({
    slug: c.slug,
    number: c.number,
    title: c.title,
    sections: c.sections.map((s) => ({ title: s.title, url: s.url, group: s.group })),
  }));

  return (
    <div className="reader" data-accent={book.accent}>
      <JsonLd
        data={graph(
          {
            // Article rather than its schema.org subtype TechArticle, because
            // Article is one of the three types Google's article guide names.
            '@type': 'Article',
            headline: section.title,
            description: section.summary || chapter.summary || undefined,
            url: absoluteUrl(section.url),
            mainEntityOfPage: absoluteUrl(section.url),
            articleSection: chapter.title,
            inLanguage: 'en',
            image: images,
            datePublished: dates?.published,
            dateModified: updated,
            wordCount: section.words,
            timeRequired: `PT${section.minutes}M`,
            isAccessibleForFree: true,
            author: authorsOf(book.authors),
            publisher: { '@id': organization['@id'] },
            isPartOf: { '@id': `${absoluteUrl(book.url)}#book`, '@type': 'Book', name: book.title, url: absoluteUrl(book.url) },
          },
          breadcrumbs([
            { name: 'Library', path: '/' },
            { name: book.title, path: book.url },
            // The same trail the page shows: the chapter is its place on the
            // book's page. A chapter with one section is named only once,
            // because its one section usually carries the chapter's title.
            ...(chapter.sections.length > 1 ? [{ name: chapter.title, path: `${book.url}#${chapter.slug}` }] : []),
            { name: section.title, path: section.url },
          ]),
        )}
      />
      <ReaderEffects
        url={section.url}
        title={section.title}
        book={book.title}
        chapter={chapter.title}
      />

      <aside className="reader-nav" id="reader-nav" aria-label={`${book.title} contents`}>
        <BookSidebar
          book={{ title: book.title, number: book.number, url: book.url }}
          chapters={sidebar}
          currentUrl={section.url}
        />
      </aside>

      <main className="reader-main">
        <div className="reader-topbar">
          <MobileNavToggle />
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Library</Link>
            <span aria-hidden>/</span>
            <Link href={book.url}>{book.title}</Link>
            <span aria-hidden>/</span>
            <Link href={`${book.url}#${chapter.slug}`}>{chapter.title}</Link>
          </nav>
        </div>

        <header className="doc-header">
          <p className="eyebrow">
            Chapter {chapter.number} · Section {sectionNumber} of {chapter.sections.length}
            {section.group ? ` · ${section.group}` : ''}
          </p>
          <h1>{section.title}</h1>
          <div className="doc-meta">
            <Byline authors={book.authors} />
            <span>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              {section.minutes} min read
            </span>
            <span>
              {index + 1} of {total} in {book.title}
            </span>
            {updated && (
              <span>
                Updated <time dateTime={updated}>{formatDate(updated)}</time>
              </span>
            )}
          </div>
        </header>

        <PageAudio src={narration} title={section.title} />

        {toc.length > 2 && (
          <details className="toc-inline">
            <summary>On this page</summary>
            <Toc items={toc} />
          </details>
        )}

        <article className="prose" dangerouslySetInnerHTML={{ __html: html }} />

        <nav className="pager" aria-label="Previous and next">
          {prev ? (
            <Link href={prev.section.url} className="pager-link pager-prev">
              <span className="pager-dir">← Previous{prev.book !== book ? ` · ${prev.book.title}` : ''}</span>
              <span className="pager-title">{prev.section.title}</span>
              <span className="pager-chapter">{prev.chapter.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={next.section.url} className="pager-link pager-next" data-accent={next.book.accent}>
              <span className="pager-dir">
                {next.book !== book ? `Next book · ${next.book.title}` : 'Next'} →
              </span>
              <span className="pager-title">{next.section.title}</span>
              <span className="pager-chapter">{next.chapter.title}</span>
            </Link>
          ) : (
            <Link href="/" className="pager-link pager-next">
              <span className="pager-dir">Finished →</span>
              <span className="pager-title">Back to the library</span>
            </Link>
          )}
        </nav>
      </main>

      <aside className="reader-toc" aria-label="On this page">
        {toc.length > 0 && (
          <>
            <p className="reader-toc-title">On this page</p>
            <Toc items={toc} spy />
          </>
        )}
      </aside>
    </div>
  );
}
