#!/bin/bash -ex

# Terraform出力からLambda関数名を取得
LAMBDA_FUNCTION_NAME=$(cd ../terraform && terraform output -raw lambda_function_name)

# Lambda関数のコードを更新
aws lambda update-function-code --zip-file fileb://build/function.zip --function-name $LAMBDA_FUNCTION_NAME --no-cli-pager

# APIゲートウェイのエンドポイントを取得して表示
API_GATEWAY_ENDPOINT=$(cd ../terraform && terraform output -raw api_gateway_endpoint)
echo "Function code updated. URL: $API_GATEWAY_ENDPOINT"
