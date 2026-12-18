import re
exec(open('tk4_gen.py').read().split("T={'sozel'")[0])
CSS+="""
.dh{display:flex;justify-content:space-between;align-items:center;margin:16px 2px 8px;font-size:14px;font-weight:700;color:#4d5566}
.dh span{font-weight:500;font-size:13px}
.kk{position:relative;background:#fff;border:1.5px solid #d7dce6;border-radius:16px;padding:12px 14px 11px 20px;margin-bottom:9px;overflow:hidden}
.kk::before{content:'';position:absolute;left:0;top:0;bottom:0;width:7px;background:var(--c)}
.kk .tg{display:inline-block;font-size:11.5px;font-weight:700;border-radius:10px;padding:3px 8px;color:var(--c);background:var(--b)}
.kk h4{margin:6px 0 2px;font-size:16.5px}
.kk p{margin:0;font-size:13.5px;color:#4d5566;line-height:1.4;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}
.kk .st{display:flex;gap:12px;margin-top:9px;font-size:12px;color:#4d5566;align-items:center}
.kk .st i{font-style:normal;display:inline-flex;align-items:center;gap:4px}
.kk .st i.ok{color:#0d7a57;font-weight:600}.kk .st i.no{color:#9aa3b5}
.kk .ch{position:absolute;right:12px;top:12px;color:#9aa3b5;font-size:18px}
.kk.eks{border:2px solid #c26a00;--c:#c26a00;--b:#fdf0e0}
.kk.eks .tg{color:#8a4b00}
.kk .eb{display:inline-block;margin-top:9px;background:#a35200;color:#fff;border-radius:10px;padding:7px 12px;font-size:13.5px;font-weight:700}
.big .kk{padding:18px 18px 16px 26px}.big .kk h4{font-size:20px}.big .kk p{-webkit-line-clamp:3;font-size:15px}
.ann{position:relative;margin:0 0 0 0}
.lbl{display:flex;gap:8px;align-items:flex-start;margin:10px 0 0;font-size:13.5px;line-height:1.4}
.lbl b{flex:none;width:22px;height:22px;border-radius:50%;background:#3552c9;color:#fff;font-size:12px;display:grid;place-items:center}
.pin{position:absolute;width:22px;height:22px;border-radius:50%;background:#3552c9;color:#fff;font-size:12px;font-weight:700;display:grid;place-items:center;box-shadow:0 0 0 3px #f5f6f8}
.dim{position:absolute;inset:0;background:rgba(20,24,36,.45)}
.sh{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:24px 24px 0 0;padding:10px 18px 22px}
.sh .grab{width:40px;height:5px;border-radius:3px;background:#d7dce6;margin:0 auto 14px}
.sh h4{margin:6px 0 4px;font-size:20px}.sh .tx{font-size:15px;line-height:1.5;margin:0 0 12px}
.sh .mt{font-size:13px;color:#4d5566;margin:0 0 12px}
.yolk{display:flex;gap:6px;margin:0 0 14px}.yolk span{flex:1;text-align:center;font-size:12px;font-weight:600;border-radius:10px;padding:7px 2px;background:#f2f4f7;color:#4d5566}
.yolk span.ok{background:#e3f5ec;color:#0d7a57}
.ac{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.ac span{border:1.5px solid #d7dce6;border-radius:12px;padding:11px;text-align:center;font-size:14px;font-weight:600;color:#3552c9}
.ac span.p{grid-column:1/-1;background:#3552c9;color:#fff;border-color:#3552c9}
.ac span.del{color:#b3261e}
"""
T={'sozel':('Akılda tutulacaklar','#7a4ab8','#f1eafb'),'kavram':('Neyin ne olduğu','#1f6fb5','#e5f0fb'),'kural':('İşin kuralı','#b3412f','#fbe9e5')}
def kk(t,a,p,yz=True,tr=True,cal=None,pek=None,extra=''):
    if t is None:
        return f'<div class="kk eks"><span class="tg">Türü seçilmedi</span><h4>{a}</h4><p>{p}</p><span class="eb">Türünü seç ›</span><span class="ch">›</span></div>'
    n,c,b=T[t]
    cl=f'<i class="ok">✓ {cal}</i>' if cal else '<i class="no">○ Teknikle çalış (isteğe bağlı)</i>'
    pk=f'<i class="ok">✓ Pekiştirildi</i>' if pek else '<i>⏱ İlk pekiştirme yarın</i>'
    return f'<div class="kk" style="--c:{c};--b:{b}"><span class="tg">{n}</span><h4>{a}</h4><p>{p}</p><div class="st">{cl}{pk}</div><span class="ch">›</span>{extra}</div>'
K1=kk('kavram','Elektrik devresi','Pil, ampul, anahtar ve kablolardan oluşan, elektriğin dolaştığı kapalı yol.',cal='Kavram haritası')
K2=kk('kural','Büyük ünlü uyumu','Bir sözcükte kalın ünlüden sonra kalın, inceden sonra ince ünlü gelir.')
K3=kk(None,'Fiilimsiler','Fiilden türeyip cümlede isim, sıfat ya da zarf görevi gören sözcükler.')
K4=kk('sozel','Malazgirt Savaşı: 1071','Sultan Alparslan ile Bizans arasında; Anadolu’nun kapıları açıldı.')
head=f'<div class="top"><b>Öğrenme günlüğüm</b><span class="canta">Çantam</span></div><p class="hi" style="font-size:20px">Merhaba Elif</p><p class="dt">Perşembe, 17 Aralık</p>'
s1=f'''<div class="ph"><div class="sc">{head}<h3 style="margin-top:4px">Bugün yazdıkların · 4 kart <a>+ Başka ders</a></h3>
<div class="dh">Fen Bilimleri <span>1 kart</span></div>{K1}
<div class="dh">Türkçe <span>2 kart · 1’inin türü eksik</span></div>{K2}{K3}
<div class="dh">Sosyal Bilgiler <span>1 kart</span></div>{K4}</div></div>'''
big=kk('kavram','Elektrik devresi','Pil, ampul, anahtar ve kablolardan oluşan, elektriğin dolaştığı kapalı yol. Anahtar kapalıyken devre tamamlanır ve ampul yanar.',cal='Kavram haritası')
pins=[(14,20,'1'),(14,46,'2'),(14,92,'3'),(14,140,'4'),(330,22,'5')]
pinh=''.join(f'<span class="pin" style="left:{x-26}px;top:{y}px">{n}</span>' for x,y,n in pins)
s2=f'''<div class="ph"><div class="sc">{head.split('<p class="hi"')[0]}<p class="hi" style="font-size:20px">Bir kartın parçaları</p><p class="dt">Her kart, okulda öğrendiğin tek bir şey.</p>
<div class="big ann" style="margin-left:22px">{big}{pinh}</div>
<div class="lbl"><b>1</b><span><strong>Renkli şerit ve etiket:</strong> türün rengi ve takma adı. Öğrenme türleri, Türünü seç ve Pekiştir ekranlarıyla aynı.</span></div>
<div class="lbl"><b>2</b><span><strong>Kartın adı:</strong> kısa, kalın; listede ilk okunan şey.</span></div>
<div class="lbl"><b>3</b><span><strong>Yazdığın cümle:</strong> listede tek satır, kartı açınca tamamı.</span></div>
<div class="lbl"><b>4</b><span><strong>Durum satırı:</strong> teknikle çalıştın mı, pekiştirme ne zaman. Yeşil ✓ = yapıldı; gri = sırada ya da isteğe bağlı.</span></div>
<div class="lbl"><b>5</b><span><strong>›</strong> Kartın tamamı dokununca açılır.</span></div></div></div>'''
s3=f'''<div class="ph"><div class="sc">{head}<p class="hi" style="font-size:20px">Türü eksik kart</p><p class="dt">Yarım kalan iş kendini gösterir.</p>
<div class="dh">Türkçe <span>1’inin türü eksik</span></div>{K3}
<div class="lbl" style="margin-top:16px"><b>!</b><span>Türü seçilmeyen kart <strong>turuncu çerçeve</strong> ve “Türü seçilmedi” etiketiyle görünür. Turuncu, uygulamada “Türünü seç” adımının rengi.</span></div>
<div class="lbl"><b>›</b><span>“Türünü seç” düğmesi doğrudan o kartın tür seçimini açar; öğrenci baştan yazmaz.</span></div>
<div class="lbl"><b>✓</b><span>Tür seçilince kart kendi rengine döner; günün yolundaki “Türünü seç” adımı da ✓ olur.</span></div>
<div class="dh" style="margin-top:22px">Pekiştirildikten sonra</div>{kk('sozel','Malazgirt Savaşı: 1071','Sultan Alparslan ile Bizans arasında; Anadolu’nun kapıları açıldı.',pek=1)}
</div></div>'''
s4=f'''<div class="ph"><div class="sc">{head}<h3 style="margin-top:4px">Bugün yazdıkların · 4 kart</h3><div class="dh">Fen Bilimleri</div>{K1}{K2}</div><div class="dim"></div>
<div class="sh"><div class="grab"></div><span class="tg" style="display:inline-block;font-size:12px;font-weight:700;border-radius:10px;padding:3px 9px;color:#1f6fb5;background:#e5f0fb">Neyin ne olduğu · Kavram</span><h4>Elektrik devresi</h4>
<p class="tx">Pil, ampul, anahtar ve kablolardan oluşan, elektriğin dolaştığı kapalı yol. Anahtar kapalıyken devre tamamlanır ve ampul yanar.</p>
<p class="mt">Fen Bilimleri · Elektrik devreleri · 17 Aralık</p>
<div class="yolk"><span class="ok">✓ Yazıldı</span><span class="ok">✓ Türü seçildi</span><span class="ok">✓ Kavram haritası</span><span>Pekiştirme: yarın</span></div>
<div class="ac"><span class="p">Kavram haritamı aç ›</span><span>Düzenle</span><span>Türünü değiştir</span><span>Başka teknikle çalış</span><span class="del">Kartı sil</span></div></div></div>'''
caps=['<b>1. Bugün yazdıkların, derse göre:</b> Kartlar ders başlıkları altında toplanıyor; başlığın yanında kaç kart olduğu ve eksik varsa uyarısı. Her kart aynı kalıpta.',
 '<b>2. Bir kartın parçaları:</b> Solda türün renginde şerit, takma ad etiketi, kalın kart adı, tek satır cümle ve altta kısa durum satırı. Puan ya da yıldız yok.',
 '<b>3. Kartın durumları:</b> Türü eksik kart turuncu ve üzerinde “Türünü seç” düğmesiyle; pekiştirilen kartta yeşil ✓. Durum yalnızca renkle değil, yazıyla da söyleniyor.',
 '<b>4. Karta dokununca:</b> Alttan bir sayfa açılıyor: cümlenin tamamı, ders ve konu, kartın kendi yolu, en olası iş tek büyük düğmede; düzenleme ve silme altta.']
row=''.join(f'<div><p class="cap">{c}</p>{s}</div>' for c,s in zip(caps,[s1,s2,s3,s4]))
open('/home/user/6-Surum-2/taslak/kartlar-taslak.html','w').write(f'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="row">{row}</div></body></html>')
