#!/bin/sh
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null 2>&1; then
  printf '%s\n' 'Installeer eerst Node.js 24 of hoger via https://nodejs.org/ en open dit bestand opnieuw.' 'Druk op Enter om af te sluiten.'
  read -r answer
  exit 1
fi
node start.mjs || { printf '%s\n' 'Druk op Enter om af te sluiten.'; read -r answer; exit 1; }
