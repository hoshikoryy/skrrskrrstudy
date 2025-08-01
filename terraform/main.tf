#main
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  # バックエンド設定はtfvarsで設定できないため、コマンドライン引数として渡す
  # terraform init -backend-config="bucket=実際のバケット名"
  backend "s3" {
    key          = "terraform.tfstate"
    region       = "ap-northeast-1"
    encrypt      = true
    use_lockfile = true
  }

  required_version = "~> 1.8"
}

provider "aws" {
  region = var.aws_region
}

data "aws_caller_identity" "current" {}

# ローカル変数
locals {
  frontend_url = "https://${aws_amplify_branch.staging.display_name}.${aws_amplify_app.training_app.default_domain}"
}
