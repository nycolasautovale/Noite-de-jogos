#!/usr/bin/env bash
# Recompila as duas bibliotecas 3D (medalha e estante) a partir de ../src/*.js.
# Precisa de: npm install (nesta pasta). O resultado vai para ../src/*.bundle.js.
set -e
cd "$(dirname "$0")"
export NODE_PATH="$PWD/node_modules"
for nome in medal3d:Medal3D shelf3d:Shelf3D; do
  arq="${nome%%:*}"; global="${nome##*:}"
  npx esbuild "../src/$arq.js" --bundle --minify --format=iife --global-name="$global" --target=es2019 --outfile="../src/$arq.bundle.js"
done
python3 ../build.py
