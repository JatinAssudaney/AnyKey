// Prints where AnyKey ranks in Chrome Web Store search (US English, signed
// out), plus its user and rating counts. `pnpm store:rank` checks the searches
// tracked in docs/launch.md; pass searches as arguments to check others.
import { chromium } from '@playwright/test';

const ID = 'emmemmnaljoepcaghoememjlmofagnol';
const DEPTH = 450;
const SEARCHES = [
  'anykey',
  'shortcut keys website',
  'keyboard shortcuts for any website',
  'link hints',
  'keyboard shortcuts',
  'keyboard shortcut',
  'keyboard navigation',
  'custom keyboard shortcuts',
  'browse without mouse',
  'mouse free browsing',
  'vim keyboard',
  'vimium',
];

const searches = process.argv.length > 2 ? process.argv.slice(2) : SEARCHES;
const browser = await chromium.launch();
const context = await browser.newContext({
  locale: 'en-US',
  // Headless Chromium's own user agent says HeadlessChrome.
  userAgent:
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36',
});
// The store is a single-page app: going from one of its pages to another in the
// same tab aborts, so each search gets a new tab.
let page = await context.newPage();

const listedIds = () =>
  page.$$eval('a[href*="/detail/"]', (links) => [
    ...new Set(links.map((a) => /\/detail\/(?:[^/?]+\/)?([a-p]{32})/.exec(a.getAttribute('href') ?? '')?.[1] ?? '')),
  ]);

await page.goto(`https://chromewebstore.google.com/detail/${ID}?hl=en&gl=US`);
const body = await page.locator('body').innerText();
const users = /([\d,]+)\s+users/.exec(body)?.[1] ?? '?';
const ratings = /([\d,]+)\s+ratings?/.exec(body)?.[1] ?? '0';
console.log(`${users} users, ${ratings} ratings\n`);

for (const search of searches) {
  await page.close();
  page = await context.newPage();
  await page.goto(`https://chromewebstore.google.com/search/${encodeURIComponent(search)}?hl=en&gl=US`, {
    waitUntil: 'networkidle',
  });
  let ids = await listedIds();
  let stalls = 0;
  // ponytail: the store sometimes stops loading more results early; three stalls end the search.
  while (!ids.includes(ID) && ids.length < DEPTH && stalls < 3) {
    const more = page.getByRole('button', { name: /load more/i });
    if ((await more.count()) === 0) break;
    await more.first().click().catch(() => undefined);
    await page.waitForTimeout(1500);
    const next = await listedIds();
    stalls = next.length > ids.length ? 0 : stalls + 1;
    ids = next;
  }
  const rank = ids.indexOf(ID);
  console.log(`${search}\t${rank >= 0 ? String(rank + 1) : `not in the first ${String(ids.length)}`}`);
}

await browser.close();
