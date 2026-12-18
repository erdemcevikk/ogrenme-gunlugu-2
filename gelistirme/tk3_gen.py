import json
I=json.load(open('icp.json'));font=open('lexend.css').read()
def ic(k,s=26):return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">{I[k]}</svg>'
CSS=font+"""
*{box-sizing:border-box}body{margin:0;background:#d9dde6;font-family:Lexend,sans-serif;color:#1b1f2a;padding:30px}
.row{display:flex;gap:34px;align-items:flex-start}
.cap{width:390px;font-size:17px;line-height:1.4;margin:0 0 12px;min-height:96px}.cap b{color:#3552c9}
.ph{width:390px;height:800px;background:#f5f6f8;border-radius:34px;border:10px solid #1c2030;overflow:hidden;position:relative}
.sc{padding:22px 20px}
.dots{display:flex;gap:6px;justify-content:center;margin:2px 0 22px}.dots i{width:8px;height:8px;border-radius:5px;background:#d7dce6}.dots i.on{width:26px;background:#3552c9}.dots i.ok{background:#0d7a57}
.ad{font-size:14px;color:#4d5566;font-weight:600;text-align:center;margin:0 0 6px}
h1{font-size:27px;line-height:1.2;margin:0 0 8px;text-align:center}
.lead{font-size:16px;color:#4d5566;text-align:center;margin:0 0 22px;line-height:1.45}
.ak{display:flex;flex-direction:column;gap:0;margin:0 0 18px}
.st{display:flex;gap:14px;align-items:center;background:#fff;border:1.5px solid #d7dce6;border-radius:18px;padding:14px}
.st .i{width:54px;height:54px;border-radius:16px;display:grid;place-items:center;color:#fff;flex:none}
.st b{display:block;font-size:17px}.st span{font-size:14px;color:#4d5566;line-height:1.4}
.ok{display:flex;justify-content:center;color:#9aa3b5;font-size:18px;height:22px;align-items:center}
.bt{display:block;width:100%;text-align:center;background:#3552c9;color:#fff;border-radius:14px;padding:15px;font-weight:700;font-size:17px}
.bt2{display:block;text-align:center;color:#3552c9;font-weight:600;font-size:15px;margin-top:14px}
.alt{position:absolute;left:20px;right:20px;bottom:24px}
.not{font-size:13px;color:#4d5566;text-align:center;margin-top:12px}
label{display:block;font-weight:600;font-size:15px;margin:0 0 8px}label small{color:#4d5566;font-weight:400}
.in{background:#fff;border:1.5px solid #d7dce6;border-radius:12px;padding:13px;font-size:16px;margin-bottom:22px}
.chips{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px}
.chip{background:#fff;border:1.5px solid #d7dce6;border-radius:12px;padding:12px 0;text-align:center;font-weight:700;font-size:16px}
.chip.on{background:#3552c9;border-color:#3552c9;color:#fff}
.dig{font-size:14px;color:#3552c9;font-weight:600;margin-bottom:22px}
.bilgi{background:#eef1fc;border-radius:14px;padding:12px 14px;font-size:14px;color:#1b1f2a;line-height:1.45}
.bilgi b{color:#3552c9}
.big{width:96px;height:96px;border-radius:28px;background:#3552c9;color:#fff;display:grid;place-items:center;margin:20px auto 18px}
.ders{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 20px}
.ders span{background:#fff;border:1.5px solid #d7dce6;border-radius:20px;padding:8px 13px;font-size:14px;font-weight:600}
.ders span.on{border-color:#3552c9;color:#3552c9;background:#eef1fc}
.pc{width:1100px;height:560px;background:#f5f6f8;border-radius:14px;border:1px solid #c5cad6;position:relative;padding:44px 0}
.pc .w{width:560px;margin:0 auto}
"""
def dots(k):return '<div class="dots">'+''.join(f'<i class="{"on" if i==k else "ok" if i<k else ""}"></i>' for i in range(3))+'</div>'
akis=f'''<div class="ak"><div class="st"><span class="i" style="background:#3552c9">{ic("yeni")}</span><span><b>1. Yaz</b><span>Okulda öğrendiklerini kendi cümlelerinle yaz. Her satır bir kart olur.</span></span></div><div class="ok">↓</div>
<div class="st"><span class="i" style="background:#a35200">{ic("tur")}</span><span><b>2. Türünü seç</b><span>Bu bir kavram mı, kural mı, akılda tutulacak bir bilgi mi?</span></span></div><div class="ok">↓</div>
<div class="st"><span class="i" style="background:#0d7a57">{ic("ardeg")}</span><span><b>3. Pekiştir</b><span>Zamanı gelince kartına bakmadan hatırlamaya çalış.</span></span></div></div>'''
s1=f'<div class="ph"><div class="sc">{dots(0)}<p class="ad">Öğrenme günlüğüm</p><h1>Okulda öğrendiklerin kalıcı olsun</h1><p class="lead">Her gün 10 dakika, üç adım:</p>{akis}</div><div class="alt"><span class="bt">Başlayalım ›</span><p class="not">Puan yok, sınav yok. Kayıtların yalnızca bu cihazda.</p></div></div>'
s2=f'<div class="ph"><div class="sc">{dots(1)}<h1>Seni tanıyalım</h1><p class="lead">İki soru, sonra başlıyoruz.</p><label>Adın <small>(isteğe bağlı)</small></label><div class="in">Elif</div><label>Kaçıncı sınıftasın?</label><div class="chips"><span class="chip">5</span><span class="chip">6</span><span class="chip on">7</span><span class="chip">8</span></div><p class="dig">Başka bir sınıf ›</p><div class="bilgi">Dönem ve eğitim yılı tarihten bulundu: <b>1. dönem · 2026–2027</b>.<br>Okulunu, şubeni ve ders programını sonra <b>Ayarlar</b>’da ekleyebilirsin.</div></div><div class="alt"><span class="bt">Devam ›</span><span class="bt2">‹ Geri</span></div></div>'
s3=f'<div class="ph"><div class="sc">{dots(2)}<div class="big">{ic("yeni",48)}</div><h1>Hazırsın, Elif!</h1><p class="lead">İlk işin: bugün işlediğin bir dersi seç ve öğrendiğin bir şeyi yaz.</p><div class="ders"><span>Türkçe</span><span class="on">Fen Bilimleri</span><span>Matematik</span><span>İngilizce</span><span>Sosyal Bilgiler</span></div><div class="bilgi" style="text-align:center">Bu dersler örnek bir programdan geliyor. Kendi programını sonra <b>Ayarlar</b>’da değiştirirsin.</div></div><div class="alt"><span class="bt">Fen Bilimleri’ni yaz ›</span><span class="bt2">Önce uygulamayı gezeyim</span></div></div>'
caps=['<b>1. Bu uygulama ne yapar?</b> İlk açılışta form yerine üç adımlı akış: simge, kısa ad ve tek cümle. Renkler, uygulamanın içindeki adım renkleriyle aynı.',
 '<b>2. Seni tanıyalım:</b> Yalnızca ad (isteğe bağlı) ve sınıf. Dönem ve yıl tarihten bulunur ve gösterilir; gerisi Ayarlar’a bırakılır.',
 '<b>3. İlk işin:</b> Öğrenci karşılamadan doğrudan ilk görevine geçer. İstemezse “Önce uygulamayı gezeyim” ile ana ekrana gider.']
row=''.join(f'<div><p class="cap">{c}</p>{s}</div>' for c,s in zip(caps,[s1,s2,s3]))
pc=f'<div style="margin-top:36px"><p class="cap" style="width:1100px;min-height:0"><b>Bilgisayarda</b> aynı ekranlar ortada dar bir sütun olarak açılır. Üç ekran boyunca Çantam gizlidir; karşılama bir kez görünür.</p><div class="pc"><div class="w">{dots(0)}<p class="ad">Öğrenme günlüğüm</p><h1>Okulda öğrendiklerin kalıcı olsun</h1><p class="lead">Her gün 10 dakika, üç adım:</p>{akis.replace("ok\">↓","ok\" style=\"height:12px\">")}</div></div></div>'
open('/home/user/6-Surum-2/taslak/karsilama-taslak.html','w').write(f'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="row">{row}</div>{pc}</body></html>')
