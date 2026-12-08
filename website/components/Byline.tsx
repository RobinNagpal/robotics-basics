import { Fragment } from 'react';
import { AUTHORS, type AuthorId } from '@/lib/authors';

// "By Robin Nagpal and Hassaan Qaisar", each name linking to that person's
// profile. Google asks for the authors named in a page's structured data to be
// the ones the page shows, so every page that names authors to search engines
// shows them here as well.
export default function Byline({ authors }: { authors: AuthorId[] }) {
  if (!authors.length) return null;
  return (
    <span className="byline">
      By{' '}
      {authors.map((id, i) => (
        // Fragments rather than spans: the meta lines style every span they
        // hold as one item, and the book page puts a dot between them.
        <Fragment key={id}>
          {i > 0 && (i === authors.length - 1 ? ' and ' : ', ')}
          <a href={AUTHORS[id].url} rel="author noopener noreferrer" target="_blank">
            {AUTHORS[id].name}
          </a>
        </Fragment>
      ))}
    </span>
  );
}
