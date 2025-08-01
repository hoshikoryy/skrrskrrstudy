# API Gateway Settings
resource "aws_apigatewayv2_api" "user_api" {
  name          = "training-user-api"
  protocol_type = "HTTP"
  cors_configuration {
    # allow_origins = [local.frontend_url]
    allow_origins = ["https://skrrskrrstudy.com", "https://www.skrrskrrstudy.com"]
    allow_methods = ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH", "HEAD"]
    # allow_methods = ["*"]
    allow_headers = ["Content-Type", "Authorization"]
    # allow_headers = ["*"]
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


# 以下Domainの設定(星)
resource "aws_apigatewayv2_domain_name" "custom_domain" {
  domain_name = "api.skrrskrrstudy.com"

  domain_name_configuration {
    certificate_arn = "arn:aws:acm:ap-northeast-1:852402531437:certificate/3e603a7e-3708-4235-8f73-424584cbb1c4"
    endpoint_type   = "REGIONAL"
    security_policy = "TLS_1_2"
  }
}

# resource "aws_apigatewayv2_api_mapping" "custom_domain_mapping" {
#   api_id      = aws_apigatewayv2_api.user_api.id
#   domain_name = aws_apigatewayv2_domain_name.custom_domain.id
#   stage       = aws_apigatewayv2_stage.user_api_stage.id
# }

resource "aws_apigatewayv2_api_mapping" "custom_domain_mapping" {
  api_id      = aws_apigatewayv2_api.user_api.id
  domain_name = aws_apigatewayv2_domain_name.custom_domain.domain_name
  stage       = aws_apigatewayv2_stage.user_api_stage.name
}


resource "aws_route53_record" "custom_domain_record" {
  zone_id = data.aws_route53_zone.primary.zone_id  # ←ここをresourceからdataに修正する
  name    = "api.skrrskrrstudy.com"
  type    = "A"

  alias {
    name                   = aws_apigatewayv2_domain_name.custom_domain.domain_name_configuration[0].target_domain_name
    zone_id                = aws_apigatewayv2_domain_name.custom_domain.domain_name_configuration[0].hosted_zone_id
    evaluate_target_health = true
  }
}

