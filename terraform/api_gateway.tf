# API Gateway
resource "aws_apigatewayv2_api" "user_api" {
  name          = "training-user-api"
  protocol_type = "HTTP"
  cors_configuration {
    allow_origins = [local.frontend_url]
    allow_methods = ["GET", "POST", "PUT", "DELETE"]
    allow_headers = ["Content-Type", "Authorization"]
    max_age       = 300
  }
}

# API Gateway ステージ
resource "aws_apigatewayv2_stage" "user_api_stage" {
  api_id      = aws_apigatewayv2_api.user_api.id
  name        = "$default"
  auto_deploy = true
}

# Lambda を API Gateway に統合
resource "aws_apigatewayv2_integration" "user_api_integration" {
  api_id                 = aws_apigatewayv2_api.user_api.id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.user_api_lambda.invoke_arn
  payload_format_version = "2.0"
}

# API Gateway ルート設定
// CORSのプリフライトリクエストに対応するためにOPTIONSメソッド以外のルートを明示的に指定する
// see: https://stackoverflow.com/questions/60830115/api-gateway-http-api-cors
resource "aws_apigatewayv2_route" "user_api_route_get" {
  api_id    = aws_apigatewayv2_api.user_api.id
  route_key = "GET /{proxy+}"
  target    = "integrations/${aws_apigatewayv2_integration.user_api_integration.id}"
}

resource "aws_apigatewayv2_route" "user_api_route_post" {
  api_id    = aws_apigatewayv2_api.user_api.id
  route_key = "POST /{proxy+}"
  target    = "integrations/${aws_apigatewayv2_integration.user_api_integration.id}"
}

resource "aws_apigatewayv2_route" "user_api_route_put" {
  api_id    = aws_apigatewayv2_api.user_api.id
  route_key = "PUT /{proxy+}"
  target    = "integrations/${aws_apigatewayv2_integration.user_api_integration.id}"
}

resource "aws_apigatewayv2_route" "user_api_route_delete" {
  api_id    = aws_apigatewayv2_api.user_api.id
  route_key = "DELETE /{proxy+}"
  target    = "integrations/${aws_apigatewayv2_integration.user_api_integration.id}"
}
