const {chromium,devices}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();
for(const [tag,opt] of [['tel',{...devices['iPhone 13']}]]){
const c=await b.newContext(opt);const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const w=t=>p.waitForTimeout(t||300);
await p.goto(F);await w(400);await p.evaluate(()=>{const K='ogrenme-gunlugu-s2';const S=JSON.parse(localStorage[K]);S.program=[['Matematik','Matematik','Türkçe','Türkçe','Fen Bilimleri','Fen Bilimleri','Sosyal Bilgiler'],['Türkçe','Türkçe','İngilizce','İngilizce','Din Kültürü ve Ahlak Bilgisi','Beden Eğitimi ve Spor','Beden Eğitimi ve Spor'],['Matematik','Matematik','Sosyal Bilgiler','Fen Bilimleri','Teknoloji ve Tasarım','Teknoloji ve Tasarım','Müzik'],['Türkçe','Fen Bilimleri','Matematik','İngilizce','Sosyal Bilgiler','Görsel Sanatlar','Seçmeli ders'],['Matematik','Türkçe','İngilizce','Din Kültürü ve Ahlak Bilgisi','Rehberlik','Seçmeli ders','Seçmeli ders'],[],[]];localStorage[K]=JSON.stringify(S)});await p.reload();await w(400);
if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');await w(500)}
await p.click('.his [data-tab="yeni"]');await w();if(await p.$('[data-reset]')){await p.click('[data-reset]');await w()}
await p.click('.yles .les >> nth=1');await p.click('.gvf .btn:not(.ghost)');await w();await p.fill('.ytx','Elektrik akımı devreden geçen yüklerin akışıdır.\nİletken elektriği iyi ileten maddedir\nSeri bağlı ampuller aynı kol üzerindedir.');await p.click('.gvf [data-save]');await w(600);

const shot=async n=>{await p.screenshot({path:'ad-'+n+'.png',fullPage:true})};
await p.click('.dkop2 >> nth=0');await w(500);await shot('1');
console.log(await p.evaluate(()=>(document.querySelector('.dkad')||{}).innerText));
await p.click('[data-tdiger]');await w(500);await shot('2');
console.log(await p.$$eval('.dkop2',bs=>bs.map(b=>b.innerText.replace(/\n/g,' | ')).join('\n')));
console.log('errs',errs);await c.close()}
await b.close()})();
