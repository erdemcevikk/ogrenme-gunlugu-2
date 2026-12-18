const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(F);await p.waitForTimeout(400);if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');}if(0){await p.click('[data-pfsave]');await p.waitForTimeout(300)}
await p.click('.bis[data-tab="yeni"]');await p.waitForTimeout(400);await p.screenshot({path:'s2-yaz1.png',fullPage:true});
console.log(await p.evaluate(()=>document.querySelector('main').innerText.slice(0,900)));
const d=await p.$$('main .chip, main [data-ders], main [data-dsec]');console.log('chips',d.length);
await b.close()})();
