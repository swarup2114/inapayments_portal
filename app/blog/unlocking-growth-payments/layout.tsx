import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment solution provider | Payment processing provider",
  description: "Searching for the best payment solution? Unlock fast, secure payment processing options that cater to your business needs and elevate your customer experience!",
  alternates: {
    canonical: "https://inapayments.com/blog/unlocking-growth-payments",
  },
  openGraph: {
    title: "Payment solution provider | Payment processing provider",
    description: "Searching for the best payment solution? Unlock fast, secure payment processing options that cater to your business needs and elevate your customer experience!",
    url: "https://inapayments.com/blog/unlocking-growth-payments",
    type: "website",
  },
};

export default function UnlockingGrowthPaymentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
