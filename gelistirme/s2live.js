const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,opt] of [['tel',{...devices['Pixel 7']}],['pc',{viewport:{width:1280,height:860}}]]){
const c=await b.newContext(opt);const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
for(let i=0;i<12;i++){await p.goto('https://erdemcevikk.github.io/ogrenme-gunlugu-2/?t='+Date.now());await p.waitForTimeout(1500);if(await p.evaluate(()=>window.SURUM)==='v5')break;await p.waitForTimeout(15000)}
console.log(tag,'surum',await p.evaluate(()=>window.SURUM));
if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');}if(0){await p.click('[data-pfsave]');await p.waitForTimeout(400)}
console.log(tag,'icons:',await p.evaluate(()=>[...document.querySelectorAll('#ustik .ustb small')].map(x=>x.innerText).join(',')));
await p.screenshot({path:`s2-live-${tag}.png`});
const y=await p.$('#ustik [data-yukac],#ustik [data-yukle]');if(y){await y.click();await p.waitForTimeout(500);await p.screenshot({path:`s2-live-${tag}-yukle.png`});console.log(tag,'panel:',!!(await p.$('.yukpan')));console.log(tag,'at point:',await p.evaluate(()=>{const e=document.elementFromPoint(8,400);return e.tagName+'.'+e.className+' | ov rect '+JSON.stringify(document.querySelector('.yukov').getBoundingClientRect())}));await p.screenshot({path:`s2-live-${tag}-yukle.png`});await p.mouse.click(8,400);await p.waitForTimeout(400);console.log(tag,'closed by backdrop:',!(await p.$('.yukpan')))}
await c.close()}
console.log('errs',errs);await b.close()})();
