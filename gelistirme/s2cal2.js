const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
const TUR=['sozel','kavram','kural','sorun','tutum','devinsel','bilissel','elestirel'];
for(const tur of TUR){
const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(tur+': '+e.message));const w=t=>p.waitForTimeout(t||300);
const G=async()=>{await p.evaluate(()=>{const b=document.createElement('button');b.dataset.tab='gunluk';document.body.appendChild(b);b.click();b.remove()});await w(400)};
await p.goto(F);await w(400);await p.evaluate(()=>{const K='ogrenme-gunlugu-s2';const S=JSON.parse(localStorage[K]);S.program=[['Matematik','Matematik','Türkçe','Türkçe','Fen Bilimleri','Fen Bilimleri','Sosyal Bilgiler'],['Türkçe','Türkçe','İngilizce','İngilizce','Din Kültürü ve Ahlak Bilgisi','Beden Eğitimi ve Spor','Beden Eğitimi ve Spor'],['Matematik','Matematik','Sosyal Bilgiler','Fen Bilimleri','Teknoloji ve Tasarım','Teknoloji ve Tasarım','Müzik'],['Türkçe','Fen Bilimleri','Matematik','İngilizce','Sosyal Bilgiler','Görsel Sanatlar','Seçmeli ders'],['Matematik','Türkçe','İngilizce','Din Kültürü ve Ahlak Bilgisi','Rehberlik','Seçmeli ders','Seçmeli ders'],[],[]];localStorage[K]=JSON.stringify(S)});await p.reload();await w(400);await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karbit="1"]');await w();
await p.fill('.ytx','Deneme bilgisi bir iki üç.');await p.click('.gvf [data-save]');await w(500);
const sel=`[data-tsec$="|${tur}"]`;if(!await p.locator(sel).count()){await p.click('[data-tdiger]');await w()}
await p.click(sel);await w(2300);await G();await p.click('#view .k2b >> nth=0');await w();await p.click('.ksh .kp');await w(500);
const n=await p.locator('[data-ysec]').count();const res=[];
for(let j=0;j<n;j++){await p.click(`[data-ysec="${j}"]`);await w(200);const nm=(await p.textContent(`[data-ysec="${j}"]`)).replace(/\s+/g,' ').trim().slice(0,40);
 await p.click('.gvf [data-ycal]');await w(500);
 const r=await p.evaluate(()=>({sec:document.querySelectorAll('#view .dkcal .kt section').length,v2:!!document.querySelector('#view .calv2'),pr:(document.querySelector('#view .calpr')||{}).textContent||'',ov:document.documentElement.scrollWidth>innerWidth,tak:document.querySelectorAll('#view .tak').length}));
 res.push(nm+' => '+JSON.stringify(r));
 if(j===0)await p.screenshot({path:`cal-t-${tur}.png`,fullPage:true});
 await p.click('[data-geri="1"]');await w(400)}
console.log('==',tur,n);console.log('  '+res.join('\n  '));await p.close()}
console.log('errs',errs);await b.close()})();
