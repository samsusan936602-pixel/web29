import PolicyLayout from "@/components/policies/PolicyLayout";

export const metadata = { title: "Cookie Policy — BrewCraft Lab" };

export default function CookiePolicy() {
  return (
    <PolicyLayout title="Cookie Policy" lastUpdated="July 2026">
      <h2>What Are Cookies</h2>
      <p>Cookies are small text files stored on your device when you visit a website. They help us provide a better browsing experience, analyze traffic, and serve relevant content.</p>

      <h2>Types of Cookies We Use</h2>
      <h3>Essential Cookies</h3>
      <p>Required for the website to function properly. These include shopping cart functionality and secure checkout. Cannot be disabled.</p>
      <h3>Analytics Cookies</h3>
      <p>Help us understand how visitors interact with our website so we can improve performance and user experience.</p>
      <h3>Marketing Cookies</h3>
      <p>Used to display relevant advertisements and track campaign effectiveness. Only activated with your consent.</p>
      <h3>Functional Cookies</h3>
      <p>Remember your preferences (language, region) to provide a personalized experience.</p>

      <h2>Third-Party Cookies</h2>
      <p>We use third-party services that may set cookies on your device:</p>
      <ul>
        <li><strong>Payment services:</strong> None are currently active on this storefront.</li>
        <li><strong>Google Analytics:</strong> Website traffic analysis (anonymized).</li>
        <li><strong>Facebook / Instagram:</strong> Advertising and conversion tracking (with consent).</li>
      </ul>

      <h2>Managing Cookies</h2>
      <p>You can control and delete cookies through your browser settings. Disabling essential cookies may affect website functionality. You can also opt out of marketing cookies using our cookie consent banner.</p>

      <h2>Your Rights</h2>
      <p>Under the CCPA and Colorado Privacy Act, you have the right to opt out of the sale or sharing of your personal information. To exercise this right, email privacy@brewcraftlab.com.</p>

      <h2>Changes to This Policy</h2>
      <p>We may update this Cookie Policy as we add or remove services. Changes will be posted with an updated revision date.</p>

      <h2>Contact</h2>
      <p>BrewCraft Lab<br />Denver, Colorado<br />support@brewcraftlab.com | +1 (303) 555-0142</p>
    </PolicyLayout>
  );
}
