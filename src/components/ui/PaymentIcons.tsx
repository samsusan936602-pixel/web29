import { FaApplePay, FaCcAmex, FaCcDiscover, FaCcMastercard, FaCcVisa, FaGooglePay, FaPaypal } from "react-icons/fa";

const paymentMethods = [
  { label: "Visa", icon: FaCcVisa }, { label: "Mastercard", icon: FaCcMastercard }, { label: "American Express", icon: FaCcAmex }, { label: "Discover", icon: FaCcDiscover }, { label: "PayPal", icon: FaPaypal }, { label: "Apple Pay", icon: FaApplePay }, { label: "Google Pay", icon: FaGooglePay },
];

export default function PaymentIcons() {
  return <div className="flex flex-wrap items-center gap-2" aria-label="Supported payment methods">{paymentMethods.map(({ label, icon: Icon }) => <span key={label} title={label} aria-label={label} className="flex h-7 min-w-10 items-center justify-center rounded border border-[#3E505A] bg-[#17242D] px-1.5 text-[#D9E0DC]"><Icon aria-hidden="true" className="h-4 w-auto" /></span>)}</div>;
}
