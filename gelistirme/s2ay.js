const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:860}]]){
const c=await b.newContext({viewport:vp,deviceScaleFactor:1});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
const w=t=>p.waitForTimeout(t||300);
await p.goto(F);await w(400);if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');}if(0){await p.click('[data-pfsave]');await w()}
await p.evaluate(()=>document.querySelector('[data-tab="ayarlar"]').click());await w(500);
await p.screenshot({path:`s2ay-ana-${tag}.png`,fullPage:true});
console.log(tag,'cards:',await p.$$eval('.arak',x=>x.map(y=>y.innerText.replace(/\n/g,' / ')).join(' || ')));
for(const id of ['bilgi','program','gorunum','yedek','hakkinda']){await p.click(`.arak[data-atab="${id}"]`);await w(500);
 const t=await p.innerText('main');console.log(tag,id,'h2:',await p.innerText('main h2.page-h'),'| len',t.length,'| start:',t.slice(0,90).replace(/\n/g,' / '));
 await p.screenshot({path:`s2ay-${id}-${tag}.png`});
 await p.click('.arust [data-atab="ana"]');await w(400);if(!await p.$('.arana'))console.log('NO HUB',id)}
await p.click('.arak[data-atab="bilgi"]');await w(300);await p.fill('[data-pf="ad"]','Ali Veli');await w(300);
await p.click('.arust [data-atab="ana"]');await w(300);console.log(tag,'name kept:',(await p.innerText('.arak[data-atab="bilgi"] small')));
console.log(tag,'hscroll',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
await c.close()}
console.log('errs',errs);await b.close()})();
