#!/bin/sh
# 3 december 2026 (seo-techniek): favicon en app-iconen uit het officiële SocialNow-beeldmerk op egaal zwart #000.
# Het glanzende beeldmerk dat Marinus op 3 december koos voor het Google-profiel (optie A): 60 % van de breedte,
# iets boven het midden (32 px op 1080). Kleine favicons (16, 32) iets groter en gecentreerd, anders onleesbaar.
# Maskable binnen 56 % (veilige zone van 80 %). Niet hertekend of herkleurd, alleen geschaald.
# Gebruik: sh scripts/maak-iconen.sh [bron.png]   (vereist ImageMagick 7: magick of convert)
set -e
BRON="${1:-/Volumes/WORK/02-SOCIALNOW/07_MARKETING/google-profiel-20261203/_bron/beeldmerk-2026-transparant-1242x879.png}"
IM=$(command -v magick || command -v convert || echo /opt/ImageMagick/bin/convert)
P=public
T=$(mktemp -d)
"$IM" "$BRON" -trim +repage "$T/merk.png"
maak() { # maak <grootte> <breedte-in-procent> <uit> [omhoog-in-promille]
  binnen=$(( $1 * $2 / 100 )); op=$(( $1 * ${4:-0} / 1000 ))
  "$IM" -size "$1x$1" xc:'#000000' \( "$T/merk.png" -filter Lanczos -resize "${binnen}x" \) \
    -gravity center -geometry "+0-$op" -composite -alpha off -depth 8 -define png:color-type=2 -strip "$3"
}
maak 512 60 "$P/icon-512.png" 30
maak 192 60 "$P/icon-192.png" 30
maak 512 56 "$P/icon-maskable-512.png"
maak 192 60 "$P/favicon.png" 30
maak 96 64 "$P/favicon-96.png"
maak 48 70 "$T/f48.png"
maak 32 76 "$P/favicon-32.png"
maak 16 80 "$P/favicon-16.png"
maak 180 60 "$P/apple-touch-icon.png" 30
"$IM" "$P/favicon-16.png" "$P/favicon-32.png" "$T/f48.png" "$P/favicon.ico"
rm -rf "$T"
echo "[iconen] gemaakt uit $BRON"
