import Link from 'next/link';
import { ORG_NAME, ORG_URL, SITE_NAME } from '@/lib/site';

// One footer for every page. It carries the link back to dodao.io, which
// matters for more than the reader: dodao.io links here from its own header,
// and a link in the other direction is what tells a search engine the two
// sites belong to the same publisher.
export default function Footer() {
  return (
    <footer className="site-footer">
      <nav className="site-footer-links" aria-label="Site">
        <Link href="/">{SITE_NAME}</Link>
        <span aria-hidden>·</span>
        <a href={ORG_URL}>{ORG_NAME} home</a>
      </nav>
      <p>
        {SITE_NAME} is written and published by <a href={ORG_URL}>{ORG_NAME}</a>. Reading progress is stored only in
        this browser.
      </p>
    </footer>
  );
}
