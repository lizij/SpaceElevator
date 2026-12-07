/**
 * 浏览器冒烟测试：启动 vite preview，用本机 Chromium/Chrome（软件 WebGL）验证
 * 渲染、鼠标/触屏交互、视角预设、主题切换、发射时间轴与移动端布局。
 *
 *   npm run build && npm run test:browser
 *
 * 结果写入 .runtime/browser-results.json，截图写入 .runtime/screenshots/。
 * 浏览器解析顺序：SE_CHROME > 本机 Playwright 缓存 > 系统 Google Chrome。
 */
import { chromium } from 'playwright-core';
import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(new URL('../package.json', import.meta.url)));
const PORT = Number(process.env.SE_PORT || 4180);
const BASE = `http://127.0.0.1:${PORT}/`;
const OUT = join(ROOT, '.runtime');
const SHOTS = join(OUT, 'screenshots');
mkdirSync(SHOTS, { recursive: true });

function resolveBrowser() {
  if (process.env.SE_CHROME && existsSync(process.env.SE_CHROME)) return process.env.SE_CHROME;
  const cacheRoot = join(process.env.HOME || process.env.USERPROFILE, 'Library/Caches/ms-playwright');
  try {
    const out = execFileSync(
      'sh',
      ['-c', `ls -d "${cacheRoot}"/chromium-*/chrome-mac*/"Google Chrome for Testing.app"/Contents/MacOS/"Google Chrome for Testing" 2>/dev/null | head -1`],
      { encoding: 'utf8' },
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
  throw new Error('未找到可用的 Chromium/Chrome，请设置 SE_CHROME 环境变量');
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(BASE);
      if (r.ok) return;
    } catch {}
    await wait(250);
  }
  throw new Error(`preview 服务未在 ${BASE} 就绪`);
}

const results = [];
const errors = [];
function check(name, pass, detail = '') {
  results.push({ name, pass: !!pass, detail: String(detail) });
  console.log(`${pass ? '✓' : '✗'} ${name}${detail ? ` — ${detail}` : ''}`);
}

// 直接用本地 vite 可执行文件（不经 npx 包装），保证结束时能一并结束服务进程
const server = spawn(
  process.execPath,
  [join(ROOT, 'node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'],
  { cwd: ROOT, stdio: 'ignore' },
);

let browser;
try {
  await waitForServer();
  browser = await chromium.launch({
    executablePath: resolveBrowser(),
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'],
  });

  const attach = (page, tag) => {
    page.on('pageerror', (e) => errors.push(`[${tag}] pageerror: ${e.message}`));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(`[${tag}] console.error: ${m.text()}`);
    });
  };
  const ready = (page) =>
    page.waitForFunction(() => window.__SEV__ && window.__SEV__.info().drawCalls > 0, null, { timeout: 90000 });
  const settled = async (page) => {
    await page.waitForFunction(() => !window.__SEV__.tween.active, null, { timeout: 60000 });
    await wait(600);
  };
  const cam = (page) =>
    page.evaluate(() => {
      const { camera, controls } = window.__SEV__;
      return {
        pos: camera.position.toArray(),
        dist: camera.position.distanceTo(controls.target),
        az: Math.atan2(camera.position.x - controls.target.x, camera.position.z - controls.target.z),
      };
    });
  const saveShot = (name, url) => {
    if (!url) return;
    writeFileSync(join(SHOTS, `${name}.png`), Buffer.from(url.split(',')[1], 'base64'));
  };

  // —— 桌面端 ——
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  attach(page, 'desktop');
  await page.goto(`${BASE}?intro=0&motion=0&t=0`, { waitUntil: 'load', timeout: 60000 });
  await ready(page);
  await wait(1500);

  const info = await page.evaluate(() => window.__SEV__.info());
  check('场景结构：216 根缆索、9 部轿厢', info.cables === 216 && info.cabins === 9, `cables=${info.cables} cabins=${info.cabins}`);
  check('WebGL 渲染有绘制调用', info.drawCalls > 10, `drawCalls=${info.drawCalls} triangles=${info.triangles}`);
  check('绘制调用数量可控（含阴影通道）', info.drawCalls < 320, `drawCalls=${info.drawCalls}`);

  const probe = await page.evaluate(() => window.__SEV__.probe());
  saveShot('desktop-overview', probe.url);
  await page.screenshot({ path: join(SHOTS, 'desktop-page.png') });
  check('首帧画面非空白', probe.colors > 60 && probe.std > 12, `colors=${probe.colors} std=${probe.std.toFixed(1)} mean=${probe.mean.toFixed(1)}`);

  // 鼠标拖动旋转
  const c0 = await cam(page);
  await page.mouse.move(720, 420);
  await page.mouse.down();
  await page.mouse.move(900, 380, { steps: 8 });
  await page.mouse.up();
  await wait(700);
  const c1 = await cam(page);
  check('鼠标拖动改变视角', Math.abs(c1.az - c0.az) > 0.05, `Δaz=${(c1.az - c0.az).toFixed(3)}`);

  // 滚轮缩放
  await page.mouse.move(720, 420);
  await page.mouse.wheel(0, -600);
  await wait(800);
  const c2 = await cam(page);
  check('滚轮放大（相机靠近目标）', c2.dist < c1.dist * 0.9, `dist ${c1.dist.toFixed(1)} → ${c2.dist.toFixed(1)}`);
  await page.mouse.wheel(0, 900);
  await wait(800);
  const c3 = await cam(page);
  check('滚轮缩小（相机远离目标）', c3.dist > c2.dist * 1.1, `dist ${c2.dist.toFixed(1)} → ${c3.dist.toFixed(1)}`);

  // 视角预设
  for (const view of ['base', 'tower', 'cables', 'station', 'counterweight', 'cabin']) {
    await page.click(`[data-view="${view}"]`);
    await settled(page);
    const v = await page.evaluate(() => window.__SEV__.info().view);
    const shot = await page.evaluate(() => window.__SEV__.probe());
    saveShot(`desktop-${view}`, shot.url);
    check(`视角预设 ${view}`, v === view && shot.colors > 40, `view=${v} colors=${shot.colors} std=${shot.std.toFixed(1)}`);
  }

  // 主题切换
  await page.click('[data-view="overview"]');
  await settled(page);
  for (const theme of ['dusk', 'night', 'day']) {
    await page.click(`[data-theme="${theme}"]`);
    await wait(900);
    const t = await page.evaluate(() => window.__SEV__.info().theme);
    const shot = await page.evaluate(() => window.__SEV__.probe());
    if (theme !== 'day') saveShot(`desktop-theme-${theme}`, shot.url);
    check(`主题切换 ${theme}`, t === theme && shot.colors > 30, `theme=${t} mean=${shot.mean.toFixed(1)}`);
  }

  // 发射时间轴：定位到弹开阶段
  await page.click('[data-view="tower"]');
  await settled(page);
  await page.evaluate(() => {
    const s = document.getElementById('scrub');
    s.value = '13';
    s.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await wait(600);
  const launch = await page.evaluate(() => ({ ...window.__SEV__.info(), name: document.getElementById('phase-name').textContent }));
  const shotLaunch = await page.evaluate(() => window.__SEV__.probe());
  saveShot('desktop-launch', shotLaunch.url);
  check('时间轴定位到“弹射架弹开”', launch.phase === 'release' && launch.name === '弹射架弹开', `phase=${launch.phase} name=${launch.name}`);
  check('发射画面有蒸汽与尾焰', shotLaunch.colors > 60, `colors=${shotLaunch.colors}`);

  // 播放 / 暂停
  await page.click('#play');
  await wait(200);
  const playing = await page.evaluate(() => window.__SEV__.state.playing);
  const t1 = await page.evaluate(() => window.__SEV__.state.launchT);
  await wait(1200);
  const t2 = await page.evaluate(() => window.__SEV__.state.launchT);
  check('播放按钮恢复时间轴推进', playing === true && t2 > t1, `t ${t1.toFixed(2)} → ${t2.toFixed(2)}`);

  // 开关
  await page.click('#toggle-labels');
  const labelsOff = await page.evaluate(() => getComputedStyle(document.getElementById('labels')).display);
  await page.click('#toggle-labels');
  check('结构标注开关', labelsOff === 'none', `display=${labelsOff}`);

  await page.close();

  // —— 移动端（触屏）——
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    hasTouch: true,
    isMobile: true,
  });
  const m = await ctx.newPage();
  attach(m, 'mobile');
  await m.goto(`${BASE}?intro=0&motion=0&t=0`, { waitUntil: 'load', timeout: 60000 });
  await ready(m);
  await wait(1200);

  const overflow = await m.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
    canvas: [document.getElementById('scene').clientWidth, document.getElementById('scene').clientHeight],
  }));
  await m.screenshot({ path: join(SHOTS, 'mobile-page-initial.png') });
  check('移动端无横向溢出', overflow.sw <= overflow.cw, `scrollWidth=${overflow.sw} clientWidth=${overflow.cw}`);
  check('移动端画布铺满视口', overflow.canvas[0] === 390 && overflow.canvas[1] === 844, overflow.canvas.join('×'));

  const m0 = await cam(m);
  const cdp = await ctx.newCDPSession(m);
  const touch = async (type, x, y) =>
    cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] });
  await touch('touchStart', 200, 380);
  for (let i = 1; i <= 6; i++) await touch('touchMove', 200 + i * 14, 380 - i * 4);
  await touch('touchEnd');
  await wait(700);
  const m1 = await cam(m);
  check('触屏单指拖动改变视角', Math.abs(m1.az - m0.az) > 0.03, `Δaz=${(m1.az - m0.az).toFixed(3)}`);

  // 双指捏合缩放
  const pinch = async (type, spread) =>
    cdp.send('Input.dispatchTouchEvent', {
      type,
      touchPoints:
        type === 'touchEnd'
          ? []
          : [
              { x: 195 - spread, y: 400, id: 1 },
              { x: 195 + spread, y: 400, id: 2 },
            ],
    });
  await pinch('touchStart', 40);
  for (let s = 46; s <= 120; s += 12) await pinch('touchMove', s);
  await pinch('touchEnd');
  await wait(800);
  const m2 = await cam(m);
  check('触屏双指缩放', Math.abs(m2.dist - m1.dist) / m1.dist > 0.03, `dist ${m1.dist.toFixed(1)} → ${m2.dist.toFixed(1)}`);

  const mShot = await m.evaluate(() => window.__SEV__.probe());
  saveShot('mobile-overview', mShot.url);
  check('移动端画面非空白', mShot.colors > 40 && mShot.std > 10, `colors=${mShot.colors} std=${mShot.std.toFixed(1)}`);
  await m.screenshot({ path: join(SHOTS, 'mobile-page.png') });

  await ctx.close();

  check('控制台无错误', errors.length === 0, errors.slice(0, 4).join(' | '));
} catch (err) {
  check('测试执行', false, err.stack || err.message);
} finally {
  if (browser) await browser.close();
  server.kill('SIGTERM');
}

const failed = results.filter((r) => !r.pass);
writeFileSync(
  join(OUT, 'browser-results.json'),
  JSON.stringify({ date: new Date().toISOString(), total: results.length, failed: failed.length, results, errors }, null, 2),
);
console.log(`\n${results.length - failed.length}/${results.length} 通过`);
process.exit(failed.length ? 1 : 0);
