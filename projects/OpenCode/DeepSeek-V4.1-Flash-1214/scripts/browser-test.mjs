/**
 * 本机浏览器冒烟与交互回归（依赖 playwright-core 与本机 Chrome）。
 *   npm run build && npm run test:browser
 * 可选环境变量：SE_CHROME（浏览器可执行路径）、SE_BASE（已运行的预览地址）。
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const ROOT = dirname(fileURLToPath(new URL('../package.json', import.meta.url)));
const PORT = 4185;
const SHOT_DIR = join(ROOT, '.screenshots');
mkdirSync(SHOT_DIR, { recursive: true });

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function resolveBrowser() {
  if (process.env.SE_CHROME && existsSync(process.env.SE_CHROME)) return process.env.SE_CHROME;
  const cacheRoot = join(process.env.HOME || process.env.USERPROFILE, 'Library/Caches/ms-playwright');
  try {
    const out = execFileSync(
      'sh',
      ['-c', `ls -d ${cacheRoot}/chromium-*/chrome-mac*/Google*Chrome*for*Testing.app/Contents/MacOS/* 2>/dev/null | head -1`],
      { encoding: 'utf8' }
    ).trim();
    if (out && existsSync(out)) return out;
  } catch {}
  for (const sys of [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ]) {
    if (existsSync(sys)) return sys;
  }
  throw new Error('未找到可用的 Chromium/Chrome，请设置 SE_CHROME');
}

async function startPreview() {
  if (process.env.SE_BASE) return { base: process.env.SE_BASE, close: async () => {} };
  const proc = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'], {
    cwd: ROOT,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('preview 启动超时')), 15000);
    proc.stdout.on('data', (d) => {
      if (String(d).includes(`http://127.0.0.1:${PORT}`)) {
        clearTimeout(timer);
        resolve();
      }
    });
    proc.on('exit', (code) => {
      clearTimeout(timer);
      if (code) reject(new Error('preview 退出: ' + code));
    });
  });
  return { base: `http://127.0.0.1:${PORT}`, close: async () => proc.kill('SIGTERM') };
}

const failures = [];
const check = (cond, msg) => {
  if (cond) console.log('  ✓ ' + msg);
  else {
    console.log('  ✗ ' + msg);
    failures.push(msg);
  }
};

const { base, close } = await startPreview();
const browser = await chromium.launch({
  executablePath: resolveBrowser(),
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'],
});

const errors = [];
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('console', (m) => {
  if (m.type() === 'error') errors.push('console: ' + m.text());
});

async function load(query, waitMs = 5500) {
  await page.goto(`${base}/index.html${query}`, { waitUntil: 'load', timeout: 60000 });
  await wait(waitMs);
  await page.evaluate(() => window.dispatchEvent(new Event('resize')));
  await wait(800);
}

console.log('1) 默认全景与主题');
await load('?intro=0');
await page.screenshot({ path: join(SHOT_DIR, 'overview.png') });
check((await page.locator('canvas').count()) === 1, 'canvas 已挂载');
check((await page.locator('#loading').evaluate((el) => el.classList.contains('done'))), '加载遮罩已淡出');

for (const theme of ['dusk', 'night']) {
  await page.click('#btn-theme');
  await wait(1400);
  await page.screenshot({ path: join(SHOT_DIR, `overview-${theme}.png`) });
}
check((await page.locator('#theme-label').textContent()) === '夜航', '主题按钮循环到夜航');
await page.click('#btn-theme');
await wait(600);

console.log('2) 预设机位');
for (const view of ['base', 'climber', 'station', 'weight']) {
  await page.click(`[data-view="${view}"]`);
  await wait(2600);
  await page.screenshot({ path: join(SHOT_DIR, `${view}.png`) });
}
await page.click('[data-view="overview"]');
await wait(2200);

console.log('3) 鼠标旋转 / 滚轮缩放');
const beforeDrag = await page.screenshot();
await page.mouse.move(700, 470);
await page.mouse.down();
await page.mouse.move(920, 540, { steps: 8 });
await page.mouse.up();
await wait(900);
const afterDrag = await page.screenshot();
check(!beforeDrag.equals(afterDrag), '左键拖动改变画面');
await page.mouse.wheel(0, -600);
await wait(900);
const afterWheel = await page.screenshot();
check(!afterDrag.equals(afterWheel), '滚轮缩放改变画面');

console.log('4) 发射演练与时间轴交互');
await page.click('#btn-launch');
await wait(1200);
check(await page.locator('#launch-panel').isVisible(), '发射面板显示');
const phaseRunning = await page.locator('#lp-phase').textContent();
await wait(1800);
check((await page.locator('#lp-scrub').inputValue()) !== '0', '时间轴自动推进');
await page.click('#lp-play');
const pausedAt = await page.locator('#lp-scrub').inputValue();
await wait(900);
check((await page.locator('#lp-scrub').inputValue()) === pausedAt, '暂停后时间轴不再推进');
await page.locator('#lp-scrub').evaluate((el) => {
  el.value = '9';
  el.dispatchEvent(new Event('input', { bubbles: true }));
});
await wait(1400);
await page.screenshot({ path: join(SHOT_DIR, 'launch-boost.png') });
check((await page.locator('#lp-phase').textContent()) === '弹射助推', '拖动到 9 秒显示弹射助推');
await page.locator('#lp-scrub').evaluate((el) => {
  el.value = '36';
  el.dispatchEvent(new Event('input', { bubbles: true }));
});
await wait(1800);
await page.screenshot({ path: join(SHOT_DIR, 'launch-dock.png') });
check((await page.locator('#lp-phase').textContent()) === '空间站对接', '36 秒显示空间站对接');
await page.click('#lp-exit');
await wait(1600);
check(!(await page.locator('#launch-panel').isVisible()), '退出演练后时间轴隐藏');
void phaseRunning;

console.log('5) URL 参数与直达截图');
await load('?launch=7.5&motion=0&theme=dusk', 4500);
await page.screenshot({ path: join(SHOT_DIR, 'launch-75.png') });
check((await page.locator('#lp-scrub').inputValue()) === '7.5', 'URL launch 参数定位到 7.5 秒');
await load('?launch=46&motion=0&theme=night', 4500);
await page.screenshot({ path: join(SHOT_DIR, 'launch-weight.png') });

console.log('6) 移动端视口与触控');
const mobile = await browser.newPage({
  viewport: { width: 390, height: 795 },
  deviceScaleFactor: 2,
  hasTouch: true,
  isMobile: true,
});
const mobileErrors = [];
mobile.on('pageerror', (e) => mobileErrors.push(e.message));
await mobile.goto(`${base}/index.html?intro=0`, { waitUntil: 'load', timeout: 60000 });
await wait(5000);
await mobile.evaluate(() => window.dispatchEvent(new Event('resize')));
await wait(600);
await mobile.screenshot({ path: join(SHOT_DIR, 'mobile-overview.png') });
const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
check(!overflow, '移动端无横向溢出');
const beforeTouch = await mobile.screenshot();
await mobile.evaluate(() => {
  const canvas = document.getElementById('scene');
  const mk = (type, id, x, y) =>
    canvas.dispatchEvent(new PointerEvent(type, { pointerId: id, pointerType: 'touch', clientX: x, clientY: y, bubbles: true }));
  mk('pointerdown', 11, 170, 420);
  mk('pointermove', 11, 250, 460);
  mk('pointerup', 11, 250, 460);
});
await wait(900);
const afterTouch = await mobile.screenshot();
check(!beforeTouch.equals(afterTouch), '触屏单指拖动改变视角');
const beforePinch = await mobile.screenshot();
await mobile.evaluate(() => {
  const canvas = document.getElementById('scene');
  const mk = (type, id, x, y) =>
    canvas.dispatchEvent(new PointerEvent(type, { pointerId: id, pointerType: 'touch', clientX: x, clientY: y, bubbles: true }));
  mk('pointerdown', 21, 150, 420);
  mk('pointerdown', 22, 240, 420);
  mk('pointermove', 21, 110, 420);
  mk('pointermove', 22, 280, 420);
  mk('pointerup', 21, 110, 420);
  mk('pointerup', 22, 280, 420);
});
await wait(900);
const afterPinch = await mobile.screenshot();
check(!beforePinch.equals(afterPinch), '触屏双指捏合改变视角');
await mobile.click('[data-view="station"]');
await wait(5200);
await mobile.screenshot({ path: join(SHOT_DIR, 'mobile-station.png') });
check(mobileErrors.length === 0, '移动端无页面异常' + (mobileErrors[0] ? ': ' + mobileErrors[0] : ''));

await browser.close();
await close();

const realErrors = errors.filter((e) => !/favicon/i.test(e));
if (realErrors.length) {
  console.log('\n控制台错误:\n' + realErrors.join('\n'));
}
check(realErrors.length === 0, '桌面端控制台无错误');

console.log('\n截图输出: .screenshots/');
if (failures.length) {
  console.log(`✗ 失败 ${failures.length} 项`);
  process.exit(1);
}
console.log('✓ 全部浏览器冒烟检查通过');
