const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:860}]]){
const c=await b.newContext({viewport:vp});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(F);await p.waitForTimeout(400);if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');}if(0){await p.click('[data-pfsave]');await p.waitForTimeout(300)}
await p.click('.bis[data-tab="yeni"]');await p.waitForTimeout(300);
if(await p.$('[data-reset]')){await p.click('[data-reset]');await p.waitForTimeout(300)}
const L=await p.$$eval('.yles .les b',x=>x.map(y=>y.innerText));console.log(tag,'lessons',L.slice(0,4).join(','));
await p.click(`.yles .les >> nth=0`);await p.waitForTimeout(200);await p.click(`.yles .les >> nth=1`);await p.waitForTimeout(200);
await p.fill('#yders','Robotik');await p.click('[data-dersekle]');await p.waitForTimeout(200);
await p.screenshot({path:`s2y-p0-${tag}.png`});
console.log(tag,'start btn:',await p.innerText('.gvf .btn:not(.ghost)'));
await p.click('.gvf .btn:not(.ghost)');await p.waitForTimeout(300);
await p.fill('.ytx','Elektrik akımı, devreden geçen elektrik yüküdür.\nDeney yaptık.');await p.waitForTimeout(200);
await p.screenshot({path:`s2y-p1-${tag}.png`});
console.log(tag,'count:',await p.innerText('#ysay'),'| warn:',await p.isVisible('#yuyari'),'| next:',await p.innerText('.gvf .btn:not(.ghost)'));
await p.click('.gvf .btn:not(.ghost)');await p.waitForTimeout(300);
console.log(tag,'2nd:',await p.innerText('.ychip'));
await p.fill('.ytx','Kesirlerde payda eşitlenir.');
await p.click('.gvf .btn.ghost');await p.waitForTimeout(300);console.log(tag,'back keeps text:',await p.inputValue('.ytx'));
await p.click('.gvf .btn:not(.ghost)');await p.waitForTimeout(300);
await p.click('.gvf .btn:not(.ghost)');await p.waitForTimeout(300);
console.log(tag,'3rd:',await p.innerText('.ychip'),'| btn:',await p.innerText('.gvf .btn:not(.ghost)'),'disabled',await p.isDisabled('.gvf .btn:not(.ghost)'));
await p.click('.gvf .btn:not(.ghost)');await p.waitForTimeout(500);
console.log(tag,'after save:',await p.evaluate(()=>document.querySelector('.gvh h2,.page-h')?.innerText),await p.evaluate(()=>document.querySelector('.gvbar')?.innerText.replace(/\n/g,' ')));
console.log('entries today',await p.evaluate(()=>JSON.parse(localStorage.getItem('ogrenme-gunlugu-s2')).entries.filter(e=>!e.ornek).map(e=>e.bilgiler.map(b=>b.ders+': '+b.text).join(' / '))));await c.close()}
console.log('errs',errs);await b.close()})();
