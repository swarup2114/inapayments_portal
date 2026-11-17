import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom fintech software development | Fintech service provider",
  description: "Need custom fintech software? Explore our specialized development services designed to meet your unique financial needs and drive innovation in your business!",
  alternates: {
    canonical: "https://inapayments.com/blog/revolutionizing-financial-services",
  },
  openGraph: {
    title: "Custom fintech software development | Fintech service provider",
    description: "Need custom fintech software? Explore our specialized development services designed to meet your unique financial needs and drive innovation in your business!",
    url: "https://inapayments.com/blog/revolutionizing-financial-services",
    type: "website",
  },
};

export default function RevolutionizingFinancialServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
