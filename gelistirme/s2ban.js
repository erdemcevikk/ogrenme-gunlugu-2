const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.message));const w=t=>p.waitForTimeout(t||300);
await p.goto(F);await w(400);await p.evaluate(()=>{const K='ogrenme-gunlugu-s2';const S=JSON.parse(localStorage[K]);S.program=[['Matematik','Matematik','Türkçe','Türkçe','Fen Bilimleri','Fen Bilimleri','Sosyal Bilgiler'],['Türkçe','Türkçe','İngilizce','İngilizce','Din Kültürü ve Ahlak Bilgisi','Beden Eğitimi ve Spor','Beden Eğitimi ve Spor'],['Matematik','Matematik','Sosyal Bilgiler','Fen Bilimleri','Teknoloji ve Tasarım','Teknoloji ve Tasarım','Müzik'],['Türkçe','Fen Bilimleri','Matematik','İngilizce','Sosyal Bilgiler','Görsel Sanatlar','Seçmeli ders'],['Matematik','Türkçe','İngilizce','Din Kültürü ve Ahlak Bilgisi','Rehberlik','Seçmeli ders','Seçmeli ders'],[],[]];localStorage[K]=JSON.stringify(S)});await p.reload();await w(400);await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karbit="1"]');await w();
await p.fill('.ytx','Ankara başkenttir.\nIşık doğrusal yayılır.');await p.click('.gvf [data-save]');await w(500);
await p.click('.dkop >> nth=0');await w(2300);await p.click('.dkop >> nth=0');await w(2300);
const bt=await p.$('.gvf [data-tab="gunluk"]');console.log('bitti btn',!!bt, await p.textContent('#view h2').catch(()=>''));
if(bt){await bt.click()}else{const t=await p.$('[data-tfaz="bitti"]');if(t){await t.click();await w();await p.click('.gvf [data-tab="gunluk"]')}}
await w(400);console.log('banners on home',await p.locator('#view .okbanner').allTextContents());
await p.reload();await w(500);console.log('after reload',await p.locator('#view .okbanner').allTextContents());
console.log('errs',errs);await b.close()})();
