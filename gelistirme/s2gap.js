const {chromium,devices}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();const w=t=>p.waitForTimeout(t||300);
await p.goto(F);await w(400);
if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');await w(500)}
await p.click('.his [data-tab="yeni"]');await w();await p.click('.yles .les >> nth=1');await p.click('.gvf .btn:not(.ghost)');await w();await p.fill('.ytx','Bir iki üç.\nDört.');await p.click('.gvf [data-save]');await w(600);
await p.mouse.wheel(0,3000);await w(300);
console.log(await p.evaluate(()=>{let e=document.querySelector('.gvf'),o=[];while(e&&e!==document.body){const cs=getComputedStyle(e),r=e.getBoundingClientRect();o.push(e.tagName+'.'+e.className+' pb='+cs.paddingBottom+' mb='+cs.marginBottom+' bottom='+Math.round(r.bottom));e=e.parentElement}return o.join('\n')+'\nvh '+innerHeight}));
await b.close()})();
