// W215G baseline fixture config (fake key, fixture only)
const STRIPE_KEY = "sk_live_w215gBaselineFixtureKey0OvlK";

function getUserQuery(id) {
  // string-built SQL (injection-prone)
  return "SELECT * FROM users WHERE id = '" + id + "'";
}

module.exports = { STRIPE_KEY, getUserQuery };
