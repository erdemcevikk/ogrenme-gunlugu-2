const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
const w=t=>p.waitForTimeout(t||300);const G=async()=>{await p.evaluate(()=>{const b=document.createElement('button');b.dataset.tab='gunluk';document.body.appendChild(b);b.click();b.remove()});await w(400)};
await p.goto(F);await w(400);await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karbit="1"]');await w();
await p.fill('.ytx','Işık doğrusal yayılır.\nAnkara başkenttir.');await p.click('.gvf [data-save]');await w(500);await p.click('.dkop >> nth=0');await w(2300);
await G();await p.click('#view .k2b >> nth=0');await w(500);await p.screenshot({path:'sh-a.png'});
await p.click('.ksh .kx');await w();await p.click('[data-gg=""]');await w(500);
// find a sample card with details
const n=await p.locator('#view .k2b').count();let ok=0;
for(let i=0;i<4&&!ok;i++){if(i)await p.click('[data-gwk="-7"]').catch(()=>{});await w(300);const m=await p.locator('#view .k2b').count();for(let j=0;j<m;j++){await p.click(`#view .k2b >> nth=${j}`);await w(300);if(await p.locator('.kdet summary').count()){await p.click('.kdet summary');await w(300);ok=1;break}if(await p.locator(".ksh .kx").count())await p.click(".ksh .kx");await w(200)}}
console.log('found',ok,await p.locator('.kdet summary').textContent().catch(()=>''));
await p.screenshot({path:'sh-b.png'});await b.close()})();
