#!/usr/bin/env bash
# Compiles the macOS helpers into a folder. Usage: build.sh <out-dir>
set -euo pipefail
out="${1:?usage: build.sh <out-dir>}"
here="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$out"
for name in record drive statusitem winid; do
  swiftc -O "$here/$name.swift" -o "$out/$name"
done
ls -l "$out"
