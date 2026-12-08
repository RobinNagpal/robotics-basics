import Link from 'next/link';
import type { Metadata } from 'next';
import { getLibrary } from '@/lib/content';
import { ORG_NAME, SITE_NAME, pageMetadata } from '@/lib/site';
import ContinueReading from '@/components/ContinueReading';
import BookProgress from '@/components/BookProgress';
import BookGlyph from '@/components/BookGlyph';
import { formatMinutes } from '@/lib/format';

/** How many chapters a card lists before it stops and gives a count instead. */
const CHAPTERS_ON_A_CARD = 5;

export function generateMetadata(): Metadata {
  const { books } = getLibrary();
  const title = `Learn robotics in ${books.length} short books`;
  const meta = pageMetadata({
    title,
    description: `Free robotics books by ${ORG_NAME}, from first principles: Python and the maths of a robot arm, cameras and perception, ROS, neural networks, the programming techniques and a map of the models used in arms today, and three real pick-and-place problems worked from start to finish.`,
    path: '/',
  });
  // The home page names the site first, so the template that puts the site's
  // name after every other title is switched off here.
  return { ...meta, title: { absolute: `${SITE_NAME} by ${ORG_NAME}: ${title}` } };
}

export default function Home() {
  const { books, parts } = getLibrary();
  const sections = books.reduce((n, b) => n + b.sectionCount, 0);
  const minutes = books.reduce((n, b) => n + b.minutes, 0);

  return (
    <main className="home">
      <section className="hero">
        <p className="eyebrow">Robotics, from first principles</p>
        <h1>
          Learn robotics in <span className="hero-accent">{books.length} short books</span>.
        </h1>
        <p className="hero-lede">
          The books come in {parts.length} parts. The foundation builds the ground a robot arm stands on, from the maths
          and the camera to the frameworks, ROS and neural networks. The techniques and models then explain the methods
          themselves: the techniques somebody wrote down, and a map of the models that go into a robot arm today. The
          last part takes three problems from one real work cell and follows each the whole way down. Every chapter comes from the robotics-basics docs and keeps their reading
          order.
        </p>
        <div className="hero-stats">
          <span><strong>{parts.length}</strong> parts</span>
          <span><strong>{books.length}</strong> books</span>
          <span><strong>{books.reduce((n, b) => n + b.chapters.length, 0)}</strong> chapters</span>
          <span><strong>{sections}</strong> sections</span>
          <span><strong>{formatMinutes(minutes)}</strong> of reading</span>
        </div>
        <div className="hero-actions">
          <Link href={books[0].chapters[0].sections[0].url} className="button button-primary">
            Start with Book 1
          </Link>
          <ContinueReading />
        </div>
      </section>

      {parts.map((part) => (
        <section key={part.slug} className="part" aria-labelledby={`part-${part.slug}`}>
          <div className="part-head">
            <h2 id={`part-${part.slug}`}>{part.title}</h2>
            <p>{part.blurb}</p>
          </div>
          <div className="book-grid">
            {part.bookList.map((book) => (
          <article key={book.slug} className="book-card" data-accent={book.accent}>
            <Link href={book.url} className="book-card-link" aria-label={`Book ${book.number}: ${book.title}`} />
            <div className="book-card-cover">
              <BookGlyph slug={book.slug} accent={book.accent} />
              <span className="book-card-num">Book {book.number}</span>
            </div>
            <div className="book-card-body">
              <h2>{book.title}</h2>
              <p className="book-card-sub">{book.subtitle}</p>
              <p className="book-card-desc">{book.description}</p>
              {/* Only the first few chapters. A book with fourteen of them made a card
                  twice the height of its neighbours, and because the grid stretches a row
                  to its tallest card, one long book added that height to two short ones as
                  well. The rest are one click away on the book's own page, and the count
                  below says how many there are. */}
              <ol className="book-card-chapters">
                {book.chapters.slice(0, CHAPTERS_ON_A_CARD).map((c) => (
                  <li key={c.slug}>
                    <Link href={c.sections[0].url}>{c.title}</Link>
                  </li>
                ))}
                {book.chapters.length > CHAPTERS_ON_A_CARD && (
                  <li className="book-card-more">
                    and {book.chapters.length - CHAPTERS_ON_A_CARD} more
                  </li>
                )}
              </ol>
              <div className="book-card-foot">
                <span>
                  {book.chapters.length} chapters · {book.sectionCount} sections · {formatMinutes(book.minutes)}
                </span>
                <BookProgress urls={book.chapters.flatMap((c) => c.sections.map((s) => s.url))} compact />
              </div>
            </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className="how">
        <h2>How the books are organised</h2>
        <div className="how-grid">
          <div>
            <span className="how-step">1</span>
            <h3>Parts and books</h3>
            <p>
              Each book covers one broad area, and the books are grouped into parts. Read them in order, or go straight
              to the one you need.
            </p>
          </div>
          <div>
            <span className="how-step">2</span>
            <h3>Chapters</h3>
            <p>Each chapter is one topic from the docs, such as ROS, cameras or gripping, and keeps its original order.</p>
          </div>
          <div>
            <span className="how-step">3</span>
            <h3>Sections</h3>
            <p>Each section is one document. The site marks the sections you have opened, so you can pick up where you stopped.</p>
          </div>
        </div>
      </section>

    </main>
  );
}
