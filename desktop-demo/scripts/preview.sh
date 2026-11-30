#!/usr/bin/env bash
# Makes a small H.264 copy of a video and a poster image, for a review page that embeds the videos.
# Usage: preview.sh <video> <out-dir> [poster-second=3]
set -euo pipefail
in="${1:?usage: preview.sh <video> <out-dir> [poster-second]}"
dir="${2:?out dir}"
at="${3:-3}"
name="$(basename "${in%.*}")"
mkdir -p "$dir"
width=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$in")
height=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 "$in")
# A wide video gets 1280 px, a square or tall one 720 px, so that the page stays small.
if [ "$width" -gt "$height" ]; then scale="1280:-2"; else scale="720:-2"; fi
ffmpeg -v error -y -i "$in" -vf "scale=$scale" -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart -an "$dir/$name.mp4"
ffmpeg -v error -y -ss "$at" -i "$in" -frames:v 1 -vf "scale=$scale" -q:v 4 "$dir/$name-poster.jpg"
ls -l "$dir/$name.mp4" "$dir/$name-poster.jpg"
