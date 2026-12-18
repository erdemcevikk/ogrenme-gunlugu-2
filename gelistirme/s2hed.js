const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html',K='ogrenme-gunlugu-s2';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp,tam] of [['tel',{width:390,height:844},1],['yarim',{width:390,height:844},0],['pc',{width:1280,height:860},1]]){
const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(e.message));const w=t=>p.waitForTimeout(t||300);
const LS=f=>p.evaluate(([f,K])=>{const S=JSON.parse(localStorage[K]);return eval(f)},[f,K]);
await p.goto(F);await w(400);await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karders="Fen Bilimleri"]');await p.click('[data-karbit="1"]');await w();
await p.click('.ydet >> nth=0 >> summary');await w(300);await p.click('.hedef > summary');await w(300);
await p.fill('#hk0','Kitaba bakmadan');await p.fill('#hn0','iletken maddeleri');if(tam){await p.fill('#hdv0','sayarım');await p.fill('#ho0','en az 4 tanesini')}
await p.click('.ydet >> nth=1 >> summary');await w(300);await p.click('[data-akekle="0:anlatim"]');await w(200);await p.click('[data-akekle="0:deney"]');await w(200);await p.fill('[data-akn="0:0"]','Elektrik devresi');await p.fill('#m0-0','İletken maddeler akımı geçirir.');await p.fill('.ytx','İletken, elektrik akımını iyi ileten maddedir.');await p.click('.gvf [data-save]');await w(500);
console.log(tag,'saved hedef',JSON.stringify(await LS('S.entries[0].dersler[0].hedef')));
await p.click('.gvf [data-tfaz="bitti"], .gvf .btn.ghost');await w(500);
const ig=p.locator('[data-ilkgec]');if(await ig.count())await ig.click();else await p.evaluate(()=>{const b=document.createElement('button');b.dataset.tab='gunluk';document.body.appendChild(b);b.click();b.remove()});await w(500);
await p.click('[data-kac] >> nth=0');await w(400);await p.click('.ksh [data-edit]');await w(600);
console.log(tag,'edit card',(await p.textContent('.ehed')).replace(/\s+/g,' ').slice(0,200),'open',await p.evaluate(()=>document.querySelector('.ehed').open));
console.log(tag,'akis',(await p.textContent('.eakl')).replace(/\s+/g,' ').slice(0,160));await p.fill('#ea1','Plastik akımı geçirmez.');await p.fill('#eh-d','sayarım');await p.fill('#eh-o','5 örnekten 4’ünde');await w(200);
console.log(tag,'prev',await p.textContent('.ehprev'));
await p.screenshot({path:'hed-'+tag+'.png',fullPage:true});
await p.click('[data-editend]');await w(500);console.log(tag,'after',JSON.stringify(await LS('S.entries[0].dersler[0].hedef')),JSON.stringify(await LS('S.entries[0].dersler[0].akis')));
await p.close()}
console.log('errs',errs);await b.close()})();
