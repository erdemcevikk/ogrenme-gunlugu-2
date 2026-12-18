const {chromium,devices}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();
for(const [tag,opt] of [['tel',{...devices['iPhone 13']}]]){
const c=await b.newContext(opt);const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const w=t=>p.waitForTimeout(t||300);
await p.goto(F);await w(400);await p.evaluate(()=>{const K='ogrenme-gunlugu-s2';const S=JSON.parse(localStorage[K]);S.program=[['Matematik','Matematik','Türkçe','Türkçe','Fen Bilimleri','Fen Bilimleri','Sosyal Bilgiler'],['Türkçe','Türkçe','İngilizce','İngilizce','Din Kültürü ve Ahlak Bilgisi','Beden Eğitimi ve Spor','Beden Eğitimi ve Spor'],['Matematik','Matematik','Sosyal Bilgiler','Fen Bilimleri','Teknoloji ve Tasarım','Teknoloji ve Tasarım','Müzik'],['Türkçe','Fen Bilimleri','Matematik','İngilizce','Sosyal Bilgiler','Görsel Sanatlar','Seçmeli ders'],['Matematik','Türkçe','İngilizce','Din Kültürü ve Ahlak Bilgisi','Rehberlik','Seçmeli ders','Seçmeli ders'],[],[]];localStorage[K]=JSON.stringify(S)});await p.reload();await w(400);
if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');await w(500)}
await p.click('.his [data-tab="yeni"]');await w();if(await p.$('[data-reset]')){await p.click('[data-reset]');await w()}
await p.click('.yles .les >> nth=1');await p.click('.gvf .btn:not(.ghost)');await w();await p.fill('.ytx','Elektrik akımı devreden geçen yüklerin akışıdır.\nİletken elektriği iyi ileten maddedir\nSeri bağlı ampuller aynı kol üzerindedir.');await p.click('.gvf [data-save]');await w(600);

const shot=async n=>{await p.screenshot({path:'ad-'+n+'.png',fullPage:true})};
await p.click('.dkop2 >> nth=2');await w(400);
for(let k=0;k<6;k++){if(await p.$('.yop'))break;const n=await p.$('.gvf [data-dk="1"]');if(n){await n.click();await w(400)}}
const yops=await p.$$eval('.yop',bs=>bs.map(b=>b.innerText.split('\n')[0]));console.log('yops',yops);
let idx=-1;for(let k=0;k<yops.length;k++)if(/[Aa]dım/.test(yops[k]))idx=k;
if(idx<0){const m=await p.$('[data-ymore],.ymore');if(m){await m.click();await w(300)}const y2=await p.$$eval('.yop',bs=>bs.map(b=>b.innerText.split('\n')[0]));console.log('yops2',y2);for(let k=0;k<y2.length;k++)if(/[Aa]dım/.test(y2[k]))idx=k}
await p.click('.yop >> nth='+idx);await p.click('.gvf [data-ycal]');await w(500);
await p.click('.adqb >> nth=1');await w(300);
const r=await p.$$eval('.arow',rs=>rs.slice(0,3).map(r=>{const b=r.querySelector('.adqb').getBoundingClientRect();return [Math.round(b.width),Math.round(b.height),Math.round(r.getBoundingClientRect().right),window.innerWidth,r.querySelector('.adqb').innerText]}));console.log(r);
const a=await p.$('.adl');await a.scrollIntoViewIfNeeded();await w(200);const bx=await a.boundingBox();await p.screenshot({path:'/home/user/6-Surum-2/43-karar-dugmesi.png',clip:{x:0,y:Math.max(0,bx.y-90),width:390,height:Math.min(560,bx.height+130)}});
console.log('errs',errs);await c.close()}
await b.close()})();
