// Captures phone screenshots for the in-app guide. Output: klv/<topic>-<i>.png + klv/klv.json
const {chromium}=require('playwright');const fs=require('fs');
const OUT=__dirname+'/klv2';fs.mkdirSync(OUT,{recursive:true});
const W=390,H=780;
const w=(p,t)=>p.waitForTimeout(t||300);
const nav=async(p,t)=>{if(t==='gunluk'||t==='bugun'){const g=await p.$('.ubg');if(g){await g.click();await w(p)}return}await p.click('.canta');await w(p,200);await p.click(`.csheet [data-tab="${t}"]`);await w(p)};
const L=(p,sel)=>typeof sel==='function'?sel(p):p.locator(sel).filter({visible:true}).first();
// setup helpers
const yazHazir=async p=>{await p.click('.his [data-tab="yeni"]');await w(p);if(await p.$('[data-reset]')){await p.click('[data-reset]');await w(p)}
 await p.click('.yles .les >> nth=1');await w(p);await p.click('.gvf .btn:not(.ghost)');await w(p);
 await p.fill('.ytx','Devre elemanları: pil, ampul, anahtar ve kablo.\nİletken: elektriği ileten madde. Örneğin bakır.');await w(p)};
const turHazir=async p=>{await yazHazir(p);await p.click('.gvf [data-save]');await w(p,500)};
const sub=async(p,v)=>{await nav(p,'strateji');await p.click(`.arak[data-stab="${v}"]`);await w(p)};
const T=[
 {id:'bugun',grup:'her',ad:'Öğrenme günlüğüm',alt:'Uygulamayı açınca seni karşılayan tek ekran',basit:1,git:['gunluk','Günlüğüme git'],
  hazir:async p=>{},
  k:[{c:'Uygulama tek ekranla açılır: Öğrenme günlüğüm. “Sıradaki işin” kartının üstündeki üç simge günün yolunu gösterir: Yaz, Türünü seç, Pekiştir.',t:'.hy2',a:0},
     {c:'“Sıradaki işin” kartı o an ne yapacağını söyler. Okuldan dönünce “Yazmaya başla”ya dokun.',t:'#view .his [data-tab="yeni"]',a:0},
     {c:'Zamanı gelen kartların varsa buradan pekiştirirsin.',t:'#view [data-trdue] >> nth=0',a:0},
     {c:'Aşağıda bugün yazdığın kartlar ve haftan durur. Bir güne dokununca Geçmiş günlerim açılır.',t:'.hwk button.on',a:async p=>{await p.evaluate(()=>window.scrollTo(0,0));await p.click('.canta');await w(p)}},
     {c:'Diğer bölümler sağ üstteki Çantam’da: araçlar, türler, raporlar, ayarlar, kılavuz.',t:'.csheet [data-tab="strateji"]',a:0}]},
 {id:'yaz',grup:'her',ad:'Öğrendiklerini yaz',alt:'Bugün ne öğrendim? · 3–5 dakika',basit:1,git:['yeni','Yazmaya başla'],
  hazir:async p=>{await p.click('.his [data-tab="yeni"]');await w(p);if(await p.$('[data-reset]')){await p.click('[data-reset]');await w(p)}},
  k:[{c:'Bugün işlediğin dersleri seç. İstediğin kadar ders seçebilirsin.',t:'.yles .les >> nth=1',a:async(p,l)=>{await l.click();await w(p)}},
     {c:'Seçtiğin derslerle “Yazmaya başla”ya dokun.',t:'.gvf .btn:not(.ghost)',a:async(p,l)=>{await l.click();await w(p)}},
     {c:'Öğrendiğin her bilgiyi bir maddeye kendi cümlenle yaz. Enter’a basınca yeni madde açılır; her madde bir bilgi kartı olur.',t:'.ylist',a:async p=>{await p.fill('.ytx','Devre elemanları: pil, ampul, anahtar ve kablo.\nİletken: elektriği ileten madde. Örneğin bakır.');await w(p)}},
     {c:'Bitince “Kaydet, türünü seç”e dokun.',t:'.gvf [data-save]',a:0}]},
 {id:'tur',grup:'her',ad:'Türünü seç',alt:'Her kart hangi tür bilgi?',basit:1,git:['turler','Türleri öğren'],
  hazir:turHazir,
  k:[{c:'Kartların tek tek gelir. Sarı kutudaki bilgiyi oku.',t:'.dksq .dkbilgi',a:0},
     {c:'“Bu bilgiyi öğrenmek için …” cümlesini sana uyan şıkla tamamla.',t:'.dkop[data-tsec$="|sozel"]',a:async(p,l)=>{await l.click();await w(p,700)}},
     {c:'“Okuyunca” kutusunda üç parça tek cümle olur. Uyuyorsa “Sonraki”ye dokun.',t:'.dkoku',a:0},
     {c:'Emin değilsen “Emin değilim” de; diğer türler “Başka bir tür seç”te.',t:'.dkop[data-tsec$="|?"]',a:0}]},
 {id:'calis',grup:'her',ad:'Kartla çalış',alt:'İsteğe bağlı: bir tekniği uygula',basit:0,
  hazir:async p=>{await turHazir(p);for(let i=0;i<2;i++){await p.click('.dkop >> nth=0');await w(p,400);await p.click('.gvf [data-dk="1"]');await w(p,700)}},
  k:[{c:'Üstteki yeşil kutuda tür seçiminden gelen cümlen var. “Bunu en iyi …” cümlesini bir şıkla tamamla; “Önerilen” sana yol gösterir.',t:'[data-ysec="0"]',a:async(p,l)=>{await l.click();await w(p,700)}},
     {c:'“Okuyunca” kutusu tekniğin sana ne yaptıracağını söyler. Uyuyorsa “Bununla çalış”a dokun.',t:'.gvf [data-ycal]',a:async(p,l)=>{await l.click();await w(p,400)}},
     {c:'Alanları sırayla doldur. Şu an yazdığın alan mavi çerçeveli; üstte kaç alanın dolduğu görünür.',t:'.calpr',a:async p=>{const f=await p.$$('#view .kt section textarea:visible, #view .kt section input[type=text]:visible');if(f[0])await f[0].fill('İletken elektriği iletir.');await w(p)}},
     {c:'Bir alanda takılırsan yanındaki “Takıldım”a dokun; o alan için ipuçları açılır.',t:'#view .kt section.on .tak',a:async(p,l)=>{await l.click();await w(p);const c=await p.$('#view .chip[data-yrd="ornek"]');if(c){await c.click();await w(p)}}},
     {c:'Dolan alan yeşil ✓ alır. Hepsi dolunca “Kartı tamamla” yeşile döner.',t:'.gvf [data-bitir]',a:async p=>{const t=await p.$('#view .kt section.on .tak');if(t){await t.click();await w(p)}const f=await p.$$('#view .kt section textarea:visible, #view .kt section input[type=text]:visible');const v=['İletken elektriği iletir.','Bakır kablo','Plastik kılıf'];for(let i=0;i<Math.min(f.length,3);i++)await f[i].fill(v[i]);await w(p)}},
     {c:'“Kartı tamamla” ile bitir. Yarıda bırakmak istersen “Şimdilik bırak”; yazdıkların kaybolmaz.',t:'.gvf [data-bitir]',a:async(p,l)=>{await l.click();await w(p,1500);const t=await p.$('[data-tfaz="bitti"]:visible');if(t){await t.click();await w(p,600)}}},
     {c:'Bitti ekranı bugün neler yaptığını özetler. İstersen başka bir ders de yaz.',t:'#view .chip[data-yenders] >> nth=0',a:0}]},
 {id:'gunluk',grup:'gun',ad:'Geçmiş günlerim',alt:'Eski kartlarını bul, aç ve düzenle',basit:1,git:['gunluk','Günlüğüme git'],
  hazir:async p=>{},
  k:[{c:'Öğrenme günlüğüm’de “Geçmiş günlerim”e ya da haftadan bir güne dokun.',t:'#view [data-gg=""]',a:async(p,l)=>{await l.click();await w(p)}},
     {c:'Hafta şeridinden bir güne dokun. Yeşil noktalı günler tamam, turuncu noktalılarda türü eksik kart var.',t:'[data-gday$="-16"]',a:async(p,l)=>{await l.click();await w(p)}},
     {c:'Bir derse dokunarak yalnızca o dersin kartlarını görebilirsin.',t:'.gdch[data-gders]:not([data-gders=""])',a:0},
     {c:'Bir karta dokun; kartın tamamı, yolu ve yapabileceklerin açılır.',t:'#view .k2b >> nth=0',a:async(p,l)=>{await l.click();await w(p)}},
     {c:'Metni, türü ya da tekniği değiştirmek ve kartı silmek için “Düzenle”. Kapatmak için ✕.',t:'.ksh [data-edit]',a:0}]},
 {id:'pek',grup:'gun',ad:'Pekiştir',alt:'Zamanı gelen kartları hatırla',basit:1,git:['gunluk','Pekiştirmeye git'],
  hazir:async p=>{},
  k:[{c:'Öğrenme günlüğüm’de “Pekiştir”e dokun.',t:'#view [data-trdue] >> nth=0',a:async(p,l)=>{await l.click();await w(p,500)}},
     {c:'Soruyu oku. Cevabı aklından söyle ya da kutuya yaz.',t:'.pkyaz',a:async p=>{await p.fill('.pkyaz','yastık');await w(p)}},
     {c:'“Cevabı göster” ile kartın arka yüzüne geç.',t:'.gvf .btn:not(.ghost)',a:async(p,l)=>{await l.click();await w(p,500)}},
     {c:'Kendi kartınla karşılaştır, ne kadar hatırladığını seç. Kart buna göre yeniden gelir.',t:'[data-pk="iyi"]',a:async(p,l)=>{await l.click();await w(p,500)}},
     {c:'Sıradaki kart gelir. Beş kart bitince kısa bir özet görürsün.',t:null,a:0}]},
 {id:'plan',grup:'arac',ad:'Haftalık planım',alt:'Ödev ve sınav çalışmalarını haftana yerleştir',basit:0,git:['strateji','Araçlarıma git'],
  hazir:async p=>{await nav(p,'strateji')},
  k:[{c:'Araçlarım’da “Haftalık planım”a dokun.',t:'.arak[data-stab="plan"]',a:async(p,l)=>{await l.click();await w(p)}},
     {c:'“+ Görev ekle” ile bir ödev, proje ya da sınav çalışması ekle.',t:'[data-hgyeni]',a:async(p,l)=>{await l.click();await w(p)}},
     {c:'Görevin adını ve bitiş tarihini yaz, sonra kaydet.',t:'#hgad',a:async p=>{await p.fill('#hgad','Fen deney raporu');await p.fill('#hgbit',new Date(Date.now()+5*864e5).toISOString().slice(0,10));await p.dispatchEvent('#hgbit','change');await w(p,100);await p.click('[data-hgkaydet]');await w(p)}},
     {c:'“Bir güne ekle” ile görevi haftana yerleştir; günü, saati ve süreyi seç.',t:'[data-pladd][data-plgid]',a:async(p,l)=>{await l.click();await w(p);const e=await p.$('[data-plekle]:visible');if(e){await e.click();await w(p)}}},
     {c:'Çalışman çizelgede görünür. Yapınca ✓ koy.',t:'.pko',a:0}]},
 {id:'arac',grup:'arac',ad:'Öğrenme araçları',alt:'Kavram haritası, eşleştirme kartları ve daha fazlası',basit:0,
  hazir:async p=>{await sub(p,'arac')},
  k:[{c:'Önce hangi tür için çalışacağını seç.',t:'[data-argo="kavram"]',a:async(p,l)=>{await l.click();await w(p)}},
     {c:'Bir araç seç ve “Yeni”ye dokun; örneğin kavram haritası.',t:p=>p.locator('#view button',{hasText:/^\s*\+?\s*Yeni/}).filter({visible:true}).first(),a:async(p,l)=>{await l.click();await w(p,500)}},
     {c:'Araç açılır; adımları izleyerek doldur. Kaydettiklerin sayfanın üstünde durur.',t:null,a:0}]},
 {id:'odak',grup:'arac',ad:'Odak, öz değerlendirme, istatistik',alt:'Araçlarım’daki diğer bölümler',basit:0,
  hazir:async p=>{await sub(p,'odak')},
  k:[{c:'Odak: 20 dakika çalış, sonra kısa bir mola ver.',t:'#view [data-pomo="start"]',a:async p=>{await sub(p,'deg')}},
     {c:'Öz değerlendirme: neyi değerlendirdiğini seç, soruları yanıtla.',t:p=>p.locator('#view button',{hasText:'Bir hafta'}).first(),a:async p=>{await sub(p,'istat')}},
     {c:'İstatistiklerim: kaç kart yazdığını ve hangi türlerde çalıştığını görürsün.',t:null,a:0}]},
 {id:'turler',grup:'dig',ad:'Öğrenme türleri',alt:'Sekiz türü tanı, kendini dene',basit:1,git:['turler','Türleri öğren'],
  hazir:async p=>{await nav(p,'turler')},
  k:[{c:'Sekiz türün her biri bir kartta. Bir türe dokun.',t:'.arak[data-tgo="kavram"]',a:async(p,l)=>{await l.click();await w(p,400)}},
     {c:'Türün tanımı, örnekleri ve teknikleri açılır.',t:null,a:0},
     {c:'Sonunda kendini dene: bu cümle hangi tür?',t:p=>p.locator('#view h3, #view h4, #view summary',{hasText:'Kendini dene'}).filter({visible:true}).first(),a:0}]},
 {id:'rapor',grup:'dig',ad:'Raporlarım',alt:'Bir haftanın ya da dönemin raporu',basit:0,
  hazir:async p=>{await nav(p,'rapor')},
  k:[{c:'Hangi zamanın raporunu istediğini seç.',t:'.chip[data-rara="hepsi"]',a:async(p,l)=>{await l.click();await w(p)}},
     {c:'Rapor hazır: sayılara bak; istersen “Daralt” ile bir ders seç.',t:'.rozet2',a:0},
     {c:'PDF ya da Excel olarak indir; öğretmenine ya da ailene göster.',t:'[data-rpdf]',a:0}]},
 {id:'ayarlar',grup:'dig',ad:'Ayarlar',alt:'Bilgilerin, ders programın ve yedeğin',basit:1,git:['ayarlar','Ayarlara git'],
  hazir:async p=>{await nav(p,'ayarlar')},
  k:[{c:'Ayarlar beş bölümden oluşur. Bir bölüme dokun.',t:'.arak[data-atab="program"]',a:async(p,l)=>{await l.click();await w(p)}},
     {c:'Ders programında bir güne dokun; ders ekle ya da × ile sil.',t:'[data-pgac]',a:async p=>{await nav(p,'ayarlar');await p.click('.arak[data-atab="yedek"]');await w(p)}},
     {c:'Haftada bir “Yedeğimi indir”. Kayıtların yalnızca bu cihazda durur.',t:p=>p.locator('#view button',{hasText:'Yedeğimi indir'}).first(),a:0}]},
];
(async()=>{const b=await chromium.launch();const meta=[];const only=process.argv[2];
for(const top of T){if(only&&top.id!==only){continue}
 const p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file:///home/user/6-Surum-2/kaynak/index.html');await w(p,400);
 if(await p.$('[data-kar]')){await p.click('[data-kar="1"]');await p.fill('[data-pf="ad"]','Elif Yılmaz');await p.click('[data-kar="2"]');await p.click('[data-karbit="0"]');}if(0){await p.click('[data-pfsave]');await w(p)}
 await p.evaluate(()=>{const x=document.createElement('button');x.dataset.ornekle='';document.body.appendChild(x);x.click()});await w(p,300);
 await p.evaluate(()=>{const K='ogrenme-gunlugu-s2';const S=JSON.parse(localStorage[K]);S.program=[['Matematik','Matematik','Türkçe','Türkçe','Fen Bilimleri','Fen Bilimleri','Sosyal Bilgiler'],['Türkçe','Türkçe','İngilizce','İngilizce','Din Kültürü ve Ahlak Bilgisi','Beden Eğitimi ve Spor','Beden Eğitimi ve Spor'],['Matematik','Matematik','Sosyal Bilgiler','Fen Bilimleri','Teknoloji ve Tasarım','Teknoloji ve Tasarım','Müzik'],['Türkçe','Fen Bilimleri','Matematik','İngilizce','Sosyal Bilgiler','Görsel Sanatlar','Seçmeli ders'],['Matematik','Türkçe','İngilizce','Din Kültürü ve Ahlak Bilgisi','Rehberlik','Seçmeli ders','Seçmeli ders'],[],[]];localStorage[K]=JSON.stringify(S)});await p.reload();await w(p,500);
 await p.addStyleTag({content:'*{caret-color:transparent!important}'});
 await top.hazir(p);await p.evaluate(()=>window.scrollTo(0,0));await w(p,200);
 const kare=[];
 for(let i=0;i<top.k.length;i++){const f=top.k[i];let l=null,x=null,y=null;
  if(f.t){l=L(p,f.t);try{await l.waitFor({state:'visible',timeout:3000})}catch(e){console.log('!! not visible',top.id,i,String(f.t));l=null}}
  if(l){await l.evaluate(e=>e.scrollIntoView({block:'center'}));await w(p,250);const bx=await l.boundingBox();if(bx){x=+((bx.x+Math.min(bx.width/2,140))/W*100).toFixed(1);y=+((bx.y+bx.height/2)/H*100).toFixed(1)}}
  else if(f.sc){const s=p.locator(f.sc).filter({visible:true}).first();if(await s.count())await s.evaluate(e=>e.scrollIntoView({block:'center'}));await w(p,250)}
  await p.mouse.move(2,2);await p.evaluate(()=>document.activeElement&&document.activeElement.blur&&document.activeElement.blur());
  const fn=`${OUT}/${top.id}-${i}.png`;await p.screenshot({path:fn});kare.push({f:fn,c:f.c,x,y});
  if(f.a)await f.a(p,l);}
 meta.push({id:top.id,grup:top.grup,ad:top.ad,alt:top.alt,basit:top.basit,git:top.git,kare});
 console.log(top.id,kare.length,kare.map(k=>k.x==null?'-':k.x+','+k.y).join(' '),errs);await p.close()}
const old=only&&fs.existsSync(OUT+'/klv.json')?JSON.parse(fs.readFileSync(OUT+'/klv.json')):[];
const res=only?old.map(o=>o.id===only?meta[0]:o):meta;if(only&&!old.some(o=>o.id===only))res.push(meta[0]);
fs.writeFileSync(OUT+'/klv.json',JSON.stringify(res,null,1));await b.close()})();
