const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(F);await p.waitForTimeout(400);if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');}if(0){await p.click('[data-pfsave]');await p.waitForTimeout(300)}
await p.click('.bis[data-tab="yeni"]');await p.waitForTimeout(300);if(await p.$('[data-reset]')){await p.click('[data-reset]');await p.waitForTimeout(300)}
await p.click('.yles .les >> nth=1');await p.click('.gvf .btn:not(.ghost)');await p.waitForTimeout(300);
await p.fill('.ytx','İletken maddeler elektriği iletir; bakır ve demir iletkendir.\nTürkiye’nin başkenti Ankara’dır.');
await p.click('.gvf .btn:not(.ghost)');await p.waitForTimeout(500);
await p.screenshot({path:'s2t-now.png',fullPage:true});
console.log(await p.evaluate(()=>document.querySelector('main').innerText.slice(0,1200)));
console.log('errs',errs);await b.close()})();
