const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:860}]]){
const c=await b.newContext({viewport:vp,deviceScaleFactor:1});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
const w=t=>p.waitForTimeout(t||300);
await p.goto(F);await w(400);if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');}if(0){await p.click('[data-pfsave]');await w()}
await (async()=>{await p.click('.canta');await p.click('.csheet [data-tab="turler"]')})();await w(500);
await p.screenshot({path:`s2tr-ana-${tag}.png`,fullPage:true});
console.log(tag,'cards',await p.$$eval('.arak b',x=>x.map(y=>y.innerText).join(' | ')));
for(const id of ['sozel','kavram','kural','sorun','tutum','devinsel','bilissel','elestirel','hepsi']){await p.click(`.arak[data-tgo="${id}"]`);await w(400);
 console.log(tag,id,await p.innerText('main h2.page-h'),'| len',(await p.innerText('main')).length);
 if(id==='kavram'){await p.screenshot({path:`s2tr-kavram-${tag}.png`});const k=await p.$('[data-kqa="1"]');if(k){await k.click();await w(300);console.log(tag,'kavram quiz verdict:',!!await p.$('.verdict'))}}
 if(id==='hepsi'){await p.click('[data-qa="kavram"]');await w(300);console.log(tag,'hepsi verdict',!!await p.$('.verdict'));await p.screenshot({path:`s2tr-hepsi-${tag}.png`})}
 await p.click('.arust [data-tgo=""]');await w(300);if(!await p.$('.turana'))console.log('NO HUB',id)}
await p.click('.arak[data-tgo="kural"]');await w(200);await (async()=>{await p.click('.canta');await p.click('.csheet [data-tab="gunluk"]')})();await w(200);await (async()=>{await p.click('.canta');await p.click('.csheet [data-tab="turler"]')})();await w(200);console.log(tag,'reentry hub',!!await p.$('.turana'));
console.log(tag,'hscroll',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
await c.close()}
console.log('errs',errs);await b.close()})();
