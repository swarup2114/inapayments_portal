import { Metadata } from "next";

const title = "Jaywan Acceptance in the UAE | Payment Industry Insights";
const description =
  "Explore how Jaywan's expanding acceptance network creates opportunities for UAE PSPs, acquirers and payment technology providers.";
const url = "https://inapayments.com/blog/jaywan-acceptance-uae";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article" },
};

export default function JaywanAcceptanceUaeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
