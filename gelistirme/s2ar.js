const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:860}]]){
const c=await b.newContext({viewport:vp,deviceScaleFactor:1});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
const w=t=>p.waitForTimeout(t||300);
await p.goto(F);await w(400);if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');}if(0){await p.click('[data-pfsave]');await w()}
await (async()=>{await p.click('.canta');await p.click('.csheet [data-tab="strateji"]')})();await w(500);
await p.screenshot({path:`s2ar-ana-${tag}.png`,fullPage:true});
console.log(tag,'cards:',await p.$$eval('.arak b',x=>x.map(y=>y.innerText).join(' | ')));
for(const id of ['plan','odak','deg','istat','arac']){await p.click(`.arak[data-stab="${id}"]`);await w(500);
 console.log(tag,id,'h2:',await p.innerText('main h2.page-h'),'| back:',!!await p.$('.arust [data-stab="ana"]'));
 if(id==='odak')await p.screenshot({path:`s2ar-odak-${tag}.png`});
 await p.click('.arust [data-stab="ana"]');await w(400);
 if(!await p.$('.arana'))console.log('NO HUB after back from',id)}
// menu re-entry goes to hub
await p.click('.arak[data-stab="odak"]');await w(300);await (async()=>{await p.click('.canta');await p.click('.csheet [data-tab="gunluk"]')})();await w(300);
await (async()=>{await p.click('.canta');await p.click('.csheet [data-tab="strateji"]')})();await w(300);console.log(tag,'reentry hub:',!!await p.$('.arana'));
console.log(tag,'hscroll',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
await c.close()}
console.log('errs',errs);await b.close()})();
