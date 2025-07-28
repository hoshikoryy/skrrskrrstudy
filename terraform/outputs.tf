output "api_gateway_endpoint" {
  description = "API Gateway endpoint URL"
  value       = aws_apigatewayv2_stage.user_api_stage.invoke_url
}

output "frontend_bucket_name" {
  description = "S3 bucket name for the frontend"
  value       = aws_s3_bucket.frontend.bucket
}

output "frontend_bucket_uri" {
  description = "S3 bucket URI for the frontend"
  value       = "s3://${aws_s3_bucket.frontend.bucket}"
}

output "lambda_function_name" {
  description = "Lambda function name"
  value       = aws_lambda_function.user_api_lambda.function_name
}

output "amplify_app_id" {
  description = "Amplify app ID"
  value       = aws_amplify_app.training_app.id
}

output "amplify_app_url" {
  description = "Amplify app URL"
  value       = local.frontend_url
}

output "lambda_s3_access_role_arn" {
  description = "The ARN of the IAM role for Lambda with S3 access."
  value       = aws_iam_role.lambda_s3_access_role.arn
}