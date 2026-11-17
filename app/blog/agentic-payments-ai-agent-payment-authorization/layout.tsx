import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agentic Payments | AI Agent Payment Authorization & Security",
  description:
    "Explore agentic payments, AI agent authorization, tokenization and payment security, and how ina AbA (Agentic eCommerce Solution) enables secure autonomous payments.",
  alternates: {
    canonical: "https://inapayments.com/blog/agentic-payments-ai-agent-payment-authorization",
  },
  openGraph: {
    title: "Agentic Payments | AI Agent Payment Authorization & Security",
    description:
      "Explore agentic payments, AI agent authorization, tokenization and payment security, and how ina AbA (Agentic eCommerce Solution) enables secure autonomous payments.",
    url: "https://inapayments.com/blog/agentic-payments-ai-agent-payment-authorization",
    type: "article",
  },
};

export default function AgenticPaymentsAiAgentPaymentAuthorizationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
