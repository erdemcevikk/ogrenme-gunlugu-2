import json
I=json.load(open('icp.json'))
font=open('lexend.css').read()
def ic(k,s=24):return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">{I[k]}</svg>'
BAG='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6V5a3 3 0 0 1 6 0v1"/><rect x="4.5" y="6" width="15" height="15" rx="4"/><path d="M8.5 13h7v4h-7z"/></svg>'
CSS=font+"""
*{box-sizing:border-box}body{margin:0;background:#d9dde6;font-family:Lexend,sans-serif;color:#1b1f2a;padding:30px}
.row{display:flex;gap:34px;align-items:flex-start}
.cap{width:390px;font-size:17px;line-height:1.4;margin:0 0 12px;min-height:72px}.cap b{color:#3552c9}
.ph{width:390px;height:800px;background:#f5f6f8;border-radius:34px;border:10px solid #1c2030;overflow:hidden;position:relative}
.sc{padding:16px 16px 30px}
.top{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}
.top h1{font-size:15px;margin:0;color:#4d5566;font-weight:600}
.canta{display:flex;align-items:center;gap:6px;border:1.5px solid #d7dce6;background:#fff;border-radius:22px;padding:7px 12px 7px 9px;font:inherit;font-size:14px;font-weight:600;color:#3552c9}
.tar{color:#4d5566;font-size:14px;margin:8px 0 2px}.mer{font-size:24px;line-height:1.25;margin:0 0 14px;font-weight:700}
.bis{display:flex;align-items:center;gap:12px;background:#fff;border:1.5px solid #d7dce6;border-radius:16px;padding:12px 14px;margin-bottom:10px}
.bis.on{border-color:#3552c9;background:#eef1fc}
.bisi{width:42px;height:42px;border-radius:12px;background:#3552c9;color:#fff;display:grid;place-items:center;font-weight:700;font-size:20px;flex:none}
.bis.ok .bisi{background:#0d7a57}.bis.pk .bisi{background:#0d7a57}
.bis b{display:block;font-size:16px}.bis small{display:block;color:#4d5566;font-size:13px;margin-top:2px}.bis .ok2{color:#0d7a57;font-weight:600}
.bis .ch{margin-left:auto;color:#4d5566}
.ara{display:flex;align-items:center;gap:10px;margin:18px 0 10px}.ara h2{font-size:18px;margin:0}.ara span{flex:1;height:1px;background:#d7dce6}
.wk{display:flex;gap:5px;justify-content:space-between;margin-bottom:12px}
.wg{flex:1;text-align:center;background:#fff;border:1.5px solid #d7dce6;border-radius:12px;padding:6px 0;font-size:12px;color:#4d5566;position:relative}
.wg b{display:block;font-size:16px;color:#1b1f2a}.wg.on{background:#3552c9;border-color:#3552c9;color:#dfe5ff}.wg.on b{color:#fff}
.wg i{position:absolute;bottom:3px;left:50%;width:5px;height:5px;margin-left:-2.5px;border-radius:50%;background:#0d7a57}.wg.on i{background:#fff}
.gb{font-size:14px;color:#4d5566;margin:0 0 8px}
.kd{background:#fff;border:1.5px solid #d7dce6;border-radius:16px;padding:12px 14px;margin-bottom:10px}
.kd h3{font-size:15px;margin:0 0 8px}.kd h3 small{color:#4d5566;font-weight:400}
.kr{display:flex;align-items:center;gap:8px;padding:8px 0;border-top:1px solid #eceff4;font-size:14px}
.kr:first-of-type{border-top:0}
.tp{font-size:11px;font-weight:700;padding:3px 8px;border-radius:10px;white-space:nowrap}
.kr span.t{flex:1}.kr .ch{color:#4d5566}
.toast{background:#e6f4ee;border:1.5px solid #0d7a57;color:#0d5a41;border-radius:14px;padding:10px 12px;font-size:14px;margin-bottom:12px}
.ince{display:flex;align-items:center;gap:10px;background:#eef1fc;border:1.5px solid #3552c9;border-radius:14px;padding:10px 12px;font-size:14px;margin:6px 0 12px;color:#1b1f2a}
.ince b{color:#3552c9;margin-left:auto}
.dim{position:absolute;inset:0;background:rgba(20,24,40,.45)}
.sheet{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:22px 22px 0 0;padding:10px 16px 24px}
.sheet .tut{width:44px;height:5px;border-radius:3px;background:#d7dce6;margin:0 auto 12px}
.sheet h2{font-size:19px;margin:0 0 2px}.sheet p{margin:0 0 12px;color:#4d5566;font-size:14px}
.si{display:flex;align-items:center;gap:12px;padding:11px 4px;border-top:1px solid #eceff4}
.si .ik{width:40px;height:40px;border-radius:12px;background:#eef2ff;color:#3552c9;display:grid;place-items:center;flex:none}
.si b{display:block;font-size:15px}.si small{color:#4d5566;font-size:13px}.si .ch{margin-left:auto;color:#4d5566}
.kap{display:block;text-align:center;margin-top:10px;color:#3552c9;font-weight:600;font-size:15px}
.dt{width:1280px;height:520px;background:#f5f6f8;border-radius:14px;border:1px solid #c5cad6;overflow:hidden;position:relative}
.dt .in{max-width:1040px;margin:0 auto;padding:26px 30px;display:grid;grid-template-columns:420px 1fr;gap:34px}
"""
def ust(): return f'<div class="top"><h1>Öğrenme günlüğüm</h1><button class="canta">{BAG}Çantam</button></div>'
def bugun(yazildi=False):
    a=('<div class="bis ok"><span class="bisi">✓</span><span><b>Bugün öğrendiklerini yaz</b><small class="ok2">Fen Bilimleri yazıldı · 2 kart</small><small>Başka bir ders de yazabilirsin</small></span><span class="ch">›</span></div>' if yazildi else
       '<div class="bis on"><span class="bisi">✎</span><span><b>1. Bugün öğrendiklerini yaz</b><small>7 ders · 1–2 tanesini yazman yeter · 5 dk</small></span><span class="ch">›</span></div>')
    b='<div class="bis"><span class="bisi" style="background:#0d7a57">↻</span><span><b>2. Kartlarını pekiştir</b><small>5 kartın sırası geldi · 10 dk</small></span><span class="ch">›</span></div>'
    return f'<p class="tar">17 Aralık Perşembe</p><p class="mer">Merhaba Elif,<br>bugün öğrendiklerini yaz, sonra pekiştir.</p>{a}{b}'
def tp(ad,c):return f'<span class="tp" style="background:{c}22;color:{c}">{ad}</span>'
def hafta(sec=3):
    g=[('Pt',14,1),('Sa',15,1),('Ça',16,1),('Pe',17,1 if sec!=3 or True else 0),('Cu',18,0),('Ct',19,0),('Pz',20,0)]
    return '<div class="wk">'+''.join(f'<div class="wg {"on" if i==sec else ""}">{d}<b>{n}</b>{"<i></i>" if k and i<=3 else ""}</div>' for i,(d,n,k) in enumerate(g))+'</div>'
def kayit_bugun(yeni=False):
    if not yeni: return '<p class="gb">Bugün henüz bir şey yazmadın. Yazdığın kartlar burada görünecek.</p>'
    return f'<div class="kd"><h3>Fen Bilimleri <small>· Elektrik devreleri</small></h3><div class="kr">{tp("Neyin ne olduğu","#0d7a57")}<span class="t">İletken: elektriği ileten madde</span><span class="ch">›</span></div><div class="kr">{tp("Akılda tutulacaklar","#3552c9")}<span class="t">Devre elemanları: pil, ampul…</span><span class="ch">›</span></div></div>'
def kayit_sali():
    return f'<div class="kd"><h3>Matematik <small>· Çarpanlar ve katlar</small></h3><div class="kr">{tp("İşin kuralı","#a35200")}<span class="t">Bir sayı 3’e bölünür, eğer…</span><span class="ch">›</span></div><div class="kr">{tp("Çaresini bulmak","#b42318")}<span class="t">Ortak kat problemi</span><span class="ch">›</span></div></div><div class="kd"><h3>İngilizce <small>· Ev ve eşyalar</small></h3><div class="kr">{tp("Akılda tutulacaklar","#3552c9")}<span class="t">pillow: yastık</span><span class="ch">›</span></div></div>'
def ph(inner,extra=''):return f'<div class="ph"><div class="sc">{inner}</div>{extra}</div>'
s1=ph(ust()+bugun()+'<div class="ara"><h2>Bu hafta</h2><span></span></div>'+hafta()+kayit_bugun())
s2=ph(ust()+'<div class="toast">✓ 2 kart günlüğüne eklendi. Türlerini de seçtin.</div>'+bugun(True)+'<div class="ara"><h2>Bu hafta</h2><span></span></div>'+hafta()+'<p class="gb">Bugün · 17 Aralık</p>'+kayit_bugun(True))
s3=ph(ust()+'<div class="ince">↻ Bugün: 5 kart bekliyor<b>Bugüne dön ›</b></div><div class="ara"><h2>Bu hafta</h2><span></span></div>'+hafta(1)+'<p class="gb">Salı · 15 Aralık · 3 kart</p>'+kayit_sali())
items=[('arplan','Araçlarım','Haftalık plan, öğrenme araçları, odak'),('turler','Öğrenme türleri','Sekiz türü tanı, kendini dene'),('rapor','Raporlarım','Haftanın ya da dönemin raporu'),('ayarlar','Ayarlar','Bilgilerin, ders programın, yedeğin'),('kilavuz','Kullanım kılavuzu','Ekranlar nasıl kullanılır?'),('yukle','Telefona yükle','Ana ekrana ekle')]
sh='<div class="dim"></div><div class="sheet"><div class="tut"></div><h2>Çantam</h2><p>Günlüğünün yanında işine yarayacak her şey.</p>'+''.join(f'<div class="si"><span class="ik">{ic(k,22)}</span><span><b>{a}</b><small>{b}</small></span><span class="ch">›</span></div>' for k,a,b in items)+'<span class="kap">Kapat</span></div>'
s4=ph(ust()+bugun()+'<div class="ara"><h2>Bu hafta</h2><span></span></div>'+hafta()+kayit_bugun(),sh)
caps=['<b>1.</b> Uygulama tek ekranla açılır: <b>Öğrenme günlüğüm</b>. Üstte bugünün iki işi, altında haftan. Alt menü yok.',
 '<b>2.</b> Yazmayı bitirince öğrenci buraya döner; yeni kartları <b>bugünün sayfasında</b> hemen görünür.',
 '<b>3.</b> Geçmiş bir güne dokununca o günün kayıtları açılır. Bugünün işleri ince bir şeride küçülür.',
 '<b>4.</b> Diğer bölümler sağ üstteki <b>Çantam</b>’da. Dokununca alttan bir liste açılır.']
row=''.join(f'<div><p class="cap">{c}</p>{s}</div>' for c,s in zip(caps,[s1,s2,s3,s4]))
dt=f'<div><p class="cap" style="width:1280px"><b>Bilgisayarda</b> aynı ekran iki sütun: solda bugünün işleri, sağda haftan ve kayıtların. Çantam yine sağ üstte.</p><div class="dt"><div style="display:flex;justify-content:flex-end;padding:18px 30px 0"><button class="canta">{BAG}Çantam</button></div><div class="in"><div><h1 style="font-size:15px;color:#4d5566;margin:0">Öğrenme günlüğüm</h1>{bugun(True)}</div><div><div class="ara" style="margin-top:0"><h2>Bu hafta</h2><span></span></div>{hafta()}<p class="gb">Bugün · 17 Aralık</p>{kayit_bugun(True)}</div></div></div></div>'
open('/home/user/6-Surum-2/taslak/gunlugum-taslak.html','w').write(f'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="row">{row}</div><div style="margin-top:40px">{dt}</div></body></html>')
