const assert = require("node:assert/strict");
const fs = require("node:fs");

const paymentBrands = /Visa|Mastercard|American Express|Discover|PayPal|Apple Pay|Google Pay|Stripe/g;
const files = [
  "src/app/cart/page.tsx",
  "src/app/checkout/page.tsx",
  "src/components/layout/Footer.tsx",
  "src/app/policies/terms/page.tsx",
  "src/app/policies/faq/page.tsx",
  "src/app/policies/cookie/page.tsx",
  "src/app/policies/refund/page.tsx",
  "src/app/policies/privacy/page.tsx",
];

for (const file of files) {
  const content = fs.readFileSync(file, "utf8");
  assert.equal(
    paymentBrands.test(content),
    false,
    `${file} must not advertise payment methods that are not configured`
  );
  paymentBrands.lastIndex = 0;
}

assert.equal(
  fs.existsSync("src/components/ui/PaymentIcons.tsx"),
  false,
  "Unconfigured payment-brand artwork must not be shipped"
);

const checkout = fs.readFileSync("src/app/checkout/page.tsx", "utf8");
assert.equal(checkout.includes("cardNumber"), false, "Mock checkout must not collect card numbers");
assert.equal(checkout.includes("Payment Details"), false, "Mock checkout must not present a payment step");

console.log("Payment claims check passed.");
