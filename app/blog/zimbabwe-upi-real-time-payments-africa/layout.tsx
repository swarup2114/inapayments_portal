import { Metadata } from "next";

const title = "Zimbabwe UPI Plans and Real-Time Payments Infrastructure in Africa";
const description =
  "Explore Zimbabwe's talks with NPCI International on UPI technology, interoperable payments, real time payment infrastructure and the future of digital payments in Africa.";
const url = "https://inapayments.com/blog/zimbabwe-upi-real-time-payments-africa";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article" },
};

export default function ZimbabweUpiRealTimePaymentsAfricaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
