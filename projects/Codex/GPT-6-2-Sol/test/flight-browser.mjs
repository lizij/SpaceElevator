import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { browserBinary } from '../scripts/chromium.mjs';
import { FLIGHT_DURATION } from '../src/flight.js';
const url=process.env.TEST_URL||new URL('../dist/preview.html',import.meta.url).href;
const browser=await chromium.launch({executablePath:await browserBinary(),args:['--use-angle=swiftshader']});
const errors=[];
function monitor(page){page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('pageerror',e=>errors.push(e.message));}
try {
  const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce'});
  monitor(page);
  await page.goto(url);await page.locator('#viewer[data-state=ready]').waitFor();
  const stage=page.locator('#viewer'), seek=page.locator('#flight-seek'), toggle=page.locator('#flight-toggle');
  const phase=code=>page.locator(`#viewer[data-flight-phase="${code}"]`).waitFor();
  const jump=async t=>{
    await seek.evaluate((el,t)=>{el.value=String(t);el.dispatchEvent(new Event('input',{bubbles:true}));},t);
    await page.waitForFunction(t=>Math.abs(Number(document.querySelector('#flight-seek').value)-t)<.02,t);
  };
  await page.locator('button[data-view=platform]').click();
  await page.locator('#start-flight').click();await phase('01');
  await page.getByRole('button',{name:'暂停',exact:true}).click();
  const paused=await seek.inputValue();await page.waitForTimeout(380);assert.equal(await seek.inputValue(),paused);
  await jump(6);await phase('02');
  await jump(16);await phase('03');
  await jump(27);await phase('04');
  await jump(39.3);await phase('05');
  await seek.focus();await page.keyboard.press('End');await phase('06');
  assert.equal(await seek.inputValue(),String(FLIGHT_DURATION));
  assert.match(await page.locator('#flight-altitude').textContent(),/36,000 km/);
  assert.equal(await toggle.textContent().then(s=>s.trim()),'重播');
  assert.equal(await page.locator('#flight-restart').isVisible(),false);
  await seek.focus();await page.keyboard.press('Home');await phase('01');
  await page.getByRole('button',{name:'暂停',exact:true}).waitFor({state:'hidden'});
  await page.locator('#flight-exit').click();
  await page.locator('#flight-player').waitFor({state:'hidden'});
  assert.equal(await stage.getAttribute('data-view'),'platform');

  if(process.argv.includes('--full')){
    await page.locator('#start-flight').click();
    const observed=await page.evaluate(async()=>{
      const el=document.querySelector('#viewer'), found=new Set();
      const watch=new MutationObserver(()=>{if(el.dataset.flightPhase)found.add(el.dataset.flightPhase);});
      watch.observe(el,{attributes:true,attributeFilter:['data-flight-phase']});
      if(el.dataset.flightPhase)found.add(el.dataset.flightPhase);
      const started=performance.now();
      try {
        while(document.querySelector('#flight-seek').value!=='46'){
          if(performance.now()-started>108000)throw new Error('Playback never reached the dock');
          await new Promise(r=>setTimeout(r,100));
        }
        return [...found];
      } finally {watch.disconnect();}
    });
    assert.deepEqual(observed,['01','02','03','04','05','06']);
    await page.getByRole('button',{name:'重播',exact:true}).click();await phase('01');
    await page.locator('#flight-exit').click();console.log('PASS: full uninterrupted 46-second playback and all six phases.');
  }
  const mobile=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  monitor(mobile);
  await mobile.goto(url);await mobile.locator('#viewer[data-state=ready]').waitFor();
  await mobile.locator('#start-flight').tap();
  await mobile.getByRole('button',{name:'暂停',exact:true}).tap();
  await mobile.locator('#flight-seek').evaluate(slider=>{slider.value='40';slider.dispatchEvent(new Event('input',{bubbles:true}));});
  await mobile.locator('#viewer[data-flight-phase="05"]').waitFor();
  assert.equal(await mobile.evaluate(()=>document.documentElement.scrollWidth),390);
  await mobile.locator('#flight-exit').tap();await mobile.locator('#flight-player').waitFor({state:'hidden'});
  assert.deepEqual(errors,[]);
  console.log('PASS: pause, seeking, keyboard range, backwards, completed replays, exit restores prior preset, mobile launch and exit.');
} finally{await browser.close();}
