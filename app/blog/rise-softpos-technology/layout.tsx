import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom fintech software development | Fintech service provider",
  description: "Need custom fintech software? Explore our specialized development services designed to meet your unique financial needs and drive innovation in your business!",
  alternates: {
    canonical: "https://inapayments.com/blog/rise-softpos-technology",
  },
  openGraph: {
    title: "Custom fintech software development | Fintech service provider",
    description: "Need custom fintech software? Explore our specialized development services designed to meet your unique financial needs and drive innovation in your business!",
    url: "https://inapayments.com/blog/rise-softpos-technology",
    type: "website",
  },
};

export default function RiseSoftposTechnologyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
