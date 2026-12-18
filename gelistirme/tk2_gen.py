font=open('lexend.css').read()
CSS=font+"""
*{box-sizing:border-box}body{margin:0;background:#d9dde6;font-family:Lexend,sans-serif;color:#1b1f2a;padding:30px}
.row{display:flex;gap:34px;align-items:flex-start}
.cap{width:390px;font-size:17px;line-height:1.4;margin:0 0 12px;min-height:96px}.cap b{color:#3552c9}
.ph{width:390px;height:800px;background:#f5f6f8;border-radius:34px;border:10px solid #1c2030;overflow:hidden;position:relative}
.sc{padding:14px 16px}
.bars{display:flex;gap:4px;margin:4px 0 10px}.bars i{flex:1;height:5px;border-radius:3px;background:#d7dce6}.bars i.ok{background:#0d7a57}.bars i.on{background:#3552c9}
.ust{display:flex;justify-content:space-between;font-size:14px;color:#4d5566;margin-bottom:10px}.ust b{color:#1b1f2a}
.stage{position:relative;height:200px;margin-bottom:14px}
.card{position:absolute;inset:0 26px 0 0;background:#fff7d6;border:2px solid #e8c547;border-radius:18px;padding:16px;box-shadow:0 6px 18px rgba(20,30,60,.12)}
.card small{display:block;font-size:12px;font-weight:700;color:#8a6d00;letter-spacing:.04em;margin-bottom:8px}
.card p{margin:0;font-size:19px;font-weight:700;line-height:1.35}
.peek{position:absolute;top:12px;bottom:12px;right:0;width:40px;background:#fff7d6;border:2px solid #e8c547;border-radius:16px 0 0 16px;opacity:.7}
.peekl{position:absolute;top:12px;bottom:12px;left:-16px;width:22px;background:#fff7d6;border:2px solid #e8c547;border-radius:0 16px 16px 0;opacity:.55}
.mv{transform:translateX(-255px) rotate(-8deg);opacity:1;background:#fff3c2}
.under{position:absolute;inset:0 26px 0 0;background:#fff7d6;border:2px solid #e8c547;border-radius:18px;padding:16px}
.hint{display:flex;align-items:center;justify-content:center;gap:8px;font-size:13px;color:#4d5566;margin:-4px 0 12px}
.hint span{display:inline-flex;align-items:center;gap:4px;background:#eef1fc;color:#3552c9;border-radius:12px;padding:3px 9px;font-weight:600}
h3{font-size:17px;margin:0 0 10px}
.op{display:flex;gap:10px;align-items:center;background:#fff;border:1.5px solid #d7dce6;border-radius:14px;padding:10px 12px;margin-bottom:8px}
.op i{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;color:#fff;font-style:normal;flex:none;font-size:15px}
.op b{display:block;font-size:15px}.op small{color:#4d5566;font-size:12px}
.op.sel{border-color:#3552c9;background:#eef1fc}
.alt{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;gap:10px;padding:12px 16px;background:#fff;border-top:1px solid #d7dce6}
.b{border-radius:12px;padding:12px 16px;font-weight:700;font-size:15px;border:1.5px solid #d7dce6;background:#fff;color:#3552c9}
.b.p{background:#3552c9;color:#fff;border-color:#3552c9}
.q{background:#fff;border:1.5px solid #d7dce6;border-radius:16px;padding:14px;margin-bottom:12px}
.q small{color:#4d5566;font-size:12px;font-weight:700}.q p{margin:6px 0 0;font-size:18px;font-weight:700}
.tx{background:#fff;border:1.5px solid #d7dce6;border-radius:12px;padding:12px;color:#8a909c;font-size:14px;height:80px}
.pk{display:block;width:100%;text-align:left;border-radius:14px;padding:12px 14px;margin-bottom:8px;font-weight:700;font-size:15px;border:1.5px solid}
.pk small{float:right;font-weight:500;font-size:12px}
.not{font-size:13px;color:#4d5566;background:#fff;border:1.5px dashed #b9c0cf;border-radius:12px;padding:10px;margin-top:6px}
.pc{width:640px;height:420px;background:#f5f6f8;border-radius:14px;border:1px solid #c5cad6;padding:24px;position:relative}
.kbd{display:inline-block;border:1.5px solid #b9c0cf;border-bottom-width:3px;border-radius:6px;padding:1px 7px;font-size:13px;background:#fff;font-weight:700}
"""
def ops(sel=None):
    L=[('Neyin ne olduğu','Bir şeyin ne olduğunu anlatır','#0d7a57','⌕'),('Akılda tutulacaklar','Ad, tarih, yer gibi aynen hatırlanan','#3552c9','◆'),('İşin kuralı','“Eğer … ise …” diye söylenebilir','#a35200','→'),('Emin değilim','İlk pekiştirmede yeniden düşünürsün','#8a909c','?')]
    return ''.join(f'<div class="op {"sel" if a==sel else ""}"><i style="background:{c}">{g}</i><span><b>{a}</b><small>{d}</small></span></div>' for a,d,c,g in L)
def bars(n,ok,on):return '<div class="bars">'+''.join(f'<i class="{"ok" if i<ok else "on" if i==on else ""}"></i>' for i in range(n))+'</div>'
def ph(x,alt=''):return f'<div class="ph"><div class="sc">{x}</div>{alt}</div>'
s1=ph(bars(3,0,0)+'<div class="ust"><span><b>Türünü seç</b> · Fen Bilimleri</span><span>Kart 1 / 3</span></div><div class="stage"><div class="peek"></div><div class="card"><small>SENİN YAZDIĞIN BİLGİ</small><p>Devre elemanları: pil, ampul, anahtar ve kablo.</p></div></div><div class="hint"><span>‹ kaydır ›</span> ya da alttaki düğmeler</div><h3>Bu bilgi hangisine benziyor?</h3>'+ops(),'<div class="alt"><span class="b">‹ Önceki</span><span class="b p">Sonraki ›</span></div>')
s2=ph(bars(3,1,1)+'<div class="ust"><span><b>Türünü seç</b> · Fen Bilimleri</span><span>Kart 2 / 3</span></div><div class="stage"><div class="peek"></div><div class="under"><small style="display:block;font-size:12px;font-weight:700;color:#8a6d00;margin-bottom:8px">SENİN YAZDIĞIN BİLGİ</small><p style="margin:0;font-size:19px;font-weight:700">İletken: elektriği ileten madde. Örneğin bakır.</p></div><div class="card mv"><small>SENİN YAZDIĞIN BİLGİ</small><p>Devre elemanları: pil, ampul, anahtar ve kablo.</p></div></div><div class="hint"><span>✓ Akılda tutulacaklar</span> kaydedildi</div><h3>Bu bilgi hangisine benziyor?</h3>'+ops(),'<div class="alt"><span class="b">‹ Önceki</span><span class="b p">Sonraki ›</span></div>')
s3=ph(bars(5,1,1)+'<div class="ust"><span><b>Pekiştir</b></span><span>Kart 2 / 5 · yaklaşık 8 dk</span></div><div class="stage" style="height:170px"><div class="peek"></div><div class="peekl"></div><div class="card" style="background:#fff;border-color:#d7dce6"><small style="color:#4d5566">SORU · 8 GÜN ÖNCE · İNGİLİZCE</small><p>“pillow” kelimesi hakkında ne hatırlıyorsun?</p></div></div><div class="hint"><span>‹ kaydır ›</span> önceki / sonraki kart</div><div class="tx">İstersen buraya yaz (isteğe bağlı)</div>','<div class="alt"><span class="b">‹ Önceki</span><span class="b p">Cevabı göster</span></div>')
s4=ph(bars(5,1,1)+'<div class="ust"><span><b>Pekiştir</b></span><span>Kart 2 / 5</span></div><div class="q"><small>SORU</small><p>“pillow” kelimesi hakkında ne hatırlıyorsun?</p></div><div class="card" style="position:static;margin:0 0 14px"><small>SENİN KARTIN · AKILDA TUTULACAKLAR</small><p>“pillow” yastık demektir.</p></div><h3>Ne kadar hatırladın?</h3><span class="pk" style="border-color:#0d7a57;color:#0d7a57;background:#e6f4ee">Hatırladım<small>7 gün sonra</small></span><span class="pk" style="border-color:#a35200;color:#a35200;background:#fff3e6">Kısmen<small>2 gün sonra</small></span><span class="pk" style="border-color:#b42318;color:#b42318;background:#fdecea">Hatırlamadım<small>yarın</small></span><div class="not">Bu ekranda kaydırma kapalı: karar yalnızca düğmeyle verilir, yanlışlıkla puanlama olmaz.</div>')
caps=['<b>1. Türünü seç:</b> Üstte Story gibi parçalı bir çubuk. Sağda sıradaki kartın kenarı görünür; böylece kaydırılabildiği anlaşılır. Düğmeler yerinde durur.',
 '<b>2.</b> Tür seçilince ya da kart sola kaydırılınca kart kayar ve sıradakine geçilir. Çubuğun bir parçası yeşile döner.',
 '<b>3. Pekiştir, ön yüz:</b> Kartlar arasında sağa sola kaydırarak önceki ya da sonraki karta geçilebilir. Kartı çevirmek “Cevabı göster” ile.',
 '<b>4. Arka yüz:</b> “Ne kadar hatırladın?” kararı yalnız düğmeyle. Bu ekranda kaydırma kapalı.']
row=''.join(f'<div><p class="cap">{c}</p>{s}</div>' for c,s in zip(caps,[s1,s2,s3,s4]))
pc=f'<div style="margin-top:36px"><p class="cap" style="width:900px;min-height:0"><b>Bilgisayarda</b> kaydırma yok; aynı işi klavyede <span class="kbd">←</span> <span class="kbd">→</span> okları ve ekrandaki düğmeler görür. Yazı kutusu seçiliyken oklar metinde gezinir, kart değiştirmez.</p></div>'
open('/home/user/6-Surum-2/taslak/kaydirma-taslak.html','w').write(f'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="row">{row}</div>{pc}</body></html>')
