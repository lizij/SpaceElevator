import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const root = `http://127.0.0.1:${process.env.SE_PORT || 4177}`;
const project = '/projects/OpenCode/GPT-6-2-Sol/';
const round = process.argv.find((arg) => /^--round=[123]$/.test(arg))?.at(-1);
const measureOnly = process.argv.includes('--measure');
const browser = await chromium.launch(process.env.SE_CHROME ? { executablePath: process.env.SE_CHROME } : { channel: 'chrome' });
const failures = [];

async function ready(page) {
  await page.locator('#stage canvas').waitFor();
  await page.locator('#status').waitFor({ state: 'hidden' });
}

async function open(options, init) {
  const page = await browser.newPage(options);
  page.on('pageerror', (error) => failures.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') failures.push(message.text()); });
  page.on('response', (response) => { if (response.status() >= 400) failures.push(`${response.status()} ${response.url()}`); });
  if (init) await page.addInitScript(init);
  return page;
}

function report(label, results) {
  console.log(`${label}\n${JSON.stringify(results, null, 2)}`);
}

async function launchTiming() {
  const page = await open({ viewport: { width: 800, height: 560 }, reducedMotion: 'reduce' }, () => {
    const nextFrame = requestAnimationFrame.bind(window);
    const cancelFrame = cancelAnimationFrame.bind(window);
    const scheduled = new Map();
    let id = 0;
    window.requestAnimationFrame = (callback) => {
      const handle = ++id;
      scheduled.set(handle, { timer: setTimeout(() => {
        scheduled.set(handle, { frame: nextFrame((now) => { scheduled.delete(handle); callback(now); }) });
      }, 220) });
      return handle;
    };
    window.cancelAnimationFrame = (handle) => {
      const entry = scheduled.get(handle);
      if (entry?.frame) cancelFrame(entry.frame);
      else clearTimeout(entry?.timer);
      scheduled.delete(handle);
    };
  });
  await page.goto(root + project + '?view=launch&t=11&still=1');
  await ready(page);
  const elapsed = await page.evaluate(async () => {
    const play = document.querySelector('#play');
    const timeline = document.querySelector('#timeline');
    const start = performance.now();
    play.click();
    return new Promise((resolve, reject) => {
      const check = setInterval(() => {
        if (timeline.valueAsNumber < 14) return;
        clearInterval(check);
        clearTimeout(timeout);
        resolve(performance.now() - start);
      }, 20);
      const timeout = setTimeout(() => { clearInterval(check); reject(new Error('9 秒内没有到达发射终点')); }, 9000);
    });
  });
  const phase = await page.locator('#phase').textContent();
  const replayName = await page.locator('#play').getAttribute('aria-label');
  await page.goto(root + project + '?view=launch&t=13.99&still=1');
  await ready(page);
  const beforeEnd = await page.locator('#elapsed').textContent();
  await page.locator('#play').click();
  await page.getByRole('button', { name: '重播发射推演' }).waitFor();
  await page.locator('#play').click();
  const replayStartsAt = Number(await page.locator('#timeline').inputValue());
  const results = { finalThreeSecondsMs: Math.round(elapsed), phase, replayName, beforeEnd, replayStartsAt };
  report('第一轮：低帧率播放、结束边界和重播', results);
  if (!measureOnly) {
    assert.ok(elapsed >= 2950 && elapsed < 3800, `3 秒片段耗时 ${elapsed}ms`);
    assert.equal(phase, '推演完成');
    assert.equal(replayName, '重播发射推演');
    assert.equal(beforeEnd, '13.9 s');
    assert.ok(replayStartsAt < 1);
  }
  await page.close();
}

async function renderCost() {
  const page = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' }, () => {
    window.__reviewDraws = 0;
    const gl = WebGL2RenderingContext.prototype;
    const methods = ['drawElements', 'drawElementsInstanced', 'drawArrays', 'drawArraysInstanced'];
    for (const method of methods) {
      const original = gl[method];
      gl[method] = function (...args) {
        window.__reviewDraws++;
        window.__reviewFrameWidth = this.drawingBufferWidth;
        return original.apply(this, args);
      };
    }
    const viewUniforms = new WeakSet();
    const locate = gl.getUniformLocation;
    gl.getUniformLocation = function (program, name) {
      const location = locate.call(this, program, name);
      if (location && name === 'viewMatrix') viewUniforms.add(location);
      return location;
    };
    const upload = gl.uniformMatrix4fv;
    gl.uniformMatrix4fv = function (location, transpose, values, ...rest) {
      if (viewUniforms.has(location)) window.__reviewView = Array.from(values);
      return upload.call(this, location, transpose, values, ...rest);
    };
  });
  const earthRequests = [];
  page.on('request', (request) => { if (new URL(request.url()).pathname.includes('blue-marble-')) earthRequests.push(request.url()); });
  await page.goto(root + project + '?still=1');
  await ready(page);
  const earthBeforeOrbit = earthRequests.length;
  const drawsBefore = await page.evaluate(() => window.__reviewDraws);
  await page.locator('#stage canvas').focus();
  await page.keyboard.press('ArrowRight');
  await page.waitForFunction((before) => window.__reviewDraws > before, drawsBefore);
  const drawsAfter = await page.evaluate(() => window.__reviewDraws);
  await page.locator('#reset').tap();

  await page.setViewportSize({ width: 844, height: 390 });
  await page.waitForFunction(() => window.__reviewFrameWidth === 844);
  const rotated = await page.evaluate(() => window.__reviewView);
  await page.reload();
  await ready(page);
  const landscape = await page.evaluate(() => window.__reviewView);
  const landscapeMaxMatrixDelta = Math.max(...rotated.map((value, index) => Math.abs(value - landscape[index])));

  await page.locator('[data-view="orbit"]').tap();
  await page.waitForFunction(() => performance.getEntriesByType('resource').some((resource) => resource.name.includes('blue-marble-')));
  const results = { drawsForOneCameraFrame: drawsAfter - drawsBefore, earthBeforeOrbit, earthAfterOrbit: earthRequests.length, landscapeMaxMatrixDelta };
  report('第二轮：海面重绘开销、地球贴图请求与移动横竖屏', results);
  if (!measureOnly) {
    assert.ok(results.drawsForOneCameraFrame <= 180, `旋转单帧提交了 ${results.drawsForOneCameraFrame} 次绘制`);
    assert.equal(earthBeforeOrbit, 0);
    assert.equal(earthRequests.length, 1);
    assert.ok(landscapeMaxMatrixDelta < 0.002, '转到横屏后应采用与横屏首次进入一致的取景');
  }
  await page.close();
}

async function recovery() {
  const page = await open({ viewport: { width: 950, height: 650 }, reducedMotion: 'reduce' }, () => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, options) {
      const settings = type === 'webgl2' && options ? { ...options, preserveDrawingBuffer: true } : options;
      return getContext.call(this, type, settings);
    };
  });
  await page.route(`${root}/review-mount/**`, (route) => route.continue({ url: route.request().url().replace('/review-mount/', '/') }));
  await page.goto(root + '/review-mount' + project + '?view=launch&t=6.2&night=1&still=1');
  await ready(page);
  const canvas = page.locator('#stage canvas');
  const before = await canvas.evaluate((element) => element.toDataURL());
  assert.ok(before.length > 10_000, '中断前应有实际画面');
  const controlsDisabled = await page.evaluate(async () => {
    const canvas = document.querySelector('#stage canvas');
    const extension = canvas.getContext('webgl2').getExtension('WEBGL_lose_context');
    if (!extension) throw new Error('当前测试浏览器不支持 WEBGL_lose_context');
    const after = (event) => new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error(`未收到 ${event}`)), 4000);
      canvas.addEventListener(event, () => { clearTimeout(timeout); resolve(); }, { once: true });
    });
    const lost = after('webglcontextlost');
    extension.loseContext();
    await lost;
    const controlsDisabled = document.querySelector('#light').disabled;
    await new Promise((resolve) => setTimeout(resolve, 100));
    const restored = after('webglcontextrestored');
    extension.restoreContext();
    await restored;
    return controlsDisabled;
  });
  const resumed = await page.locator('#status').waitFor({ state: 'hidden', timeout: 4000 }).then(() => true, () => false);
  const canvasMatches = resumed && before === await canvas.evaluate((element) => element.toDataURL());
  const controlsEnabledAfterRestore = await page.locator('#light').isEnabled();
  const time = await page.locator('#timeline').inputValue();
  const night = await page.locator('#light').getAttribute('aria-pressed');
  await page.locator('#se-back-home').click();
  await page.locator('#project-count').waitFor();
  const backUnderMount = page.url().endsWith('/review-mount/index.html');
  const results = { controlsDisabledDuringLoss: controlsDisabled, resumed, controlsEnabledAfterRestore, canvasMatches, time, night, backUnderMount };
  report('第三轮：WebGL 恢复、状态还原与子路径回归', results);
  if (!measureOnly) {
    assert.ok(controlsDisabled && resumed && controlsEnabledAfterRestore && canvasMatches && backUnderMount);
    assert.equal(time, '6.2');
    assert.equal(night, 'true');
  }
  await page.close();
}

try {
  if (!round || round === '1') await launchTiming();
  if (!round || round === '2') await renderCost();
  if (!round || round === '3') await recovery();
  assert.deepEqual(failures, []);
} finally {
  await browser.close();
}
