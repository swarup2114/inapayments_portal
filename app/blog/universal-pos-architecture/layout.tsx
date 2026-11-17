import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Android POS application development | POS app service provider",
  description: "Looking for reliable Android POS application development? Our expert team delivers innovative POS app solutions to boost your business performance and sales.",
  alternates: {
    canonical: "https://inapayments.com/blog/universal-pos-architecture",
  },
  openGraph: {
    title: "Android POS application development | POS app service provider",
    description: "Looking for reliable Android POS application development? Our expert team delivers innovative POS app solutions to boost your business performance and sales.",
    url: "https://inapayments.com/blog/universal-pos-architecture",
    type: "website",
  },
};

export default function UniversalPosArchitectureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
