import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from 'playwright-core';
import { browserBinary } from './chromium.mjs';
const dir=resolve(process.argv[2]||'test-output/review');
const url=process.env.TEST_URL||new URL('../dist/preview.html',import.meta.url).href;
await mkdir(dir,{recursive:true});
const browser=await chromium.launch({executablePath:await browserBinary(),args:['--use-angle=swiftshader']});
try {
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  const errors=[]; page.on('pageerror',e=>errors.push(e.message)); page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  await page.goto(url);
  const viewer=page.locator('#viewer');
  await viewer.locator('canvas').waitFor(); await page.locator('#viewer[data-state="ready"]').waitFor();
  for(const id of ['overview','platform','cabin']) {
    await page.locator(`button[data-view="${id}"]`).click();
    await viewer.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    await page.screenshot({path:`${dir}/${id}.png`});
  }
  if (await page.locator('#ice-shield').isVisible()) {
    await page.locator('#ice-shield').click();
    await viewer.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    await page.screenshot({path:`${dir}/shield.png`});
  }
  await page.setViewportSize({width:390,height:844});
  await page.locator('button[data-view="overview"]').click();
  await viewer.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  await page.screenshot({path:`${dir}/mobile.png`});
  if(errors.length)throw new Error(errors.join('\n'));
  console.log(dir);
} finally { await browser.close(); }
