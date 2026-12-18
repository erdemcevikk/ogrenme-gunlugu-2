function p0(orn=''){
 const d=D(),sec=d.dersler.map(x=>x.ders),p=S.program[d.gun]||[],m=new Map();p.forEach(x=>m.set(x,(m.get(x)||0)+1));
 if(!d.tarih)d.tarih=TODAY;if(!d.perEl)d.per=d.tarih===TODAY?aktif():perOf(d.tarih);
 const hs=[0,6].includes(parse(d.tarih).getDay()),ac=S.ctxAc||hs;
 const ekstra=sec.filter(x=>!m.has(x));
 const govde=`<div class="lessons yles">${[...m.keys(),...ekstra].map(x=>{const on=sec.includes(x),n=sec.indexOf(x);return `<button class="les ${on?'on':''}" data-ders="${esc(x)}" aria-pressed="${on}"><b>${esc(x)}</b><span>${on?`${n+1}. sırada yazacaksın`:'Dokun, seç'}</span>${on?`<i class="lesn">${n+1}</i>`:''}</button>`}).join('')}</div>
  <p class="note" style="margin-top:12px">Programda olmayan bir ders mi? <button class="btn link" data-yenders="">Ders adı yaz</button></p>
  <details class="ctxd" ${ac?'open':''}><summary>${hs?'Hafta sonu: hangi günü yazacaksın?':'Başka bir günü mü yazacaksın?'} <span class="note">${trDate(d.tarih)}</span></summary>
   <div class="ctxbar"><label>Tarih<input type="date" data-dtar value="${d.tarih}" max="${TODAY}"></label><label>Programdaki gün<select data-gun>${GUNLER.map((g,i)=>`<option value="${i}" ${i===d.gun?'selected':''}>${g}</option>`).join('')}</select></label><label>Sınıf<select data-dper="sinif">${SINIFLAR.map(n=>`<option value="${n}" ${+d.per.sinif===n?'selected':''}>${n}. sınıf</option>`).join('')}</select></label><label>Dönem<select data-dper="donem">${[1,2].map(n=>`<option value="${n}" ${+d.per.donem===n?'selected':''}>${n}. dönem</option>`).join('')}</select></label></div></details>`;
 return gorev({ust:orn,bar:gvBar(yazAd(),0,sec.length?60:15),baslik:'Hangi dersleri yazacaksın?',alt:'1–2 ders yeter. Her ders için ayrı bir ekran açılır.',yp:'gun',govde,
  geri:'<button class="btn ghost" data-tab="bugun">‹ Bugün</button>',
  ana:`<button class="btn" data-part="1" data-yi="0" ${sec.length?'':'disabled'}>${sec.length?`Yazmaya başla: ${esc(sec[0])} ›`:'Önce bir ders seç'}</button>`});
}
function p1(orn=''){
 const d=D(),N=d.dersler.length;let i=Math.min(Math.max(S.yi||0,0),N-1);S.yi=i;const x=d.dersler[i];
 x.kartlar.forEach(k=>k.sec=true);
 const metin=x.kartlar.map(k=>k.text).join('\n'),son=i===N-1,sonraki=son?null:d.dersler[i+1].ders;
 const yapS=x.kartlar.filter(k=>YAPILDI.test(k.text));
 const govde=`<p class="ychip">${esc(x.ders)} · ders ${i+1} / ${N}</p>
  <textarea class="ytx" data-ktop="${i}" rows="6" placeholder="Her satıra bir bilgi yaz. Örnek:&#10;Elektrik akımı, devreden geçen elektrik yüküdür." aria-label="${esc(x.ders)}: bugün öğrendiklerin">${esc(metin)}</textarea>
  <p class="ysay" id="ysay">${x.kartlar.length?`${x.kartlar.length} satır = ${x.kartlar.length} bilgi kartı`:'Her satır bir bilgi kartı olur.'} ${ypLink('yaz','Örnek gör')}</p>
  ${yapS.length?`<p class="yuyari" id="yuyari">“${esc(kisa(yapS[0].text))}” derste <b>yaptığınız</b> bir şey gibi. Bundan ne <b>öğrendin</b>?</p>`:'<p class="yuyari" id="yuyari" hidden></p>'}
  <div class="ymik"><span aria-hidden="true">🎤</span><span>Yazmak zor geliyorsa klavyedeki mikrofona dokunup <b>konuşarak</b> yazabilirsin.</span></div>
  <details class="ydet"><summary>Konu ve hedef <span class="note">(isteğe bağlı)</span></summary><label for="konu${i}">Konu</label><input type="text" id="konu${i}" data-df="${i}:konu" value="${esc(x.konu)}" placeholder="Bugün işlenen konu">${S.basit?'':hedefHtml(x,i)}</details>
  <details class="ydet" data-akd="${i}" ${(S.akac||{})[i]?'open':''}><summary>Hatırlamakta zorlanıyor musun? Dersi adım adım düşün</summary>${akisHtml(x,i)}</details>`;
 const ana=son?`<button class="btn" data-save id="ysave" ${deste().length?'':'disabled'}>Kaydet, türünü seç ›</button>`:`<button class="btn" data-yi="${i+1}">Sonraki ders: ${esc(sonraki)} ›</button>`;
 const alt2=son?`<button class="btn link ylink" data-part="0">+ Başka bir ders ekle</button>`:`<button class="btn link ylink" data-save ${deste().length?'':'disabled'}>Bugünlük bu kadar, kaydet ve türünü seç</button>`;
 return gorev({ust:orn,bar:gvBar(yazAd(),0,Math.round(30+60*(i+1)/N)),baslik:'Bugün bu derste ne öğrendin?',yp:'yaz',govde:govde+`<div class="yalt">${alt2}</div>`,
  geri:i>0?`<button class="btn ghost" data-yi="${i-1}">‹ ${esc(d.dersler[i-1].ders)}</button>`:'<button class="btn ghost" data-part="0">‹ Dersler</button>',ana});
}
