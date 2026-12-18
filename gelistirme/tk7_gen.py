src=open('tk6_gen.py').read()
CSS=src[src.index('font=open'):src.index('"""',src.index('CSS=font+"""')+12)+3]
exec(CSS)
CSS+="""
.top{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}.top a{color:#3552c9;font-weight:600;font-size:14.5px}
.top h1{font-size:21px;margin:0;flex:1;margin-left:10px}
.bx{background:#fff;border:1.5px solid #e2e5ec;border-radius:16px;padding:13px 14px;margin-bottom:12px}
.bx.ders{background:#eef5ff;border-color:#c9ddf5}
.bh{font-size:15px;font-weight:700;margin:0 0 8px;display:flex;justify-content:space-between;align-items:baseline}.bh span{font-size:12px;color:#4d5566;font-weight:500}
.lb{font-size:12.5px;color:#4d5566;margin:8px 0 4px;font-weight:600}
.in{background:#f2f4f8;border:1.5px solid #e2e5ec;border-radius:11px;padding:9px 11px;font-size:14.5px}
.in.ta{min-height:58px}
.rw{display:flex;align-items:center;gap:8px;padding:10px 0;border-top:1px solid #edf0f5}.rw:first-of-type{border-top:0}
.rw .k{font-size:12.5px;color:#4d5566;width:118px;flex:none}.rw .v{flex:1;font-size:14px;font-weight:600}.rw .v i{font-style:normal;display:inline-block;font-size:12.5px;border-radius:9px;padding:2px 8px;background:#e7f3ee;color:#0d7a57}
.rw a{color:#3552c9;font-size:13px;font-weight:600;white-space:nowrap}
.oz{font-size:14px;line-height:1.45}.oz b{font-weight:600}
.on2{font-size:12px;color:#4d5566;margin:8px 0 0}
.sil{display:block;text-align:center;color:#b42318;font-size:13.5px;font-weight:600;margin:18px 0 0;text-decoration:underline}
.sg{font-size:12.5px;color:#4d5566;text-align:center;margin:6px 0 0}
.hg{display:grid;gap:6px}.hg .lb{margin:4px 0 2px}
.hp{background:#fff;border:1px dashed #b9c4ea;border-radius:10px;padding:8px 10px;font-size:13.5px;margin-top:8px}
.ak{border-top:1px solid #dbe5f3;padding:8px 0}.ak:first-child{border-top:0}.ak b{font-size:13.5px}
.note2{background:#fff;border:1px solid #c9ddf5;border-radius:10px;padding:7px 10px;font-size:12.5px;color:#2c4a7a;margin-bottom:10px}
.toast{background:#1c2030;color:#fff;border-radius:12px;padding:9px 12px;font-size:13px;margin-bottom:10px}
"""
def ph(body,bar,pins=''):return f'<div class="ph"><div class="sc">{body}</div><div class="bar">{bar}</div>{pins}</div>'
def pin(x,y,n):return f'<div class="pin" style="left:{x}px;top:{y}px">{n}</div>'
TOP=lambda t,back='‹ Kart':f'<div class="top"><a>{back}</a><h1>{t}</h1><div class="q">?</div></div>'
CARD_BX='''<div class="bx"><div class="bh">Bu kart</div>
<div class="lb">Kart adı</div><div class="in">İletken elektrik akımını</div>
<div class="lb">Öğrendiğim bilgi</div><div class="in ta">İletken, elektrik akımını iyi ileten maddedir.</div>
<div style="height:6px"></div>
<div class="rw"><span class="k">Türü</span><span class="v"><i>Neyin ne olduğu</i></span><a>Değiştir ›</a></div>
<div class="rw"><span class="k">Nasıl öğreniyorum</span><span class="v">Kavram kartını doldur</span><a>Değiştir ›</a></div>
<div class="rw"><span class="k">Cevaplarım</span><span class="v">3 alan dolu</span><a>Düzelt ›</a></div></div>'''
DERS_BX='''<div class="bx ders"><div class="bh">Fen Bilimleri dersi <span>bütün kartlar için ortak</span></div>
<div class="oz"><b>Konu:</b> Elektrik devreleri · <b>Ünite:</b> 3<br><b>Hedef:</b> var · <b>Dersin adımları:</b> 2 bölüm</div>
<div class="rw" style="border-top:1px solid #dbe5f3;margin-top:8px"><span class="v" style="font-weight:500;font-size:13px">Konu, hedef ve adımları düzenle</span><a>Aç ›</a></div></div>'''
s1=ph(TOP('Kaydı düzenle')+CARD_BX+DERS_BX+'<a class="sil">Bu kartı sil</a>','<div class="b g">Vazgeç</div><div class="b p">Kaydet</div>',
 pin(262,14,'1')+pin(4,74,'2')+pin(4,306,'3')+pin(4,470,'4')+pin(118,566,'5')+pin(300,770,'6'))
s2=ph(TOP('Kaydı düzenle')+'<div class="toast">✓ Değişikliklerin kaydedildi. Türünü seçiyorsun.</div>'+'<div style="opacity:.45">'+CARD_BX+'</div>','<div class="b g">Vazgeç</div><div class="b p">Kaydet</div>')
DERS2='''<div class="note2">Buradaki değişiklikler Fen Bilimleri dersinde bugün yazdığın <b>bütün kartlar</b> için geçerli.</div>
<div class="bx"><div class="bh">Konu</div><div class="lb">Konu</div><div class="in">Elektrik devreleri</div><div class="lb">Ünite no</div><div class="in" style="width:90px">3</div></div>
<div class="bx"><div class="bh">Hedefim <span>isteğe bağlı</span></div><div class="hg">
<div class="lb">1. Hangi durumda?</div><div class="in">Kitaba bakmadan</div>
<div class="lb">2. Neyi?</div><div class="in">iletken maddeleri</div>
<div class="lb">3. Ne yapacağım?</div><div class="in">sayarım</div>
<div class="lb">4. Ne kadar iyi?</div><div class="in">5 örnekten 4’ünde</div></div>
<div class="hp"><span style="color:#4d5566">Hedefim:</span> <b>Kitaba bakmadan, iletken maddeleri 5 örnekten 4’ünde sayarım.</b></div></div>
<div class="bx"><div class="bh">Dersin adımları <span>2 bölüm</span></div>
<div class="ak"><b>1. Konu anlatımı</b> · Elektrik devresi<div class="in" style="margin-top:4px;font-size:13.5px">İletken maddeler akımı geçirir.</div></div>
<div class="ak"><b>2. Deney / gözlem</b><div class="in" style="margin-top:4px;font-size:13.5px">Plastik akımı geçirmez.</div></div></div>'''
s3=ph(TOP('Fen Bilimleri dersi','‹ Kaydı düzenle')+DERS2,'<div class="b g">Vazgeç</div><div class="b p">Tamam</div>')
S1='''<div class="bx"><div class="bh">Bu kart</div><div class="lb">Kart adı</div><div class="in">İletken elektrik akımını</div></div><div style="height:420px"></div><a class="sil">Bu kartı sil</a>
<div class="bx" style="background:#fff4f2;border-color:#f1c9c2;text-align:center;margin-top:10px"><div style="font-size:14px;margin-bottom:8px">Kart ve onunla yaptığın çalışma silinecek. Emin misin?</div><div style="display:flex;gap:8px;justify-content:center"><span class="b g" style="color:#b42318;flex:0 0 auto">Evet, sil</span><span class="b g" style="flex:0 0 auto">Vazgeç</span></div></div>'''
caps=['<b>1. Kaydı düzenle: kısa ve iki katmanlı.</b> (1) Diğer ekranlardaki gibi üst şerit ve ? yardımı. (2) <b>Bu kart</b>: ad ve bilgi yazılır. (3) Tür, nasıl öğrendiği ve cevaplar tek satırlarda, “Değiştir ›” ile. (4) <b>Dersin bilgileri</b> ayrı mavi kutuda, tek satır özet. (5) Silme en altta, küçük ve uzak. (6) Sabit çubukta Vazgeç ve mavi Kaydet.',
'<b>2. “Değiştir ›”e dokununca</b> değişiklikler önce kaydedilir ve bu kısa bir notla söylenir; sonra o adımın ekranı açılır. Öğrenci yaptığı değişikliğin kaybolup kaybolmadığını merak etmez.',
'<b>3. Dersin bilgileri ayrı sayfada.</b> Üstteki not, değişikliğin o dersin bütün kartlarını etkilediğini söyler. Konu, hedef (1–4 numaralı) ve dersin adımları burada. “Tamam” Kaydı düzenle’ye döner.']
html=f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="row">'+''.join(f'<div><p class="cap">{c}</p>{s}</div>' for c,s in zip(caps,[s1,s2,s3]))+'</div></body></html>'
open('tk7.html','w').write(html)
