import { Metadata } from "next";

export const metadata: Metadata = {
  title: "SoftPOS payment processing provider | SoftPOS payment gateway",
  description: "Discover seamless payment solutions with our SoftPOS payment processing provider. Enhance your business with our secure and efficient payment gateway today.",
  alternates: {
    canonical: "https://inapayments.com/blog/softpos-payment-processing-providers",
  },
  openGraph: {
    title: "SoftPOS payment processing provider | SoftPOS payment gateway",
    description: "Discover seamless payment solutions with our SoftPOS payment processing provider. Enhance your business with our secure and efficient payment gateway today.",
    url: "https://inapayments.com/blog/softpos-payment-processing-providers",
    type: "website",
  },
};

export default function SoftposPaymentProcessingProvidersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
