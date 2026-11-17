import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Android POS development | POS application development company",
  description: "ina Payments offers Android POS application development services for banks, fintechs, payment providers, and merchants. Build secure, scalable, and feature-rich POS solutions.",
  alternates: {
    canonical: "https://inapayments.com/blog/white-label-android-pos",
  },
  openGraph: {
    title: "Android POS development | POS application development company",
    description: "ina Payments offers Android POS application development services for banks, fintechs, payment providers, and merchants. Build secure, scalable, and feature-rich POS solutions.",
    url: "https://inapayments.com/blog/white-label-android-pos",
    type: "website",
  },
};

export default function WhiteLabelAndroidPosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
