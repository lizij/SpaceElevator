/**
 * 本机交互/渲染冒烟测试（不进入产物）。
 * 用法：先 npm run preview（4178），再 npm run test:browser
 * 可用 SE_CHROME 指定浏览器；无头下使用 SwiftShader 软件 WebGL。
 */
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = dirname(fileURLToPath(new URL('../package.json', import.meta.url)));
const RUNTIME = join(ROOT, '.runtime');
const BASE = process.env.SE_BASE_URL || 'http://127.0.0.1:4178/';
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function resolveBrowser() {
  if (process.env.SE_CHROME && existsSync(process.env.SE_CHROME)) return process.env.SE_CHROME;
  const cache = join(process.env.HOME || process.env.USERPROFILE, 'Library/Caches/ms-playwright');
  const candidates = [
    join(cache, 'chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'),
    join(cache, 'chromium-1248/chrome-mac/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'),
  ];
  for (const c of candidates) if (existsSync(c)) return c;
  try {
    const out = execFileSync('sh', ['-c', `ls -d ${cache}/chromium-*/chrome-mac*/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing 2>/dev/null | head -1`], { encoding: 'utf8' }).trim();
    if (out && existsSync(out)) return out;
  } catch {}
  for (const sys of ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium']) {
    if (existsSync(sys)) return sys;
  }
  throw new Error('未找到 Chromium/Chrome，请设置 SE_CHROME');
}

mkdirSync(join(RUNTIME, 'screenshots'), { recursive: true });
const browser = await chromium.launch({
  executablePath: resolveBrowser(),
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });

const results = { base: BASE, checks: {}, errors, screenshots: [] };
const inspect = () => page.evaluate(() => window.__ELEVATOR__?.inspect() ?? null);

async function shoot(name, waitMs = 2600) {
  await wait(waitMs);
  const path = join(RUNTIME, 'screenshots', `${name}.png`);
  await page.screenshot({ path });
  results.screenshots.push(path);
}

try {
  await page.goto(`${BASE}?test=1&intro=0&motion=0`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => window.__ELEVATOR__ && document.documentElement.dataset.sceneReady === 'true', null, { timeout: 60000 });
  await wait(2500);
  results.checks.counts = await page.evaluate(() => window.__ELEVATOR__.counts);
  const first = await inspect();
  results.checks.first = first;
  results.checks.rendered = first.drawCalls > 0 && first.triangles > 0;
  await shoot('overview');

  for (const view of ['base', 'tower', 'climber', 'station']) {
    await page.click(`button[data-view="${view}"]`);
    await wait(1600);
    results.checks[`view-${view}`] = (await inspect()).view === view;
    results.checks[`bodyView-${view}`] = await page.evaluate(() => document.body.dataset.view) === view;
    await shoot(view);
  }

  // 弹窗：about-open / structure-open、关闭按钮
  await page.click('#about-open');
  results.checks.aboutDialogOpen = await page.locator('#about-dialog').evaluate((el) => el.open);
  await page.click('#about-dialog .dialog-close');
  results.checks.aboutDialogClose = !(await page.locator('#about-dialog').evaluate((el) => el.open));
  await page.evaluate(() => document.querySelector('#structure-open').click());
  results.checks.structureDialogOpen = await page.locator('#structure-dialog').evaluate((el) => el.open);
  await page.evaluate(() => document.querySelector('#structure-dialog .dialog-close').click());
  results.checks.structureDialogClose = !(await page.locator('#structure-dialog').evaluate((el) => el.open));

  await page.click('#light');
  await wait(900);
  results.checks.night = (await inspect()).night === true;
  await shoot('night');
  await page.click('#light');

  await page.click('#annotations');
  await wait(400);
  results.checks.annotations = await page.locator('.model-label:not([hidden])').count() > 0;

  await page.click('#launch-trigger');
  // 软件渲染下动画帧率不稳定，按模拟时间等待而非墙钟时间
  await page.waitForFunction(() => (window.__ELEVATOR__?.inspect().launch.time ?? 0) > 5.5, null, { timeout: 45000 });
  const duringLaunch = await inspect();
  results.checks.duringLaunch = duringLaunch;
  results.checks.launchMoving = duringLaunch.launchHeight > 20 && duringLaunch.visiblePlume === true;
  await shoot('launch');
  await page.click('#launch-reset');
  await wait(900);
  const afterReset = await inspect();
  results.checks.launchReset = afterReset.launch.started === false;
  results.checks.resetCameraLow = afterReset.camera[1] < 150;

  // 键盘快捷键（焦点在 canvas 上、非输入元素时生效）
  await page.locator('canvas').focus();
  const beforeKey = (await inspect()).distance;
  await page.keyboard.press('+');
  await wait(400);
  results.checks.keyboardZoom = (await inspect()).distance < beforeKey;

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${BASE}?test=1&intro=0&motion=0&view=overview`, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__ELEVATOR__ && document.documentElement.dataset.sceneReady === 'true', null, { timeout: 60000 });
  await shoot('mobile', 2600);
  results.checks.mobileReady = !!(await inspect());
} catch (error) {
  errors.push(`fatal: ${error.message}`);
} finally {
  const passed = Object.values(results.checks).every((value) => value !== false)
    && errors.length === 0
    && results.checks.counts?.cables === 216
    && results.checks.counts?.climbers === 9;
  results.passed = passed;
  writeFileSync(join(RUNTIME, 'browser-results.json'), JSON.stringify(results, null, 2));
  console.log(JSON.stringify({ passed, checks: results.checks, errors }, null, 2));
  await browser.close();
  if (!passed) process.exitCode = 1;
}
