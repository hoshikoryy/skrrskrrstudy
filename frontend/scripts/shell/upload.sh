#!/bin/bash -ex

# Terraform出力からS3バケットURIを取得
FRONTEND_BUCKET_URI=$(cd ../terraform && terraform output -raw frontend_bucket_uri)

# S3バケットにdistディレクトリの内容を同期（削除オプション付き）
aws s3 sync --delete dist/ $FRONTEND_BUCKET_URI
