#!/usr/bin/env bash
# Makes a contact sheet of a video: frames at a fixed rate in a grid, each with its time when ffmpeg has drawtext.
# Usage: sheet.sh <video> <sheet.png> [frames-per-second=1] [columns=6] [start-seconds] [end-seconds]
set -euo pipefail
in="${1:?usage: sheet.sh <video> <sheet.png> [fps] [cols] [start] [end]}"
out="${2:?sheet path}"
rate="${3:-1}"
cols="${4:-6}"
start="${5:-0}"
end="${6:-}"
length=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$in")
[ -n "$end" ] || end="$length"
count=$(python3 -c "import math; print(max(1, math.ceil(($end - $start) * $rate)))")
rows=$(( (count + cols - 1) / cols ))
label=""
if ffmpeg -hide_banner -filters 2>/dev/null | grep -q drawtext; then
  label=",drawtext=text='%{pts\:hms}':x=8:y=8:fontsize=28:fontcolor=white:box=1:boxcolor=black@0.6"
fi
ffmpeg -v error -y -ss "$start" -to "$end" -i "$in" -vf "fps=${rate},setpts=PTS+${start}/TB,scale=480:-1${label},tile=${cols}x${rows}:padding=4:color=white" -frames:v 1 "$out"
echo "$out: $count frames from ${start}s to ${end}s of ${length}s"
if [ -z "$label" ]; then echo "no drawtext: frame n is at ${start}s + n / ${rate}"; fi
