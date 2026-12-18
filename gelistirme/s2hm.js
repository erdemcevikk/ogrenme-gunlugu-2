const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:860}]]){
const c=await b.newContext({viewport:vp,deviceScaleFactor:1});const p=await c.newPage();p.on('pageerror',e=>errs.push(tag+': '+e.message));
const w=t=>p.waitForTimeout(t||300);const ovf=async n=>{if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))console.log(tag,'OVERFLOW',n)};
await p.goto(F);await w(400);await p.evaluate(()=>{const K='ogrenme-gunlugu-s2';const S=JSON.parse(localStorage[K]);S.program=[['Matematik','Matematik','Türkçe','Türkçe','Fen Bilimleri','Fen Bilimleri','Sosyal Bilgiler'],['Türkçe','Türkçe','İngilizce','İngilizce','Din Kültürü ve Ahlak Bilgisi','Beden Eğitimi ve Spor','Beden Eğitimi ve Spor'],['Matematik','Matematik','Sosyal Bilgiler','Fen Bilimleri','Teknoloji ve Tasarım','Teknoloji ve Tasarım','Müzik'],['Türkçe','Fen Bilimleri','Matematik','İngilizce','Sosyal Bilgiler','Görsel Sanatlar','Seçmeli ders'],['Matematik','Türkçe','İngilizce','Din Kültürü ve Ahlak Bilgisi','Rehberlik','Seçmeli ders','Seçmeli ders'],[],[]];localStorage[K]=JSON.stringify(S)});await p.reload();await w(400);await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');await p.evaluate(()=>{const b=document.createElement('button');b.dataset.ornekle='';document.body.appendChild(b);b.click();b.remove()});await p.waitForTimeout(300);await w();
console.log(tag,'home steps',await p.locator('.hy2c').count(),'now',await p.textContent('.hy2t'),'is',await p.textContent('.his h3'),'cards',await p.locator('.k2').count(),'wk',await p.locator('.hwk button').count());
await ovf('home');await p.screenshot({path:`hm1-${tag}.png`,fullPage:true});
await p.click('.his .hbt');await w();if(await p.$('[data-reset]')){await p.click('[data-reset]');await w()}
await p.click('.yles .les >> nth=1');await p.click('.gvf .btn:not(.ghost)');await w();
await p.fill('.ytx','Elektrik akımı, devreden geçen elektrik yüküdür.\nTürkiye’nin başkenti Ankara’dır.\nIşık doğrusal yayılır.');
await p.click('.gvf [data-save]');await w(500);
for(let i=0;i<2;i++){await p.click('.dkop >> nth=0');await w(400);await p.click('.gvf [data-dk="1"]');await w(700)}
await p.evaluate(()=>{const b=document.createElement('button');b.dataset.tab='gunluk';document.body.appendChild(b);b.click();b.remove()});await w(500);
console.log(tag,'after: now',await p.textContent('.hy2t').catch(()=>'-'),'is',await p.textContent('.his h3'),'cards',await p.locator('.k2').count(),'eks',await p.locator('.k2.eks').count(),'banner',(await p.locator('.okbanner').allTextContents()).join('|').slice(0,70));
await ovf('after');await p.screenshot({path:`hm2-${tag}.png`,fullPage:true});
await p.click('.k2b >> nth=0');await w();console.log(tag,'sheet',await p.locator('.ksh').count(),'yol',(await p.locator('.kyol span').allTextContents()).join('/'),'ana',await p.textContent('.ksh .kp'));
await p.screenshot({path:`hm3-${tag}.png`});
await p.click('.kx');await w();console.log(tag,'closed',await p.locator('.ksh').count());
// eks card tur button
if(await p.locator('.k2tur').count()){await p.click('.k2tur >> nth=0');await w();console.log(tag,'tur screen',await p.evaluate(()=>!!document.querySelector('.dkop')));await p.click('.dkop >> nth=0');await w(400);await p.click('.gvf [data-dk="1"]');await w(700);await p.evaluate(()=>{const b=document.createElement('button');b.dataset.tab='gunluk';document.body.appendChild(b);b.click();b.remove()});await w(500);}
console.log(tag,'eks now',await p.locator('.k2.eks').count(),'is',await p.textContent('.his h3'));
// delete via sheet
const n0=await p.locator('.k2').count();await p.click('.k2b >> nth=0');await w();await p.click('.ksh [data-edit]');await w();await p.click('[data-editdel]');await w(200);console.log(tag,'confirm',await p.textContent('[data-editdel]'));await p.click('[data-editdel]');await w();await p.click('[data-tab="gunluk"]').catch(()=>{});await w();console.log(tag,'deleted',n0,'->',await p.locator('.k2').count());
// gecmis
await p.click('.hwk button >> nth=0');await w();console.log(tag,'gecmis h2',await p.textContent('.ggw h2'),'bar',(await p.textContent('.ustbar')).trim().slice(0,25),'k2',await p.locator('.k2').count());
await p.click('[data-gwk="-7"]');await w();await p.screenshot({path:`hm4-${tag}.png`,fullPage:true});console.log(tag,'prev week k2',await p.locator('.k2').count(),'gwg',await p.locator('.gwg').count());
for(let i=0;i<7;i++){await p.click(`.gwg >> nth=${i}`);await w(150);if(await p.locator('.k2').count())break}console.log(tag,'day k2',await p.locator('.k2').count(),'calis',await p.locator('.hcal').count());await p.screenshot({path:`hm4-${tag}.png`,fullPage:true});
if(await p.locator('.k2').count()){await p.click('.k2b >> nth=0');await w();console.log(tag,'past sheet',await p.locator('.ksh').count());await p.keyboard.press('Escape');await w()}
await ovf('gecmis');
await p.click('[data-ggx]');await w();console.log(tag,'back home',await p.locator('.hm').count());
await c.close()}
console.log('errs',errs);await b.close()})();
