import fs from 'node:fs';
import path from 'node:path';
import { DOCS_DIR, type Library } from './content';

// When each page last changed, for the sitemap's <lastmod>, the article's
// dateModified and the "Updated" date under each page's title.
//
// The dates are written by hand in docs/last-modified.json rather than read
// from git. Whoever changes a page changes its date in the same commit, and the
// file is the record. Google uses <lastmod> only while the dates stay accurate,
// so the build refuses to finish when the file and the docs disagree: see
// checkLastModified below.
//
// Each key is the page's address on the site without the slashes at either
// end, such as "perception/camera/basics". That is the address with the
// reading-order numbers stripped, so renumbering a book or a chapter does not
// change any key. Moving a page to another chapter does, because its address
// changes too. Each value is a date in the form YYYY-MM-DD.

export const LAST_MODIFIED_FILE = path.join(DOCS_DIR, 'last-modified.json');

let cache: Map<string, string> | undefined;

function readDates(): Map<string, string> {
  if (cache) return cache;
  const raw = JSON.parse(fs.readFileSync(LAST_MODIFIED_FILE, 'utf8')) as Record<string, string>;
  cache = new Map(Object.entries(raw));
  return cache;
}

/** The key a page has in last-modified.json: its address with no slash at either end. */
export function lastModifiedKey(url: string): string {
  return url.replace(/^\/+|\/+$/g, '');
}

/** The date a page last changed, as YYYY-MM-DD, or undefined when the file has none. */
export function lastModifiedFor(url: string): string | undefined {
  return readDates().get(lastModifiedKey(url));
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

/**
 * Stops the build when last-modified.json and the docs disagree.
 *
 * A page with no date is a page somebody added without recording it, and a key
 * that matches no page is a date left behind by a page that was moved or
 * deleted. Both mean the file is no longer a true record, and a quiet warning
 * in a deploy log is read by nobody, so the build fails and says what to fix.
 */
export function checkLastModified(library: Library): void {
  const dates = readDates();
  const pages = new Map<string, string>();
  for (const b of library.books) for (const c of b.chapters) for (const s of c.sections) pages.set(lastModifiedKey(s.url), s.rel);

  const problems: string[] = [];
  for (const [key, rel] of pages) {
    const date = dates.get(key);
    if (!date) problems.push(`  missing: "${key}" for docs/${rel}`);
    else if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) problems.push(`  not a YYYY-MM-DD date: "${key}": "${date}"`);
  }
  for (const key of dates.keys()) if (!pages.has(key)) problems.push(`  matches no page: "${key}"`);

  if (problems.length)
    throw new Error(
      `docs/last-modified.json does not match the docs:\n${problems.join('\n')}\n` +
        `Give every page its date as "address": "YYYY-MM-DD", and remove the keys of pages that were moved or deleted.`,
    );
}
