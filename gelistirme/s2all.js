const {chromium,devices}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();
for(const [tag,opt] of [['tel',{...devices['iPhone 13']}],['pc',{viewport:{width:1280,height:900}}]]){
const c=await b.newContext(opt);const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const w=t=>p.waitForTimeout(t||300);
await p.goto(F);await w(400);await p.evaluate(()=>{const K='ogrenme-gunlugu-s2';const S=JSON.parse(localStorage[K]);S.program=[['Matematik','Matematik','Türkçe','Türkçe','Fen Bilimleri','Fen Bilimleri','Sosyal Bilgiler'],['Türkçe','Türkçe','İngilizce','İngilizce','Din Kültürü ve Ahlak Bilgisi','Beden Eğitimi ve Spor','Beden Eğitimi ve Spor'],['Matematik','Matematik','Sosyal Bilgiler','Fen Bilimleri','Teknoloji ve Tasarım','Teknoloji ve Tasarım','Müzik'],['Türkçe','Fen Bilimleri','Matematik','İngilizce','Sosyal Bilgiler','Görsel Sanatlar','Seçmeli ders'],['Matematik','Türkçe','İngilizce','Din Kültürü ve Ahlak Bilgisi','Rehberlik','Seçmeli ders','Seçmeli ders'],[],[]];localStorage[K]=JSON.stringify(S)});await p.reload();await w(400);
if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');await w(500)}
await p.click('.his [data-tab="yeni"]');await w();if(await p.$('[data-reset]')){await p.click('[data-reset]');await w()}
await p.click('.yles .les >> nth=1');await p.click('.gvf .btn:not(.ghost)');await w();await p.fill('.ytx','Elektrik akımı devreden geçen yüklerin akışıdır.\nİletken elektriği iyi ileten maddedir\nSeri bağlı ampuller aynı kol üzerindedir.');await p.click('.gvf [data-save]');await w(600);
console.log(tag,'ops',await p.locator('.dkop2').count(),'meta',await p.textContent('.dkmeta'),'next ghost',await p.locator('.gvf [data-dk="1"].ghost').count());
await p.screenshot({path:'so-'+tag+'-0.png'});
await p.click('.dkop2 >> nth=0');await w(1800);
console.log(tag,'still card1',await p.textContent('.dkmeta'),'oku',(await p.textContent('.dkoku')).replace(/\s+/g,' '),'next ghost',await p.locator('.gvf [data-dk="1"].ghost').count());
await p.screenshot({path:'so-'+tag+'-1.png'});console.log(tag,'oku visible',await p.evaluate(()=>{const r=document.querySelector('.dkoku').getBoundingClientRect(),g=document.querySelector('.gvf').getBoundingClientRect();return r.bottom<=g.top+1&&r.top>=0}));
await p.click('[data-tdiger]');await w();console.log(tag,'all ops',await p.locator('.dkop2').count());
for(let j=0;j<8;j++){const o=p.locator('.dkop2:not(.em)').nth(j);await o.click();await w(250);console.log(tag,'T'+j,(await p.textContent('.dkoku .dkad')).slice(0,95))}
await p.click('.dkop2.em');await w();console.log(tag,'emin',(await p.textContent('.dkoku')).replace(/\s+/g,' '));
await p.click('.gvf [data-dk="1"]');await w(700);console.log(tag,'card2',await p.textContent('.dkmeta'));
await p.click('.dkop2 >> nth=1');await w();console.log(tag,'no dot',(await p.textContent('.dkoku')).slice(0,140));
const ov=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);console.log(tag,'overflow',ov,'errs',errs);
await c.close()}
await b.close()})();
