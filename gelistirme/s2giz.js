const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));const w=t=>p.waitForTimeout(t||400);
await p.goto(F);await w();await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');await w();
await p.evaluate(()=>{const b=document.createElement('button');b.dataset.tab='ayarlar';document.body.appendChild(b);b.click();b.remove()});await w();
const t=await p.locator('button:has-text("Uygulama hakkında"), [data-atab="hakkinda"]').first();console.log('tab',await t.count());if(await t.count())await t.click();await w();
const x=p.locator('text=GitHub Pages üzerinden');console.log('ayarlar not',await x.count());if(await x.count()){await x.first().scrollIntoViewIfNeeded();await p.screenshot({path:'/home/user/6-Surum-2/41-gizlilik-notu.png'})}
console.log('errs',errs);await b.close()})();
