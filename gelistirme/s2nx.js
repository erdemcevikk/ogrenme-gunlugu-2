const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});const w=t=>p.waitForTimeout(t||350);
await p.goto(F);await w(400);await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karders="Fen Bilimleri"]');await p.click('[data-karbit="1"]');await w();
await p.fill('.ytx','İletken, elektrik akımını iyi ileten maddedir.\nTürkiye’nin başkenti Ankara’dır.');await p.click('.gvf [data-save]');await w();
await p.click('.dkop2 >> nth=0');await w();await p.click('.gvf [data-dk="1"]');await w();await p.click('.dkop2 >> nth=1');await w();await p.click('.gvf [data-dk="1"]');await w();
await p.click('.yop >> nth=0');await w();await p.click('.gvf [data-ycal]');await w();
for(const f of await p.locator('.dkcal textarea, .dkcal input[type=text]').all()){if(await f.isVisible()&&!(await f.inputValue()))await f.fill('Örnek cevap')}
await p.click('.calbit');await w(500);await p.screenshot({path:'/home/user/6-Surum-2/39-siradaki-kart.png'});await b.close()})();
