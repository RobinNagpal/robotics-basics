import { execFileSync } from 'node:child_process';
import { DOCS_DIR } from './content';

// When each doc last changed, from git, for the sitemap's <lastmod>.
//
// A search engine uses <lastmod> to decide which pages to fetch again, and it
// stops trusting the field for a whole site once the dates turn out to be
// wrong. So a date is given only when git can say it truthfully. In a shallow
// clone every file would appear to have changed in the one commit fetched,
// and in a copy of the docs with no git at all there is nothing to read; in
// both cases this returns an empty map and the sitemap leaves the dates out.

let cache: Map<string, Date> | undefined;

/** docs-relative path of each .md file -> the time of the last commit that touched it. */
export function lastModifiedByRel(): Map<string, Date> {
  if (cache) return cache;
  cache = new Map();
  try {
    const git = (...args: string[]) => execFileSync('git', args, { cwd: DOCS_DIR, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    if (git('rev-parse', '--is-shallow-repository').trim() !== 'false') return cache;
    // Newest commit first, so the first date seen for a file is its latest.
    // --relative makes every path relative to docs/, the same form Section.rel uses.
    // --no-renames lists a renamed doc under its new path in the commit that
    // renamed it, which is the date wanted, and it keeps git from comparing old
    // file contents to find renames: the deploy's clone does not download them.
    let date: Date | undefined;
    for (const line of git('log', '--no-renames', '--format=@%cI', '--name-only', '--relative', '--', '.').split('\n')) {
      if (line.startsWith('@')) date = new Date(line.slice(1));
      else if (line && date && !cache.has(line)) cache.set(line, date);
    }
  } catch {
    // No git, or not a repository: leave the map empty.
  }
  return cache;
}

/** The latest of several dates, or undefined when none is known. */
export function latest(dates: (Date | undefined)[]): Date | undefined {
  let best: Date | undefined;
  for (const d of dates) if (d && (!best || d > best)) best = d;
  return best;
}
