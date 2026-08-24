const assert = require("node:assert/strict");
const fs = require("node:fs");

const footerSource = fs.readFileSync("src/components/layout/Footer.tsx", "utf8");

for (const token of ["href=\"#\"", "Mail", "Send", "MessageCircle", "Share2"]) {
  assert.equal(
    footerSource.includes(token),
    false,
    `Footer must not include unused social/contact icon button token: ${token}`
  );
}

console.log("Footer social link check passed.");
