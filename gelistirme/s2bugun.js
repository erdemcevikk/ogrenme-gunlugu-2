function bugun(){
 if(!S.profil.ok)return `<h2 class="page-h">Hoş geldin</h2>`+yukBand()+setupHtml();
 const P=S.profil,gi=gunIdx(),hs=haftaBasi(TODAY),tt=tatilMi(TODAY),prog=tt?[]:[...new Set(S.program[gi]||[])];
 const yaz=new Set(S.entries.filter(e=>e.tarih===TODAY).flatMap(e=>e.bilgiler.map(b=>b.ders)));
 const L=deste(),tas=!ornekTaslak()&&(L.length||(D().dersler||[]).some(z=>(z.metin||'').trim()));
 const DU=S.entries.filter(e=>pfOk(ePer(e))).flatMap(e=>e.bilgiler.filter(b=>cardDue(e,b))),n=Math.min(5,DU.length),nb=bekleyen().length;
 const hG=new Set(S.entries.filter(e=>e.tarih>=hs&&e.tarih<=TODAY).map(e=>e.tarih)).size;
 const yazOk=yaz.size>0&&!tas,pekOk=!DU.length;
 const I=[{id:'yaz',ico:'✎',renk:'var(--blue)',bas:'Bugün öğrendiklerini yaz',ok:yazOk,
  alt:tas?`Yarım kalan bir yazın var · ${L.length} bilgi`:tt?'Tatil günü · istersen yaz':prog.length?`${prog.length} ders · 1–2 tanesini yazman yeter · yaklaşık 5 dakika`:'Programında ders yok · istersen yaz',
  okalt:`${yaz.size} derse yazdın`,dug:tas?'Devam et: yazını bitir':'Başla: bugünkü dersleri yaz',at:'data-tab="yeni"'}];
 if(nb)I.push({id:'tur',ico:'◆',renk:'var(--warn)',bas:'Kartlarının türünü seç',ok:false,alt:`${nb} kart bekliyor · yaklaşık ${nb} dakika`,dug:'Devam et: türlerini seç',at:'data-tgit=""'});
 I.push({id:'pek',ico:'↻',renk:'var(--ok)',bas:'Kartlarını pekiştir',ok:pekOk,
  alt:`${DU.length} kartın sırası geldi · ${n} tanesi yeter · yaklaşık ${n*2} dakika`,okalt:'Bugün sırası gelen kart yok',
  dug:`Başla: ${n} kartı pekiştir`,at:'data-trdue data-tumu'});
 const sira=I.findIndex(x=>!x.ok),kalan=I.filter(x=>!x.ok).length,ad=P.ad?esc(P.ad.trim().split(/\s+/)[0]):'';
 const kart=(x,i)=>`<button class="bis ${x.ok?'ok':i===sira?'on':'sonra'}" ${x.at} ${i===sira?'aria-current="step"':''}><span class="bisi" style="--ic:${x.renk}" aria-hidden="true">${x.ok?'✓':x.ico}</span><span class="bist"><b>${i+1}. ${x.bas}</b><small>${x.ok?x.okalt:x.alt}</small></span></button>`;
 const kalDers=yazOk?prog.filter(x=>!yaz.has(x)):[];
 const ana=sira<0?`<p class="bbitti">Bugünlük işlerin bitti.</p><button class="btn ghost bana" data-tab="yeni">Bir ders daha yaz</button>`
  :`<button class="btn bana" ${I[sira].at}>${I[sira].dug}</button>`;
 return yukBand()+yedekHat()+`<div class="bgun"><p class="btar">${trDate(TODAY,{weekday:'long',day:'numeric',month:'long'})}</p>
 <h2 class="bmer">Merhaba${ad?' '+ad:''},<br>${kalan?`bugün ${kalan} işin var.`:'bugünlük bu kadar.'}</h2>
 <div class="bisler">${I.map(kart).join('')}</div>
 ${kalDers.length?`<p class="note bkal">Başka bir ders de yazabilirsin: ${kalDers.map(x=>`<button class="chip sm kalb" data-yenders="${esc(x)}">+ ${esc(x)}</button>`).join(' ')}</p>`:''}
 <div class="bana-w">${ana}<p class="note bhaf">Bu hafta ${hG} gün yazdın.</p></div></div>${yedekUyari()}`}
