const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.message));const w=t=>p.waitForTimeout(t||300);
await p.goto(F);await w(400);await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karders="Fen Bilimleri"]');await p.click('[data-karbit="1"]');await w();
await p.fill('.ytx','İletken, elektrik akımını iyi ileten maddedir.\nTürkiye’nin başkenti Ankara’dır.');await p.click('.gvf [data-save]');await w(500);
for(let i=0;i<2;i++){await p.click('.dkop >> nth=0');await w(400);await p.click('.gvf [data-dk="1"]');await w(600)}
await p.click('.yop >> nth=0');await w(300);await p.click('.gvf [data-ycal]');await w(600);
for(const id of ['#f-tanim','#f-ornek1','#f-olmayan'])if(await p.locator(id).count())await p.fill(id,'deneme yazısı');
await w(300);await p.click('.calbit');await w(900);if(await p.locator('.gvf [data-tfaz="bitti"]').count()){await p.click('.gvf [data-tfaz="bitti"]');await w(600)}await p.click('[data-ilkgec]');await w(500);
for(const i of [0,1]){await p.click(`[data-kac] >> nth=${i}`);await w(500);
 console.log('card',i,'main',await p.textContent('.ksh .kp'));
 if(await p.locator('[data-kcev]').count()){await p.click('[data-kcev]');await w(500);console.log(' details open',await p.evaluate(()=>document.querySelector('.ksh .kdet').open));await p.screenshot({path:'kbtn-1.png'})}
 else{await p.screenshot({path:'kbtn-0.png'});await p.click('.ksh .kp');await w(600);console.log(' goes to',(await p.textContent('#view')).replace(/\s+/g,' ').slice(0,80));await p.evaluate(()=>{const b=document.createElement('button');b.dataset.tab='gunluk';document.body.appendChild(b);b.click();b.remove()});await w(500);continue}
 await p.click('.kx');await w(300)}
console.log('errs',errs);await b.close()})();
