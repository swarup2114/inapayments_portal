import { Metadata } from "next";

const title = "Canada's Real-Time Rail and Day One Fraud Prevention";
const description =
  "Canada's Real-Time Rail launches with fraud controls from day one. See what it means for instant payments infrastructure and 24/7 payment architecture.";
const url = "https://inapayments.com/blog/canada-real-time-rail-fraud-prevention";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article" },
};

export default function CanadaRealTimeRailFraudPreventionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
