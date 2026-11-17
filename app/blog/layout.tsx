import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog - Payment Service Provider | Fintech Insights & Updates",
  description: "Explore our blog for the latest insights on payment solutions, fintech trends, UPI integration, SoftPOS technology, and digital payment innovations from ina Payments.",
  alternates: {
    canonical: "https://inapayments.com/blog",
  },
  openGraph: {
    title: "Blog - Payment Service Provider | Fintech Insights & Updates",
    description: "Explore our blog for the latest insights on payment solutions, fintech trends, UPI integration, SoftPOS technology, and digital payment innovations from ina Payments.",
    url: "https://inapayments.com/blog",
    type: "website",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
