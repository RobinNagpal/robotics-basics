import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd, { graph, organization, website } from '@/components/JsonLd';
import { getLibrary } from '@/lib/content';
import { OG_IMAGE, ORG_NAME, ORG_URL, SITE_NAME, SITE_URL } from '@/lib/site';
import './globals.css';
import './highlight.css';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

// The defaults every page starts from. The pages that should be indexed add
// their own canonical address and share tags through pageMetadata in
// lib/site.ts; a page that adds nothing, such as the 404, gets no canonical,
// which is right, because it is not a page anybody should land on from search.
const bookCount = getLibrary().books.length;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: `Learn robotics from first principles in ${bookCount} short books by ${ORG_NAME}: the maths, cameras, frameworks, ROS and neural networks a robot arm needs, the techniques and models in use today, and three real pick-and-place problems worked from start to finish.`,
  applicationName: SITE_NAME,
  authors: [{ name: ORG_NAME, url: ORG_URL }],
  publisher: ORG_NAME,
  openGraph: { type: 'website', siteName: `${SITE_NAME} by ${ORG_NAME}`, locale: 'en_US', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', images: [OG_IMAGE.url] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfaf7' },
    { media: '(prefers-color-scheme: dark)', color: '#0e1014' },
  ],
};

// Runs before paint so the page never flashes the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem('rd-theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { books } = getLibrary();
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <JsonLd data={graph(organization, website)} />
        <Header books={books.map((b) => ({ slug: b.slug, title: b.title, shortTitle: b.shortTitle, number: b.number, accent: b.accent, subtitle: b.subtitle, partSlug: b.partSlug, partTitle: b.partTitle, partShortTitle: b.partShortTitle }))} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
