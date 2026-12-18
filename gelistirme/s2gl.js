const {chromium,devices}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();
for(const [tag,opt] of [['tel',{...devices['iPhone 13'],deviceScaleFactor:1}],['pc',{viewport:{width:1280,height:900},deviceScaleFactor:1}]]){
 const c=await b.newContext(opt);const p=await c.newPage();await p.goto(F);await p.waitForTimeout(400);
 if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]')}
 await p.waitForTimeout(400);await p.screenshot({path:`gl-${tag}.png`,fullPage:true});
 const t=await p.evaluate(()=>{const v=document.querySelector('#view');return {h:document.documentElement.scrollHeight,words:v.innerText.split(/\s+/).length,btn:v.querySelectorAll('button,a,select,input').length,text:v.innerText.replace(/\n+/g,' | ').slice(0,2500)}});
 console.log(tag,t.h,t.words,t.btn);if(tag==='tel')console.log(t.text);
 await c.close()}
await b.close()})();
