variable "aws_region" {
  description = "AWS region for all resources"
  type        = string
  default     = "ap-northeast-1"
}

# variables.tf (既存の内容に追加)

variable "lambda_s3_role_name" {
  description = "The name for the Lambda execution IAM role with S3 access."
  type        = string
  default     = "LambdaGetImageFromS3Role" # 既存のロール名と衝突しないように注意
}

variable "s3_bucket_name" {
  description = "The name of the S3 bucket where images are stored."
  type        = string
  default     = "training-tfstate-141043ea " # あなたのS3バケット名に置き換える
}

variable "environment" {
  description = "The environment name (e.g., dev, prod)."
  type        = string
  default     = "dev" # 必要に応じて調整
}
