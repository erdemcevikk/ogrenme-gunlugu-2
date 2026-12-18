const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext();const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('https://erdemcevikk.github.io/ogrenme-gunlugu/');await p.waitForTimeout(2500);
await p.goto('https://erdemcevikk.github.io/ogrenme-gunlugu-2/');await p.waitForTimeout(3000);
console.log('title',await p.title());
console.log('keys',await p.evaluate(()=>Object.keys(localStorage)));
console.log('caches',await p.evaluate(async()=>await caches.keys()));
console.log('errs',errs);await b.close()})();
