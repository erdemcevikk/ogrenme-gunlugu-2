const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const tur of ['sozel','kavram','bilissel']){
const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(tur+': '+e.message));const w=t=>p.waitForTimeout(t||300);
const G=async()=>{await p.evaluate(()=>{const b=document.createElement('button');b.dataset.tab='gunluk';document.body.appendChild(b);b.click();b.remove()});await w(400)};
await p.goto(F);await w(400);await p.evaluate(()=>{const K='ogrenme-gunlugu-s2';const S=JSON.parse(localStorage[K]);S.program=[['Matematik','Matematik','Türkçe','Türkçe','Fen Bilimleri','Fen Bilimleri','Sosyal Bilgiler'],['Türkçe','Türkçe','İngilizce','İngilizce','Din Kültürü ve Ahlak Bilgisi','Beden Eğitimi ve Spor','Beden Eğitimi ve Spor'],['Matematik','Matematik','Sosyal Bilgiler','Fen Bilimleri','Teknoloji ve Tasarım','Teknoloji ve Tasarım','Müzik'],['Türkçe','Fen Bilimleri','Matematik','İngilizce','Sosyal Bilgiler','Görsel Sanatlar','Seçmeli ders'],['Matematik','Türkçe','İngilizce','Din Kültürü ve Ahlak Bilgisi','Rehberlik','Seçmeli ders','Seçmeli ders'],[],[]];localStorage[K]=JSON.stringify(S)});await p.reload();await w(400);await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karbit="1"]');await w();
await p.fill('.ytx','Deneme bilgisi bir iki üç.');await p.click('.gvf [data-save]');await w(500);
const sel=`[data-tsec$="|${tur}"]`;if(!await p.locator(sel).count()){await p.click('[data-tdiger]');await w()}
await p.click(sel);await w(2300);await G();await p.click('#view .k2b >> nth=0');await w();await p.click('.ksh .kp');await w(500);
console.log(tur,'closed',await p.locator('[data-ysec]').count(),'link',await p.locator('.ymore').textContent().catch(()=>'-'));
if(!await p.locator('.ymore').count()){await p.close();continue}
await p.click('.ymore');await w();const n=await p.locator('[data-ysec]').count();console.log(tur,'open',n);
if(tur==='sozel')await p.screenshot({path:'ymore.png',fullPage:true});
const bad=[];for(let j=3;j<n;j++){await p.click(`[data-ysec="${j}"]`);await w(150);await p.click('.gvf [data-ycal]');await w(400);
 const r=await p.evaluate(()=>({t:(document.querySelector('#view .calsr small')||{}).textContent||'',ov:document.documentElement.scrollWidth>innerWidth}));if(!r.t||r.ov)bad.push(j);
 await p.click('[data-geri="1"]');await w(300);if(!await p.locator(`[data-ysec="${j+1}"]`).count()&&j+1<n){await p.click('.ymore');await w(200)}}
console.log(tur,'bad',bad);
await p.click('[data-ymore="0"]').catch(()=>{});await w();console.log(tur,'hidden again',await p.locator('[data-ysec]').count());
await p.close()}
console.log('errs',errs);await b.close()})();
