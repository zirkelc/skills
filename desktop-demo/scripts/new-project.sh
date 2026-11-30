#!/usr/bin/env bash
# Copies the starter project into a folder and installs its packages.
# Usage: new-project.sh <folder>
set -euo pipefail
dest="${1:?usage: new-project.sh <folder>}"
src="$(cd "$(dirname "$0")/../template" && pwd)"
if [ -e "$dest/package.json" ]; then
  echo "error: $dest already has a project" >&2
  exit 1
fi
mkdir -p "$dest"
rsync -a --exclude node_modules --exclude out "$src/" "$dest/"
mkdir -p "$dest/out"
cd "$dest"
pnpm install
echo "ready: $dest (studio: pnpm exec remotion studio)"
