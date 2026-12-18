const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:860}]]){
const p=await b.newPage({viewport:vp,deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));const w=t=>p.waitForTimeout(t||350);
await p.goto(F);await w(400);await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');await w();
await p.evaluate(()=>{const b=document.createElement('button');b.dataset.tab='kilavuz';document.body.appendChild(b);b.click();b.remove()});await w(500);
const kl=await p.locator('[data-klv="hikaye"], [data-klvac="hikaye"], button:has-text("Bu uygulama nedir")').first();console.log(tag,'konu bulundu',await kl.count());await kl.click();await w(600);
console.log(tag,(await p.textContent('#view')).replace(/\s+/g,' ').slice(0,300));
console.log(tag,'h3',JSON.stringify(await p.locator('#view h3').allTextContents()));
await p.screenshot({path:'hik-'+tag+'.png',fullPage:true});await p.close()}
console.log('errs',errs);await b.close()})();
