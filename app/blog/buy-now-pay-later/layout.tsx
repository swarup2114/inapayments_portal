import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Buy Now Pay Later solution provider | BNPL solution",
  description: "Launch and scale Buy Now Pay Later services with a secure BNPL platform. Simplify lending, improve customer retention, and drive business growth.",
  alternates: {
    canonical: "https://inapayments.com/blog/buy-now-pay-later",
  },
  openGraph: {
    title: "Buy Now Pay Later solution provider | BNPL solution",
    description: "Launch and scale Buy Now Pay Later services with a secure BNPL platform. Simplify lending, improve customer retention, and drive business growth.",
    url: "https://inapayments.com/blog/buy-now-pay-later",
    type: "website",
  },
};

export default function BuyNowPayLaterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
