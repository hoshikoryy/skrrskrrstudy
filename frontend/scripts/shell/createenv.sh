#!/bin/bash -ex

# Terraform出力からAPI GatewayのエンドポイントURLを取得して.env.productionファイルに書き込む
echo "VITE_API_URL=$(cd ../terraform && terraform output -raw api_gateway_endpoint)" > .env.production
