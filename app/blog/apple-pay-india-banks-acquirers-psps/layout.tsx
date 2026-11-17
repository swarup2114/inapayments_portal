import { Metadata } from "next";

const title = "Apple Pay in India: What Should Banks and PSPs Do Next?";
const description =
  "Apple Pay is live in India. Get answers for banks, acquirers and PSPs on tokenization, wallet security and digital payment infrastructure.";
const url = "https://inapayments.com/blog/apple-pay-india-banks-acquirers-psps";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article" },
};

export default function ApplePayIndiaBanksAcquirersPspsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
