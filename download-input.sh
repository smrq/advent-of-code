#!/usr/bin/env zsh
set -euo pipefail

[[ $# -ge 1 && "$1" != "-h" ]] || { echo "Usage: ${0:t} <year>/<day>.txt"; exit 1; }

file="$1"
year="${file:A:h:t}"
day="$((10#${file:t:r}))"

curl -fsSL \
  -H "Cookie: session=$(<session.txt)" \
  "https://adventofcode.com/${year}/day/${day}/input" \
  -o "$file"
