import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { browserBinary } from './chromium.mjs';

const outDir = path.resolve(process.argv[2] || 'test-output/clip-audit/round-01');
const base = process.env.TEST_URL || 'http://127.0.0.1:4194/';
await mkdir(outDir, { recursive: true });

const inspectionShots = [
  ['cabin-user-close', 'cabin', [0, 25.5, 0], [0, 4.2, 19], 40],
  ['cabin-front', 'cabin', [0, 25.5, 0], [0, 5.5, 25], 40],
  ['cabin-3q', 'cabin', [0, 25.5, 0], [13, 5.2, 18.5], 40],
  ['cabin-side', 'cabin', [0, 25.5, 0], [24.2, 6, -5.7], 40],
  ['cabin-rear', 'cabin', [0, 25.5, 0], [5.0, 6, -23.5], 40],
  ['cabin-top', 'cabin', [0, 25.5, 0], [-19, 18, 6.2], 40],
  ['shield-under', 'cabin', [0, 24.0, 0], [0, -9, 22], 40],
  ['shield-side', 'cabin', [0, 24.0, 0], [13, -8, 18.5], 40],
  ['pad-clamps', 'pad', [0, 24.0, 0], [34, 12, 28], 42],
  ['pad-wide', 'pad', [0, 20, 0], [64, 28, 54], 43],
  ['tower-base', 'base', [7.9, 18, 23.7], [32, 16, 40], 42],
  ['tower-upper', 'base', [7.9, 49, 23.7], [28, 32, 39], 42],
  ['station-hub', 'station', [0, 1600, 0], [90, 32, 94], 43],
  ['station-top', 'station', [0, 1600, 0], [170, 165, 185], 43],
  ['station-dock', 'station', [0, 1565, 0], [82, 24, 86], 43],
  ['counterweight-hub', 'counterweight', [0, 2480, 0], [96, 30, 104], 43],
  ['counterweight-top', 'counterweight', [0, 2480, 0], [50, 150, 60], 43],
  ['counterweight-side', 'counterweight', [0, 2480, 0], [220, 78, 230], 43],
];

const launchShots = [
  ['launch-ignition', 4.4],
  ['launch-liftoff', 9],
  ['launch-dock', 48],
];

const browser = await chromium.launch({
  headless: true,
  executablePath: await browserBinary(),
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'],
});
let failed = 0;
try {
  for (const [name, view, target, offset, fov] of inspectionShots) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    try {
      await page.goto(`${base}?intro=0&still=1&ui=0&view=${view}`, { waitUntil: 'load', timeout: 60000 });
      await page.locator('#viewer[data-state="ready"]').waitFor({ timeout: 30000 });
      await page.evaluate(({ target, offset, fov }) => window.__SE_DEBUG__.actions.inspectShot(target, offset, fov), { target, offset, fov });
      await page.waitForTimeout(1200);
      await page.screenshot({ path: path.join(outDir, `${name}.png`) });
      console.log(`${errors.length ? 'WARN' : 'PASS'} ${name}`);
      if (errors.length) failed++;
    } catch (error) {
      failed++;
      console.log(`FAIL ${name} :: ${error.message.split('\n')[0]}`);
    } finally {
      await page.close();
    }
  }
  for (const [name, time] of launchShots) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    try {
      await page.goto(`${base}?intro=0&still=1&ui=0&launch=${time}`, { waitUntil: 'load', timeout: 60000 });
      await page.locator('#viewer[data-state="ready"]').waitFor({ timeout: 30000 });
      await page.waitForTimeout(1400);
      await page.screenshot({ path: path.join(outDir, `${name}.png`) });
      console.log(`${errors.length ? 'WARN' : 'PASS'} ${name}`);
      if (errors.length) failed++;
    } catch (error) {
      failed++;
      console.log(`FAIL ${name} :: ${error.message.split('\n')[0]}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
console.log(`\nClip audit frames: ${outDir}`);
if (failed) process.exit(1);
