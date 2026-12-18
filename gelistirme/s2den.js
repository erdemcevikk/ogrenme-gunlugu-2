const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:860}]]){
const p=await b.newPage({viewport:vp,deviceScaleFactor:1});p.on('pageerror',e=>errs.push(e.message));const w=t=>p.waitForTimeout(t||300);
const LS=async f=>p.evaluate(f=>{const S=JSON.parse(localStorage['ogrenme-gunlugu-s2']);return eval(f)},f);
const T=async()=>(await p.textContent('#view')).replace(/\s+/g,' ');
for(const yol of ['tut','sil']){
await p.goto(F);await p.evaluate(()=>localStorage.clear());await p.goto(F);await w(400);await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');console.log(tag,yol,'note',await p.textContent('.karnot'));if(yol==='sil')await p.screenshot({path:'den-'+tag+'-0.png'});await p.click('[data-karbit="1"]');await w();
await p.fill('.ytx','İletken, elektrik akımını iyi ileten maddedir.');await p.click('.gvf [data-save]');await w(500);
await p.click('.dkop >> nth=0');await w(400);await p.click('.gvf [data-dk="1"]');await w(600);
console.log(tag,'phase',(await T()).slice(0,80));
await p.click('.yop >> nth=0');await w(300);await p.click('.gvf [data-ycal]');await w(600);
for(const id of ['#f-tanim','#f-ornek1','#f-olmayan'])if(await p.locator(id).count())await p.fill(id,'deneme yazısı');
await w(300);await p.click('.calbit');await w(800);
console.log(tag,'done',(await T()).slice(0,420));
await p.screenshot({path:'den-'+tag+'-1.png',fullPage:true});
if(yol==='tut'){await p.click('[data-denprog]')}else{await p.click('[data-densil="1"]');await w(300);await p.screenshot({path:'den-'+tag+'-1b.png',fullPage:true});await p.click('[data-densil="2"]')}await w(600);console.log(tag,yol,'banner',await p.textContent('.dnbaner p'));
console.log(tag,yol,'entries',await LS('S.entries.length'),'works',await LS('S.ar.works.length'),'tab',await LS("S.tab+'/'+S.atab"));
await p.screenshot({path:'den-'+tag+'-2.png',fullPage:true});
await p.click('[data-progbos]');await w(300);console.log(tag,'prog after clear',await LS('S.program.flat().length'),'btn',await p.textContent('[data-progtamam]'));
const gi=await p.evaluate(()=>[...document.querySelectorAll('.add input')].find(x=>x.offsetParent).id.slice(2));await p.fill('#ek'+gi,'Matematik');await p.click(`[data-pek="${gi}"]`);await w(300);
await p.fill('#ek'+gi,'Türkçe');await p.click(`[data-pek="${gi}"]`);await w(300);
console.log(tag,'btn',await p.textContent('[data-progtamam]'));
await p.screenshot({path:'den-'+tag+'-3.png',fullPage:true});
await p.click('[data-progtamam]');await w(500);console.log(tag,'home',(await T()).slice(0,200));
await p.reload();await w(500);console.log(tag,'reload deneme',await LS('S.deneme'),'tab',await LS('S.tab'));
const ov=await p.evaluate(()=>document.documentElement.scrollWidth);console.log(tag,'sw',ov);
}
await p.close()}
console.log('errs',errs);await b.close()})();
