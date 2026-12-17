/**
 * 交互冒烟 + 动态特效巡检（非停帧）：
 * 打开固定发射时刻让蒸汽粒子充分演化，再真实点击播放 / 拖动时间轴 /
 * 退出 / 切换视角 / 切换主题 / 点击发射按钮，输出截图与控制台错误。
 *   node scripts/interact.mjs
 * 依赖仓库根 node_modules 的 playwright-core，服务：npm run preview（4191）或 SE_BASE。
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
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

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
const errors = [];
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });

// 1) 固定在 8s 点火段，持续渲染让蒸汽/尾焰进入稳态
await page.goto(`${BASE}/index.html?launch=8`, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => document.getElementById('loading')?.classList.contains('done'), null, { timeout: 60000 }).catch(() => {});
await wait(5200);
await page.screenshot({ path: join(OUT, 'live-ignition8.png') });
const infoFixed = await page.evaluate(() => window.__se_info());

// 2) 播放 / 暂停按钮
await page.click('#lp-play');
await wait(1600);
const infoPlaying = await page.evaluate(() => window.__se_info());
await page.screenshot({ path: join(OUT, 'live-playing.png') });

// 3) 拖动时间轴到 25%（约 12s 助推段）
await page.evaluate(() => {
  const r = document.querySelector('#lp-scrub');
  r.value = '0.25';
  r.dispatchEvent(new Event('input', { bubbles: true }));
});
await wait(1400);
await page.screenshot({ path: join(OUT, 'live-scrub12.png') });

// 4) 退出发射 → 全景飞回
await page.click('#lp-exit');
await wait(2400);
await page.screenshot({ path: join(OUT, 'live-exit.png') });

// 5) 切换到空间站视角
await page.click('[data-view="station"]');
await wait(2800);
await page.screenshot({ path: join(OUT, 'live-station.png') });

// 6) 切到夜航主题
await page.click('#btn-theme');
await wait(250);
await page.click('#btn-theme');
await wait(1400);
await page.screenshot({ path: join(OUT, 'live-night.png') });

// 7) 真实点击「发射演示」按钮
await page.click('#btn-launch');
await wait(6500);
const infoLaunch = await page.evaluate(() => window.__se_info());
await page.screenshot({ path: join(OUT, 'live-launch-click.png') });

// 8) 移动端视口冒烟
const mobile = await browser.newPage({ viewport: { width: 390, height: 795 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const mErrors = [];
mobile.on('pageerror', (e) => mErrors.push(`mobile pageerror: ${e.message}`));
await mobile.goto(`${BASE}/index.html?intro=0`, { waitUntil: 'load', timeout: 60000 });
await mobile.waitForFunction(() => document.getElementById('loading')?.classList.contains('done'), null, { timeout: 60000 }).catch(() => {});
await wait(2500);
await mobile.screenshot({ path: join(OUT, 'live-mobile.png') });
await mobile.click('#btn-launch').catch(() => {});
await wait(2500);
await mobile.screenshot({ path: join(OUT, 'live-mobile-launch.png') });

await browser.close();

console.log('fixed  :', JSON.stringify(infoFixed));
console.log('playing:', JSON.stringify(infoPlaying));
console.log('launch :', JSON.stringify(infoLaunch));
if (errors.length || mErrors.length) {
  console.log('\n错误:\n' + [...new Set([...errors, ...mErrors])].join('\n'));
  process.exitCode = 1;
} else {
  console.log('\n交互冒烟与动态渲染无错误 ✓');
}
