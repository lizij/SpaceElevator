import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from 'playwright-core';
import { browserBinary } from './chromium.mjs';

const dir=resolve(process.argv[2]||'test-output/flight');
const url=process.env.TEST_URL||new URL('../dist/preview.html',import.meta.url).href;
await mkdir(dir,{recursive:true});
const browser=await chromium.launch({executablePath:await browserBinary(),args:['--use-angle=swiftshader']});
try{
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  const errors=[];page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url);await page.locator('#viewer[data-state=ready]').waitFor();
  await page.locator('#start-flight').click();
  const seek=async t=>{
    await page.locator('#flight-seek').evaluate((slider,n)=>{
      slider.value=String(n);slider.dispatchEvent(new Event('input',{bubbles:true}));
    },t);
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  };
  for(const [name,t] of [['01-pad',0],['02-ignition',5.2],['03-tower',9.4],['04-clouds',15],['05-earth',27],['06-station',34.9],['07-dock',44.5],['08-end',46]]){
    await seek(t);await page.screenshot({path:`${dir}/${name}.png`});
  }
  await page.setViewportSize({width:390,height:844});
  for(const [name,t] of [['mobile-ignition',5.2],['mobile-station',34.9],['mobile-end',46]]){
    await seek(t);await page.screenshot({path:`${dir}/${name}.png`});
  }
  if(errors.length)throw new Error(errors.join('\n'));console.log(dir);
} finally{await browser.close();}
