import { Metadata } from "next";

const title = "SCARLET and eIDAS 2.0: Turn Compliance Into Advantage";
const description =
  "SCARLET sets common rules for EU Digital Identity Wallets in payments. See the timeline, risks, and priorities for PSPs, banks, and fintechs.";
const url = "https://inapayments.com/blog/scarlet-eidas-2-digital-identity-wallets";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article" },
};

export default function ScarletEidas2DigitalIdentityWalletsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
