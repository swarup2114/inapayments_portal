import { Metadata } from "next";

const title = "Digital Wallet Security | Tokenization & Wallet Infrastructure";
const description =
  "Explore how digital wallet security goes beyond tokenization, with device binding, token lifecycle management, risk controls and secure wallet infrastructure.";
const url = "https://inapayments.com/blog/digital-wallet-security-tokenization";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article" },
};

export default function DigitalWalletSecurityTokenizationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
