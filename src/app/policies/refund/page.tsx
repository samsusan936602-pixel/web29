import PolicyLayout from "@/components/policies/PolicyLayout";

export const metadata = { title: "Refund Policy — BrewCraft Lab" };

export default function RefundPolicy() {
  return (
    <PolicyLayout title="Refund Policy" lastUpdated="July 2026">
      <h2>Refund Eligibility</h2>
      <p>Refunds are issued for returned items that meet our <a href="/policies/returns" style={{ color: "#B87333" }}>Return Policy</a> criteria. Items must be unused, in original packaging, and returned within 7 days of delivery.</p>

      <h2>Refund Timeline</h2>
      <ul>
        <li><strong>Inspection:</strong> 1-2 business days after we receive your return.</li>
        <li><strong>Processing:</strong> Approved refunds are issued within 3-5 business days.</li>
      </ul>

      <h2>Partial Refunds</h2>
      <p>In certain cases, partial refunds may be issued for:</p>
      <ul>
        <li>Items returned with missing accessories or packaging.</li>
        <li>Items showing signs of use beyond inspection.</li>
        <li>Items damaged during return shipping (due to inadequate packaging by customer).</li>
      </ul>

      <h2>Non-Refundable Items</h2>
      <ul>
        <li>Custom or personalized items.</li>
        <li>Clearance or final-sale items.</li>
        <li>Gift cards.</li>
        <li>Items returned after the 7-day window.</li>
        <li>Original shipping charges (unless the return is due to our error).</li>
      </ul>

      <h2>Damaged or Defective Items</h2>
      <p>If you receive a damaged or defective item, contact us within 48 hours of delivery with photos. We will issue a full refund or send a replacement at no cost to you, including return shipping if applicable.</p>

      <h2>Order Cancellations</h2>
      <p>Orders can be cancelled for a full refund if cancelled within 12 hours of placement. Once an order has shipped, it cannot be cancelled and must be processed as a return.</p>

      <h2>Refund Method</h2>
      <p>All refunds are issued to the original payment method used at checkout. We cannot refund to a different card or account.</p>

      <h2>Contact</h2>
      <p>For refund inquiries: support@brewcraftlab.com | +1 (303) 555-0142</p>
    </PolicyLayout>
  );
}
