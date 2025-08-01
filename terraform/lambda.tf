# ダミーのLambda関数のコードを生成するためのファイル
data "archive_file" "dummy_lambda_code" {
  type        = "zip"
  output_path = "${path.module}/function.zip"

  source {
    content  = <<-EOF
      exports.handler = async (event) => {
        return {
          statusCode: 200,
          body: JSON.stringify({ message: "Hello from Lambda!" }),
        };
      };
EOF
    filename = "index.js"
  }
}

# Lambda 関数 Settings
resource "aws_lambda_function" "user_api_lambda" {
  function_name    = "training-user-api-lambda"
  role             = aws_iam_role.lambda_exec_role.arn
  handler          = "index.handler"
  runtime          = "nodejs20.x"
  filename         = data.archive_file.dummy_lambda_code.output_path
  source_code_hash = data.archive_file.dummy_lambda_code.output_base64sha256

  lifecycle {
    ignore_changes = [
      # Lambdaのコードは手動で更新するため、Terraformの管理外とする
      filename,
      source_code_hash,
    ]
  }
}

# Lambda 実行ロール
resource "aws_iam_role" "lambda_exec_role" {
  name = "training-lambda-exec-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Effect = "Allow"
        Principal = {
          Service = "lambda.amazonaws.com"
        }
      }
    ]
  })
}

# Lambda 実行ロールにポリシーをアタッチ
resource "aws_iam_role_policy_attachment" "lambda_basic_execution" {
  role       = aws_iam_role.lambda_exec_role.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

# Lambda に DynamoDB へのアクセス権を付与
resource "aws_iam_policy" "lambda_dynamodb_policy" {
  name        = "training-lambda-dynamodb-policy"
  description = "Allow Lambda to access DynamoDB"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = [
          "dynamodb:GetItem",
          "dynamodb:PutItem",
          "dynamodb:UpdateItem",
          "dynamodb:DeleteItem",
          "dynamodb:Scan",
          "dynamodb:Query",
          "dynamodb:BatchGetItem"
        ]
        Effect   = "Allow"
        Resource =  [
          aws_dynamodb_table.user_table.arn,
          aws_dynamodb_table.license_table.arn,
          aws_dynamodb_table.task_table.arn,
          aws_dynamodb_table.progress_table.arn,
          aws_dynamodb_table.studying_table.arn,
          aws_dynamodb_table.talk_table.arn,
          aws_dynamodb_table.image_table.arn,
        ]
      }
    ]
  })
}

resource "aws_iam_role_policy_attachment" "lambda_dynamodb" {
  role       = aws_iam_role.lambda_exec_role.name
  policy_arn = aws_iam_policy.lambda_dynamodb_policy.arn
}

# Lambda に API Gateway からの呼び出し許可を設定
resource "aws_lambda_permission" "api_gateway_lambda" {
  statement_id  = "AllowExecutionFromAPIGateway"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.user_api_lambda.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.user_api.execution_arn}/*/*"
}


