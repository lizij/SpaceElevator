/** 真实输入交互回归：按钮、时间轴、相机、键盘、触控与移动端布局。 */
import { chromium } from 'playwright-core';
import { existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';

const ROOT = dirname(fileURLToPath(new URL('../package.json', import.meta.url)));
const OUT = join(ROOT, '.screenshots', 'interaction');
mkdirSync(OUT, { recursive: true });
const BASE = process.env.SE_BASE || 'http://127.0.0.1:5196';

function browserPath() {
  if (process.env.SE_CHROME && existsSync(process.env.SE_CHROME)) return process.env.SE_CHROME;
  try {
    const p = execFileSync('sh', ['-c', 'ls -d "$HOME"/Library/Caches/ms-playwright/chromium-*/chrome-mac*/Google*Chrome*for*Testing.app/Contents/MacOS/* 2>/dev/null | head -1'], { encoding: 'utf8' }).trim();
    if (p) return p;
  } catch {}
  return '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
}

const browser = await chromium.launch({ executablePath: browserPath(), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
const results = [];
async function check(name, fn) {
  await fn();
  results.push(name);
  console.log(`✓ ${name}`);
}
async function ready() {
  await page.waitForFunction(() => window.__se_info?.().ready, null, { timeout: 60000 });
  await page.waitForTimeout(700);
}
async function info() { return page.evaluate(() => window.__se_info()); }

await page.goto(`${BASE}/?intro=0&still=1`, { waitUntil: 'load' });
await ready();

await check('初始 216 缆索 / 9 轿厢 / 暂停禁用', async () => {
  const s = await info();
  assert.equal(s.cables, 216);
  assert.equal(s.cabins, 9);
  assert.equal(await page.locator('#pause-button').isDisabled(), true);
});

await check('时间轴定位点火、弹射和对接', async () => {
  await page.locator('#timeline').fill('6.2');
  await page.locator('#timeline').dispatchEvent('input');
  let s = await info();
  assert.ok(Math.abs(s.time - 6.2) < .02);
  assert.equal(s.state.stageIndex, 2);
  await page.screenshot({ path: join(OUT, '01-ignition.png') });
  await page.locator('#timeline').fill('44');
  await page.locator('#timeline').dispatchEvent('input');
  s = await info();
  assert.equal(s.state.stage, '对接完成');
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(OUT, '02-docking.png') });
});

await check('五机位按钮与过渡', async () => {
  for (const view of ['base', 'cabin', 'station', 'counterweight', 'overview']) {
    await page.locator(`.view-switcher [data-view="${view}"]`).click();
    await page.waitForTimeout(1800);
    const s = await info();
    assert.equal(s.view, view);
    assert.equal(await page.locator(`.view-switcher [data-view="${view}"]`).getAttribute('class'), 'active');
    await page.screenshot({ path: join(OUT, `view-${view}.png`) });
  }
});

await check('鼠标拖动改变相机，滚轮改变距离', async () => {
  const before = (await info()).camera;
  await page.mouse.move(740, 460);
  await page.mouse.down();
  await page.mouse.move(880, 500, { steps: 12 });
  await page.mouse.up();
  await page.waitForTimeout(700);
  const rotated = (await info()).camera;
  assert.ok(Math.hypot(...before.map((v, i) => v - rotated[i])) > 5);
  const d1 = Math.hypot(...rotated);
  await page.mouse.wheel(0, -500);
  await page.waitForTimeout(900);
  const zoomed = (await info()).camera;
  const d2 = Math.hypot(...zoomed);
  assert.ok(Math.abs(d2 - d1) > 1);
  await page.mouse.dblclick(740, 460);
  await page.waitForTimeout(1700);
});

await check('发射播放、暂停、继续、重置', async () => {
  await page.locator('#reset-button').click();
  await page.locator('#launch-button').click();
  await page.waitForFunction(() => window.__se_info().time > .5, null, { timeout: 20000 });
  let s = await info();
  assert.equal(s.playing, true);
  await page.locator('#pause-button').click();
  const pausedAt = (await info()).time;
  await page.waitForTimeout(500);
  assert.ok(Math.abs((await info()).time - pausedAt) < .001);
  await page.keyboard.press('Space');
  await page.waitForTimeout(500);
  assert.equal((await info()).playing, true);
  await page.locator('#reset-button').click();
  s = await info();
  assert.equal(s.time, 0);
  assert.equal(s.playing, false);
});

await check('主题切换与操作说明', async () => {
  await page.locator('#theme-button').click();
  assert.equal((await info()).theme, 'dusk');
  await page.locator('#theme-button').click();
  assert.equal((await info()).theme, 'night');
  await page.screenshot({ path: join(OUT, '03-night.png') });
  await page.locator('#help-button').click();
  assert.equal(await page.locator('#help-dialog').evaluate((d) => d.open), true);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#help-dialog').evaluate((d) => d.open), false);
  await page.locator('#theme-button').click();
  assert.equal((await info()).theme, 'day');
});

await check('H 键隐藏 / 恢复界面与数字键机位', async () => {
  await page.keyboard.press('h');
  assert.equal(await page.locator('body').evaluate((b) => b.classList.contains('ui-hidden')), true);
  await page.screenshot({ path: join(OUT, '04-cinema.png') });
  await page.keyboard.press('h');
  assert.equal(await page.locator('body').evaluate((b) => b.classList.contains('ui-hidden')), false);
  await page.keyboard.press('3');
  await page.waitForTimeout(1700);
  assert.equal((await info()).view, 'cabin');
});

await check('真实播放至 12 秒，发射高度持续上升', async () => {
  await page.evaluate(() => window.__se.reset());
  await page.locator('#launch-button').click();
  await page.waitForFunction(() => window.__se_info().time > 12, null, { timeout: 30000 });
  const s = await info();
  assert.ok(s.state.y > 400);
  await page.screenshot({ path: join(OUT, '05-ascent.png') });
  await page.locator('#pause-button').click();
});

await page.close();
const mobile = await browser.newPage({ viewport: { width: 390, height: 795 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
mobile.on('pageerror', (e) => errors.push(`mobile: ${e.message}`));
mobile.on('console', (m) => { if (m.type() === 'error') errors.push(`mobile: ${m.text()}`); });
await mobile.goto(`${BASE}/?intro=0&still=1&view=overview`, { waitUntil: 'load' });
await mobile.waitForFunction(() => window.__se_info?.().ready, null, { timeout: 60000 });
await mobile.waitForTimeout(1000);
await check('移动端无横向溢出且主要控件在视口内', async () => {
  const sizes = await mobile.evaluate(() => ({ scroll: document.documentElement.scrollWidth, inner: innerWidth, dock: document.querySelector('.mission-dock').getBoundingClientRect().toJSON() }));
  assert.ok(sizes.scroll <= sizes.inner + 1);
  assert.ok(sizes.dock.left >= 0 && sizes.dock.right <= sizes.inner + 1);
  await mobile.screenshot({ path: join(OUT, '06-mobile.png') });
});
await check('移动端触控旋转与机位按钮', async () => {
  const before = (await mobile.evaluate(() => window.__se_info().camera));
  await mobile.touchscreen.tap(200, 420);
  // Playwright 单点触摸滑动通过 CDP 发送，避免只触发 tap。
  const cdp = await mobile.context().newCDPSession(mobile);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 190, y: 400 }] });
  for (let i = 1; i <= 8; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 190 + i * 12, y: 400 + i * 3 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await mobile.waitForTimeout(700);
  const after = await mobile.evaluate(() => window.__se_info().camera);
  assert.ok(Math.hypot(...before.map((v, i) => v - after[i])) > 3);
  await mobile.locator('.view-switcher [data-view="cabin"]').click();
  await mobile.waitForTimeout(500);
  assert.equal(await mobile.evaluate(() => window.__se_info().view), 'cabin');
});

await browser.close();
assert.deepEqual([...new Set(errors)], [], `控制台错误:\n${[...new Set(errors)].join('\n')}`);
console.log(`\n${results.length} 组交互回归通过，控制台无错误 ✓`);
