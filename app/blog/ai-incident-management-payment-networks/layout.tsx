import { Metadata } from "next";

const title = "AI incident management for Payment Networks | ina IMS";
const description =
  "Learn how AI incident management helps banks, PSPs, and acquirers cut downtime, speed up root cause analysis, and protect revenue with ina IMS.";
const url = "https://inapayments.com/blog/ai-incident-management-payment-networks";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article" },
};

export default function AiIncidentManagementPaymentNetworksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
