import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { browserBinary } from '../scripts/chromium.mjs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { fileURLToPath } from 'node:url';

const args=process.env.CHROMIUM_SINGLE_PROCESS==='1'
  ? ['--single-process','--in-process-gpu','--disable-crash-reporter','--disable-gpu','--disable-gpu-compositing','--use-angle=swiftshader']
  : ['--use-angle=swiftshader'];
const target=process.env.TEST_URL ?? new URL('../dist/preview.html',import.meta.url).href;
const output=fileURLToPath(new URL('../test-output/',import.meta.url));
await mkdir(output,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:await browserBinary(),args});
const errors=[];
function monitor(page) {
  page.on('console', message=>{if(message.type()==='error')errors.push(message.text());});
  page.on('pageerror',cause=>errors.push(cause.message));
}
async function open(page) {
  await page.goto(target);
  await page.locator('#viewer[data-state=ready]').waitFor({timeout:20000}).catch(cause=>{
    throw new Error(`Viewer did not render: ${errors.join('; ')}`,{cause});
  });
}
const zoom=page=>page.locator('#zoom-readout').textContent().then(parseFloat);
const azimuth=page=>page.locator('#azimuth').textContent();
const checkChange=(page,selector,previous)=>page.waitForFunction(({selector,previous})=>document.querySelector(selector).textContent!==previous,{selector,previous});
const shot=(page,name)=>page.screenshot({path:path.join(output,`${name}.png`)});
try {
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  monitor(page);
  await open(page);
  assert.equal(await zoom(page),1);
  assert.equal(await page.locator('.pin:visible').count(),3);
  await shot(page,'desktop-overview');
  const initialAz=await azimuth(page);
  await page.mouse.move(767,542); await page.mouse.down(); await page.mouse.move(925,562,{steps:10}); await page.mouse.up();
  await checkChange(page,'#azimuth',initialAz);
  await page.mouse.wheel(0,-500);
  await page.waitForFunction(()=>parseFloat(document.querySelector('#zoom-readout').textContent)>1);
  await page.getByRole('button',{name:'重置视角',exact:true}).click();
  await page.waitForFunction(()=>document.querySelector('#zoom-readout').textContent==='1.0×');
  assert.equal(await azimuth(page),initialAz);
  await page.locator('canvas').focus();
  await page.keyboard.press('ArrowRight');
  await checkChange(page,'#azimuth',initialAz);
  await page.keyboard.press('+');
  await page.waitForFunction(()=>parseFloat(document.querySelector('#zoom-readout').textContent)>1);
  await page.keyboard.press('0');
  await page.waitForFunction(()=>document.querySelector('#zoom-readout').textContent==='1.0×');
  await page.locator('button[data-view=platform]').click();
  assert.equal(await page.locator('#fact-title').textContent(),'海上驳接平台');
  await shot(page,'desktop-platform');
  const cabinButton=page.locator('button[data-view=cabin]');
  await cabinButton.click(); assert.equal(await cabinButton.getAttribute('aria-pressed'),'true');
  await page.waitForFunction(()=>parseFloat(document.querySelector('#zoom-readout').textContent)>4);
  await shot(page,'desktop-cabin');
  const shield=page.locator('#ice-shield');
  await shield.click();
  assert.equal(await shield.getAttribute('aria-pressed'),'true');
  await page.waitForFunction(()=>document.querySelector('#elevation').textContent.startsWith('−'));
  await shot(page,'desktop-shield');
  // A long dolly away from an open shield must progressively flatten the angle.
  for(let i=0;i<26;i++)await page.locator('[data-action=zoom-out]').click();
  await page.waitForFunction(()=>parseFloat(document.querySelector('#zoom-readout').textContent)<.6);
  await page.waitForFunction(()=>Math.abs(parseInt(document.querySelector('#elevation').textContent.replace('−','-')))<10);
  await page.getByRole('button',{name:'重置视角',exact:true}).click();
  await page.waitForFunction(()=>parseFloat(document.querySelector('#zoom-readout').textContent)>6);
  await shield.click();
  await page.waitForFunction(()=>document.querySelector('#elevation').textContent.startsWith('+'));
  assert.equal(await shield.getAttribute('aria-pressed'),'false');
  await page.getByRole('button',{name:'部件标注',exact:true}).click();
  assert.equal(await page.locator('.pin:visible').count(),0);
  await page.getByRole('button',{name:'部件标注',exact:true}).click();
  await page.locator('#lighting').click(); assert.equal(await page.locator('#lighting').getAttribute('aria-pressed'),'true');
  await shot(page,'desktop-night');
  await page.locator('#lighting').click();
  await page.getByRole('button',{name:/项目档案/}).click();
  await page.getByRole('dialog').waitFor({state:'visible'});
  await page.keyboard.press('Escape'); await page.getByRole('dialog').waitFor({state:'hidden'});
  await page.getByRole('button',{name:'全屏',exact:true}).click();
  await page.getByRole('button',{name:'退出全屏',exact:true}).click();
  await page.getByRole('button',{name:'全屏',exact:true}).waitFor();

  // Loss and restoration of the actual WebGL context should not require a page reload.
  const canRestore=await page.locator('canvas').evaluate(canvas=>{
    const ext=canvas.getContext('webgl2').getExtension('WEBGL_lose_context');
    if(!ext)return false;
    canvas.addEventListener('webglcontextlost',()=>setTimeout(()=>ext.restoreContext(),420),{once:true});
    ext.loseContext(); return true;
  });
  if(canRestore){
    await page.locator('#viewer[data-state=error]').waitFor();
    await page.locator('#viewer[data-state=ready]').waitFor();
    assert.equal(await page.locator('#ice-shield').isEnabled(),true);
    console.log('PASS: induced WebGL context loss and confirmed recovery without reload.');
  } else console.log('SKIP: WebGL context-loss extension not available.');

  // Reuse the page/process; CDP sends native touch events, including multi-touch.
  await page.setViewportSize({width:390,height:844});
  const cdp=await page.context().newCDPSession(page);
  await cdp.send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:2});
  await page.reload(); await page.locator('#viewer[data-state=ready]').waitFor();
  assert.deepEqual(await page.evaluate(()=>[document.documentElement.scrollWidth,innerWidth,matchMedia('(max-width: 740px)').matches]),[390,390,true]);
  await shot(page,'mobile-overview');
  const touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y],id)=>({x,y,id}))});
  async function tap(selector){
    const rect=await page.locator(selector).boundingBox();
    assert.ok(rect,`Missing touch target ${selector}`);
    await touch('touchStart',[[rect.x+rect.width/2,rect.y+rect.height/2]]);
    await touch('touchEnd',[]);
  }
  await tap('button[data-view=cabin]');
  await page.locator('#ice-shield').waitFor();
  await tap('#ice-shield');
  await page.waitForFunction(()=>document.querySelector('#elevation').textContent.startsWith('−'));
  await shot(page,'mobile-shield');
  await tap('button[data-view=overview]');
  await page.waitForFunction(()=>document.querySelector('#zoom-readout').textContent==='1.0×');
  assert.equal(await page.locator('#ice-shield').isVisible(),false);
  const beforeTouch=await azimuth(page);
  await touch('touchStart',[[133,456]]);
  for(let i=1;i<=6;i++)await touch('touchMove',[[133+i*10,456]]);
  await touch('touchEnd',[]);
  await checkChange(page,'#azimuth',beforeTouch);
  const beforePinch=await zoom(page);
  await touch('touchStart',[[159,454],[222,454]]);
  for(let i=1;i<=5;i++)await touch('touchMove',[[159-i*9,454],[222+i*9,454]]);
  await touch('touchEnd',[]);
  await page.waitForFunction(before=>parseFloat(document.querySelector('#zoom-readout').textContent)>before,beforePinch);
  assert.deepEqual(errors,[]);
  console.log('PASS: WebGL 2, mouse orbit, wheel, keyboard, reset, presets, annotations, light mode, archive, fullscreen, mobile layout, single-finger orbit, two-finger pinch, ice shield, ocean-safe dolly, WebGL restore (where supported).');
  console.log(`Screenshots: ${output}`);
} finally { await browser.close(); }
