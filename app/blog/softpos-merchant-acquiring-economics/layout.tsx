import { Metadata } from "next";

export const metadata: Metadata = {
  title: "SoftPOS for Banks, PSPs, Acquirers | White label SoftPOS solution",
  description:
    "Elevate your payment solutions with our white label SoftPOS for banks, PSPs, and acquirers. Experience secure, efficient transactions tailored to your needs.",
  alternates: {
    canonical: "https://inapayments.com/blog/softpos-merchant-acquiring-economics",
  },
  openGraph: {
    title: "SoftPOS for Banks, PSPs, Acquirers | White label SoftPOS solution",
    description:
      "Elevate your payment solutions with our white label SoftPOS for banks, PSPs, and acquirers. Experience secure, efficient transactions tailored to your needs.",
    url: "https://inapayments.com/blog/softpos-merchant-acquiring-economics",
    type: "article",
  },
};

export default function SoftposMerchantAcquiringEconomicsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
