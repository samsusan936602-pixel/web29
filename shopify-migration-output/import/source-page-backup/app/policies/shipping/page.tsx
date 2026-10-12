import PolicyLayout from "@/components/policies/PolicyLayout";

export const metadata = { title: "Shipping Policy — BrewCraft Lab" };

export default function ShippingPolicy() {
  return (
    <PolicyLayout title="Shipping Policy" lastUpdated="July 2026">
      <h2>Processing Time</h2>
      <p>Orders are processed within 1-2 business days (Monday through Friday, excluding holidays) after payment confirmation. You will receive a confirmation email with tracking information once your order ships.</p>

      <h2>Shipping Rates</h2>
      <ul>
        <li><strong>Free Shipping:</strong> Orders over $75 ship free within the contiguous United States.</li>
        <li><strong>Standard Shipping (3-5 business days):</strong> $8.99 for orders under $75.</li>
        <li><strong>Express Shipping (1-2 business days):</strong> $24.99 flat rate.</li>
        <li><strong>Alaska/Hawaii:</strong> Additional shipping charges may apply. Calculated at checkout.</li>
      </ul>

      <h2>Order Tracking</h2>
      <p>Once your order has shipped, you will receive an email with a tracking number. You can track your package through the carrier's website. Please allow up to 24 hours for tracking information to become available.</p>

      <h2>Shipping Restrictions</h2>
      <p>We currently ship to all 50 United States. We do not ship internationally at this time. P.O. Box addresses are accepted for standard shipping only.</p>

      <h2>Damaged or Lost Packages</h2>
      <p>If your package arrives damaged or is lost in transit, please contact us at support@brewcraftlab.com within 48 hours of delivery (or expected delivery). We will work with the carrier to resolve the issue and send a replacement if necessary.</p>

      <h2>Incorrect Address</h2>
      <p>Please ensure your shipping address is correct at checkout. We are not responsible for packages delivered to incorrect addresses provided by the customer. If you need to update your address, contact us immediately after placing your order.</p>

      <h2>Contact</h2>
      <p>For shipping inquiries, email support@brewcraftlab.com or call +1 (303) 555-0142 during business hours (Mon-Fri, 9AM-5PM MT).</p>
    </PolicyLayout>
  );
}
