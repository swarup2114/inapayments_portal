import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital wallet solutions | Digital payment systems | ina Payments",
  description: "Discover seamless digital wallet solutions and advanced payment systems with ina Payments. Simplify transactions and enhance your financial experience today.",
  alternates: {
    canonical: "https://inapayments.com/blog/rise-digital-wallets",
  },
  openGraph: {
    title: "Digital wallet solutions | Digital payment systems | ina Payments",
    description: "Discover seamless digital wallet solutions and advanced payment systems with ina Payments. Simplify transactions and enhance your financial experience today.",
    url: "https://inapayments.com/blog/rise-digital-wallets",
    type: "website",
  },
};

export default function RiseDigitalWalletsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
