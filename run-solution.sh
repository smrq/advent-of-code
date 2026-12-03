#!/usr/bin/env zsh
set -euo pipefail

[[ $# -ge 1 && "$1" != "-h" ]] || { echo "Usage: ${0:t} <file.mjs>"; exit 1; }

bun "$1" | tee /dev/tty | wl-copy
