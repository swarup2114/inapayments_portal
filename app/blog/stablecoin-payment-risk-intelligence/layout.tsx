import { Metadata } from "next";

const title = "Securing Stablecoin Payments with Risk Intelligence";
const description =
  "Major card networks are scoring stablecoin payments before funds move on chain. See how banks, PSPs and acquirers can cut fraud and compliance risk at scale.";
const url = "https://inapayments.com/blog/stablecoin-payment-risk-intelligence";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article" },
};

export default function StablecoinPaymentRiskIntelligenceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
