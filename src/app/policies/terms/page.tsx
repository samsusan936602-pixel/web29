import PolicyLayout from "@/components/policies/PolicyLayout";

export const metadata = { title: "Terms of Service — BrewCraft Lab" };

export default function TermsOfService() {
  return (
    <PolicyLayout title="Terms of Service" lastUpdated="July 2026">
      <h2>Agreement to Terms</h2>
      <p>By accessing and using brewcraftlab.com, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree, please do not use our website.</p>

      <h2>Use of the Website</h2>
      <ul>
        <li>You must be at least 18 years old to make purchases.</li>
        <li>You agree to provide accurate and complete information when creating an account or placing an order.</li>
        <li>You may not use our website for any unlawful purpose or in violation of these Terms.</li>
        <li>Unauthorized access, hacking, or disruption of the website is strictly prohibited.</li>
      </ul>

      <h2>Products and Pricing</h2>
      <ul>
        <li>All products are subject to availability.</li>
        <li>Prices are displayed in U.S. Dollars (USD) and are subject to change without notice.</li>
        <li>We reserve the right to limit quantities or refuse orders at our discretion.</li>
        <li>Product images are for illustration purposes; actual products may vary slightly.</li>
      </ul>

      <h2>Orders</h2>
      <ul>
        <li>Orders are subject to acceptance and availability.</li>
        <li>Payment authorization is required before an order is fulfilled.</li>
        <li>We reserve the right to cancel orders suspected of fraud.</li>
      </ul>

      <h2>Shipping and Returns</h2>
      <p>Please refer to our <a href="/policies/shipping" style={{ color: "#B87333" }}>Shipping Policy</a> and <a href="/policies/returns" style={{ color: "#B87333" }}>Return Policy</a> for detailed information.</p>

      <h2>Intellectual Property</h2>
      <p>All content on brewcraftlab.com, including text, graphics, logos, images, and software, is the property of BrewCraft Lab or its licensors and is protected by U.S. and international copyright laws. You may not reproduce, distribute, or create derivative works without our express written permission.</p>

      <h2>Limitation of Liability</h2>
      <p>BrewCraft Lab shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our website or products. Our total liability shall not exceed the amount you paid for the product(s) in question.</p>

      <h2>Product Use Disclaimer</h2>
      <p>Our products are tools and accessories for home brewing and fermentation. We do not sell alcohol, alcoholic beverages, or raw materials for alcohol production. Users are responsible for complying with all local, state, and federal laws regarding home brewing and alcohol production. BrewCraft Lab is not responsible for any misuse of our products.</p>

      <h2>Indemnification</h2>
      <p>You agree to indemnify and hold harmless BrewCraft Lab, its officers, directors, employees, and agents from any claims, damages, or expenses arising from your use of our website or products, or your violation of these Terms.</p>

      <h2>Governing Law</h2>
      <p>These Terms shall be governed by and construed in accordance with the laws of the State of Colorado, United States of America. Any disputes shall be resolved in the state or federal courts located in Denver, Colorado.</p>

      <h2>Changes to Terms</h2>
      <p>We reserve the right to update these Terms at any time. Changes will be posted on this page with an updated revision date. Continued use of the website after changes constitutes acceptance of the new Terms.</p>

      <h2>Contact</h2>
      <p>BrewCraft Lab<br />Denver, Colorado<br />support@brewcraftlab.com | +1 (303) 555-0142</p>
    </PolicyLayout>
  );
}
