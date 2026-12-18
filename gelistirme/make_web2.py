# Claude'daki tek dosyalık uygulamadan web (PWA) sürümünü ve taşınabilir tek dosyayı üretir.
import shutil
src='/home/user/6-Surum-2/kaynak/index.html'; s=open(src).read()
shutil.copy(src,'/home/user/6-Surum-2/Ogrenme_Gunlugu_S2_tek_dosya.html')
import re
_v=int(re.search(r'og-surum2-v(\d+)',open('/home/user/6-Surum-2/github/sw.js').read()).group(1))+1
SURUM=f'v{_v}'
head='''<script>window.SURUM='SURUMX';</script>
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#3552c9">
<link rel="icon" type="image/png" href="simge/simge-192.png">
<link rel="apple-touch-icon" href="simge/simge-180.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Günlüğüm 2">
</head>'''
tail='''<script>
// Web sürümü: internetsiz çalışma ve yayından kaldırılma denetimi
(function(){
 if(!('serviceWorker' in navigator)||!/^https?:$/.test(location.protocol))return;
 navigator.serviceWorker.register('sw.js').catch(()=>{});
 // Yeni sürüm denetimi: uygulama her açıldığında ya da öne geldiğinde
 let uyarildi=false;
 const denetle=()=>{if(uyarildi||!navigator.onLine)return;fetch('sw.js',{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{
  const m=t.match(/og-surum2-(v\\d+)/);if(!m||m[1]===window.SURUM)return;uyarildi=true;
  const b=document.createElement('div');b.setAttribute('role','status');
  b.style.cssText='position:fixed;left:12px;right:12px;top:12px;z-index:9999;background:#eef2ff;border:2px solid #3552c9;color:#1b1f2a;border-radius:14px;padding:12px 14px;font:15px/1.5 Lexend,system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.18);display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap';
  b.innerHTML='<span><b>Uygulamanın yeni sürümü var.</b> Kayıtların yerinde kalır.</span><button style="font:inherit;font-weight:600;background:#3552c9;color:#fff;border:0;border-radius:10px;padding:8px 16px;cursor:pointer">Şimdi güncelle</button>';
  b.querySelector('button').onclick=()=>navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{}).then(()=>location.reload());
  document.body.appendChild(b)}).catch(()=>{})};
 denetle();document.addEventListener('visibilitychange',()=>{if(!document.hidden)denetle()});
 if(!navigator.onLine)return;
 fetch('durum.json',{cache:'no-store'}).then(r=>{
  if(r.status===404)return {durum:'kapali'};return r.ok?r.json():null}).catch(()=>null).then(d=>{
  if(!d||d.durum!=='kapali')return;
  const b=document.createElement('div');b.setAttribute('role','alert');
  b.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;background:#fff4ee;border:2px solid #b83c0f;color:#1b1f2a;border-radius:14px;padding:14px 16px;font:15px/1.5 Lexend,system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.18)';
  b.innerHTML='<b>Bu uygulama yayından kaldırıldı.</b> Kayıtların hâlâ bu cihazda. Kaybetmemek için şimdi <b>Ayarlar › Uygulama ayarları › Yedeğimi indir</b> ile yedeğini al. Bu uygulama bundan sonra internetsiz açılmayacak.';
  document.body.appendChild(b);
  navigator.serviceWorker.getRegistrations().then(rs=>rs.forEach(x=>x.unregister()));
  if(window.caches)caches.keys().then(ks=>ks.forEach(k=>caches.delete(k)));
 });
})();
</script>
</body>'''
assert s.count('</head>')>=1 and s.rstrip().endswith('</html>')
i=s.index('</head>'); s=s[:i]+head.replace('SURUMX',SURUM)+s[i+7:]
j=s.rindex('</body>'); s=s[:j]+tail+s[j+7:]
open('/home/user/6-Surum-2/web/index.html','w').write(s)
print('ok')
