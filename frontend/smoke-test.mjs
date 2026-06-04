import { chromium } from 'playwright';

const errors = [];
const responses = [];
const browser = await chromium.launch();
const page = await browser.newPage();
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text().split('\n')[0]);
});
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('response', (r) => {
  if (r.url().includes('/tasks'))
    responses.push(`${r.request().method()} -> ${r.status()}`);
});

await page.goto('http://localhost:4200/', { waitUntil: 'networkidle' });

await page.fill('#title', 'スモークテスト設計');
await page.fill('#assignee', '佐藤');
await page.fill('#startDate', '2026-06-10');
await page.fill('#endDate', '2026-06-20');
await page.fill('#progress', '40');
await page.click('button[type=submit]');

await page.waitForSelector('.gantt-bar', { timeout: 8000 });

const barCount = await page.locator('.gantt-bar').count();
const rowCount = await page.locator('.task-table tbody tr').count();

await page.screenshot({ path: 'smoke-result.png', fullPage: true });
await browser.close();

console.log('network /tasks:', responses);
console.log('gantt bars:', barCount);
console.log('table rows:', rowCount);
console.log('console errors:', errors.length ? errors : 'none');

if (barCount < 1 || rowCount < 1 || errors.length) {
  console.error('SMOKE FAILED');
  process.exit(1);
}
console.log('SMOKE OK');
