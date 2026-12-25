#!/bin/sh
# Renders og/card.html to public/og.png, the link-preview card. Needs Chromium:
#   nix shell nixpkgs#chromium -c scripts/og-card.sh
set -eu
cd "$(dirname "$0")/.."
chromium --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --virtual-time-budget=3000 \
  --screenshot="$PWD/public/og.png" "file://$PWD/og/card.html" 2>/dev/null
echo "public/og.png"
