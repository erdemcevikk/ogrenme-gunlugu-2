const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const w=t=>p.waitForTimeout(t||300);
await p.goto('file:///home/user/6-Surum-2/kaynak/index.html');await w(400);
if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');await w(500)}
await p.click('.his [data-tab="yeni"]');await w();await p.click('.yles .les >> nth=1');await p.click('.gvf .btn:not(.ghost)');await w();await p.fill('.ytx','Bir.');await p.click('.gvf [data-save]');await w(600);
const r=await p.evaluate(()=>[...document.querySelectorAll('[data-tsec]')].map(b=>{const s=b.querySelector('svg');const ic=s?s.parentElement:null;return {k:b.dataset.tsec.split('|').pop(),svg:s?s.outerHTML:'',bg:ic?getComputedStyle(ic).backgroundColor:''}}));
fs.writeFileSync('tsvg.json',JSON.stringify(r));console.log(r.map(x=>x.k+' '+x.bg+' '+x.svg.length).join('\n'));await b.close()})();
