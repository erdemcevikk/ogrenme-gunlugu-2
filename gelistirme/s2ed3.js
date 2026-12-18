const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html',K='ogrenme-gunlugu-s2';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:860}]]){
const p=await b.newPage({viewport:vp,deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));const w=t=>p.waitForTimeout(t||300);
await p.goto(F);await w(400);await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karders="Fen Bilimleri"]');await p.click('[data-karbit="1"]');await w();
await p.click('.ydet >> nth=0 >> summary');await w(300);await p.fill('.ydet >> nth=0 >> input >> nth=0','Elektrik devreleri').catch(()=>{});
await p.click('.hedef > summary');await w(300);await p.fill('#hk0','Kitaba bakmadan');await p.fill('#hn0','iletken maddeleri');await p.fill('#hdv0','sayarım');await p.fill('#ho0','en az 4 tanesini');
await p.fill('.ytx','İletken, elektrik akımını iyi ileten maddedir.');await p.click('.gvf [data-save]');await w(500);
await p.evaluate(K=>{const S=JSON.parse(localStorage[K]);const c=S.entries[0].bilgiler[0];c.ad='İletken';c.tur='kavram';c.tek='ktablo';c.urun={a:'x',b:'y',c:'z'};c.bitti=true;S.entries[0].dersler[0].konu='Elektrik devreleri';S.entries[0].dersler[0].unite='3';S.tab='gunluk';S.part=0;localStorage[K]=JSON.stringify(S)},K);
await p.goto(F);await w(500);
await p.click('[data-kac] >> nth=0');await w(300);await p.click('.ksh [data-edit]');await w(500);
console.log(tag,JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('.erow')].map(r=>r.textContent.replace(/\s+/g,' ').trim()))),await p.evaluate(()=>document.documentElement.scrollHeight));
await p.screenshot({path:'ed3-'+tag+'.png',fullPage:false});
await p.close()}
console.log('errs',errs);await b.close()})();
