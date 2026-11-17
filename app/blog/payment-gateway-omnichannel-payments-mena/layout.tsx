import { Metadata } from "next";

const title = "Payment Gateway and the Future of Omnichannel Payments in MENA";
const description =
  "Explore how modern payment gateways are connecting omnichannel acceptance, payment methods, acquiring and digital commerce across the MENA payments ecosystem.";
const url = "https://inapayments.com/blog/payment-gateway-omnichannel-payments-mena";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article" },
};

export default function PaymentGatewayOmnichannelPaymentsMenaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
