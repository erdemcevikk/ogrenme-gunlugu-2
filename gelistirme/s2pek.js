const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:860}]]){
const c=await b.newContext({viewport:vp});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(F);await p.waitForTimeout(400);if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');await p.evaluate(()=>{const b=document.createElement('button');b.dataset.ornekle='';document.body.appendChild(b);b.click();b.remove()});await p.waitForTimeout(300);}if(0){await p.click('[data-pfsave]');await p.waitForTimeout(300)}
await p.click('#view [data-trdue] >> nth=0');await p.waitForTimeout(500);
await p.screenshot({path:`s2p-on-${tag}.png`});
if(tag==='tel')console.log(await p.evaluate(()=>document.querySelector('main').innerText.slice(0,500)));
console.log(tag,'ustik visible',await p.evaluate(()=>{const u=document.getElementById('ustik');return !!u&&u.offsetParent!==null&&getComputedStyle(u).display!=='none'}));
await p.fill('textarea[data-py="hat"]','Devreden geçen elektrik.').catch(e=>console.log('nofill'));
await p.click('[data-padim="1"]');await p.waitForTimeout(400);
await p.screenshot({path:`s2p-arka-${tag}.png`,fullPage:true});
if(tag==='tel')console.log('---ARKA---\n'+await p.evaluate(()=>document.querySelector('main').innerText.slice(0,900)));
console.log(tag,'overflow',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
await p.click('[data-pk="iyi"]');await p.waitForTimeout(500);
if(tag==='tel')console.log('---SONRA---\n'+await p.evaluate(()=>document.querySelector('main').innerText.slice(0,160)));
await c.close()}
console.log('errs',errs);await b.close()})();
