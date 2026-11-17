import { Metadata } from "next";

export const metadata: Metadata = {
  title: "UPI Switch Integrator | UPI payment API | UPI AutoPay integration",
  description: "Streamline your transactions with our UPI Switch Integrator. Explore our UPI payment API and AutoPay integration for a hassle-free payment experience.",
  alternates: {
    canonical: "https://inapayments.com/blog/redefining-upi-infrastructure",
  },
  openGraph: {
    title: "UPI Switch Integrator | UPI payment API | UPI AutoPay integration",
    description: "Streamline your transactions with our UPI Switch Integrator. Explore our UPI payment API and AutoPay integration for a hassle-free payment experience.",
    url: "https://inapayments.com/blog/redefining-upi-infrastructure",
    type: "website",
  },
};

export default function RedefiningUpiInfrastructureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
