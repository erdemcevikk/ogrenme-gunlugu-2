const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();
await p.goto('file:///home/user/6-Surum-2/kaynak/index.html');await p.waitForTimeout(400);if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');}if(0){await p.click('[data-pfsave]');await p.waitForTimeout(300)}
console.log(await p.evaluate(()=>{const s=document.querySelector('.side');const r=s.getBoundingClientRect();return JSON.stringify({side:[r.top,r.height,getComputedStyle(s).position],kids:[...s.children].map(k=>[k.tagName+'#'+k.id+'.'+k.className,Math.round(k.getBoundingClientRect().height),getComputedStyle(k).display,getComputedStyle(k).position])})}));
console.log(await p.evaluate(()=>{const m=document.querySelector('main')||document.querySelector('.main');const r=m?m.getBoundingClientRect():null;return m?m.tagName+'.'+m.className+' top '+r.top+' pad '+getComputedStyle(m).paddingTop:'none'}));
await b.close()})();
