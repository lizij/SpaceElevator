/**
 * 截图巡检：按一组 URL 参数截图到 .screenshots/，并输出控制台错误与绘制统计。
 *   node scripts/shoot.mjs                # 默认机位组
 *   node scripts/shoot.mjs overview base  # 仅指定机位
 * 依赖：仓库根 node_modules 的 playwright-core；服务：npm run preview（4191）或 SE_BASE。
 */
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const ROOT = dirname(fileURLToPath(new URL('../package.json', import.meta.url)));
const BASE = process.env.SE_BASE || 'http://127.0.0.1:4191';
const OUT = join(ROOT, '.screenshots');
mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);

const SHOTS = {
  overview: '?intro=0&still=1&view=overview',
  base: '?intro=0&still=1&view=base',
  cabin: '?intro=0&still=1&view=cabin',
  tower: '?intro=0&still=1&view=tower',
  station: '?intro=0&still=1&view=station',
  dusk: '?intro=0&still=1&theme=dusk',
  night: '?intro=0&still=1&theme=night',
  'launch-0': '?still=1&launch=0',
  'launch-6': '?still=1&launch=6.2',
  'launch-8': '?still=1&launch=8',
  'launch-11': '?still=1&launch=11',
  'launch-13': '?still=1&launch=13.8',
  'launch-20': '?still=1&launch=20',
  'launch-30': '?still=1&launch=30',
  'launch-36': '?still=1&launch=36',
  'launch-44': '?still=1&launch=44',
  'launch-night': '?still=1&launch=11&theme=night',
  mobile: '?intro=0&still=1&view=overview',
};

function resolveBrowser() {
  if (process.env.SE_CHROME) return process.env.SE_CHROME;
  const cacheRoot = join(process.env.HOME, 'Library/Caches/ms-playwright');
  try {
    const out = execFileSync('sh', ['-c', `ls -d ${cacheRoot}/chromium-*/chrome-mac*/Google*Chrome*for*Testing.app/Contents/MacOS/* 2>/dev/null | head -1`], { encoding: 'utf8' }).trim();
    if (out) return out;
  } catch {}
  return '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
}

const browser = await chromium.launch({
  executablePath: resolveBrowser(),
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'],
});
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const errors = [];

for (const [name, query] of Object.entries(SHOTS)) {
  if (only.length && !only.includes(name)) continue;
  const mobile = name === 'mobile';
  const page = await browser.newPage(mobile
    ? { viewport: { width: 390, height: 795 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }
    : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => errors.push(`${name}: pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`${name}: console: ${m.text()}`);
  });
  const t0 = Date.now();
  await page.goto(`${BASE}/index.html${query}`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => document.getElementById('loading')?.classList.contains('done'), null, { timeout: 60000 }).catch(() => {});
  await wait(3200);
  await page.screenshot({ path: join(OUT, `${name}.png`) });
  const info = await page.evaluate(() => window.__se_info?.() ?? null).catch(() => null);
  console.log(`[${name}] ${Date.now() - t0}ms ${info ? JSON.stringify(info) : ''}`);
  await page.close();
}

await browser.close();
if (errors.length) {
  console.log('\n控制台错误:\n' + [...new Set(errors)].join('\n'));
  process.exitCode = 1;
} else console.log('\n控制台无错误 ✓');
