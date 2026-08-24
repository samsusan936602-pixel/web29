import PolicyLayout from "@/components/policies/PolicyLayout";

export const metadata = { title: "Return Policy — BrewCraft Lab" };

export default function ReturnPolicy() {
  return (
    <PolicyLayout title="Return & Exchange Policy" lastUpdated="July 2026">
      <h2>7-Day Return Window</h2>
      <p>We want you to love your BrewCraft Lab tools. If you're not completely satisfied, we accept returns within <strong>7 days</strong> of delivery for unused items in their original packaging.</p>

      <h2>Eligibility</h2>
      <ul>
        <li>Items must be unused, unwashed, and in original condition.</li>
        <li>Items must be in their original packaging with all tags and accessories.</li>
        <li>Proof of purchase (order number or receipt) is required.</li>
        <li>Custom or personalized items are non-returnable.</li>
        <li>Clearance or final-sale items are non-returnable.</li>
      </ul>

      <h2>How to Initiate a Return</h2>
      <ol>
        <li>Email support@brewcraftlab.com with your order number and reason for return.</li>
        <li>We will send you a Return Authorization (RA) number and return shipping address.</li>
        <li>Pack the items securely with the RA number clearly marked on the package.</li>
        <li>Ship the package within 3 days of receiving your RA number.</li>
      </ol>

      <h2>Refund Processing</h2>
      <p>Once we receive and inspect your returned items, we will process your refund within 3-5 business days. Refunds are issued to the original payment method. Shipping charges are non-refundable unless the return is due to our error.</p>

      <h2>Exchanges</h2>
      <p>To exchange an item, follow the return process and place a new order for the desired item. This ensures faster processing and availability.</p>

      <h2>Return Shipping</h2>
      <ul>
        <li><strong>Customer error:</strong> Customer pays return shipping.</li>
        <li><strong>Our error (wrong/damaged item):</strong> We cover return shipping costs.</li>
        <li>We recommend using a trackable shipping method for your return.</li>
      </ul>

      <h2>Damaged on Arrival</h2>
      <p>If your item arrives damaged, please contact us within 48 hours with photos of the damage and packaging. We will arrange a replacement or full refund at no cost to you.</p>

      <h2>Contact</h2>
      <p>For return inquiries: support@brewcraftlab.com | +1 (303) 555-0142</p>
    </PolicyLayout>
  );
}
