import Link from 'next/link';
import type { Metadata } from 'next';

// Next marks this page noindex by itself, so only the title is set here.
export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404</p>
      <h1>This page is not in the library</h1>
      <p>The section may have been renamed or moved in the docs.</p>
      <Link href="/" className="button button-primary">
        Back to the library
      </Link>
    </main>
  );
}
