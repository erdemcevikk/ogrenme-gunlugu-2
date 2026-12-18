const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:860}]]){
const c=await b.newContext({viewport:vp,deviceScaleFactor:1});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
const w=t=>p.waitForTimeout(t||300);
await p.goto(F);await w(400);if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');}if(0){await p.click('[data-pfsave]');await w()}
await p.click('.canta');await p.click('.csheet [data-wiz]');await w(400);
console.log(tag,'cards',await p.locator('#view .arak[data-klv]').count(),'ovf',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
await p.screenshot({path:`s2kl-hub-${tag}.png`,fullPage:true});
await p.click('.arak[data-klv="tur"]');await w(600);
const src1=await p.$eval('#klimg',e=>e.src.slice(0,30));await w(3800);
console.log(tag,'img',src1,'no',await p.textContent('#klno'),'tx',(await p.textContent('#kltx')).slice(0,40));
await p.screenshot({path:`s2kl-top-${tag}.png`,fullPage:false});
await p.click('.klson [data-klv]');await w(500);console.log(tag,'next',await p.textContent('h2.page-h'));
await p.click('.arust [data-klv=""]');await w(300);
await p.click('.arak[data-klv="hikaye"]');await w(300);console.log(tag,'mak',await p.locator('.klmak').count());
await p.click('.arust [data-klv=""]');await w(300);console.log(tag,'back',await p.locator('#view .arak[data-klv]').count());
await c.close()}
console.log('errs',errs);await b.close()})();
