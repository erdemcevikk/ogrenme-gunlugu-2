src=open('tk7_gen.py').read()
exec(src[:src.index('CARD_BX=')])
CSS+="""
.stp{display:flex;gap:6px;margin:0 0 4px}.stp i{flex:1;height:5px;border-radius:3px;background:#e2e5ec}.stp i.d{background:#0d7a57}.stp i.a{background:#3552c9}
.stl{display:flex;font-size:11.5px;color:#4d5566;margin-bottom:14px}.stl span{flex:1}.stl b{color:#1b1f2a}
.kart{background:#fff8e1;border:2px solid #f2c94c;border-radius:14px;padding:11px 13px;margin-bottom:4px}
.kart small{display:block;font-size:11px;letter-spacing:.06em;font-weight:700;color:#7a5a00;margin-bottom:4px}.kart div{font-size:17px;font-weight:700;line-height:1.35}
.vl{border-left:2px solid #c3cadb;margin-left:18px;padding:10px 0 2px 14px}
.pill{display:inline-block;background:#eef1fb;border:1.5px solid #9aa9e0;border-radius:999px;padding:7px 14px;font-weight:700;font-size:14.5px;margin-bottom:10px}
.gr{display:flex;gap:12px;align-items:center;background:#fff;border:2px solid #d7dce6;border-radius:16px;padding:12px 13px;margin-bottom:9px}
.gr .e{font-size:30px;width:44px;height:44px;display:grid;place-items:center;border-radius:12px;flex:none}
.gr b{display:block;font-size:16px}.gr span{font-size:13px;color:#4d5566;line-height:1.35;display:block}
.gr.z .e{background:#eef1fb}.gr.l .e{background:#fff1e6}.gr.g .e{background:#fdecf2}
.chipz{display:inline-flex;gap:6px;align-items:center;background:#eef1fb;border-radius:999px;padding:5px 11px;font-size:13px;font-weight:700;margin-bottom:10px}.chipz a{color:#3552c9;font-weight:600;margin-left:4px}
.op{display:flex;gap:10px;align-items:flex-start;background:#fff;border:1.5px solid #c9d2ea;border-radius:14px;padding:9px 11px;margin-bottom:7px;position:relative}
.op .r{width:20px;height:20px;border:2px solid #3552c9;border-radius:50%;flex:none;margin-top:1px}
.op.sel{border:2px solid #0d7a57;background:#f1faf6}.op.sel .r{border-color:#0d7a57;background:radial-gradient(#0d7a57 45%,#fff 50%)}
.op b{font-size:14px;line-height:1.3;display:block}.op small{font-size:11.5px;color:#4d5566}
.op .n{position:absolute;left:-26px;top:10px;width:18px;height:18px;border-radius:50%;background:#fff;border:1.5px solid #c3cadb;font-size:10.5px;display:grid;place-items:center;color:#4d5566;font-weight:700}
.oku{background:#f1faf6;border:1.5px solid #9fd6bf;border-radius:14px;padding:11px 13px;font-size:14px;line-height:1.5;margin-top:10px}
.oku small{display:block;font-size:11px;letter-spacing:.06em;font-weight:700;color:#0d7a57;margin-bottom:4px}
.tg{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:2px 9px;font-size:12.5px;font-weight:700;border:1.5px solid}
.tg.z{background:#eef1fb;border-color:#9aa9e0;color:#24369a}.tg.l{background:#fff1e6;border-color:#f0b27a;color:#8f4700}.tg.g{background:#fdecf2;border-color:#e9a3bd;color:#a0306e}
.lst{background:#fff;border:1.5px solid #e2e5ec;border-radius:14px;padding:4px 12px;margin-top:12px}.lst .h{font-size:13px;font-weight:700;padding:8px 0 4px;color:#4d5566}
.li{display:flex;align-items:center;gap:8px;padding:9px 0;border-top:1px solid #edf0f5;font-size:14px}.li b{flex:1}
"""
STP=lambda a:f'<div class="stp"><i class="d"></i><i class="a"></i><i></i></div><div class="stl"><span>✓ Yaz</span><span><b>Türünü seç {a}</b></span><span>Kartla çalış</span></div>'
KART='<div class="kart"><small>1. BİLGİ KARTI · 1 / 2</small><div>İletken, elektrik akımını iyi ileten maddedir.</div></div>'
s1=ph(STP('· 1/2')+KART+'''<div class="vl"><div class="pill">Bunu nasıl öğrendim?</div>
<div class="gr z"><div class="e">🧠</div><div><b>Zihnimle</b><span>Düşünerek, anlayarak öğrendiğim bir bilgi.<br>Ör. bir tanım, bir kural, bir problem</span></div></div>
<div class="gr l"><div class="e">✋</div><div><b>Elimle, bedenimle</b><span>Yaparak, alıştırarak öğrendiğim bir iş.<br>Ör. turnike atışı, cetvelle ölçmek</span></div></div>
<div class="gr g"><div class="e">❤️</div><div><b>Gönlümle</b><span>Benimseyip davranışıma yansıttığım bir şey.<br>Ör. çevreyi korumak, sırasını beklemek</span></div></div>
<p style="font-size:13px;color:#4d5566;margin:6px 0 0">Emin değilsen: <a style="color:#3552c9;font-weight:600">Bilmiyorum, örneklere bakayım</a></p></div>''',
'<div class="b g">Sonra yaparım</div><div class="b p" style="opacity:.45">Sonraki ›</div>',pin(330,250,'1')+pin(330,370,'2'))
OPS=[('…söyleyerek gösterebilirim.','Ör. “Türkiye’nin başkenti Ankara’dır.”'),('…yeni bir örneğini tanıyarak gösterebilirim.','Ör. “Bakır tel iletken mi?”'),('…yeni bir durumda uygulayarak gösterebilirim.','Ör. “Başka bir üçgenin açılarını bulurum.”'),('…görmediğim bir problemi çözerek gösterebilirim.','Ör. yeni bir kesir problemi'),('…başka bir derste de bu yolla çalışarak gösterebilirim.','Ör. “Okurken özet çıkarmak”'),('…bir iddiayı kanıtıyla tartarak gösterebilirim.','Ör. bir reklamdaki iddia')]
def ops(sel):return ''.join(f'<div class="op{" sel" if i==sel else ""}"><span class="n">{i+1}</span><span class="r"></span><div><b>{a}</b><small>{b}</small></div></div>' for i,(a,b) in enumerate(OPS))
s2=ph(STP('· 2/2')+KART+f'''<div class="vl" style="padding-left:30px"><div class="chipz">🧠 Zihnimle <a>Değiştir</a></div><br><div class="pill">Bunu öğrendiğimi …</div>{ops(-1)}</div>''',
'<div class="b g">‹ Geri</div><div class="b p" style="opacity:.45">Sonraki ›</div>',pin(4,226,'3')+pin(330,282,'4')+pin(4,330,'5'))
s3=ph(STP('· 2/2')+KART+f'''<div class="vl" style="padding-left:30px"><div class="op sel"><span class="n">2</span><span class="r"></span><div><b>…yeni bir örneğini tanıyarak gösterebilirim.</b><small>Ör. “Bakır tel iletken mi?”</small></div></div>
<div class="oku"><small>✓ OKUYUNCA</small>İletken, elektrik akımını iyi ileten maddedir. <b>Bunu öğrendiğimi yeni bir örneğini tanıyarak gösterebilirim.</b><br>Bu, <span class="tg z">🧠 Zihin</span> ile öğrenilen bir bilgi; adı <b>kavram</b>. Sonraki adımda sana kavram öğrenme teknikleri önerilecek.</div></div>
<div class="lst"><div class="h">Bugün yazdıkların · Fen Bilimleri</div>
<div class="li"><b>İletken</b><span class="tg z">🧠 Zihin · Kavram</span></div>
<div class="li"><b>Turnike atışı</b><span class="tg l">✋ El · Devinsel işlem</span></div>
<div class="li"><b>Çevreyi korumak</b><span class="tg g">❤️ Gönül · Tutum</span></div></div>''',
'<div class="b g">‹ Geri</div><div class="b p">Devam ›</div>',pin(330,438,'6')+pin(330,600,'7'))
caps=['<b>1. Önce üç kapı: Zihin, El, Gönül.</b> (1) Kartın altında tek soru: “Bunu nasıl öğrendim?” (2) Üç büyük seçenek, her birinde kısa açıklama ve örnek. El ya da Gönül seçilirse tür seçimi burada biter (devinsel işlem ya da tutum).',
'<b>2. Zihin seçildiyse altı şık, merdiven sırasıyla.</b> (3) Seçilen kapı üstte durur; “Değiştir” ile geri dönülür. (4) Bağlantı sözü: “Bunu öğrendiğimi …”. (5) Şıklar basitten karmaşığa sıralı (Gagné): söylemek → tanımak → uygulamak → çözmek; sonra zihni yönetmek ve sorgulamak. Şıklarda tür adı yok.',
'<b>3. Seçimden sonra ad öğretilir.</b> (6) “Okuyunca” kutusu cümleyi bütün okutur, sonra grubu ve akademik adı verir: “🧠 Zihin ile öğrenilen bir bilgi; adı kavram.” (7) Kart etiketleri her yerde <b>grup · akademik ad</b> olur; takma adlar kalkar.']
html=f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="row">'+''.join(f'<div><p class="cap">{c}</p>{s}</div>' for c,s in zip(caps,[s1,s2,s3]))+'</div></body></html>'
open('tk8.html','w').write(html)
