#!/bin/bash -ex

# すべてのテーブルを削除
NODE_ENV=development npx tsx src/scripts/deleteAllTables.ts

# テーブルを作成
bash -ex scripts/shell/db-setup.sh

# データをシード
NODE_ENV=development npx tsx src/scripts/seedData.ts
