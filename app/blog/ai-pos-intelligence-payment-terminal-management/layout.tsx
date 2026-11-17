import { Metadata } from "next";

const title = "AI POS Intelligence for Smarter Payment Terminal Management";
const description =
  "Discover how ina ApA uses AI-powered POS intelligence, terminal health monitoring, payment analytics and forecasting to improve payment operations and merchant insights.";
const url = "https://inapayments.com/blog/ai-pos-intelligence-payment-terminal-management";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article" },
};

export default function AiPosIntelligencePaymentTerminalManagementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
