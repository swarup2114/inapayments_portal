import { Metadata } from "next";

export const metadata: Metadata = {
  title: "MPoC certification process | MPoC Software Module Building",
  description: "Explore the MPoC certification process and master software module building. Gain essential insights to elevate your projects and meet certification requirements.",
  alternates: {
    canonical: "https://inapayments.com/blog/mpoc",
  },
  openGraph: {
    title: "MPoC certification process | MPoC Software Module Building",
    description: "Explore the MPoC certification process and master software module building. Gain essential insights to elevate your projects and meet certification requirements.",
    url: "https://inapayments.com/blog/mpoc",
    type: "website",
  },
};

export default function MpocLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
