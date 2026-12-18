const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
const w=t=>p.waitForTimeout(t||300);const G=async()=>{await p.evaluate(()=>{const b=document.createElement('button');b.dataset.tab='gunluk';document.body.appendChild(b);b.click();b.remove()});await w(400)};
const L=async n=>{const r=await p.$$eval('.ksh button, .ksh summary',e=>e.map(x=>(x.innerText.trim().replace(/\s+/g,' ')+' ['+Object.keys(x.dataset).join(',')+']')));console.log('--',n,'\n  '+r.join('\n  '))};
await p.goto(F);await w(400);await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karbit="1"]');await w();await p.evaluate(()=>{const b=document.createElement('button');b.dataset.ornekle='';document.body.appendChild(b);b.click();b.remove()});await p.waitForTimeout(300);
await p.fill('.ytx','Işık doğrusal yayılır.\nAnkara başkenttir.');await p.click('.gvf [data-save]');await w(500);await p.click('.dkop >> nth=0');await w(2300);
await G();
await p.click('.k2b >> nth=0');await w();await L('türü seçilmiş, çalışma yok');if(await p.locator('.kdet summary').count())await p.click('.kdet summary');await w();await L('ayrıntı açık');
await p.screenshot({path:'sh1.png',fullPage:true});await p.click('.kx');await w();
await p.click('.k2b >> nth=1');await w();await L('türü seçilmemiş');await p.click('.kx');await w();
// edit view buttons
await p.click('.k2b >> nth=0');await w();await p.click('.ksh [data-edit]');await w();
console.log('-- Düzenle ekranı\n  '+(await p.$$eval('#view button',e=>e.filter(x=>x.offsetParent).map(x=>x.innerText.trim().replace(/\s+/g,' ')+' ['+Object.keys(x.dataset).join(',')+']'))).join('\n  '));
await p.screenshot({path:'sh2.png',fullPage:true});
await b.close()})();
