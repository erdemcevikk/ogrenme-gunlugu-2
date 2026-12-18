const {chromium,devices}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();
for(const [tag,opt] of [['tel',{...devices['iPhone 13']}],['pc',{viewport:{width:1280,height:900}}]]){
const c=await b.newContext(opt);const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const w=t=>p.waitForTimeout(t||300);
await p.goto(F);await w(400);await p.evaluate(()=>{const K='ogrenme-gunlugu-s2';const S=JSON.parse(localStorage[K]);S.program=[['Matematik','Matematik','Türkçe','Türkçe','Fen Bilimleri','Fen Bilimleri','Sosyal Bilgiler'],['Türkçe','Türkçe','İngilizce','İngilizce','Din Kültürü ve Ahlak Bilgisi','Beden Eğitimi ve Spor','Beden Eğitimi ve Spor'],['Matematik','Matematik','Sosyal Bilgiler','Fen Bilimleri','Teknoloji ve Tasarım','Teknoloji ve Tasarım','Müzik'],['Türkçe','Fen Bilimleri','Matematik','İngilizce','Sosyal Bilgiler','Görsel Sanatlar','Seçmeli ders'],['Matematik','Türkçe','İngilizce','Din Kültürü ve Ahlak Bilgisi','Rehberlik','Seçmeli ders','Seçmeli ders'],[],[]];localStorage[K]=JSON.stringify(S)});await p.reload();await w(400);await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karbit="1"]');await w();
await p.fill('.ytx','Elektrik akımı devreden geçen yüklerin akışıdır.\nTürkiye’nin başkenti Ankara’dır');await p.click('.gvf [data-save]');await w(500);
await p.click('.dkop >> nth=0');await w(400);await p.click('.gvf [data-dk="1"]');await w(600);await p.click('.dkop >> nth=1');await w(400);await p.click('.gvf [data-dk="1"]');await w(900);
console.log(tag,'title',await p.textContent('#view h1, #view h2').catch(()=>'-'),'opts',await p.locator('.yop').count(),'disabled',await p.locator('.gvf .ydim').count(),'onc',(await p.textContent('.ykonc')).replace(/\s+/g,' '));
await p.evaluate(()=>scrollTo(0,0));await w(300);await p.screenshot({path:'yo-'+tag+'-0.png'});
await p.click('.yop >> nth=0');await w(700);
console.log(tag,'oku',(await p.textContent('.ykoku')).replace(/\s+/g,' '),'cal',await p.locator('.gvf [data-ycal]').count());
console.log(tag,'oku visible',await p.evaluate(()=>{const r=document.querySelector('.ykoku').getBoundingClientRect(),g=document.querySelector('.gvf').getBoundingClientRect();return r.bottom<=g.top+1}));
await p.screenshot({path:'yo-'+tag+'-1.png'});
await p.click('[data-ymore]');await w();const n=await p.locator('.yop').count();console.log(tag,'all',n);
for(let j=0;j<n;j++){await p.click(`.yop >> nth=${j}`);await w(120);}
console.log(tag,'last oku',(await p.textContent('.ykoku')).replace(/\s+/g,' ').slice(0,200));
await p.click('[data-ykart]').catch(()=>{});await w(500);console.log(tag,'card2 onc',(await p.textContent('.ykonc')).replace(/\s+/g,' '),'sel',await p.locator('.yop.on').count());
await p.click('.yop >> nth=0');await w(300);await p.click('.gvf [data-ycal]');await w(600);console.log(tag,'calis',await p.locator('.calsr').count());
const ov=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);console.log(tag,'overflow',ov,'errs',errs);
await c.close()}
await b.close()})();
