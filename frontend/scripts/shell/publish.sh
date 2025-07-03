#!/bin/bash -ex

# Terraform出力から必要な情報を取得
AMPLIFY_APP_ID=$(cd ../terraform && terraform output -raw amplify_app_id)
FRONTEND_BUCKET_URI=$(cd ../terraform && terraform output -raw frontend_bucket_uri)
AMPLIFY_APP_URL=$(cd ../terraform && terraform output -raw amplify_app_url)

# Amplifyデプロイを開始
aws amplify start-deployment \
  --app-id $AMPLIFY_APP_ID \
  --branch-name staging \
  --source-url $FRONTEND_BUCKET_URI/ \
  --source-url-type BUCKET_PREFIX

# デプロイ開始メッセージを表示
echo "Deployment started. URL: $AMPLIFY_APP_URL"
