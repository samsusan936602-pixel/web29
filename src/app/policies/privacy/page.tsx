import PolicyLayout from "@/components/policies/PolicyLayout";

export const metadata = { title: "Privacy Policy — BrewCraft Lab" };

export default function PrivacyPolicy() {
  return (
    <PolicyLayout title="Privacy Policy" lastUpdated="July 2026">
      <h2>Introduction</h2>
      <p>BrewCraft Lab (referred to as &ldquo;we,&rdquo; &ldquo;us,&rdquo; and &ldquo;our&rdquo;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit brewcraftlab.com. We comply with the California Consumer Privacy Act (CCPA), the Colorado Privacy Act, and other applicable U.S. privacy laws.</p>

      <h2>Information We Collect</h2>
      <h3>Personal Information</h3>
      <ul>
        <li>Name, email address, phone number</li>
        <li>Shipping and billing address</li>
        <li>Payment information is handled through secure checkout partners.</li>
        <li>Account credentials (encrypted)</li>
      </ul>
      <h3>Non-Personal Information</h3>
      <ul>
        <li>Browser type, device information, IP address</li>
        <li>Pages visited, time spent, referring URLs</li>
        <li>Cookies and similar tracking technologies</li>
      </ul>

      <h2>How We Use Your Information</h2>
      <ul>
        <li>Process and fulfill orders, including shipping and returns</li>
        <li>Communicate about your orders, account, and customer support</li>
        <li>Send marketing emails (you may opt out at any time)</li>
        <li>Improve our website, products, and services</li>
        <li>Prevent fraud and ensure website security</li>
        <li>Comply with legal obligations</li>
      </ul>

      <h2>Cookies and Tracking</h2>
      <p>We use cookies to enhance your browsing experience, analyze traffic, and serve relevant content. You can control cookies through your browser settings. Disabling cookies may affect website functionality.</p>

      <h2>Information Sharing</h2>
      <p>We do not sell your personal information. We may share your information with:</p>
      <ul>
        <li>Payment processing partners for transaction-related services</li>
        <li>Shipping carriers (USPS, UPS, FedEx) for fulfillment</li>
        <li>Service providers (email, analytics) under strict confidentiality agreements</li>
        <li>Legal authorities when required by law</li>
      </ul>

      <h2>Your Rights (CCPA / Colorado Privacy Act)</h2>
      <ul>
        <li><strong>Right to Know:</strong> Request what personal information we collect about you.</li>
        <li><strong>Right to Delete:</strong> Request deletion of your personal information.</li>
        <li><strong>Right to Opt-Out:</strong> Opt out of the sale or sharing of your personal information.</li>
        <li><strong>Right to Correct:</strong> Request correction of inaccurate personal information.</li>
        <li><strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising your privacy rights.</li>
      </ul>
      <p>To exercise these rights, email privacy@brewcraftlab.com or call +1 (303) 555-0142.</p>

      <h2>Data Security</h2>
      <p>We implement industry-standard security measures including SSL encryption and regular security audits. However, no method of transmission over the internet is 100% secure.</p>

      <h2>Children&apos;s Privacy</h2>
      <p>Our website is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe we have collected such information, please contact us.</p>

      <h2>Changes to This Policy</h2>
      <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date.</p>

      <h2>Contact</h2>
      <p>BrewCraft Lab<br />Denver, Colorado<br />support@brewcraftlab.com | +1 (303) 555-0142</p>
    </PolicyLayout>
  );
}
