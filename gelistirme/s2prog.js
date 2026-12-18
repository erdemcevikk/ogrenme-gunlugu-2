const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html',K='ogrenme-gunlugu-s2';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:860}]]){
const p=await b.newPage({viewport:vp,deviceScaleFactor:1});p.on('pageerror',e=>errs.push(e.message));const w=t=>p.waitForTimeout(t||300);
const LS=f=>p.evaluate(([f,K])=>{const S=JSON.parse(localStorage[K]);return eval(f)},[f,K]);
const T=async()=>(await p.textContent('#view')).replace(/\s+/g,' ');
for(const yol of ['gir','gec']){
await p.goto(F);await p.evaluate(()=>localStorage.clear());await p.goto(F);await w(400);
console.log(tag,yol,'prog0',await LS('S.program.flat().length'));
await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await w();
console.log(tag,'chips',await p.locator('[data-karders]').count(),'btn',await p.textContent('[data-karbit="1"]'),'note',await p.textContent('.karnot').catch(()=>'-'));
if(yol==='gir')await p.screenshot({path:'pg-'+tag+'-0.png'});
await p.click('[data-karders="Fen Bilimleri"]');await w(200);console.log(tag,'btn',await p.textContent('[data-karbit="1"]'));
await p.click('[data-karbit="1"]');await w();
await p.fill('.ytx','İletken, elektrik akımını iyi ileten maddedir.');await p.click('.gvf [data-save]');await w(500);
await p.click('.dkop >> nth=0');await w(400);await p.click('.gvf [data-dk="1"]');await w(600);
await p.click('.yop >> nth=0');await w(300);await p.click('.gvf [data-ycal]');await w(600);
for(const id of ['#f-tanim','#f-ornek1','#f-olmayan'])if(await p.locator(id).count())await p.fill(id,'deneme yazısı');
await w(300);await p.click('.calbit');await w(900);
console.log(tag,yol,'done',(await T()).slice(0,330));
if(yol==='gir'){await p.screenshot({path:'pg-'+tag+'-1.png',fullPage:true});
await p.click('[data-denprog]');await w(600);console.log(tag,'page',await LS("S.tab+'/'+S.atab"),'banner',await p.textContent('.dnbaner'),'btn',await p.textContent('[data-progtamam]'));
await p.screenshot({path:'pg-'+tag+'-2.png',fullPage:true});
const gi=await p.evaluate(()=>[...document.querySelectorAll('.add input')].find(x=>x.offsetParent).id.slice(2));await p.fill('#ek'+gi,'Matematik');await p.click(`[data-pek="${gi}"]`);await w(300);
await p.click('[data-progtamam]');await w(500)}
else{await p.click('[data-ilkgec]');await w(500)}
console.log(tag,yol,'entries',await LS('S.entries.length'),'tab',await LS('S.tab'),'deneme',await LS('S.deneme'),'home',(await T()).slice(0,140));
}
// migration
await p.goto(F);await p.evaluate(K=>{const S=JSON.parse(localStorage[K]);S.program=[['Matematik','Matematik','Türkçe','Türkçe','Fen Bilimleri','Fen Bilimleri','Sosyal Bilgiler'],['Türkçe','Türkçe','İngilizce','İngilizce','Din Kültürü ve Ahlak Bilgisi','Beden Eğitimi ve Spor','Beden Eğitimi ve Spor'],['Matematik','Matematik','Sosyal Bilgiler','Fen Bilimleri','Teknoloji ve Tasarım','Teknoloji ve Tasarım','Müzik'],['Türkçe','Fen Bilimleri','Matematik','İngilizce','Sosyal Bilgiler','Görsel Sanatlar','Seçmeli ders'],['Matematik','Türkçe','İngilizce','Din Kültürü ve Ahlak Bilgisi','Rehberlik','Seçmeli ders','Seçmeli ders'],[],[]];delete S.progYok;localStorage[K]=JSON.stringify(S)},K);
await p.goto(F);await w(400);console.log(tag,'migrated',await LS('S.program.flat().length'));
await p.evaluate(K=>{const S=JSON.parse(localStorage[K]);S.program=[['Matematik'],[],[],[],[],[],[]];delete S.progYok;localStorage[K]=JSON.stringify(S)},K);
await p.goto(F);await w(400);console.log(tag,'own kept',await LS('S.program.flat().length'));
await p.close()}
console.log('errs',errs);await b.close()})();
