import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment technology solution provider| Fintech service provider",
  description: "Leading fintech and payment technology service provider offering Payment Gateway, SoftPOS, POS, UPI, Wallet, BNPL, TMS and MMS solutions for businesses across India.",
  alternates: {
    canonical: "https://inapayments.com/blog/streamline-business-payment-solutions",
  },
  openGraph: {
    title: "Payment technology solution provider| Fintech service provider",
    description: "Leading fintech and payment technology service provider offering Payment Gateway, SoftPOS, POS, UPI, Wallet, BNPL, TMS and MMS solutions for businesses across India.",
    url: "https://inapayments.com/blog/streamline-business-payment-solutions",
    type: "website",
  },
};

export default function StreamlineBusinessPaymentSolutionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
