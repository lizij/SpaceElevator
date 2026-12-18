import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { browserBinary } from './chromium.mjs';

const outDir = path.resolve(process.argv[2] || 'test-output/review/round-00');
const baseUrl = process.env.TEST_URL || 'http://127.0.0.1:4194/';
const base = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
const only = (process.argv[3] || '').split(',').filter(Boolean);
await mkdir(outDir, { recursive: true });

const shots = [
  ['desktop-overview', '?intro=0&still=1&view=overview', 1440, 900, 3200],
  ['desktop-base', '?intro=0&still=1&view=base', 1440, 900, 3200],
  ['desktop-pad', '?intro=0&still=1&view=pad', 1440, 900, 3200],
  ['desktop-cabin', '?intro=0&still=1&view=cabin', 1440, 900, 3200],
  ['desktop-shield', '?intro=0&still=1&view=cabin&shield=1', 1440, 900, 3200],
  ['launch-ignition', '?intro=0&still=1&launch=4.4', 1440, 900, 3400],
  ['launch-liftoff', '?intro=0&still=1&launch=9', 1440, 900, 3400],
  ['launch-cloud', '?intro=0&still=1&launch=18', 1440, 900, 3400],
  ['launch-orbit', '?intro=0&still=1&launch=35', 1440, 900, 4200],
  ['launch-dock', '?intro=0&still=1&launch=48', 1440, 900, 4200],
  ['desktop-station', '?intro=0&still=1&view=station', 1440, 900, 4200],
  ['desktop-counterweight', '?intro=0&still=1&view=counterweight', 1440, 900, 4200],
  ['desktop-dusk', '?intro=0&still=1&view=overview&theme=dusk', 1440, 900, 3200],
  ['desktop-night', '?intro=0&still=1&view=overview&theme=night', 1440, 900, 3200],
  ['mobile-overview', '?intro=0&still=1&view=overview', 390, 844, 3200],
  ['mobile-cabin', '?intro=0&still=1&view=cabin', 390, 844, 3200],
  ['mobile-launch', '?intro=0&still=1&launch=18', 390, 844, 3400],
];

const browser = await chromium.launch({
  headless: true,
  executablePath: await browserBinary(),
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'],
});
let failed = 0;
try {
  for (const [name, query, width, height, settle] of shots.filter(([name]) => !only.length || only.includes(name))) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    const errors = [];
    page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
    page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
    page.on('requestfailed', (request) => errors.push(`requestfailed: ${request.url()} ${request.failure()?.errorText || ''}`));
    try {
      await page.goto(`${base}${query}`, { waitUntil: 'load', timeout: 60000 });
      await page.locator('#viewer[data-state="ready"]').waitFor({ timeout: 30000 });
      await page.waitForTimeout(settle);
      await page.screenshot({ path: path.join(outDir, `${name}.png`) });
      const state = await page.evaluate(() => window.__SE_DEBUG__?.getState());
      console.log(`${errors.length ? 'WARN' : 'PASS'} ${name}${errors.length ? ` :: ${errors.slice(0, 2).join(' | ')}` : ''}`);
      if (errors.length) failed++;
      if (!state?.ready) throw new Error('debug state not ready');
    } catch (error) {
      failed++;
      console.log(`FAIL ${name} :: ${error.message.split('\n')[0]}`);
      console.log(errors.slice(0, 4).join('\n'));
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
console.log(`\nFrames: ${outDir}`);
if (failed) process.exit(1);
