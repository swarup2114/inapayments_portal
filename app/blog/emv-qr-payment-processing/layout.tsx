import { Metadata } from "next";

export const metadata: Metadata = {
  title: "EMV QR code payment processing | Digital QR payment solutions",
  description: "Transform your payment experience with our EMV QR code solutions. Explore innovative digital QR payment processing for secure transactions.",
  alternates: {
    canonical: "https://inapayments.com/blog/emv-qr-payment-processing",
  },
  openGraph: {
    title: "EMV QR code payment processing | Digital QR payment solutions",
    description: "Transform your payment experience with our EMV QR code solutions. Explore innovative digital QR payment processing for secure transactions.",
    url: "https://inapayments.com/blog/emv-qr-payment-processing",
    type: "website",
  },
};

export default function EmvQrPaymentProcessingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
