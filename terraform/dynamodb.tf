# dynamodb Settings
resource "aws_dynamodb_table" "studying_table" {
  name         = "studying_table"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "studyingId"

  attribute {
    name = "studyingId"
    type = "S"
  }
}

resource "aws_dynamodb_table" "progress_table" {
  name         = "progress_table"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "progressId"

  attribute {
    name = "progressId"
    type = "S"
  }
}

resource "aws_dynamodb_table" "user_table" {
  name         = "user_table"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "userId"

  attribute {
    name = "userId"
    type = "S"
  }
}

resource "aws_dynamodb_table" "license_table" {
  name         = "license_table"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "licenseId"

  attribute {
    name = "licenseId"
    type = "S"
  }
}

resource "aws_dynamodb_table" "task_table" {
  name         = "task_table"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "taskId"

  attribute {
    name = "taskId"
    type = "S"
  }
}

resource "aws_dynamodb_table" "talk_table" {
  name         = "talk_table"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "talkId"

  attribute {
    name = "talkId"
    type = "S"
  }
}

resource "aws_dynamodb_table" "image_table" {
  name         = "image_table"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "imageId"

  attribute {
    name = "imageId"
    type = "S"
  }
}