import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Merchant onboarding solution | Merchant management systems",
  description: "Transform your merchant onboarding experience with our innovative management systems. Simplify processes and boost productivity for lasting success.",
  alternates: {
    canonical: "https://inapayments.com/blog/npci-merchant-onboarding",
  },
  openGraph: {
    title: "Merchant onboarding solution | Merchant management systems",
    description: "Transform your merchant onboarding experience with our innovative management systems. Simplify processes and boost productivity for lasting success.",
    url: "https://inapayments.com/blog/npci-merchant-onboarding",
    type: "website",
  },
};

export default function NpciMerchantOnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
