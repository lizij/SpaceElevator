/** 无额外依赖的画面指标巡检：只检测过曝、空画面、合批/负载与运行时错误。 */
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const ROOT = dirname(fileURLToPath(new URL('../package.json', import.meta.url)));
const OUT = join(ROOT, '.screenshots', 'evaluation');
mkdirSync(OUT, { recursive: true });
const BASE = process.env.SE_BASE || 'http://127.0.0.1:5196';
const browser = await chromium.launch({
  executablePath: process.env.SE_CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'],
});
const cases = [
  ['overview', '?intro=0&still=1&quality=balanced'],
  ['cabin', '?intro=0&still=1&view=cabin&quality=balanced'],
  ['station', '?intro=0&still=1&view=station&quality=balanced'],
  ['ignition', '?still=1&launch=6.2&quality=balanced'],
  ['docking', '?still=1&launch=44&quality=balanced'],
];
const report = { date: new Date().toISOString(), base: BASE, metrics: [], errors: [] };
const page = await browser.newPage({ viewport: { width: 960, height: 600 } });
page.on('pageerror', (e) => report.errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') report.errors.push(m.text()); });

for (const [name, query] of cases) {
  await page.goto(`${BASE}/index.html${query}`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => window.__se_info?.().ready, null, { timeout: 60000 });
  await page.waitForTimeout(900);
  const raw = await page.evaluate(async () => {
    document.body.classList.add('ui-hidden');
    window.__se.render();
    const canvas = document.querySelector('#scene');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    const w = canvas.width, h = canvas.height;
    const pixels = new Uint8Array(w * h * 4);
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    let sum = 0, bright = 0, litPixels = 0, count = 0;
    const luminances = [];
    for (let y = 0; y < h; y += 4) {
      for (let x = 0; x < w; x += 4) {
        const i = (y * w + x) * 4;
        const l = pixels[i] * .2126 + pixels[i + 1] * .7152 + pixels[i + 2] * .0722;
        sum += l; count++;
        if (l > 248) bright++;
        if (l > 18) litPixels++;
        luminances.push(l);
      }
    }
    luminances.sort((a, b) => a - b);
    const info = window.__se_info();
    return {
      meanLuma: sum / count,
      p95Luma: luminances[Math.floor(luminances.length * .95)],
      clippedWhiteRatio: bright / count,
      litPixelRatio: litPixels / count,
      calls: info.renderer.calls,
      triangles: info.renderer.triangles,
      time: info.time,
    };
  });
  await page.screenshot({ path: join(OUT, `${name}.png`) });
  report.metrics.push({ name, ...raw });
  console.log(`${name}: luma=${raw.meanLuma.toFixed(1)} p95=${raw.p95Luma.toFixed(0)} white=${(raw.clippedWhiteRatio * 100).toFixed(2)}% lit=${(raw.litPixelRatio * 100).toFixed(1)}% calls=${raw.calls} tris=${raw.triangles}`);
  assert.ok(raw.triangles > 10000, `${name}: 几何未加载或画面为空`);
  assert.ok(raw.meanLuma < 185, `${name}: 平均亮度过高`);
  assert.ok(raw.clippedWhiteRatio < .18, `${name}: 大面积纯白，疑似过曝`);
  assert.ok(raw.calls < 380, `${name}: draw calls 异常（含阴影与后期通道）`);
}
await browser.close();
assert.deepEqual([...new Set(report.errors)], [], '控制台存在错误');
report.result = 'PASS';
writeFileSync(join(OUT, '..', 'visual-report.json'), JSON.stringify(report, null, 2));
console.log('✓ 画面指标通过，报告：.screenshots/visual-report.json');
