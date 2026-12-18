const {chromium}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,vp] of [['tel',{width:390,height:844}],['pc',{width:1280,height:860}]]){
const c=await b.newContext({viewport:vp,deviceScaleFactor:1});const p=await c.newPage();p.on('pageerror',e=>errs.push(tag+': '+e.message));
const w=t=>p.waitForTimeout(t||300);const ovf=async n=>{if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))console.log(tag,'OVERFLOW',n)};
await p.goto(F);await w(400);if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');}if(0){await p.click('[data-pfsave]');await w()}
console.log(tag,'home',await p.textContent('.ubt'),'tasks',await p.locator('.bis').count(),'wk',await p.locator('.gwg').count(),'nav',await p.locator('#tabs button').count());
await ovf('home');await p.screenshot({path:`s2a-home-${tag}.png`,fullPage:true});
await p.click('.canta');await w();console.log(tag,'sheet items',await p.locator('.csheet .si').count());await p.screenshot({path:`s2a-canta-${tag}.png`});
for(const t of ['strateji','turler','rapor','ayarlar']){if(!(await p.isVisible('.csheet')))await p.click('.canta');await w(200);await p.click(`.csheet [data-tab="${t}"]`);await w();console.log(tag,t,'bar',(await p.textContent('.ustbar')).trim().slice(0,30),'h2',(await p.textContent('#view h2')).slice(0,25));await ovf(t);await p.click('.ubg');await w()}
await p.click('.canta');await w(200);await p.click('.csheet [data-wiz]');await w();console.log(tag,'kilavuz',await p.locator('.arak[data-klv]').count());await p.click('.ubg');await w();
await p.click('.gwg[data-gday$="-15"]');await w();console.log(tag,'past ince',await p.locator('.ince').count(),'bis',await p.locator('.bis').count());await p.screenshot({path:`s2a-gecmis-${tag}.png`,fullPage:true});
await p.click('.ince');await w();console.log(tag,'back today bis',await p.locator('.bis').count());
await p.click('.bis[data-tab="yeni"]');await w();console.log(tag,'yeni bar',await p.locator('.ustbar').count());if(await p.$('[data-reset]')){await p.click('[data-reset]');await w()}
await p.click('.yles .les >> nth=1');await p.click('.gvf .btn:not(.ghost)');await w();
await p.fill('.ytx','Elektrik akımı, devreden geçen elektrik yüküdür.\nTürkiye’nin başkenti Ankara’dır.');
await p.click('.gvf [data-save]');await w(500);
for(let i=0;i<2;i++){await p.click('.dkop >> nth=0');await w(2300)}
await p.click('[data-tfaz="bitti"]');await w(600);
await p.click('#view [data-tab="gunluk"]');await w(500);
console.log(tag,'after save banner',(await p.locator('.okbanner').allTextContents()).join('|').slice(0,80),'first task',(await p.textContent('.bis')).slice(0,60));
await p.screenshot({path:`s2a-sonra-${tag}.png`,fullPage:true});
await p.click('.bis[data-trdue]');await w(500);console.log(tag,'rev',await p.locator('.pkwrap').count(),'bar',await p.locator('.ustbar').count());
await c.close()}
console.log('errs',errs);await b.close()})();
