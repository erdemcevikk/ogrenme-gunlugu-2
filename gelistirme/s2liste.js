const {chromium,devices}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();
for(const [tag,opt] of [['tel',{...devices['iPhone 13']}],['pc',{viewport:{width:1280,height:850}}]]){
const c=await b.newContext(opt),p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));const w=t=>p.waitForTimeout(t||300);
await p.goto(F);await w(400);await p.click('[data-kar="1"]');await w();await p.click('[data-kar="2"]');await w();
await p.click('[data-karders="Fen Bilimleri"]');await w();await p.click('[data-karbit="1"]');await w(500);
const items=()=>p.$$eval('.ymt',T=>T.map(t=>t.value));
const st=async l=>console.log(tag,l,JSON.stringify(await items()),'|',await p.textContent('#ysayn'),'| odak',await p.evaluate(()=>document.activeElement.dataset.ym));
await p.fill('.ykonu input','Dolaşım sistemi');
await p.click('.ymt');await p.keyboard.type('Küçük kan dolaşımı kalp ile akciğer arasındadır.');await p.keyboard.press('Enter');await p.keyboard.type('Büyük kan dolaşımı kalp ile vücut arasındadır. Not: toplardamarlar kirli kanı taşır.');await st('iki madde');
await p.keyboard.press('Enter');await p.keyboard.press('Enter');await st('boş Enter');
await p.keyboard.press('Backspace');await st('boşta geri sil');
await p.click('.ymt >> nth=0');await p.keyboard.press('End');await p.keyboard.press('Enter');await p.keyboard.type('Arada yeni');await st('arada ekle');
await p.click('.ymt >> nth=1');await p.keyboard.press('Control+A');await p.keyboard.press('Delete');await p.keyboard.press('Backspace');await st('arada sil');
await p.click('.ymt >> nth=-1');await p.keyboard.insertText('Kalp dört odalıdır\nKan damarları üç çeşittir');await st('çok satır yapıştır');
const uzun='Küçük kan dolaşımı kalp ile akciğer arasında gerçekleşir akciğerde kan temizlenir büyük kan dolaşımı kalp ile tüm vücut arasında gerçekleşir toplardamarlar kirli kanı kalbe getirir';
await p.click('.ymt >> nth=-1');await p.keyboard.insertText(uzun);
console.log(tag,'ipucu görünen:',await p.$$eval('.yipu',D=>D.filter(d=>!d.hidden).length),'iç kaydırma:',await p.$$eval('.ymt',T=>T.filter(t=>t.scrollHeight>t.clientHeight+4).length));
await p.click('[data-ymyeni]');await w();console.log(tag,'yeni madde odak:',await p.evaluate(()=>document.activeElement.closest('.ymi')?.classList.contains('gh')));
await p.screenshot({path:`liste-${tag}.png`,fullPage:true});
await p.click('.gvf [data-save]');await w(500);console.log(tag,'kaydet sonrası:',(await p.textContent('#view')).replace(/\s+/g,' ').slice(0,80));
const kay=await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('ogrenme-gunlugu-s2'));const g=Object.values(s.days||s.gunler||{});return JSON.stringify(s).match(/"konu":"[^"]*"/)?.[0]});console.log(tag,'konu kaydı:',kay);
console.log(tag,'errs',errs);await c.close()}
await b.close()})();
