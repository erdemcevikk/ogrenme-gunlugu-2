const {chromium,devices}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();
for(const [tag,opt] of [['tel',{...devices['iPhone 13']}],['pc',{viewport:{width:1280,height:900}}]]){
const c=await b.newContext(opt);const p=await c.newPage();const w=t=>p.waitForTimeout(t||300);
const chk=async n=>{const r=await p.evaluate(()=>{const g=document.querySelector('.gvf');if(!g)return 'nogvf';const r=g.getBoundingClientRect();return {gap:Math.round(innerHeight-r.bottom),doc:document.documentElement.scrollHeight,vh:innerHeight}});console.log(tag,n,JSON.stringify(r));await p.screenshot({path:`g3-${tag}-${n}.png`})};
await p.goto(F);await w(400);await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karbit="1"]');await w();
await chk('yaz');
await p.fill('.ytx','Elektrik akımı devreden geçen yüklerin akışıdır.\nTürkiye’nin başkenti Ankara’dır');await p.click('.gvf [data-save]');await w(500);await chk('tur');
await p.click('.dkop >> nth=0');await w(400);await p.click('.gvf [data-dk="1"]');await w(600);await p.click('.dkop >> nth=1');await w(400);await p.click('.gvf [data-dk="1"]');await w(900);await chk('yontem');
await p.click('.yop >> nth=0');await w(300);await p.click('.gvf [data-ycal]');await w(600);await chk('calis');
await p.locator('.gvf [data-tfaz="bitti"]').dispatchEvent('click');await w(600);await chk('bitti');
await c.close()}
await b.close()})();
