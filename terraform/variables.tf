variable "vpc_id" {
  default = "vpc-08017d16238e56247"
}

variable "subnets" {
  default = [
    "subnet-05178a3d401ebea7d",
    "subnet-08c2c66ee2286e0cd",
    "subnet-0f4942dbeda16a898",
    "subnet-04c208d77deeae269",
    "subnet-0b5407e05c612ee84",
    "subnet-0572dba5634be438f"
  ]
}

variable "security_group_id" {
  default = "sg-0315401d1e493c96f"
}