import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { browserBinary } from './chromium.mjs';

const target = process.env.TEST_URL || 'http://127.0.0.1:4194/';
const base = target.endsWith('/') ? target : `${target}/`;
const output = path.resolve('test-output/browser');
await mkdir(output, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  executablePath: await browserBinary(),
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'],
});

const errors = [];
function monitor(page) {
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
  page.on('requestfailed', (request) => errors.push(`requestfailed: ${request.url()} ${request.failure()?.errorText || ''}`));
}
async function open(page, query = '?intro=0') {
  await page.goto(`${base}${query}`, { waitUntil: 'load', timeout: 60000 });
  await page.locator('#viewer[data-state="ready"]').waitFor({ timeout: 30000 });
  await page.waitForTimeout(350);
}
const state = (page) => page.evaluate(() => window.__SE_DEBUG__.getState());
const shot = (page, name) => page.screenshot({ path: path.join(output, `${name}.png`) });
const waitIdle = (page) => page.waitForTimeout(1450);

try {
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  monitor(desktop);
  await open(desktop);
  const counts = await desktop.evaluate(() => window.__SE_DEBUG__.counts);
  assert.deepEqual(counts, { towers: 3, boosters: 12, cables: 216, cabins: 9, views: 6, phases: 7 });
  const clearances = await desktop.evaluate(() => window.__SE_DEBUG__.clearances);
  assert.equal(clearances.length > 10, true);
  assert.deepEqual(clearances.filter((item) => !item.pass), []);
  let current = await state(desktop);
  assert.equal(current.view, 'overview');
  assert.equal(current.theme, 'dawn');
  assert.equal(current.labels, true);
  await shot(desktop, 'desktop-overview');

  // Mouse orbit + wheel zoom + reset + keyboard.
  const initialAz = current.readout.azimuthDeg;
  await desktop.mouse.move(780, 500);
  await desktop.mouse.down();
  await desktop.mouse.move(950, 520, { steps: 10 });
  await desktop.mouse.up();
  await desktop.waitForFunction((before) => window.__SE_DEBUG__.getState().readout.azimuthDeg !== before, initialAz);
  await desktop.mouse.wheel(0, -620);
  await desktop.waitForFunction(() => parseFloat(document.querySelector('#zoom-readout').textContent) > 1.1);
  await desktop.locator('#reset-btn').click();
  await waitIdle(desktop);
  assert.ok((await desktop.locator('#zoom-readout').textContent()).startsWith('1.0'));
  await desktop.locator('canvas').focus();
  const beforeKey = (await state(desktop)).readout.azimuthDeg;
  await desktop.keyboard.press('ArrowRight');
  await desktop.waitForFunction((before) => window.__SE_DEBUG__.getState().readout.azimuthDeg !== before, beforeKey);

  // View presets.
  await desktop.locator('button[data-view="base"]').click();
  await waitIdle(desktop);
  assert.equal((await state(desktop)).view, 'base');
  assert.equal(await desktop.locator('#view-title').textContent(), '海上驳接平台');
  await shot(desktop, 'desktop-base');

  await desktop.locator('button[data-view="pad"]').click();
  await waitIdle(desktop);
  assert.equal((await state(desktop)).view, 'pad');
  await shot(desktop, 'desktop-pad');

  await desktop.locator('button[data-view="cabin"]').click();
  await waitIdle(desktop);
  assert.equal((await state(desktop)).view, 'cabin');
  assert.equal(await desktop.locator('#shield-btn').isVisible(), true);
  await shot(desktop, 'desktop-cabin');

  // Ice shield opens, transitions to underside shot, and closes cleanly.
  await desktop.locator('#shield-btn').click();
  await desktop.waitForFunction(() => window.__SE_DEBUG__.getState().shieldProgress > 0.95, null, { timeout: 10000 });
  await waitIdle(desktop);
  current = await state(desktop);
  assert.equal(current.shieldOpen, true);
  assert.ok(current.shieldProgress > 0.95);
  assert.equal(await desktop.locator('#shield-btn').getAttribute('aria-pressed'), 'true');
  await shot(desktop, 'desktop-shield');
  await desktop.locator('#shield-btn').click();
  await waitIdle(desktop);
  assert.equal((await state(desktop)).shieldOpen, false);

  // Theme cycle and toggles.
  await desktop.locator('#theme-btn').click();
  assert.equal((await state(desktop)).theme, 'dusk');
  await desktop.locator('#theme-btn').click();
  assert.equal((await state(desktop)).theme, 'night');
  await desktop.locator('#theme-btn').click();
  assert.equal((await state(desktop)).theme, 'dawn');
  await desktop.locator('#labels-btn').click();
  assert.equal((await state(desktop)).labels, false);
  await desktop.locator('#labels-btn').click();
  assert.equal((await state(desktop)).labels, true);
  await desktop.locator('#auto-btn').click();
  assert.equal((await state(desktop)).autoRotate, true);
  await desktop.locator('#auto-btn').click();
  assert.equal((await state(desktop)).autoRotate, false);

  // Launch: play, pause, scrub, replay and exit.
  await desktop.locator('#launch-btn').click();
  await desktop.waitForFunction(() => window.__SE_DEBUG__.getState().launching === true);
  assert.equal(await desktop.locator('#viewer').getAttribute('data-launching'), 'true');
  assert.equal(await desktop.locator('#launch-hud').isVisible(), true);
  await desktop.waitForFunction(() => window.__SE_DEBUG__.getState().launchTime > 0.2, null, { timeout: 12000 });
  await desktop.locator('#launch-play').click();
  assert.equal((await state(desktop)).launchPlaying, false);
  const pausedAt = (await state(desktop)).launchTime;
  await desktop.waitForTimeout(550);
  assert.ok(Math.abs((await state(desktop)).launchTime - pausedAt) < 0.06);

  await desktop.locator('#launch-range').evaluate((input) => {
    input.value = '18';
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await desktop.waitForFunction(() => Math.abs(window.__SE_DEBUG__.getState().launchTime - 18) < 0.02);
  assert.equal(await desktop.locator('#launch-phase-title').textContent(), '穿越云层');
  await desktop.waitForTimeout(250);
  await shot(desktop, 'desktop-launch-cloud');

  await desktop.locator('#launch-range').evaluate((input) => {
    input.value = '48';
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await desktop.waitForFunction(() => Math.abs(window.__SE_DEBUG__.getState().launchTime - 48) < 0.02);
  assert.equal(await desktop.locator('#launch-phase-title').textContent(), '完成接驳');
  await desktop.waitForTimeout(250);
  await shot(desktop, 'desktop-launch-dock');

  await desktop.locator('#launch-replay').click();
  await desktop.waitForFunction(() => window.__SE_DEBUG__.getState().launchTime < 0.3);
  assert.equal((await state(desktop)).launchPlaying, true);
  await desktop.locator('#launch-play').click();
  await desktop.locator('#launch-exit').click();
  await waitIdle(desktop);
  current = await state(desktop);
  assert.equal(current.launching, false);
  assert.equal(current.view, 'cabin');
  assert.equal(await desktop.locator('#launch-hud').isVisible(), false);
  assert.equal(await desktop.locator('#viewer').getAttribute('data-launching'), 'false');

  // Orbital views and night lighting.
  await desktop.locator('button[data-view="station"]').click();
  await waitIdle(desktop);
  assert.equal((await state(desktop)).view, 'station');
  await desktop.waitForTimeout(700);
  await shot(desktop, 'desktop-station');

  await desktop.locator('button[data-view="counterweight"]').click();
  await waitIdle(desktop);
  assert.equal((await state(desktop)).view, 'counterweight');
  await shot(desktop, 'desktop-counterweight');

  await desktop.locator('button[data-view="overview"]').click();
  await waitIdle(desktop);
  await desktop.locator('#theme-btn').click();
  await desktop.locator('#theme-btn').click();
  assert.equal((await state(desktop)).theme, 'night');
  await desktop.waitForTimeout(400);
  await shot(desktop, 'desktop-night');

  // Direct still/query entry points used by README captures.
  const direct = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  monitor(direct);
  await open(direct, '?intro=0&still=1&view=cabin&shield=1');
  current = await state(direct);
  assert.equal(current.view, 'cabin');
  assert.equal(current.shieldOpen, true);
  assert.equal(current.shieldProgress, 1);
  await direct.close();

  const flightPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  monitor(flightPage);
  await open(flightPage, '?intro=0&still=1&launch=44');
  current = await state(flightPage);
  assert.equal(current.launching, true);
  assert.equal(current.launchPlaying, false);
  assert.equal(await flightPage.locator('#launch-phase-title').textContent(), '接近船坞');
  await flightPage.waitForTimeout(500);
  await shot(flightPage, 'desktop-launch-orbit');
  await flightPage.close();

  await desktop.close();

  // Mobile layout + real CDP touch orbit/pinch + launch controls.
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true,
  });
  const mobile = await context.newPage();
  monitor(mobile);
  await open(mobile);
  const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  assert.ok(overflow <= 1, `mobile horizontal overflow: ${overflow}`);
  assert.equal(await mobile.locator('.view-dock').isVisible(), true);
  assert.equal(await mobile.locator('#theme-btn').isVisible(), true);
  await shot(mobile, 'mobile-overview');

  const cdp = await context.newCDPSession(mobile);
  const touch = (type, points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points });
  const mobileAz = (await state(mobile)).readout.azimuthDeg;
  await touch('touchStart', [{ x: 190, y: 470, id: 1 }]);
  for (let i = 1; i <= 6; i++) await touch('touchMove', [{ x: 190 + i * 12, y: 470, id: 1 }]);
  await touch('touchEnd', []);
  await mobile.waitForFunction((before) => window.__SE_DEBUG__.getState().readout.azimuthDeg !== before, mobileAz);

  const mobileZoom = (await state(mobile)).readout.distance;
  await touch('touchStart', [{ x: 150, y: 470, id: 1 }, { x: 240, y: 470, id: 2 }]);
  for (let i = 1; i <= 5; i++) {
    await touch('touchMove', [{ x: 150 - i * 9, y: 470, id: 1 }, { x: 240 + i * 9, y: 470, id: 2 }]);
  }
  await touch('touchEnd', []);
  await mobile.waitForFunction((before) => window.__SE_DEBUG__.getState().readout.distance < before, mobileZoom);

  await mobile.locator('button[data-view="cabin"]').click();
  await waitIdle(mobile);
  assert.equal((await state(mobile)).view, 'cabin');
  await shot(mobile, 'mobile-cabin');
  await mobile.locator('#shield-btn').click();
  await mobile.waitForFunction(() => window.__SE_DEBUG__.getState().shieldProgress > 0.95, null, { timeout: 10000 });
  await waitIdle(mobile);
  assert.equal((await state(mobile)).shieldOpen, true);
  await mobile.locator('#launch-btn').click();
  await mobile.waitForFunction(() => window.__SE_DEBUG__.getState().launching === true);
  await mobile.locator('#launch-play').click();
  await mobile.locator('#launch-range').evaluate((input) => {
    input.value = '18';
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await mobile.waitForFunction(() => Math.abs(window.__SE_DEBUG__.getState().launchTime - 18) < 0.02);
  const launchOverflow = await mobile.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  assert.ok(launchOverflow <= 1, `mobile launch overflow: ${launchOverflow}`);
  await mobile.waitForTimeout(250);
  await shot(mobile, 'mobile-launch');
  await mobile.locator('#launch-exit').click();
  await waitIdle(mobile);
  assert.equal((await state(mobile)).launching, false);

  await context.close();
  assert.deepEqual(errors, []);
  console.log('PASS: counts, desktop mouse/wheel/keyboard, six views, shield, themes, labels, auto-orbit, launch play/pause/scrub/replay/exit, orbital views, still/query entries, mobile layout, CDP touch orbit/pinch, mobile shield and launch.');
  console.log(`Screenshots: ${output}`);
} finally {
  await browser.close();
}
