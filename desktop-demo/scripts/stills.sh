#!/usr/bin/env bash
# Renders stills of a composition at some frames and puts them on one sheet, to check key moments fast.
# Usage: stills.sh <composition-id> <sheet.png> <frame> [frame ...]
# Run it in the project folder.
set -euo pipefail
id="${1:?usage: stills.sh <id> <sheet.png> <frame>...}"
sheet="${2:?sheet path}"
shift 2
tmp="$(mktemp -d "${TMPDIR:-/tmp}/stills.XXXXXX")"
i=0
for f in "$@"; do
  pnpm exec remotion still src/index.ts "$id" "$tmp/$(printf %03d $i).png" --frame="$f" >/dev/null
  i=$((i + 1))
done
cols=$(( $# < 3 ? $# : 3 ))
rows=$(( ($# + cols - 1) / cols ))
ffmpeg -v error -y -pattern_type glob -i "$tmp/*.png" -vf "scale=960:-1,tile=${cols}x${rows}:padding=8:color=white" -frames:v 1 "$sheet"
echo "$sheet (frames: $*)"
