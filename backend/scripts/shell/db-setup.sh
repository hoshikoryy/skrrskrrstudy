#!/bin/bash -ex

AWS_CREDENTIAL_EXPIRATION=

# テーブルを作成
aws dynamodb create-table --cli-input-json file://dynamodb-table-schema.json --endpoint-url http://localhost:8000 --no-cli-pager
