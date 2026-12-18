const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:900}]]){
const p=await b.newPage({viewport:vp,deviceScaleFactor:tag==='tel'?2:1});p.on('pageerror',e=>errs.push(e.message));const w=t=>p.waitForTimeout(t||300);
await p.goto(F);await w(400);await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');await w();
const st=()=>p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('ogrenme-gunlugu-s2'));return {e:s.entries.length,eo:s.entries.filter(x=>x.ornek).length,w:s.ar.works.length,draftD:s.draft.dersler.length}});
console.log(tag,'fresh',JSON.stringify(await st()),'gorn',await p.locator('.gorn').count());
await p.click('[data-gg=""]');await w();console.log(tag,'past cards',await p.locator('#view .k2').count());
await p.click('.cant, [data-more], button:has-text("Çantam")');await w();await p.click('.more [data-tab="ayarlar"], [data-tab="ayarlar"]:visible');await w();
await p.click('[data-atab="yedek"]');await w();
const card=p.locator('.card:has(h2:text("Örnek kayıtlar"))');console.log(tag,'card',(await card.textContent()).replace(/\s+/g,' ').slice(0,200));
if(tag==='tel')await card.screenshot({path:'orn-yok.png'});
await p.click('[data-ornekle]');await w();console.log(tag,'added',JSON.stringify(await st()),(await p.textContent('.okmsg')).slice(0,90));
if(tag==='tel')await card.screenshot({path:'orn-var.png'});
await p.click('[data-ornsil]');await w();await p.click('[data-ornsil]');await w();console.log(tag,'removed',JSON.stringify(await st()));
// existing user migration
await p.click('[data-ornekle]');await w();
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('ogrenme-gunlugu-s2'));s.entries.push({id:'me1',tarih:'2026-12-16',per:s.entries[0].per,dersler:[{ders:'Türkçe',konu:''}],bilgiler:[{ders:'Türkçe',text:'Benim kartım',ad:'Benim'}],tekrar:[]});delete s.ornYok;localStorage.setItem('ogrenme-gunlugu-s2',JSON.stringify(s))});
console.log(tag,'before reload',JSON.stringify(await st()));await p.reload();await w(500);console.log(tag,'after reload',JSON.stringify(await st()));
await p.close()}
console.log('errs',errs);await b.close()})();
