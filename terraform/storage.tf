### フロントエンド用の S3 バケット
# ユニークなサフィックスの生成
resource "random_id" "suffix" {
  byte_length = 4
}

resource "aws_s3_bucket" "frontend" {
  bucket = "training-frontend-${random_id.suffix.hex}"
}

# バケットの暗号化を有効化
resource "aws_s3_bucket_server_side_encryption_configuration" "frontend" {
  bucket = aws_s3_bucket.frontend.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

# パブリックアクセスをブロック
resource "aws_s3_bucket_public_access_block" "frontend" {
  bucket                  = aws_s3_bucket.frontend.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

# バケットポリシーを設定して、S3 バケットへのアクセスを制限
resource "aws_s3_bucket_policy" "frontend" {
  bucket = aws_s3_bucket.frontend.id

  policy = jsonencode({
    "Version" : "2008-10-17",
    "Statement" : [
      {
        "Sid" : "AllowAmplifyToListPrefix_${aws_amplify_app.training_app.id}_${aws_amplify_branch.staging.display_name}_",
        "Effect" : "Allow",
        "Principal" : {
          "Service" : "amplify.amazonaws.com"
        },
        "Action" : "s3:ListBucket",
        "Resource" : "arn:aws:s3:::${aws_s3_bucket.frontend.id}",
        "Condition" : {
          "StringEquals" : {
            "aws:SourceArn" : "arn%3Aaws%3Aamplify%3Aap-northeast-1%3A${data.aws_caller_identity.current.account_id}%3Aapps%2F${aws_amplify_app.training_app.id}%2Fbranches%2F${aws_amplify_branch.staging.display_name}",
            "aws:SourceAccount" : "${data.aws_caller_identity.current.account_id}",
            "s3:prefix" : ""
          }
        }
      },
      {
        "Sid" : "AllowAmplifyToReadPrefix_${aws_amplify_app.training_app.id}_${aws_amplify_branch.staging.display_name}_",
        "Effect" : "Allow",
        "Principal" : {
          "Service" : "amplify.amazonaws.com"
        },
        "Action" : "s3:GetObject",
        "Resource" : "arn:aws:s3:::${aws_s3_bucket.frontend.id}/*",
        "Condition" : {
          "StringEquals" : {
            "aws:SourceArn" : "arn%3Aaws%3Aamplify%3Aap-northeast-1%3A${data.aws_caller_identity.current.account_id}%3Aapps%2F${aws_amplify_app.training_app.id}%2Fbranches%2F${aws_amplify_branch.staging.display_name}",
            "aws:SourceAccount" : "${data.aws_caller_identity.current.account_id}"
          }
        }
      },
      {
        "Effect" : "Deny",
        "Principal" : "*",
        "Action" : "s3:*",
        "Resource" : "arn:aws:s3:::${aws_s3_bucket.frontend.id}/*",
        "Condition" : {
          "Bool" : {
            "aws:SecureTransport" : "false"
          }
        }
      }
    ]
  })
}
