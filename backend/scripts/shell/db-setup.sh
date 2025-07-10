#!/bin/bash -ex

# AWS_CREDENTIAL_EXPIRATION=

# テーブルを作成
# aws dynamodb create-table --cli-input-json file://dynamodb-table-schema.json --endpoint-url http://localhost:8000 --no-cli-pager

#!/bin/bash
set -ex

TABLE_SCHEMAS_FILE="dynamodb-table-schema.json"
LEN=$(jq length $TABLE_SCHEMAS_FILE)

for ((i=0; i<$LEN; i++)); do
  jq ".[$i]" $TABLE_SCHEMAS_FILE > temp-schema.json
  aws dynamodb create-table --cli-input-json file://temp-schema.json --no-cli-pager
done

rm temp-schema.json
