#!/usr/bin/env bash
# Prints the length, frame count, size and codec of a render, to see that a new render really replaced the old file.
# Usage: check.sh <video> [expected-frames]
set -euo pipefail
in="${1:?usage: check.sh <video> [expected-frames]}"
ls -l "$in"
ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=codec_name,pix_fmt,width,height,r_frame_rate,nb_read_frames -show_entries format=duration -of default=nw=1 "$in"
if [ -n "${2:-}" ]; then
  frames=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$in")
  [ "$frames" = "$2" ] && echo "ok: $frames frames" || { echo "error: $frames frames, expected $2" >&2; exit 1; }
fi
