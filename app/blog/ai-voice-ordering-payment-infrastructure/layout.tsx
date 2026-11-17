import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI voice ordering assistant | conversational AI for payments",
  description:
    "Want to enhance your ordering experience? Explore how our AI voice assistant can streamline payments with engaging conversational AI!",
  alternates: {
    canonical: "https://inapayments.com/blog/ai-voice-ordering-payment-infrastructure",
  },
  openGraph: {
    title: "AI voice ordering assistant | conversational AI for payments",
    description:
      "Want to enhance your ordering experience? Explore how our AI voice assistant can streamline payments with engaging conversational AI!",
    url: "https://inapayments.com/blog/ai-voice-ordering-payment-infrastructure",
    type: "article",
  },
};

export default function AiVoiceOrderingPaymentInfrastructureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
