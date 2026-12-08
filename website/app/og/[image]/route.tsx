import { ImageResponse } from 'next/og';
import BookGlyph from '@/components/BookGlyph';
import type { Accent } from '@/lib/books.config';
import { findBook, getLibrary } from '@/lib/content';
import { ORG_NAME, SITE_NAME } from '@/lib/site';

// One share picture per book, written to the export as out/og/<book>.png. A
// link to the book's page or to any section in it shows this picture, so two
// shared links from different books no longer look the same. bookImage in
// lib/site.ts names it.
//
// The parameter is the whole file name, "perception.png", rather than the
// book's slug, so the exported file ends in .png. S3 picks the content type
// from the extension, and a file with none is served as a download.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getLibrary().books.map((b) => ({ image: `${b.slug}.png` }));
}

// The accents as globals.css defines them for the light theme. The picture
// is drawn outside the page, so the CSS variables are not available here.
const ACCENT_HEX: Record<Accent, { strong: string; soft: string }> = {
  teal: { strong: '#0f766e', soft: '#e3f3f0' },
  violet: { strong: '#6d3fd6', soft: '#efe9fc' },
  amber: { strong: '#c2410c', soft: '#fcebe0' },
  blue: { strong: '#1d5fc4', soft: '#e5eefb' },
  green: { strong: '#3f7d20', soft: '#e9f3e1' },
  rose: { strong: '#be185d', soft: '#fce7f1' },
  gold: { strong: '#8a6508', soft: '#f7efdc' },
  indigo: { strong: '#3b3bb0', soft: '#e8e8f8' },
  cyan: { strong: '#0e7490', soft: '#e0f2f7' },
  slate: { strong: '#475569', soft: '#ebeef2' },
};

export async function GET(_req: Request, { params }: { params: Promise<{ image: string }> }) {
  const slug = (await params).image.replace(/\.png$/, '');
  const book = findBook(slug);
  if (!book) return new Response('Not found', { status: 404 });
  const { strong, soft } = ACCENT_HEX[book.accent];

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#fbfaf7', color: '#1b1d21', fontFamily: 'sans-serif' }}>
        <div style={{ width: 24, height: '100%', background: strong }} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, color: '#6a707b' }}>
            <span style={{ color: strong, fontWeight: 700 }}>{`Book ${book.number}`}</span>
            <span>·</span>
            <span>{book.partTitle}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 48 }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.08 }}>{book.title}</div>
              <div style={{ fontSize: 34, color: '#4a505a', lineHeight: 1.3 }}>{book.subtitle}</div>
            </div>
            {/* The book's cover drawing, the same one its card on the home page
                shows. Its lines use currentColor, so the colour set here is theirs. */}
            <div style={{ width: 300, height: 220, borderRadius: 28, background: soft, color: strong, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <BookGlyph slug={book.slug} accent={book.accent} width={240} height={160} />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28, color: '#6a707b' }}>
            <span>{`${book.chapters.length} chapters · ${book.sectionCount} sections`}</span>
            <span>{`${SITE_NAME} · docs.dodao.io · by ${ORG_NAME}`}</span>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
