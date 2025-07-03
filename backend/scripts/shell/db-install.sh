#!/bin/bash -ex

# DynamoDBローカルのディレクトリを作成
mkdir -p ../tools/dynamodb-local

# DynamoDBローカルの最新バージョンをダウンロードして解凍
curl -L https://d1ni2b6xgvw0s0.cloudfront.net/v2.x/dynamodb_local_latest.tar.gz | tar -xz -C ../tools/dynamodb-local
