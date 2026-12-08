import fs from 'node:fs';
import path from 'node:path';
import { DOCS_DIR, type Library } from './content';

// When each page was first published and when it last changed. The dates are
// used for the sitemap's <lastmod>, for the article's datePublished and
// dateModified, and for the "Updated" date under each page's title.
//
// The dates are written by hand in docs/page-dates.json rather than read from
// git. Whoever changes a page changes its "modified" date in the same commit,
// and the file is the record. "published" is set once, when the page is added,
// and then left alone. Google uses <lastmod> only while the dates stay
// accurate, so the build refuses to finish when the file and the docs
// disagree: see checkPageDates below.
//
// Each key is the page's address on the site without the slashes at either
// end, such as "perception/camera/basics". That is the address with the
// reading-order numbers stripped, so renumbering a book or a chapter does not
// change any key. Moving a page to another chapter does, because its address
// changes too. Each date has the form YYYY-MM-DD.

export const PAGE_DATES_FILE = path.join(DOCS_DIR, 'page-dates.json');

export type PageDates = { published: string; modified: string };

let cache: Map<string, PageDates> | undefined;

function readDates(): Map<string, PageDates> {
  if (cache) return cache;
  const raw = JSON.parse(fs.readFileSync(PAGE_DATES_FILE, 'utf8')) as Record<string, PageDates>;
  cache = new Map(Object.entries(raw));
  return cache;
}

/** The key a page has in page-dates.json: its address with no slash at either end. */
export function pageDatesKey(url: string): string {
  return url.replace(/^\/+|\/+$/g, '');
}

/** The dates of one page, or undefined when the file has none. */
export function pageDatesFor(url: string): PageDates | undefined {
  return readDates().get(pageDatesKey(url));
}

/** The latest of several YYYY-MM-DD dates, or undefined when none is known. */
export function latest(dates: (string | undefined)[]): string | undefined {
  let best: string | undefined;
  for (const d of dates) if (d && (!best || d > best)) best = d;
  return best;
}

// Spelled out here rather than left to toLocaleDateString, whose short month
// names differ between Node versions ("Sep" in one, "Sept" in another).
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2026-12-08" -> "8 Dec 2026", the date as a reader sees it under a page's title. */
export function formatDate(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

const isDate = (d: unknown) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d));

/**
 * Stops the build when page-dates.json and the docs disagree.
 *
 * A page with no dates is a page somebody added without recording it, and a key
 * that matches no page is left behind by a page that was moved or deleted. Both
 * mean the file is no longer a true record, and a quiet warning in a deploy log
 * is read by nobody, so the build fails and says what to fix.
 */
export function checkPageDates(library: Library): void {
  const dates = readDates();
  const pages = new Map<string, string>();
  for (const b of library.books) for (const c of b.chapters) for (const s of c.sections) pages.set(pageDatesKey(s.url), s.rel);

  const problems: string[] = [];
  for (const [key, rel] of pages) {
    const d = dates.get(key);
    if (!d) problems.push(`  missing: "${key}" for docs/${rel}`);
    else if (!isDate(d.published) || !isDate(d.modified)) problems.push(`  needs "published" and "modified" as YYYY-MM-DD: "${key}"`);
    else if (d.modified < d.published) problems.push(`  modified before it was published: "${key}"`);
  }
  for (const key of dates.keys()) if (!pages.has(key)) problems.push(`  matches no page: "${key}"`);

  if (problems.length)
    throw new Error(
      `docs/page-dates.json does not match the docs:\n${problems.join('\n')}\n` +
        `Give every page its dates as "address": { "published": "YYYY-MM-DD", "modified": "YYYY-MM-DD" }, ` +
        `and remove the keys of pages that were moved or deleted.`,
    );
}
