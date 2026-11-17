import { Metadata } from "next";

export const metadata: Metadata = {
  title: "SoftPOS companies in India | SoftPOS SDK provider | SoftPOS for banks",
  description: "Find the best SoftPOS companies in India, delivering advanced SoftPOS SDKs for banks. Streamline transactions and elevate your payment systems effortlessly.",
  alternates: {
    canonical: "https://inapayments.com/blog/softpos-transforming-payment-solutions",
  },
  openGraph: {
    title: "SoftPOS companies in India | SoftPOS SDK provider | SoftPOS for banks",
    description: "Find the best SoftPOS companies in India, delivering advanced SoftPOS SDKs for banks. Streamline transactions and elevate your payment systems effortlessly.",
    url: "https://inapayments.com/blog/softpos-transforming-payment-solutions",
    type: "website",
  },
};

export default function SoftposTransformingPaymentSolutionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
