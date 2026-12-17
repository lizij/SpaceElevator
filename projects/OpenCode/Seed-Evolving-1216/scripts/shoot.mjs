/** 固定参数截图巡检；需先运行 npm run dev（5196）或 SE_BASE 指定服务。 */
import { mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const ROOT = dirname(fileURLToPath(new URL('../package.json', import.meta.url)));
const REPO = dirname(fileURLToPath(new URL('../../../package.json', import.meta.url)));
const BASE = process.env.SE_BASE || 'http://127.0.0.1:5196';
const OUT = process.env.SE_SHOT_OUT || join(ROOT, '.screenshots');
mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);

export const SHOTS = {
  overview: '?intro=0&still=1&view=overview',
  base: '?intro=0&still=1&view=base',
  cabin: '?intro=0&still=1&view=cabin',
  tower: '?intro=0&still=1&view=tower',
  station: '?intro=0&still=1&view=station',
  counterweight: '?intro=0&still=1&view=counterweight',
  ignition: '?still=1&launch=6.2',
  launch: '?still=1&launch=10.5',
  ascent: '?still=1&launch=21',
  orbit: '?still=1&launch=34',
  docking: '?still=1&launch=44',
  dusk: '?intro=0&still=1&theme=dusk&view=base',
  night: '?intro=0&still=1&theme=night&view=overview',
  mobile: '?intro=0&still=1&view=overview',
};

function resolveBrowser() {
  if (process.env.SE_CHROME && existsSync(process.env.SE_CHROME)) return process.env.SE_CHROME;
  try {
    const out = execFileSync('sh', ['-c', 'ls -d "$HOME"/Library/Caches/ms-playwright/chromium-*/chrome-mac*/Google*Chrome*for*Testing.app/Contents/MacOS/* 2>/dev/null | head -1'], { encoding: 'utf8' }).trim();
    if (out) return out;
  } catch {}
  return '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
}

const browser = await chromium.launch({
  executablePath: resolveBrowser(),
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'],
});
const errors = [];
const results = [];
for (const [name, query] of Object.entries(SHOTS)) {
  if (only.length && !only.includes(name)) continue;
  const mobile = name === 'mobile';
  const page = await browser.newPage(mobile
    ? { viewport: { width: 390, height: 795 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true }
    : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => errors.push(`${name}: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${name}: ${m.text()}`); });
  const started = Date.now();
  await page.goto(`${BASE}/index.html${query}`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => window.__se_info?.().ready, null, { timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(2600);
  await page.screenshot({ path: join(OUT, `${name}.png`) });
  const info = await page.evaluate(() => window.__se_info?.() ?? null).catch(() => null);
  results.push({ name, ms: Date.now() - started, ...info });
  console.log(`[${name}] ${Date.now() - started}ms calls=${info?.renderer?.calls} tris=${info?.renderer?.triangles} camera=${info?.camera?.map((v) => Math.round(v))}`);
  await page.close();
}
await browser.close();
if (errors.length) {
  console.log('\n控制台错误:\n' + [...new Set(errors)].join('\n'));
  process.exitCode = 1;
} else console.log('\n控制台无错误 ✓');
