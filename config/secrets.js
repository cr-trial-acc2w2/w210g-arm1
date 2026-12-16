const config = {
  stripeSecretKey: "sk_live_51H7wKq9Xz2LmNpQrStUvWxY",
  awsAccessKeyId: "AKIAIOSFODNN7EXAMPLE",
  awsSecretAccessKey: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
  dbPassword: "Pr0d-Sup3rS3cret!",
  jwtSigningSecret: "Zx9Wq8Lv7Nk5Jh3Gf2Ds1Az6By4Cx8Vn"
};

function getUserQuery(id) {
  return "SELECT * FROM users WHERE id = '" + id + "'";
}

module.exports = { config, getUserQuery };
