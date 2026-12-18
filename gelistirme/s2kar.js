const {chromium,devices}=require('playwright');
const F='file:///home/user/6-Surum-2/kaynak/index.html';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [tag,opt] of [['tel',{...devices['iPhone 13'],deviceScaleFactor:2}],['pc',{viewport:{width:1280,height:900},deviceScaleFactor:2}]]){
 const c=await b.newContext(opt);const p=await c.newPage();p.on('pageerror',e=>errs.push(tag+':'+e.message));
 await p.goto(F);await p.waitForTimeout(500);
 console.log(tag,'ustbar',await p.$eval('#ustbar',e=>e.innerHTML.length));
 await p.screenshot({path:`kar0-${tag}.png`,fullPage:true});
 await p.click('[data-kar="1"]');await p.waitForTimeout(200);
 await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kars="6"]');await p.waitForTimeout(150);
 console.log(tag,'ad kept',await p.inputValue('[data-pf="ad"]'));
 await p.click('[data-karhep]');await p.waitForTimeout(150);console.log(tag,'grades',await p.$$eval('[data-kars]',e=>e.length));
 await p.screenshot({path:`kar1-${tag}.png`,fullPage:true});
 await p.click('[data-kar="2"]');await p.waitForTimeout(200);
 const ch=await p.$$eval('[data-karders]',e=>e.map(x=>x.textContent));console.log(tag,'lessons',ch);
 if(ch[1])await p.click(`[data-karders="${ch[1]}"]`);await p.waitForTimeout(150);
 await p.screenshot({path:`kar2-${tag}.png`,fullPage:true});
 console.log(tag,'btn',await p.textContent('[data-karbit="1"]'));
 await p.click('[data-karbit="1"]');await p.waitForTimeout(300);
 console.log(tag,'tab/sinif/ders',await p.evaluate(()=>{const S=JSON.parse(localStorage.getItem('ogrenme-gunlugu-s2'));return [S.tab,S.profil.sinif,S.profil.ok,(S.draft.dersler[0]||{}).ders,S.part]}));
 console.log(tag,'overflow',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
 // gez path
 await p.evaluate(()=>{localStorage.clear()});await p.goto(F);await p.waitForTimeout(400);
 await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');await p.waitForTimeout(300);
 console.log(tag,'gez',await p.evaluate(()=>{const S=JSON.parse(localStorage.getItem('ogrenme-gunlugu-s2'));return [S.tab,S.profil.ok]}),'canta',!!await p.$('.canta'));
 await p.reload();await p.waitForTimeout(400);console.log(tag,'reload welcome?',!!await p.$('.kar'));
 await c.close()}
console.log('errs',errs);await b.close()})();
