const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:860}]]){
const c=await b.newContext({viewport:vp,deviceScaleFactor:1});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
const w=t=>p.waitForTimeout(t||300);
await p.goto(F);await w(400);await p.evaluate(()=>{const K='ogrenme-gunlugu-s2';const S=JSON.parse(localStorage[K]);S.program=[['Matematik','Matematik','Türkçe','Türkçe','Fen Bilimleri','Fen Bilimleri','Sosyal Bilgiler'],['Türkçe','Türkçe','İngilizce','İngilizce','Din Kültürü ve Ahlak Bilgisi','Beden Eğitimi ve Spor','Beden Eğitimi ve Spor'],['Matematik','Matematik','Sosyal Bilgiler','Fen Bilimleri','Teknoloji ve Tasarım','Teknoloji ve Tasarım','Müzik'],['Türkçe','Fen Bilimleri','Matematik','İngilizce','Sosyal Bilgiler','Görsel Sanatlar','Seçmeli ders'],['Matematik','Türkçe','İngilizce','Din Kültürü ve Ahlak Bilgisi','Rehberlik','Seçmeli ders','Seçmeli ders'],[],[]];localStorage[K]=JSON.stringify(S)});await p.reload();await w(400);if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');await p.evaluate(()=>{const b=document.createElement('button');b.dataset.ornekle='';document.body.appendChild(b);b.click();b.remove()});await p.waitForTimeout(300);}if(0){await p.click('[data-pfsave]');await w()}
await p.click('.his [data-tab="yeni"]');await w();if(await p.$('[data-reset]')){await p.click('[data-reset]');await w()}
await p.click('.yles .les >> nth=1');await p.click('.gvf .btn:not(.ghost)');await w();
await p.fill('.ytx','Elektrik akımı, devreden geçen elektrik yüküdür.\nTürkiye’nin başkenti Ankara’dır.');
await p.click('.gvf .btn:not(.ghost)');await w(500);
for(let i=0;i<2;i++){await p.click('.dkop >> nth=0');await w(400);await p.click('.gvf [data-dk="1"]');await w(700)}
const dv=await p.$('[data-dk="1"]');if(dv){await dv.click();await w(500)}
await p.screenshot({path:`s2k-yon-${tag}.png`,fullPage:true});
await p.click('.yop >> nth=0');await w(300);await p.click('[data-ycal]');await w(500);
await p.screenshot({path:`s2k-cal-${tag}.png`,fullPage:true});
await p.click('[data-tfaz="bitti"]');await w(600);
await p.screenshot({path:`s2k-bit-${tag}.png`,fullPage:true});
await p.click('[data-tab="gunluk"] >> nth=0');await w(600);
await p.screenshot({path:`s2k-gun-${tag}.png`,fullPage:true});
await c.close()}
console.log('errs',errs);await b.close()})();
