output "alb_dns_name" {
  description = "DNS name of the BFF Application Load Balancer"
  value       = aws_lb.bff_alb.dns_name
}