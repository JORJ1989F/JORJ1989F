#!/bin/sh
# Builds the game into out/
set -e; cd "$(dirname "$0")"; rm -rf out; mkdir -p out/font
npx esbuild src/main.js --bundle --minify --format=iife --target=es2022 --legal-comments=none --outfile=out/game.js --log-level=warning
cp index.html out/; cp src/ui/style.css out/
cp node_modules/@fontsource-variable/grandstander/files/grandstander-latin-wght-normal.woff2 out/font/grandstander.woff2; cp node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2 out/font/figtree.woff2
