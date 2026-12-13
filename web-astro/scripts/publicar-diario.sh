#!/bin/sh
# Tarea diaria en el servidor (cron a las 7:00 de Madrid):  0 7 * * * /ruta/meapunto-web/scripts/publicar-diario.sh
# Construye la web con las páginas que tocan hoy, la copia a la carpeta de nginx y avisa a los buscadores.
set -e
cd "$(dirname "$0")/.."
export LANZAMIENTO=AAAA-MM-DD   # el día en que sale la web nueva
export TZ=Europe/Madrid
git pull -q || true
npm ci --silent
npm run build --silent
rsync -a --delete dist/ /var/www/meapunto-web/   # la carpeta que sirva nginx para meapunto.online
node scripts/avisar-indexnow.mjs || true
