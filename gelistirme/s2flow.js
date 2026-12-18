const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(F);await p.waitForTimeout(400);
if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');}if(0){await p.click('[data-pfsave]');await p.waitForTimeout(300)}
await p.click('.bis[data-tab="yeni"]');await p.waitForTimeout(400);
console.log('after main button tab:',await p.evaluate(()=>(document.querySelector('#tabs [aria-current]')?.innerText.split('\n')[0])+' / '+(document.querySelector('.page-h,.bmer,h2')?.innerText||'').slice(0,50)),'| Bugün highlighted:',await p.evaluate(()=>!!document.querySelector('#tabs [data-tab="bugun"][aria-current]')));
await p.click('#tabs [data-tab="bugun"]');await p.waitForTimeout(300);
await p.click('.bis:nth-child(2)');await p.waitForTimeout(500);
console.log('pek card ->',await p.evaluate(()=>(document.querySelector('#tabs [aria-current]')?.innerText.split('\n')[0])+' / '+(document.querySelector('.page-h,.bmer,h2')?.innerText||'').slice(0,50)), await p.evaluate(()=>document.querySelector('h2')?.innerText));
await p.click('#tabs [data-more]');await p.waitForTimeout(300);
console.log('more menu:',await p.evaluate(()=>[...document.querySelectorAll('#more button')].map(x=>x.innerText.trim()).join(' | ')));
console.log('errs',errs);await b.close()})();
