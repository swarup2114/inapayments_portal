import { Metadata } from "next";

export const metadata: Metadata = {
  title: "PCI DSS compliance fintech India | PCI DSS gap assessment",
  description: "Achieve PCI DSS compliance with our expert gap assessment services tailored for fintech companies in India. Safeguard your data and build customer trust today.",
  alternates: {
    canonical: "https://inapayments.com/blog/accelerate-go-to-market",
  },
  openGraph: {
    title: "PCI DSS compliance fintech India | PCI DSS gap assessment",
    description: "Achieve PCI DSS compliance with our expert gap assessment services tailored for fintech companies in India. Safeguard your data and build customer trust today.",
    url: "https://inapayments.com/blog/accelerate-go-to-market",
    type: "website",
  },
};

export default function AccelerateGoToMarketLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
