# Geliştirme araçları (Sürüm 2)

Bu klasör uygulamanın kullanıcılarına görünmez. Uygulamada değişiklik yapacak kişi için bakım araçlarını saklar.

## İçindekiler

| Dosya | Ne işe yarar? |
|---|---|
| `kaynak/index.html` | Uygulamanın düzenlenen kaynak dosyası. Yayındaki `index.html` bundan üretilir. |
| `s2*.js` | Test betikleri. Uygulamayı telefon ve bilgisayar boyutunda bir öğrenci gibi kullanır; düğmeleri, taşmaları ve hataları denetler. |
| `klv2_cap.js`, `klv2_inject.py` | Kılavuzdaki ekran görüntülerini çeker ve uygulamaya yerleştirir. |
| `tk*_gen.py`, `lexend.css`, `icp.json` | Tasarım taslaklarını (telefon çizimlerini) üretir. |
| `make_web2.py`, `yayinla.sh` | Kaynaktan web sürümünü üretir, sürüm numarasını artırır ve yayımlar. |
| `kur.sh` | Yeni bir çalışma ortamında klasör düzenini kurar. |

## Kullanım

Gerekenler: Node.js ve Playwright (Chromium), Python 3 ve Pillow.

1. Depoyu `/home/user/6-Surum-2/github` klasörüne indirin, sonra `bash gelistirme/kur.sh` çalıştırın.
2. Değişiklikleri `/home/user/6-Surum-2/kaynak/index.html` dosyasında yapın.
3. Testleri bu klasörden çalıştırın, örneğin `node s2tour.js` (tam öğrenci turu). Çıktının sonunda `errs []` görünmeli.
4. Kılavuz görüntülerini yenilemek için: `node klv2_cap.js`, ardından `python3 klv2_inject.py`, sonra `node s2kl.js`.
5. Yayımlamak için: `bash yayinla.sh "Değişikliğin açıklaması"`.

Betikler `/home/user/6-Surum-2` klasör düzenini varsayar.
