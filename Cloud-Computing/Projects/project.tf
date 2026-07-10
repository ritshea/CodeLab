# Define S3 bucket with private ACL controls
resource "aws_s3_bucket" "static_assets" {
  bucket = "codelab-static-assets-bucket"
}