const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:780}});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const w=t=>p.waitForTimeout(t||300);
const dump=async n=>{const r=await p.evaluate(()=>[...document.querySelectorAll('#view button, #view a, nav button, #ustik button, #ustik a')].filter(e=>e.offsetParent).map(e=>{const d=Object.keys(e.dataset).map(k=>k+'='+e.dataset[k]).join(',');return (e.className?'.'+e.className.split(' ')[0]:'')+'['+d+'] '+e.textContent.trim().replace(/\s+/g,' ').slice(0,40)}));console.log('== '+n+'\n'+r.join('\n'))};
await p.goto(F);await w(400);if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');}if(0){await p.click('[data-pfsave]');await w()}
await dump('bugun');
await p.click('.bis[data-tab="yeni"]');await w();if(await p.$('[data-reset]')){await p.click('[data-reset]');await w()}
await dump('yaz1');
await p.click('.yles .les >> nth=1');await w();await dump('yaz1-sec');
await p.click('.gvf .btn:not(.ghost)');await w();await dump('yaz2');
await p.fill('.ytx','Elektrik akımı, devreden geçen elektrik yüküdür.\nTürkiye’nin başkenti Ankara’dır.');
await p.click('.gvf .btn:not(.ghost)');await w(500);await dump('tur');
for(let i=0;i<2;i++){await p.click('.dkop >> nth=0');await w(2300)}
await dump('turbitti');
const dv=await p.$('[data-dk="1"]');if(dv){await dv.click();await w(500)}
await dump('yontem');
await p.click('[data-ycal]');await w(500);await dump('calis');
await p.click('[data-tfaz="bitti"]');await w(600);await dump('bitti');
for(const t of ['gunluk','strateji','turler','rapor','ayarlar']){const v=await p.isVisible(`nav [data-tab="${t}"]`);if(!v)await p.click('[data-more]');await p.click(`[data-tab="${t}"]:visible`);await w(400);await dump(t)}
console.log('errs',errs);await b.close()})();
