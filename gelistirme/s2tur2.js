const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:860}]]){
const c=await b.newContext({viewport:vp});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(F);await p.waitForTimeout(400);if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');}if(0){await p.click('[data-pfsave]');await p.waitForTimeout(300)}
await p.click('.bis[data-tab="yeni"]');await p.waitForTimeout(300);if(await p.$('[data-reset]')){await p.click('[data-reset]');await p.waitForTimeout(300)}
await p.click('.yles .les >> nth=1');await p.click('.gvf .btn:not(.ghost)');await p.waitForTimeout(300);
await p.fill('.ytx','Elektrik akımı, devreden geçen elektrik yüküdür.\nTürkiye’nin başkenti Ankara’dır.\nIsınan metal genleşir.');
await p.click('.gvf .btn:not(.ghost)');await p.waitForTimeout(500);
await p.screenshot({path:`s2t-1-${tag}.png`});
console.log(tag,'bar:',await p.innerText('.gvbar'));
await p.click('.dkop >> nth=0');await p.waitForTimeout(300);await p.screenshot({path:`s2t-sec-${tag}.png`});await p.waitForTimeout(2200);
console.log(tag,'after pick, bar:',(await p.innerText('.gvbar')).replace(/\n/g,' '),'| text:',await p.innerText('.dktx'));
await p.click('.dkdg2');await p.waitForTimeout(300);await p.screenshot({path:`s2t-2-${tag}.png`,fullPage:true});
console.log(tag,'options:',await p.$$eval('.dkop b',x=>x.map(y=>y.innerText).join(', ')));
await c.close()}
console.log('errs',errs);await b.close()})();
