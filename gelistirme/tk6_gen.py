font=open('lexend.css').read()
CSS=font+"""
*{box-sizing:border-box}body{margin:0;background:#d9dde6;font-family:Lexend,sans-serif;color:#1b1f2a;padding:30px}
.row{display:flex;gap:30px;align-items:flex-start}
.cap{width:390px;font-size:16px;line-height:1.4;margin:0 0 12px;min-height:110px}.cap b{color:#3552c9}
.ph{width:390px;height:844px;background:#f5f6f8;border-radius:34px;border:10px solid #1c2030;overflow:hidden;position:relative}
.sc{padding:16px 16px 110px}
.stp{display:flex;gap:6px;margin-bottom:4px}.stp i{flex:1;height:5px;border-radius:3px;background:#dde1ea}.stp i.ok{background:#0d7a57}.stp i.on{background:#3552c9}
.stl{display:flex;justify-content:space-between;font-size:12px;color:#7a8396;margin-bottom:12px}.stl b{color:#1b1f2a}
.hd{display:flex;justify-content:space-between;align-items:flex-start}.hd h1{font-size:22px;margin:0}.q{width:34px;height:34px;border-radius:50%;border:1.5px solid #d7dce6;background:#fff;display:grid;place-items:center;color:#3552c9;font-weight:700}
.sub{font-size:14px;color:#4d5566;margin:3px 0 12px}
.kart{background:#fff8e1;border-left:5px solid #e8b931;border-radius:12px;padding:9px 12px;margin-bottom:14px}
.kart small{font-size:11px;font-weight:700;color:#8a6a00;letter-spacing:.03em}.kart p{margin:2px 0 0;font-size:15.5px;font-weight:600}
.strip{background:#fff8e1;border-left:5px solid #e8b931;border-radius:12px;padding:8px 12px;margin-bottom:12px;display:flex;justify-content:space-between;gap:10px;align-items:center}
.strip p{margin:0;font-size:14px;font-weight:600;line-height:1.3}.strip small{display:block;font-size:11.5px;color:#8a6a00;font-weight:700;margin-top:3px}
.strip a{font-size:12.5px;color:#3552c9;font-weight:600;white-space:nowrap}
.qq{font-size:16px;font-weight:700;margin:0 0 10px}
.op{background:#fff;border:1.5px solid #d7dce6;border-radius:14px;padding:11px 12px;margin-bottom:8px;display:flex;gap:10px;align-items:flex-start}
.op .r{flex:none;width:20px;height:20px;border-radius:50%;border:2px solid #b8bfcc;margin-top:2px}
.op b{display:block;font-size:15px}.op span{font-size:13px;color:#4d5566}
.op.on{border:2px solid #3552c9;background:#eef1fc}.op.on .r{border:6px solid #3552c9}
.op .oner{display:inline-block;color:#fff!important;font-size:11px;font-weight:700;background:#0d7a57;color:#fff;border-radius:8px;padding:1px 7px;margin-left:6px;vertical-align:2px}
.ayr{font-size:13px;color:#3552c9;font-weight:600;margin:6px 0 0}
.not{font-size:12.5px;color:#4d5566;margin:12px 2px 0}
.prog{display:flex;align-items:center;gap:8px;margin:0 0 10px;font-size:13px;color:#4d5566;font-weight:600}
.prog i{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12.5px;border:2px solid #d7dce6;background:#fff;color:#7a8396}
.prog i.ok{background:#0d7a57;border-color:#0d7a57;color:#fff}.prog i.on{border-color:#3552c9;color:#3552c9}
.prog u{flex:0 0 16px;height:2px;background:#d7dce6;text-decoration:none}
.al{background:#fff;border:1.5px solid #d7dce6;border-radius:16px;padding:11px 12px;margin-bottom:10px}
.al.on{border:2.5px solid #3552c9;box-shadow:0 0 0 4px #e3e8fb}.al.ok{border-color:#0d7a57;background:#f3faf6}
.al .h{display:flex;justify-content:space-between;align-items:center;font-size:15px;font-weight:700}
.al .h em{font-style:normal;font-size:12.5px;font-weight:600;color:#3552c9}
.al.ok .h em{color:#0d7a57}
.al .tx{margin-top:8px;border:1.5px solid #d7dce6;border-radius:10px;background:#fff;min-height:54px;padding:8px 10px;font-size:14.5px;color:#1b1f2a}
.al .tx.e{color:#9aa3b5}
.al.ok .tx{border:0;background:transparent;padding:4px 0 0;min-height:0}
.ip{margin-top:8px;background:#eef1fc;border-radius:10px;padding:8px 10px;font-size:13px;line-height:1.4}.ip b{color:#3552c9}
.opt{border:1.5px dashed #b8bfcc;border-radius:14px;padding:10px 12px;font-size:14px;color:#4d5566}.opt b{color:#3552c9}
.opt small{display:inline-block;font-size:11px;font-weight:700;background:#eceff4;border-radius:8px;padding:1px 7px;margin-right:6px;color:#4d5566}
.bar{position:absolute;left:0;right:0;bottom:0;background:#fff;border-top:1px solid #e2e5ec;padding:12px 16px 18px;display:flex;gap:10px;align-items:center}
.b{flex:1;text-align:center;border-radius:14px;padding:13px;font-weight:700;font-size:15.5px}
.b.g{flex:0 0 auto;border:1.5px solid #d7dce6;background:#fff;color:#3552c9;padding:13px 14px}
.b.p{background:#3552c9;color:#fff}.b.d{background:#c9cfdb;color:#fff}.b.ok{background:#0d7a57;color:#fff}
.done{margin-top:6px;text-align:center;font-size:13px;color:#0d7a57;font-weight:600}
.pin{position:absolute;width:24px;height:24px;border-radius:50%;background:#e2483d;color:#fff;font-size:13px;font-weight:700;display:grid;place-items:center;z-index:5;box-shadow:0 0 0 3px #fff}
"""
def steps(on):
    return f'<div class="stp"><i class="ok"></i><i class="on"></i><i></i></div><div class="stl"><span>✓ Yaz</span><b>Kartla çalış</b><span>Bitti</span></div>'
CARD='İletken, elektrik akımını iyi ileten maddedir.'
def ph(body,bar,pins=''):return f'<div class="ph"><div class="sc">{body}</div><div class="bar">{bar}</div>{pins}</div>'
def pin(x,y,n):return f'<div class="pin" style="left:{x}px;top:{y}px">{n}</div>'
# 1 teknik seçme
s1=ph(steps(1)+f'''<div class="hd"><h1>Nasıl çalışacaksın?</h1><div class="q">?</div></div><p class="sub">İsteğe bağlı, 3–5 dakika.</p>
<div class="kart"><small>SENİN KARTIN · NEYİN NE OLDUĞU</small><p>{CARD}</p></div>
<p class="qq">Bu bilgiyi nasıl öğrenirsin?</p>
<div class="op on"><i class="r"></i><div><b>Kendi cümlemle tanımlayarak <span class="oner">Önerilen</span></b><span>Kavram kartını doldur: tanım, örnek, örnek olmayan</span><p class="ayr">▸ Ayrıntı</p></div></div>
<div class="op"><i class="r"></i><div><b>Bağlantılarını çizerek</b><span>Mini kavram haritası çiz</span></div></div>
<div class="op"><i class="r"></i><div><b>Benzeriyle karşılaştırarak</b><span>Artı-eksi tablosu yap</span></div></div>
<p class="not">Önerilen, kartının türüne göre seçildi. İstersen başkasını seç.</p>''',
'<div class="b g">Şimdi değil</div><div class="b p">Bununla çalış ›</div>','')
# 2 çalışma başı
def strip():return f'<div class="strip"><div><p>{CARD}</p><small>KAVRAM KARTINI DOLDUR · 3 ADIM</small></div><a>Tekniği değiştir</a></div>'
def prog(a):
    out=[]
    for i in range(3):
        c='ok' if i<a else 'on' if i==a else ''
        out.append(f'<i class="{c}">{"✓" if i<a else i+1}</i>')
    return '<div class="prog">'+'<u></u>'.join(out)+f'<span style="margin-left:6px">{a}/3 dolduruldu</span></div>'
A=[('Tanım','Kendi cümlemle, bu nedir?','Elektriği kolayca geçiren madde.'),('Bir örnek','Kendin bul','Bakır kablo'),('Örnek olmayan bir şey','Benzeyen ama örnek olmayan','Plastik kablo kılıfı')]
def al(i,st,ip=False):
    n,q,v=A[i]
    if st=='ok':return f'<div class="al ok"><div class="h"><span>{i+1}. {n}</span><em>✓ Tamam</em></div><div class="tx">{v}</div></div>'
    if st=='on':return f'<div class="al on"><div class="h"><span>{i+1}. {n} · <span style="font-weight:500;color:#4d5566">{q}</span></span><em>Takıldım</em></div><div class="tx e">Buraya yaz…</div>'+('<div class="ip"><b>İpucu:</b> Evdeki kabloları düşün: içindeki tel neden yapılmış?</div>' if ip else '')+'</div>'
    return f'<div class="al"><div class="h"><span>{i+1}. {n} · <span style="font-weight:500;color:#4d5566">{q}</span></span><em>Takıldım</em></div><div class="tx e">Buraya yaz…</div></div>'
OPT='<div class="opt"><small>İsteğe bağlı</small><b>+ Daha fazla yaz</b><br>Boş kalanlar pekiştirmede sana sorulur.</div>'
s2=ph(steps(1)+'<div class="hd"><h1>Şimdi çalış</h1><div class="q">?</div></div><div style="height:10px"></div>'+strip()+prog(0)+al(0,'on')+al(1,'')+al(2,'')+OPT,
'<div class="b g">Şimdilik bırak</div><div class="b d">Kartı tamamla</div>',pin(4,150,'1')+pin(4,232,'2')+pin(300,188,'3')+pin(4,620,'4')+pin(4,770,'5'))
s3=ph(steps(1)+'<div class="hd"><h1>Şimdi çalış</h1><div class="q">?</div></div><div style="height:10px"></div>'+strip()+prog(1)+al(0,'ok')+al(1,'on',True)+al(2,'')+OPT,
'<div class="b g">Şimdilik bırak</div><div class="b d">Kartı tamamla</div>')
s4=ph(steps(1)+'<div class="hd"><h1>Şimdi çalış</h1><div class="q">?</div></div><div style="height:10px"></div>'+strip()+prog(3)+al(0,'ok')+al(1,'ok')+al(2,'ok')+OPT,
'<div class="b g">Şimdilik bırak</div><div class="b ok">Kartı tamamla ✓</div>')
caps=['<b>1. Teknik seçme: tek soru.</b> Her cevap bir tekniğe bağlı; önerilen önceden seçili. Ayrıntılar kapalı. Ekran kaydırmadan sığıyor.',
'<b>2. Çalışma başı.</b> (1) Kart ve teknik ince bir şeritte. (2) 0/3 ilerleme. (3) Her alanın yanında kendi “Takıldım” ipucu. (4) Şu an yazılan alan mavi çerçeveli. (5) İsteğe bağlı kısım kesikli çerçevede.',
'<b>3. Bir alan dolunca</b> yeşil ✓ alır ve kısalır; sıradaki alan vurgulanır. “Takıldım”a dokununca yalnızca o alanın ipucu açılır.',
'<b>4. Üç alan dolunca</b> “Kartı tamamla” yeşile döner. Alt çubuk hiçbir alanın üstüne binmez.']
html=f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="row">'+''.join(f'<div><p class="cap">{c}</p>{s}</div>' for c,s in zip(caps,[s1,s2,s3,s4]))+'</div></body></html>'
open('tk6.html','w').write(html)
