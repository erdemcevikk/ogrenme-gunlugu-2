const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:860}]]){
const c=await b.newContext({viewport:vp,deviceScaleFactor:1});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
const w=t=>p.waitForTimeout(t||300);
await p.goto(F);await w(400);if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');}if(0){await p.click('[data-pfsave]');await w()}
for(const t of ['strateji','turler','rapor','ayarlar']){await p.evaluate(t=>{const x=[...document.querySelectorAll(`[data-tab="${t}"]`)];x[0].click()},t);await w(500);
 await p.screenshot({path:`s2z-${t}-${tag}.png`});
 const ov=await p.evaluate(()=>{const u=document.getElementById('ustik');if(!u||getComputedStyle(u).display==='none')return 'none';const r=u.getBoundingClientRect();const hit=[...document.querySelectorAll('main h2,main h1,main button,main .chip,main input,main select')].filter(e=>{const q=e.getBoundingClientRect();return q.width&&q.right>r.left&&q.left<r.right&&q.bottom>r.top&&q.top<r.bottom}).map(e=>e.tagName+':'+e.innerText.slice(0,20));return hit.join(' | ')});
 console.log(tag,t,'overlap:',ov,'hscroll',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))}
await (async()=>{await p.click('.canta');await p.click('.csheet [data-wiz]')})();await w(600);await p.screenshot({path:`s2z-kilavuz-${tag}.png`});
await c.close()}
console.log('errs',errs);await b.close()})();
