#!/usr/bin/env bash
# Usage: tools/slide.sh L07 6 [11 ...]   (run from ds/)
# Renders those PDF pages of a lecture to assets/slides/L07/p06.webp (1000px wide, WebP q70) and prints the size.
# Lxx reads "<DIR>/xx. <Title>.pdf". CN reads the handwritten class notes, QP the query processing assignment.
set -euo pipefail
L=$1; shift
DIR="/g/My Drive/College/4-2/Data Systems/2026"
case $L in
  CN) SRC="$DIR/Lectures/ClassNotesTillFeb-3rd.pdf";;
  QP) SRC="$DIR/Assignments/QPAssignment.pdf";;
  L*) SRC=$(ls "$DIR/Lectures/${L#L}. "*.pdf);;
esac
OUT="assets/slides/$L"; mkdir -p "$OUT"
TMP=$(mktemp -d)
for P in "$@"; do
  pdftoppm -f "$P" -l "$P" -scale-to-x 1000 -scale-to-y -1 -png "$SRC" "$TMP/s" >/dev/null 2>&1
  PNG=$(ls "$TMP"/s*.png | head -1)
  ffmpeg -loglevel error -y -i "$PNG" -c:v libwebp -quality 70 "$OUT/p$(printf %02d "$P").webp"
  rm -f "$TMP"/s*.png
  echo "$OUT/p$(printf %02d "$P").webp $(stat -c%s "$OUT/p$(printf %02d "$P").webp") bytes"
done
rm -rf "$TMP"
