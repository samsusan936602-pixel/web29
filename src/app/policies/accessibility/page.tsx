import PolicyLayout from "@/components/policies/PolicyLayout";

export const metadata = { title: "Accessibility Statement — BrewCraft Lab" };

export default function AccessibilityPage() {
  return (
    <PolicyLayout title="Accessibility Statement" lastUpdated="July 2026">
      <h2>Our Commitment</h2>
      <p>BrewCraft Lab is committed to ensuring digital accessibility for all users, including those with disabilities. We strive to comply with the Americans with Disabilities Act (ADA), Section 508 of the Rehabilitation Act, and Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.</p>

      <h2>Measures We Take</h2>
      <ul>
        <li>Regular accessibility audits and testing.</li>
        <li>Semantic HTML structure with proper heading hierarchy.</li>
        <li>Alt text for all product and content images.</li>
        <li>Keyboard navigation support throughout the website.</li>
        <li>Sufficient color contrast (minimum 4.5:1 for text).</li>
        <li>ARIA labels for interactive elements.</li>
        <li>Responsive design for all screen sizes and devices.</li>
      </ul>

      <h2>Conformance Status</h2>
      <p>We are committed to continuously improving our website&apos;s accessibility and expect third-party content and features to meet our accessibility standards.</p>

      <h2>Feedback</h2>
      <p>If you encounter any accessibility barriers or have suggestions for improvement, please contact us:</p>
      <ul>
        <li>Email: accessibility@brewcraftlab.com</li>
        <li>Phone: +1 (303) 555-0142</li>
        <li>Mail: BrewCraft Lab, Denver, Colorado</li>
      </ul>
      <p>We aim to respond to accessibility feedback within 2 business days.</p>

      <h2>Third-Party Content</h2>
      <p>Our website may contain third-party widgets, plugins, or embedded content. While we select accessible third-party providers, we cannot guarantee their full compliance with WCAG standards.</p>

      <h2>Continuous Improvement</h2>
      <p>We review our accessibility practices quarterly and implement improvements based on user feedback, audit results, and evolving standards.</p>

      <h2>Contact</h2>
      <p>BrewCraft Lab<br />Denver, Colorado<br />accessibility@brewcraftlab.com | +1 (303) 555-0142</p>
    </PolicyLayout>
  );
}
