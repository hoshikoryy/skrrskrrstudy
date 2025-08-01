#### Amplify hosting
# resource "aws_amplify_app" "training_app" {
#   name = "training-app"
# }

resource "aws_amplify_branch" "staging" {
  app_id      = aws_amplify_app.training_app.id
  branch_name = "staging"
}

#Redirect
resource "aws_amplify_app" "training_app" {
  name     = "training-app"
  platform = "WEB"

  custom_rule {
    source = "/<*>"
    target = "/index.html"
    status = "200"
  }
}