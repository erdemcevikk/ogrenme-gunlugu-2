#!/bin/bash
# Kaynaktaki uygulamayı web sürümüne çevirir, sürüm numarasını artırır ve GitHub'a gönderir.
# Kullanım: bash yayinla.sh "Değişikliğin kısa açıklaması"
set -e
D=$(cd "$(dirname "$0")" && pwd)
cd "$D" && python3 make_web2.py >/dev/null
cp /home/user/6-Surum-2/kaynak/index.html "$D/kaynak/index.html"
cp /home/user/6-Surum-2/web/index.html /home/user/6-Surum-2/github/
cd /home/user/6-Surum-2/github
v=$(grep -o 'og-surum2-v[0-9]*' sw.js | head -1 | grep -o '[0-9]*$'); sed -i "s/og-surum2-v$v/og-surum2-v$((v+1))/" sw.js; cp sw.js /home/user/6-Surum-2/web/
git add -A && git commit -q -m "$1" && git push -q origin main && echo "yayında: v$((v+1))"
