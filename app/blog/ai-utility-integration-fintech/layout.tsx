import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Utility Integration in Fintech Products | ina Payments",
  description: "Learn how AI-powered utilities in fintech products streamline operations, boost innovation speed, and transform digital payment ecosystems.",
  alternates: {
    canonical: "https://inapayments.com/blog/ai-utility-integration-fintech",
  },
  openGraph: {
    title: "AI Utility Integration in Fintech Products | ina Payments",
    description: "Learn how AI-powered utilities in fintech products streamline operations, boost innovation speed, and transform digital payment ecosystems.",
    url: "https://inapayments.com/blog/ai-utility-integration-fintech",
    type: "website",
  },
};

export default function AiUtilityIntegrationFintechLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
