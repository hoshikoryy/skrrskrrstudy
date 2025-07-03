#!/bin/bash -ex

echo "========== テストを開始します =========="
echo ""

echo "========== バックエンドのスクリプトテスト =========="
cd /Users/yokose/ghq/github.com/KAG-Dev-Camp-2025/sample-project-template/backend

echo "--- build.sh のテスト ---"
npm run build

echo "--- db-install.sh のテスト ---"
npm run db:install

echo "--- DynamoDBローカルを起動します ---"
java -jar ../tools/dynamodb-local/DynamoDBLocal.jar -sharedDb -inMemory &
DYNAMODB_PID=$!
sleep 3 # DynamoDBが起動するまで少し待つ

echo "--- db-setup.sh のテスト ---"
npm run db:setup

echo "--- db-reset.sh のテスト ---"
npm run db:reset

echo "--- upload.sh のテスト ---"
# AWS Lambdaのテストは実行環境によっては失敗する可能性があるため、ここではコメントアウト
# npm run upload

echo "--- DynamoDBローカルを停止します ---"
kill $DYNAMODB_PID

echo ""
echo "========== フロントエンドのスクリプトテスト =========="
cd /Users/yokose/ghq/github.com/KAG-Dev-Camp-2025/sample-project-template/frontend

echo "--- createenv.sh のテスト ---"
npm run createenv

echo "--- フロントエンドのビルドを実行します ---"
npm run build

echo "--- upload.sh のテスト ---"
# S3へのアップロードテストは実行環境によっては失敗する可能性があるため、ここではコメントアウト
# npm run upload

echo "--- publish.sh のテスト ---"
# Amplifyデプロイテストは実行環境によっては失敗する可能性があるため、ここではコメントアウト
# npm run publish

echo ""
echo "========== テスト完了 =========="
