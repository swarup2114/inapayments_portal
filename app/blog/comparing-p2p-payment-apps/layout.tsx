import { Metadata } from "next";

export const metadata: Metadata = {
  title: "UPI Service provider in USA | UPI payment solutions | P2P payment apps",
  description: "Unlock the power of UPI payment solutions in the USA. Join us for reliable P2P payment apps that simplify your transactions and enhance your financial freedom.",
  alternates: {
    canonical: "https://inapayments.com/blog/comparing-p2p-payment-apps",
  },
  openGraph: {
    title: "UPI Service provider in USA | UPI payment solutions | P2P payment apps",
    description: "Unlock the power of UPI payment solutions in the USA. Join us for reliable P2P payment apps that simplify your transactions and enhance your financial freedom.",
    url: "https://inapayments.com/blog/comparing-p2p-payment-apps",
    type: "website",
  },
};

export default function ComparingP2PPaymentAppsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
