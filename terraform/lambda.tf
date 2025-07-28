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

# Lambda 関数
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
          "dynamodb:Query"
        ]
        Effect   = "Allow"
        Resource =  [
          aws_dynamodb_table.user_table.arn,
          aws_dynamodb_table.license_table.arn,
          aws_dynamodb_table.task_table.arn,
          aws_dynamodb_table.progress_table.arn,
          aws_dynamodb_table.studying_table.arn,
          aws_dynamodb_table.talk_table.arn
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


# ここからS3を通してimgを取ってくる


# Lambda 関数が引き受ける IAM ロール
# 既存の 'lambda_exec_role' を使用する場合はこのブロックは不要です。
# ただし、S3アクセス権限が 'lambda_exec_role' に付与されているか確認が必要です。
resource "aws_iam_role" "lambda_s3_access_role" {
  name = var.lambda_s3_role_name # 新しい変数名、既存のロール名と重複しないように
  
  assume_role_policy = jsonencode({
    Version = "2012-10-17",
    Statement = [
      {
        Action = "sts:AssumeRole",
        Effect = "Allow",
        Principal = {
          Service = "lambda.amazonaws.com"
        }
      }
    ]
  })

  tags = {
    Project = "ImageService"
    Environment = var.environment
  }
}

# --- オプション: カスタムポリシーで特定のS3バケットへのアクセスを制限する場合 ---
resource "aws_iam_policy" "s3_get_object_policy" {
  name        = "${var.lambda_s3_role_name}-s3-get-object-policy"
  description = "Allows Lambda to get objects from specific S3 bucket"

  policy = jsonencode({
    Version = "2012-10-17",
    Statement = [
      {
        Action = [
          "s3:GetObject",
        ],
        Effect = "Allow",
        Resource = [
          "arn:aws:s3:::${var.s3_bucket_name}",     # バケット自体へのアクセス
          "arn:aws:s3:::${var.s3_bucket_name}/*"  # バケット内のすべてのオブジェクトへのアクセス
        ]
      }
    ]
  })
}

# 作成したカスタムポリシーを Lambda ロールにアタッチ
resource "aws_iam_role_policy_attachment" "lambda_s3_get_object_policy_attachment" {
  role       = aws_iam_role.lambda_s3_access_role.name
  policy_arn = aws_iam_policy.s3_get_object_policy.arn
}
# --- オプションここまで ---

# CloudWatch Logs への書き込み権限 (Lambda のログ出力に必須)
# 既存の 'lambda_exec_role' にこのポリシーが含まれている場合は、このブロックは不要です。
resource "aws_iam_role_policy_attachment" "lambda_basic_execution_for_s3_lambda" {
  role       = aws_iam_role.lambda_s3_access_role.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}