import { ImageResponse } from 'next/og';
import { getLibrary } from '@/lib/content';
import { OG_IMAGE, ORG_NAME, SITE_NAME } from '@/lib/site';

// The picture shown when a link to the library itself is shared, on a chat app
// or a social site. It is drawn once at build time and written to the export
// as out/og.png. pageMetadata in lib/site.ts uses it for the home page; a book
// and its sections use the book's own picture, from app/og/[image]/route.tsx.
//
// It is a route rather than Next's opengraph-image file convention for two
// reasons. The convention writes a file with no extension, which S3 then
// serves as application/octet-stream instead of image/png. And it only reaches
// pages that set no Open Graph tags of their own, which here is just the home.
export const dynamic = 'force-static';

const size = { width: OG_IMAGE.width, height: OG_IMAGE.height };

export function GET() {
  const { books } = getLibrary();
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#fbfaf7',
          color: '#1b1d21',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 24,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #0f766e, #6d3fd6 60%, #c2410c)',
            }}
          >
            <svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="5" cy="19" r="2" />
              <path d="M6.5 17.5 12 9" />
              <circle cx="12" cy="8" r="2" />
              <path d="M13.5 7 19 5" />
              <path d="m19 5 1.5 3M19 5l2-1" />
            </svg>
          </div>
          <div style={{ fontSize: 44, fontWeight: 700 }}>{SITE_NAME}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>{`Learn robotics in ${books.length} short books`}</div>
          <div style={{ fontSize: 34, color: '#6a707b' }}>From first principles to a robot arm at work</div>
        </div>
        <div style={{ fontSize: 30, color: '#6a707b' }}>{`docs.dodao.io · by ${ORG_NAME}`}</div>
      </div>
    ),
    size,
  );
}
