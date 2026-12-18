const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:860}]]){
const c=await b.newContext({viewport:vp,deviceScaleFactor:1,acceptDownloads:true});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
const w=t=>p.waitForTimeout(t||300);
await p.goto(F);await w(400);if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');}if(0){await p.click('[data-pfsave]');await w()}
await (async()=>{await p.click('.canta');await p.click('.csheet [data-tab="rapor"]')})();await w(500);
await p.screenshot({path:`s2rp-${tag}.png`,fullPage:true});
await p.click('[data-rara="hepsi"]').catch(async()=>{const x=await p.$$('[data-rara]');await x[x.length-1].click()});await w(400);
console.log(tag,'tiles:',(await p.innerText('.rtiles')).replace(/\n/g,' '));
for(const sel of ['[data-rpdf]','[data-rxls]']){const [d]=await Promise.all([p.waitForEvent('download',{timeout:8000}).catch(()=>null),p.click(sel)]);console.log(tag,sel,'download:',d?d.suggestedFilename():'NONE')}
await p.click('.rich>summary');await w(300);console.log(tag,'content open, kart rows:',await p.$$eval('.rtab tbody tr, .rkl li',x=>x.length));
await p.click('.rdar>summary');await w(200);await p.selectOption('#rders',{index:1});await w(400);console.log(tag,'after ders filter, dar open:',await p.$eval('.rdar',d=>d.open));
console.log(tag,'hscroll',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
await c.close()}
console.log('errs',errs);await b.close()})();
