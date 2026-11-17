import { Metadata } from "next";

export const metadata: Metadata = {
  title: "White label payment gateway provider | Payment gateway infrastructure",
  description:
    "Partner with us for a comprehensive white label payment gateway, designed to provide the infrastructure you need for smooth and secure transactions.",
  alternates: {
    canonical: "https://inapayments.com/blog/enterprise-payment-gateway-orchestration",
  },
  openGraph: {
    title: "White label payment gateway provider | Payment gateway infrastructure",
    description:
      "Partner with us for a comprehensive white label payment gateway, designed to provide the infrastructure you need for smooth and secure transactions.",
    url: "https://inapayments.com/blog/enterprise-payment-gateway-orchestration",
    type: "article",
  },
};

export default function EnterprisePaymentGatewayOrchestrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
