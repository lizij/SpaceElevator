/**
 * 浏览器冒烟回归（桌面 + 移动端）：画廊、12 秒发射视频、实时查看器、完整实时发射三阶段、棚拍特写与 URL 参数。
 * 需先启动预览服务：在仓库根执行 npm run build && npm run serve，或本目录 npm run preview。
 * 用法：npm run test:browser   （可用 SE_URL 指定站点地址，默认 http://127.0.0.1:4177/projects/OpenCode-Blender/DeepSeek-V4.1-Flash-1214/）
 */
import { chromium } from 'playwright-core';
import { existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join } from 'node:path';

const URL = process.env.SE_URL || 'http://127.0.0.1:4177/projects/OpenCode-Blender/DeepSeek-V4.1-Flash-1214/';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function resolveBrowser() {
  if (process.env.SE_CHROME && existsSync(process.env.SE_CHROME)) return process.env.SE_CHROME;
  for (const p of [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ]) {
    if (existsSync(p)) return p;
  }
  const cacheRoot = join(process.env.HOME || process.env.USERPROFILE || '', 'Library/Caches/ms-playwright');
  try {
    const out = execSync(
      `ls -d ${cacheRoot}/chromium-*/chrome-mac*/Google\\ Chrome\\ for\\ Testing.app/Contents/MacOS/Google\\ Chrome\\ for\\ Testing 2>/dev/null | tail -1`,
      { shell: '/bin/bash', encoding: 'utf8' },
    ).trim();
    if (out && existsSync(out)) return out;
  } catch {
    /* ignore */
  }
  throw new Error('未找到可用 Chromium/Chrome，请设置 SE_CHROME');
}

const checks = [];
const errors = [];
const failed = [];
const browser = await chromium.launch({ executablePath: resolveBrowser(), headless: true });

function watch(page) {
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') errors.push(`[${m.type()}] ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));
  page.on('requestfailed', (r) => failed.push(`${r.url()} :: ${r.failure()?.errorText}`));
}

function check(name, ok, detail = '') {
  checks.push({ name, ok: Boolean(ok), detail });
  if (!ok) console.error(`✗ ${name} ${detail}`);
  else console.log(`✓ ${name}`);
}

// ---- 桌面端 ----
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
watch(page);
await page.goto(URL + '?view=overview', { waitUntil: 'networkidle' });
await wait(600);
const g = await page.evaluate(() => ({
  nav: document.querySelectorAll('.view-btn').length,
  title: document.getElementById('caption-title').textContent,
  imgW: document.getElementById('hero-img').naturalWidth,
  currentSrc: document.getElementById('hero-img').currentSrc,
  srcset: document.getElementById('hero-img').getAttribute('srcset') || '',
  back: document.getElementById('se-back-home')?.getAttribute('href') ?? null,
}));
check('画廊渲染 7 个机位', g.nav === 7, JSON.stringify(g));
check('首图加载（4K/1920 srcset）', g.title === '海上基座' && g.imgW >= 1400 && g.srcset.includes('3840w') && g.srcset.includes('1920w') && /renders\/overview/.test(g.currentSrc), JSON.stringify(g));

// 视频机位（mp4/webm 双源，时长约 12 秒，能解码并播放推进）
await page.click('[data-view="launch"]');
await page.waitForFunction(() => {
  const el = document.getElementById('hero-video');
  return el && !el.hidden && el.readyState >= 1 && Number.isFinite(el.duration) && el.duration > 0;
}, { timeout: 20000 });
await wait(1000);
const v = await page.evaluate(() => {
  const el = document.getElementById('hero-video');
  return {
    title: document.getElementById('caption-title').textContent,
    hidden: el.hidden,
    ready: el.readyState,
    width: el.videoWidth,
    height: el.videoHeight,
    duration: Math.round(el.duration * 100) / 100,
    time: el.currentTime,
    sources: [...el.querySelectorAll('source')].map((s) => s.getAttribute('src')),
    paused: el.paused,
  };
});
check('发射视频可播放', v.title === '发射演练' && !v.hidden && v.ready >= 2 && v.width >= 1920 && v.height >= 1080 && v.sources.length === 2, JSON.stringify(v));
check('发射视频约 12 秒且持续播放', v.duration >= 11.5 && v.duration <= 12.6 && v.time > 0.1 && !v.paused, JSON.stringify(v));

// 实时探索
await page.click('[data-view="overview"]');
await wait(300);
await page.click('#mode-toggle');
await page.waitForFunction(() => document.getElementById('app').dataset.mode === 'live', { timeout: 10000 });
await page.waitForFunction(() => document.getElementById('viewer-loading').classList.contains('is-hidden'), { timeout: 90000 });
await wait(1200);
const live = await page.evaluate(() => ({
  mode: document.getElementById('app').dataset.mode,
  canvasW: document.getElementById('viewer-canvas').width,
  label: document.getElementById('mode-label').textContent,
}));
check('实时查看器加载', live.mode === 'live' && live.canvasW > 1000 && live.label === '返回影像', JSON.stringify(live));

// 完整实时发射：base → climb → dock 顺序触发
await page.click('[data-view="launch"]');
const phaseSeq = [];
const phaseTimes = {};
const t0 = Date.now();
for (const want of ['base', 'climb', 'dock']) {
  await page.waitForFunction((w) => document.getElementById('app').dataset.launchPhase === w, want, { timeout: 20000 });
  phaseSeq.push(want);
  phaseTimes[want] = Math.round((Date.now() - t0) / 100) / 10;
  await wait(300);
}
const replay = await page.evaluate(() => ({
  title: document.getElementById('caption-title').textContent,
  render: document.getElementById('caption-render').textContent,
  mode: document.getElementById('app').dataset.mode,
  phase: document.getElementById('app').dataset.launchPhase,
}));
check('实时发射完整三阶段', phaseSeq.join('>') === 'base>climb>dock' && phaseTimes.climb >= 2 && phaseTimes.dock >= 6, JSON.stringify({ phaseSeq, phaseTimes }));
check('实时发射说明与阶段', replay.title === '发射演练' && replay.render.includes('基座→爬升→对接') && replay.mode === 'live', JSON.stringify(replay));

// 棚拍特写：切换后 launchPhase 清空、无尾焰/周边结构（通过截图/无报错辅助）
await page.click('[data-view="climber"]');
await wait(1400);
const studio = await page.evaluate(() => ({
  title: document.getElementById('caption-title').textContent,
  phase: document.getElementById('app').dataset.launchPhase,
  mode: document.getElementById('app').dataset.mode,
}));
check('实时轿厢棚拍机位', studio.title === '运输轿厢' && studio.phase === '' && studio.mode === 'live', JSON.stringify(studio));

// 切回全景再回影像模式
await page.click('[data-view="overview"]');
await wait(1200);
await page.click('#mode-toggle');
await wait(500);
const back = await page.evaluate(() => ({
  mode: document.getElementById('app').dataset.mode,
  title: document.getElementById('caption-title').textContent,
  imgW: document.getElementById('hero-img').naturalWidth,
  phase: document.getElementById('app').dataset.launchPhase,
}));
check('返回影像模式并恢复画廊', back.mode === 'gallery' && back.title === '海上基座' && back.imgW > 0 && back.phase === '', JSON.stringify(back));

// 键盘切换
await page.keyboard.press('ArrowRight');
await wait(500);
const kb = await page.locator('#caption-title').textContent();
check('键盘切换机位', kb === '基座与弹射机构', kb);
await page.close();

// ---- URL 参数直达（实时轨道站）----
const deep = await browser.newPage({ viewport: { width: 1280, height: 800 } });
watch(deep);
await deep.goto(URL + '?view=station&mode=live', { waitUntil: 'networkidle' });
await deep.waitForFunction(() => document.getElementById('viewer-loading').classList.contains('is-hidden'), { timeout: 90000 });
await wait(600);
const dp = await deep.evaluate(() => ({
  title: document.getElementById('caption-title').textContent,
  mode: document.getElementById('app').dataset.mode,
  w: document.getElementById('viewer-canvas').width,
}));
check('URL 参数直达实时轨道站', dp.title === '同步轨道船坞' && dp.mode === 'live' && dp.w > 800, JSON.stringify(dp));
await deep.close();

// ---- 移动端 ----
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
watch(mobile);
await mobile.goto(URL + '?view=overview', { waitUntil: 'networkidle' });
await wait(700);
const m = await mobile.evaluate(() => {
  const btn = document.getElementById('mode-toggle');
  const nav = document.getElementById('view-nav');
  return {
    toggleVisible: getComputedStyle(btn).display !== 'none' && btn.getBoundingClientRect().width > 0,
    navScrollable: nav.scrollWidth > nav.clientWidth,
    imgW: document.getElementById('hero-img').naturalWidth,
    noOverflow: document.documentElement.scrollWidth <= window.innerWidth + 1,
  };
});
check('移动端布局', m.toggleVisible && m.navScrollable && m.imgW > 0 && m.noOverflow, JSON.stringify(m));
await mobile.close();

if (!g.back) console.log('提示：未检测到构建期注入的返回按钮（独立 preview 下属于正常，根站点构建后会注入）');
else check('返回首页按钮注入', g.back.endsWith('index.html'), g.back);
check('控制台无报错/警告', errors.length === 0, errors.join(' | '));
check('无失败请求', failed.length === 0, failed.join(' | '));

await browser.close();
const failedChecks = checks.filter((c) => !c.ok);
console.log(`\n${checks.length - failedChecks.length}/${checks.length} 项通过`);
if (failedChecks.length) process.exit(1);
