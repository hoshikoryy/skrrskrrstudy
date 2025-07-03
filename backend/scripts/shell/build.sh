#!/bin/bash -ex

# esbuildを使ってビルド
npx esbuild src/index.ts --bundle --platform=node --target=node20 --outfile=dist/index.js --define:import.meta.url=\"file://dummy_import_meta_url\"

# buildディレクトリがなければ作成
mkdir -p build

# distディレクトリに移動してzipファイルを作成
cd dist && zip ../build/function.zip index.js
