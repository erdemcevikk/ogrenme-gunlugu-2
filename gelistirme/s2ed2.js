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
const vb=await p.evaluate(()=>({h:document.documentElement.scrollHeight,rows:[...document.querySelectorAll('.erow')].map(r=>r.textContent.replace(/\s+/g,' ').trim()),oz:document.querySelector('.edoz2')?.textContent,bar:[...document.querySelectorAll('.gvf button')].map(x=>x.textContent)}));console.log(tag,JSON.stringify(vb));
await p.screenshot({path:'ed2-'+tag+'-ana.png',fullPage:true});
await p.fill('#eb-ad','İletken madde');await p.click('[data-edders]');await w(400);
await p.screenshot({path:'ed2-'+tag+'-ders.png',fullPage:true});
console.log(tag,'ders',(await p.textContent('.gvh')).replace(/\s+/g,' '));
await p.fill('#ea1','Plastik akımı geçirmez.');await p.fill('#eh-d','sayarım');await p.fill('#eh-o','5 örnekten 4’ünde');await w(200);console.log(tag,'prev',await p.textContent('.ehprev'));
await p.click('.gvf [data-edok]');await w(300);console.log(tag,'back',await p.locator('[data-edders]').count(), await p.inputValue('#eb-ad'));
// vazgec in ders
await p.click('[data-edders]');await w(300);await p.fill('#ee-konu','YANLIS');await p.click('[data-edx]');await w(300);console.log(tag,'konu after edx',await LS('S.entries[0].dersler[0].konu'));
// delete confirm
await p.click('[data-editdel]');await w(200);console.log(tag,'delq',await p.locator('.edelq').count());await p.click('[data-editdelx]');await w(200);console.log(tag,'delq gone',await p.locator('.edelq').count());
// change type -> toast
await p.click('[data-edgit="tur"]');await w(300);console.log(tag,'toast',await p.locator('.toast').textContent().catch(()=>'NONE'));await p.screenshot({path:'ed2-'+tag+'-toast.png'});await p.click('[data-edback]');await w(300);await p.click('.gvf [data-editend]');await w(300);
console.log(tag,'after',JSON.stringify(await LS('S.entries[0].dersler[0].hedef')),JSON.stringify(await LS('S.entries[0].dersler[0].akis')),await LS('S.entries[0].bilgiler[0].ad'));
// back to edit and test Kart link
await p.goto(F);await w(400);await p.evaluate(()=>{const b=document.createElement('button');b.dataset.tab='gunluk';document.body.appendChild(b);b.click();b.remove()});await w(300);
await p.click('[data-kac] >> nth=0');await w(300);await p.click('.ksh [data-edit]');await w(400);await p.click('.ebk');await w(400);console.log(tag,'sheet after Kart',await p.locator('.ksh').count());
await p.close()}
console.log('errs',errs);await b.close()})();
