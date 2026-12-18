import json,re
src=open('tk3_gen.py').read()
I=json.load(open('icp.json'));font=open('lexend.css').read()
def ic(k,s=26):return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">{I[k]}</svg>'
CSS=font+"""
*{box-sizing:border-box}body{margin:0;background:#d9dde6;font-family:Lexend,sans-serif;color:#1b1f2a;padding:30px}
.row{display:flex;gap:30px;align-items:flex-start}
.cap{width:390px;font-size:16.5px;line-height:1.4;margin:0 0 12px;min-height:120px}.cap b{color:#3552c9}
.ph{width:390px;height:844px;background:#f5f6f8;border-radius:34px;border:10px solid #1c2030;overflow:hidden;position:relative}
.sc{padding:18px 18px}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.top b{font-size:15px;color:#4d5566}.top .back{font-size:15px;color:#3552c9;font-weight:600}
.canta{border:1.5px solid #d7dce6;background:#fff;border-radius:20px;padding:7px 12px;font-size:14px;font-weight:600;color:#3552c9}
.hi{font-size:24px;font-weight:700;margin:0}.dt{font-size:14px;color:#4d5566;margin:2px 0 16px}
.yol{display:flex;align-items:center;gap:6px;margin:0 0 16px}
.ad{display:flex;flex-direction:column;align-items:center;gap:5px;flex:1;font-size:12.5px;font-weight:600;color:#4d5566;text-align:center}
.ad .c{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;border:2px solid #d7dce6;background:#fff;color:#9aa3b5}
.ad.now .c{border-width:3px}.ad.now{color:#1b1f2a}
.ad.ok .c{color:#fff;border-color:transparent}
.ln{flex:0 0 22px;height:2px;background:#d7dce6;margin-bottom:22px}.ln.ok{background:#0d7a57}
.is{background:#fff;border:2px solid #3552c9;border-radius:20px;padding:16px}
.is small{display:block;font-size:12.5px;font-weight:700;letter-spacing:.02em;color:#3552c9;margin-bottom:4px}
.is h2{font-size:20px;margin:0 0 4px}.is p{margin:0 0 14px;font-size:14.5px;color:#4d5566;line-height:1.4}
.bt{display:block;width:100%;text-align:center;background:#3552c9;color:#fff;border-radius:14px;padding:14px;font-weight:700;font-size:17px}
.is.g{border-color:#0d7a57}.is.g small{color:#0d7a57}.is.g .bt{background:#0d7a57}
.is.t{border-color:#d7dce6;background:#eef8f3;text-align:center}.is.t h2{color:#0d7a57}
.mini{margin:10px 2px 0;font-size:14px;color:#4d5566}.mini a{color:#3552c9;font-weight:600;text-decoration:none}
h3{font-size:16px;margin:22px 0 10px;display:flex;justify-content:space-between;align-items:baseline}h3 a{font-size:14px;color:#3552c9;font-weight:600}
.kt{background:#fff;border:1.5px solid #d7dce6;border-radius:14px;padding:10px 12px;margin-bottom:8px;display:flex;gap:10px;align-items:flex-start}
.kt .tg{flex:none;font-size:11.5px;font-weight:700;border-radius:10px;padding:3px 8px;margin-top:2px}
.kt b{display:block;font-size:14.5px}.kt span.d{font-size:12.5px;color:#4d5566}
.wk{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}
.wk div{background:#fff;border:1.5px solid #d7dce6;border-radius:12px;text-align:center;padding:6px 0;font-size:12px;color:#4d5566}
.wk div b{display:block;font-size:15px;color:#1b1f2a}.wk div i{display:block;width:7px;height:7px;border-radius:50%;margin:3px auto 0;background:transparent}
.wk div i.v{background:#0d7a57}.wk div i.y{background:#c26a00}
.wk div.on{background:#3552c9;border-color:#3552c9;color:#fff}.wk div.on b{color:#fff}
.lg{font-size:12.5px;color:#4d5566;margin:8px 2px 0}.lg i{display:inline-block;width:8px;height:8px;border-radius:50%;margin:0 4px 0 8px}
.chips{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}.chips span{background:#fff;border:1.5px solid #d7dce6;border-radius:18px;padding:6px 11px;font-size:13px;font-weight:600}
.chips span.on{border-color:#3552c9;color:#3552c9;background:#eef1fc}
.ders{font-size:14px;font-weight:700;margin:14px 2px 6px;color:#4d5566}
.calis{background:#fff;border:1.5px dashed #c5cad6;border-radius:14px;padding:10px 12px;font-size:14px;display:flex;justify-content:space-between}
.calis a{color:#3552c9;font-weight:600}
.pc{width:1240px;background:#f5f6f8;border-radius:14px;border:1px solid #c5cad6;padding:26px 60px;display:grid;grid-template-columns:440px 1fr;gap:50px}
"""
T={'sozel':('Akılda tutulacaklar','#7a4ab8','#f1eafb'),'kavram':('Neyin ne olduğu','#1f6fb5','#e5f0fb'),'kural':('İşin kuralı','#b3412f','#fbe9e5'),'tutum':('Huyum, tavrım','#2f7f6d','#e3f4ef')}
def kt(t,a,d):n,c,b=T[t];return f'<div class="kt"><span class="tg" style="color:{c};background:{b}">{n}</span><span><b>{a}</b><span class="d">{d}</span></span></div>'
COL={'y':'#3552c9','t':'#a35200','p':'#0d7a57'}
def yol(st):
    ad=[('y','yeni','Yaz'),('t','tur','Türünü seç'),('p','ardeg','Pekiştir')];o=''
    for i,(k,icn,n) in enumerate(ad):
        s=st[i];c=COL[k]
        if s=='ok':h=f'<div class="ad ok"><span class="c" style="background:{c}">✓</span>{n}</div>'
        elif s=='now':h=f'<div class="ad now"><span class="c" style="border-color:{c};color:{c}">{ic(icn,20)}</span>{n}</div>'
        else:h=f'<div class="ad"><span class="c">{ic(icn,20)}</span>{n}</div>'
        o+=h
        if i<2:o+=f'<span class="ln {"ok" if s=="ok" else ""}"></span>'
    return f'<div class="yol">{o}</div>'
def top(back=False):return f'<div class="top">{"<span class=back>‹ Öğrenme günlüğüm</span>" if back else "<b>Öğrenme günlüğüm</b>"}<span class="canta">Çantam</span></div>'
hi='<p class="hi">Merhaba Elif</p><p class="dt">Perşembe, 17 Aralık</p>'
def hafta(sel=3):
    v=['v','v','y','','','','']
    d=''.join(f'<div class="{"on" if i==sel else ""}">{g}<b>{14+i}</b><i class="{v[i]}"></i></div>' for i,g in enumerate(['Pt','Sa','Ça','Pe','Cu','Ct','Pz']))
    return f'<div class="wk">{d}</div>'
s1=f'''<div class="ph"><div class="sc">{top()}{hi}{yol(['now','',''])}
<div class="is"><small>SIRADAKİ İŞİN</small><h2>Bugün öğrendiklerini yaz</h2><p>Bugün 7 dersin vardı. 1–2 tanesini yazman yeter, yaklaşık 5 dakika.</p><span class="bt">Yazmaya başla ›</span></div>
<p class="mini">Ayrıca 8 kartın pekiştirme sırası geldi. <a>Şimdi pekiştir ›</a></p>
<h3>Bu hafta <a>Geçmiş günlerim ›</a></h3>{hafta()}<p class="lg"><i style="background:#0d7a57;margin-left:0"></i>tamamlandı<i style="background:#c26a00"></i>yarım kaldı</p></div></div>'''
s2=f'''<div class="ph"><div class="sc">{top()}{hi}{yol(['ok','ok','now'])}
<div class="is g"><small>SIRADAKİ İŞİN</small><h2>Kartlarını pekiştir</h2><p>5 kart seni bekliyor, yaklaşık 10 dakika.</p><span class="bt">Pekiştirmeye başla ›</span></div>
<h3>Bugün yazdıkların · 3 kart <a>+ Başka ders</a></h3>
{kt('kavram','Elektrik devresi','Fen Bilimleri')}{kt('kural','Ünlü uyumu','Türkçe')}{kt('sozel','Malazgirt 1071','Sosyal Bilgiler')}</div></div>'''
s3=f'''<div class="ph"><div class="sc">{top()}{hi}{yol(['ok','ok','ok'])}
<div class="is t"><h2>✓ Bugün tamam</h2><p style="margin:0">3 kart yazdın, 5 kart pekiştirdin.<br>Yarın 4 kartın pekiştirme sırası gelecek.</p></div>
<h3>Bugün yazdıkların · 3 kart <a>+ Başka ders</a></h3>
{kt('kavram','Elektrik devresi','Fen Bilimleri')}{kt('kural','Ünlü uyumu','Türkçe')}{kt('sozel','Malazgirt 1071','Sosyal Bilgiler')}
<h3>Bu hafta <a>Geçmiş günlerim ›</a></h3>{hafta()}</div></div>'''
s4=f'''<div class="ph"><div class="sc">{top(True)}<p class="hi" style="font-size:22px">Geçmiş günlerim</p><p class="dt">Bir güne dokun, o günün kartlarını gör.</p>
<div class="top" style="margin:0 0 8px"><b style="color:#3552c9">‹</b><b style="color:#1b1f2a">Aralık 2026 · 3. hafta</b><b style="color:#3552c9">›</b></div>{hafta(2)}
<div class="chips"><span class="on">Bütün dersler</span><span>Fen Bilimleri</span><span>Türkçe</span><span>Matematik</span></div>
<p class="dt" style="margin:4px 2px 0;font-weight:700;color:#1b1f2a">Çarşamba, 16 Aralık · yarım kaldı</p>
<p class="ders">Fen Bilimleri</p>{kt('kavram','İletken ve yalıtkan','tür seçildi')}
<p class="ders">Türkçe</p><div class="kt" style="border-color:#c26a00"><span class="tg" style="color:#8a4b00;background:#fdf0e0">Türü seçilmedi</span><span><b>Fiilimsiler</b><span class="d">Türünü seçmek için dokun</span></span></div>
<p class="ders">Çalışmaların</p><div class="calis"><span>Kavram haritası: Elektrik devresi</span><a>Aç ›</a></div></div></div>'''
caps=['<b>1. Günün başında:</b> Üstte günün yolu (Yaz → Türünü seç → Pekiştir), karşılamadaki renklerle aynı. Altında tek bir “Sıradaki işin” kartı. Pekiştirme bekleyen kartlar tek satırda anılıyor. Hafta şeridi yalnızca bir bakış; ders düğmeleri ve filtre yok.',
 '<b>2. Yazdıktan sonra:</b> Yaz ve Türünü seç ✓ oldu, “Sıradaki işin” kartı kendiliğinden Pekiştir’e (yeşil) dönüyor. Altında bugün yazdığı kartlar, türünün rengi ve takma adıyla.',
 '<b>3. Hepsi bitince:</b> Üç adım ✓, kart “Bugün tamam” mesajına ve yarının kısa haberine dönüşüyor. Yapacak iş kalmadığı için düğme yok.',
 '<b>4. Geçmiş günlerim (ayrı sayfa):</b> Hafta, ders filtresi ve o günün kayıtları yalnızca burada. Kartlar derse göre; türü seçilmemiş kart turuncu çerçeveyle işaretli. Araç çalışmaları ayrı bir başlıkta.']
row=''.join(f'<div><p class="cap">{c}</p>{s}</div>' for c,s in zip(caps,[s1,s2,s3,s4]))
inner=lambda h:re.sub(r'^<div class="ph"><div class="sc">|</div></div>$','',h)
s2i=inner(s2);left=s2i.split('<h3>')[0];right='<h3 style="margin-top:0">'+'<h3>'.join(s2i.split('<h3>')[1:])+'<h3>Bu hafta <a>Geçmiş günlerim ›</a></h3>'+hafta()
pc=f'<div style="margin-top:36px"><p class="cap" style="width:1240px;min-height:0"><b>Bilgisayarda</b> iki sütun: solda günün yolu ve “Sıradaki işin”, sağda bugün yazılan kartlar ve hafta. Ekran 2’nin bilgisayardaki hâli:</p><div class="pc"><div>{left}</div><div style="padding-top:44px">{right}</div></div></div>'
open('/home/user/6-Surum-2/taslak/gunlugum2-taslak.html','w').write(f'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="row">{row}</div>{pc}</body></html>')
