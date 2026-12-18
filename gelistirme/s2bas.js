const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:860}]]){
const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(e.message));
const w=t=>p.waitForTimeout(t||300);const G=async()=>{await p.evaluate(()=>{const b=document.createElement('button');b.dataset.tab='gunluk';document.body.appendChild(b);b.click();b.remove()});await w(400)};
await p.goto(F);await w(400);await p.evaluate(()=>{const K='ogrenme-gunlugu-s2';const S=JSON.parse(localStorage[K]);S.program=[['Matematik','Matematik','Türkçe','Türkçe','Fen Bilimleri','Fen Bilimleri','Sosyal Bilgiler'],['Türkçe','Türkçe','İngilizce','İngilizce','Din Kültürü ve Ahlak Bilgisi','Beden Eğitimi ve Spor','Beden Eğitimi ve Spor'],['Matematik','Matematik','Sosyal Bilgiler','Fen Bilimleri','Teknoloji ve Tasarım','Teknoloji ve Tasarım','Müzik'],['Türkçe','Fen Bilimleri','Matematik','İngilizce','Sosyal Bilgiler','Görsel Sanatlar','Seçmeli ders'],['Matematik','Türkçe','İngilizce','Din Kültürü ve Ahlak Bilgisi','Rehberlik','Seçmeli ders','Seçmeli ders'],[],[]];localStorage[K]=JSON.stringify(S)});await p.reload();await w(400);console.log(tag,'empty hbas',await p.locator('.hbas').count());
await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karbit="1"]');await w();
await p.fill('.ytx','Işık doğrusal yayılır.');await p.click('.gvf [data-save]');await w(500);await p.click('.dkop >> nth=0');await w(2300);
await G();console.log(tag,'btn',await p.textContent('.hbasb'));
await p.screenshot({path:`bas-${tag}.png`,fullPage:true});
await p.click('.hbasb');await w();console.log(tag,'list',await p.locator('.yles .les').count());

await p.close()}
console.log('errs',errs);await b.close()})();
