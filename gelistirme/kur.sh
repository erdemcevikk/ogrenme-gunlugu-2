#!/bin/bash
# Yeni bir çalışma ortamında klasör düzenini kurar.
# Önce depo /home/user/6-Surum-2/github klasörüne indirilmiş olmalı.
set -e
D=$(cd "$(dirname "$0")" && pwd)
mkdir -p /home/user/6-Surum-2/kaynak /home/user/6-Surum-2/web /home/user/6-Surum-2/taslak
cp "$D/kaynak/index.html" /home/user/6-Surum-2/kaynak/index.html
echo "Hazır. Düzenlenecek dosya: /home/user/6-Surum-2/kaynak/index.html"
