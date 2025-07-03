terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.0"
    }
  }
  required_version = "~> 1.8"
}

provider "aws" {
  region = "ap-northeast-1"
}

# ユニークなサフィックスの生成
resource "random_id" "suffix" {
  byte_length = 4
}

# Terraform 状態管理用の S3 バケット
resource "aws_s3_bucket" "terraform_state" {
  bucket = "training-tfstate-${random_id.suffix.hex}"

  lifecycle {
    prevent_destroy = true
  }
}

# バケットのバージョニングを有効化
resource "aws_s3_bucket_versioning" "terraform_state" {
  bucket = aws_s3_bucket.terraform_state.id
  versioning_configuration {
    status = "Enabled"
  }
}

# バケットの暗号化を有効化
resource "aws_s3_bucket_server_side_encryption_configuration" "terraform_state" {
  bucket = aws_s3_bucket.terraform_state.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

# パブリックアクセスをブロック
resource "aws_s3_bucket_public_access_block" "terraform_state" {
  bucket                  = aws_s3_bucket.terraform_state.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

# 出力変数
output "s3_bucket_name" {
  value       = aws_s3_bucket.terraform_state.bucket
  description = "生成されたS3バケット名"
}
