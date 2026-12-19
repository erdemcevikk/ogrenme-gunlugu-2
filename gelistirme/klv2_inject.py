import json,base64,io
from PIL import Image
M=json.load(open('klv2/klv.json'))
ORDER=['bugun','yaz','tur','calis','gunluk','pek','plan','arac','odak','turler','rapor','ayarlar']
M.sort(key=lambda m:ORDER.index(m['id']))
tot=0;out=[]
for m in M:
    kare=[]
    for k in m['kare']:
        im=Image.open(k['f']).convert('RGB');b=io.BytesIO();im.save(b,'WEBP',quality=58,method=6);d=b.getvalue();tot+=len(d)
        kare.append({'i':'data:image/webp;base64,'+base64.b64encode(d).decode(),'c':k['c'],'x':k['x'],'y':k['y']})
    o={'id':m['id'],'grup':m['grup'],'ad':m['ad'],'alt':m['alt'],'basit':m['basit'],'kare':kare}
    if m.get('git'):o['git']=m['git']
    out.append(o)

SHARE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7.5 7.5 4.5-4.5 4.5 4.5"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>'
PLUS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>'
YUKLE={'id':'yukle','grup':'bas','ad':'Telefona yükle','alt':'Uygulamayı ana ekrana ekle; internetsiz de açılır','basit':1,'kare':[
 {'b':'Android · Chrome','g':'🌐','y':'Uygulamanın adresini Chrome’da aç','c':'Telefonda Chrome’u aç ve uygulamanın adresine git.'},
 {'b':'Android · Chrome','g':'⋮','y':'Sağ üstteki üç noktaya dokun','c':'Sağ üstteki ⋮ (üç nokta) menüsüne dokun.'},
 {'b':'Android · Chrome','g':PLUS,'y':'“Uygulamayı yükle” ya da “Ana ekrana ekle”','c':'“Uygulamayı yükle” ya da “Ana ekrana ekle”yi seç, sonra “Yükle”ye dokun.'},
 {'b':'iPhone · Safari','g':SHARE,'y':'Alttaki Paylaş düğmesine dokun','c':'iPhone’da Safari’yi kullan. Alttaki Paylaş düğmesine (yukarı ok çıkan kare) dokun.'},
 {'b':'iPhone · Safari','g':PLUS,'y':'“Ana Ekrana Ekle”, sonra “Ekle”','c':'Listeyi kaydırıp “Ana Ekrana Ekle”yi seç, sağ üstteki “Ekle”ye dokun.'},
 {'b':'Her telefonda','g':'✓','y':'Hep ana ekrandaki simgeden aç','c':'Bundan sonra uygulamayı hep ana ekrandaki simgeden aç. Tarayıcıda yazdıkların orada görünmeyebilir; gerekirse yedeğini taşı.'}]}
for k in YUKLE['kare']:k.update({'x':None,'y2':None})
out.insert(0,YUKLE)
_s=open('/home/user/6-Surum-2/kaynak/index.html').read();_a=_s.index('/*KLV-BASLA*/const KLV=')+len('/*KLV-BASLA*/const KLV=');_b=_s.index('/*KLV-BITIS*/')
_O={m['id']:m for m in json.loads(_s[_a:_b].rstrip(';'))}
SESLI={'id':'sesli','grup':'bas','ad':'Sesle yazmak','alt':'Yazmak yerine konuşarak yaz','basit':1,'kare':[
 {'b':'Telefon, tablet','g':'🎤','y':'Klavyedeki mikrofona dokun','c':'Yazma alanına dokun, açılan klavyedeki mikrofon simgesine dokun ve konuş.'},
 {'b':'Windows bilgisayar','g':'⊞','y':'Win + H tuşlarına birlikte bas','c':'Önce yazma alanına tıkla, sonra klavyede Windows tuşu ile H tuşuna birlikte bas ve konuş.'},
 {'b':'Mac bilgisayar','g':'⌨','y':'fn tuşuna iki kez bas','c':'Önce yazma alanına tıkla, sonra fn tuşuna iki kez bas ve konuş. İlk seferde Mac izin isteyebilir.'},
 {'b':'İpucu','g':'↵','y':'Her bilgiden sonra Enter','c':'Bir bilgiyi söyleyip bitirince Enter’a bas; yeni madde açılır. Uzun bir maddeyi sonradan da bölebilirsin.'}]}
for k in SESLI['kare']:k.update({'x':None,'y2':None})
out=[_O['hikaye'],out[0],SESLI,_O['guncelle'],_O['uyari']]+out[1:]
print('frames',sum(len(m['kare']) for m in out),'bytes',tot)
p='/home/user/6-Surum-2/kaynak/index.html';s=open(p).read()
a=s.index('/*KLV-BASLA*/');b=s.index('/*KLV-BITIS*/')
s=s[:a]+'/*KLV-BASLA*/const KLV='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';'+s[b:]
open(p,'w').write(s);print('size',len(s.encode()))
