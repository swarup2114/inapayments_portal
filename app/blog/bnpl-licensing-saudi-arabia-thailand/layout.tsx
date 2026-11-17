import { Metadata } from "next";

const title = "BNPL Licensing: What Saudi Arabia and Thailand Reveal";
const description =
  "Saudi Arabia's SAMA and the Bank of Thailand are bringing BNPL under licence. See what it means for lenders, merchants and fintech compliance.";
const url = "https://inapayments.com/blog/bnpl-licensing-saudi-arabia-thailand";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article" },
};

export default function BnplLicensingSaudiArabiaThailandLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
