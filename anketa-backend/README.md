# Anketa backend

CFSSL:

https://pki.test.exanio.net/body/




cfssl genkey csr.json | cfssljson -bare
cfssl sign -remote https://pki.test.exanio.net/body/  csr.json


curl  -H "Content-Type: application/json" -X POST https://pki.test.exanio.net/body/api/v1/cfssl/sign -d "{ \"hostname\": \"localhost\", \"profile\": \"server\",  \"certificate_request\": \"$(cat cert.csr | sed ':a;N;$!ba;s/\n/\\n/g')\"}"


resource "cfssl_private_key" "postgres" {
  algorithm   = "ECDSA"
  ecdsa_curve = "P384"
}

resource "cfssl_cert_request" "postgres" {
  key_algorithm   = "ECDSA"
  private_key_pem = cfssl_private_key.postgres.private_key_pem
  dns_names = [
    module.ubuntu.host_name,
    "${module.ubuntu.host_name}.${local.vpc.vpc_dns_name}.${local.vpc.parent_dns_zone}",
    "${local.vpc.common_tags.name}-d0-${module.ubuntu.host_name}.exanio.net"
  ]
  ip_addresses = [module.ubuntu.guest_default_ip_address]
  subject {
    common_name  = module.ubuntu.host_name
    organization = "exanio GmbH"
  }
}