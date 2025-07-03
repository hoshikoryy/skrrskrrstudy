#### Amplify hosting
resource "aws_amplify_app" "training_app" {
  name = "training-app"
}

resource "aws_amplify_branch" "staging" {
  app_id      = aws_amplify_app.training_app.id
  branch_name = "staging"
}
