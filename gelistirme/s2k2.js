const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:900}]]){
const p=await b.newPage({viewport:vp,deviceScaleFactor:tag==='tel'?2:1});p.on('pageerror',e=>errs.push(e.message));const w=t=>p.waitForTimeout(t||300);
const G=async()=>{await p.evaluate(()=>{const b=document.createElement('button');b.dataset.tab='gunluk';document.body.appendChild(b);b.click();b.remove()});await w(400)};
await p.goto(F);await w(400);await p.evaluate(()=>{const K='ogrenme-gunlugu-s2';const S=JSON.parse(localStorage[K]);S.program=[['Matematik','Matematik','Türkçe','Türkçe','Fen Bilimleri','Fen Bilimleri','Sosyal Bilgiler'],['Türkçe','Türkçe','İngilizce','İngilizce','Din Kültürü ve Ahlak Bilgisi','Beden Eğitimi ve Spor','Beden Eğitimi ve Spor'],['Matematik','Matematik','Sosyal Bilgiler','Fen Bilimleri','Teknoloji ve Tasarım','Teknoloji ve Tasarım','Müzik'],['Türkçe','Fen Bilimleri','Matematik','İngilizce','Sosyal Bilgiler','Görsel Sanatlar','Seçmeli ders'],['Matematik','Türkçe','İngilizce','Din Kültürü ve Ahlak Bilgisi','Rehberlik','Seçmeli ders','Seçmeli ders'],[],[]];localStorage[K]=JSON.stringify(S)});await p.reload();await w(400);await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karbit="1"]');await w();
await p.fill('.ytx','Elektrik akımı devreden geçen yüktür.\nİletken elektriği iyi ileten maddedir.\nSeri bağlı ampuller sönük yanar.');await p.click('.gvf [data-save]');await w(500);
await p.click('.dkop >> nth=0');await w(400);await p.click('.gvf [data-dk="1"]');await w(700);await p.click('.dkop >> nth=0');await w(400);await p.click('.gvf [data-dk="1"]');await w(700);
await G();await p.click('.hbasb');await w();
await p.locator(".yles .les").nth(1).click();
await p.click('.gvf .btn:not(.ghost)');await w();await p.fill('.ytx','Sıfat, ismi niteleyen sözcüktür.\nZarf, fiili niteleyen sözcüktür.');await p.click('.gvf .btn:not(.ghost)');await w(500);
await p.click('.dkop >> nth=0');await w(400);await p.click('.gvf [data-dk="1"]');await w(700);await G();
console.log(tag,'groups',await p.locator('.k2g').count(),'rows',await p.locator('.k2g .k2').count(),'texts',(await p.locator('.k2g').allTextContents()).map(x=>x.replace(/\s+/g,' ')).join(' | '));
await p.screenshot({path:`k2-${tag}.png`,fullPage:true});
await p.click('.k2g .k2b >> nth=0');await w();console.log(tag,'sheet',await p.locator('.ksh').count());await p.click('.ksh .kx');await w();
await p.click('.k2g .k2tur >> nth=0');await w();console.log(tag,'tur screen',await p.locator('.dkop').count());await G();
// past with samples
await p.evaluate(()=>{const b=document.createElement('button');b.dataset.ornekle='';document.body.appendChild(b);b.click();b.remove()});await w();
await p.click('[data-gg=""]');await w();await p.click('[data-gwk="-7"]');await w();await p.click('[data-gday$="-10"]').catch(()=>{});await w();
console.log(tag,'past groups',await p.locator('.k2g').count());await p.screenshot({path:`k2p-${tag}.png`,fullPage:true});
console.log(tag,'overflow',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
await p.close()}
console.log('errs',errs);await b.close()})();
