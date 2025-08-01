#domain name
data "aws_route53_zone" "primary" {
  name         = "skrrskrrstudy.com."  # ←あなたのドメイン名（末尾にピリオド必須）
  private_zone = false
}
