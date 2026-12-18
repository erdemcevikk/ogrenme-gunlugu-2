const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
const F='file:///home/user/6-Surum-2/kaynak/index.html',K='ogrenme-gunlugu-s2';
await p.goto(F);await p.waitForTimeout(300);
await p.evaluate(K=>{localStorage[K]=JSON.stringify({profil:{ok:1,ad:'A'},tab:'gunluk',program:[[],[],[],[],[],[],[]],entries:[{id:'e1',tarih:'2026-12-18',dersler:[{ders:'Fen Bilimleri'}],bilgiler:[{ders:'Fen Bilimleri',ad:'x',text:'y'}]}],edit:{eid:'e1',bi:0}})},K);
await p.goto(F);await p.waitForTimeout(500);
console.log(await p.evaluate(()=>{const e=document.querySelector('.ebkw');if(!e)return 'none';const r=[];let n=e;for(let i=0;i<4&&n;i++){const c=getComputedStyle(n);r.push(n.tagName+'.'+n.className+' d='+c.display+' ai='+c.alignItems+' jc='+c.justifyContent+' ta='+c.textAlign+' w='+n.getBoundingClientRect().width);n=n.parentElement}const bt=getComputedStyle(e.firstChild);r.push('btn d='+bt.display+' w='+e.firstChild.getBoundingClientRect().width+' m='+bt.margin);return r.join('\n')}));
await b.close()})();
