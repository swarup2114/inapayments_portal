import { Metadata } from "next";

export const metadata: Metadata = {
  title: "PCI compliance certification | PCI DSS compliance testing",
  description: "Secure your business with PCI compliance certification. Our testing services ensure you meet PCI DSS standards for safe and reliable payment transactions.",
  alternates: {
    canonical: "https://inapayments.com/blog/pci-compliance-certification",
  },
  openGraph: {
    title: "PCI compliance certification | PCI DSS compliance testing",
    description: "Secure your business with PCI compliance certification. Our testing services ensure you meet PCI DSS standards for safe and reliable payment transactions.",
    url: "https://inapayments.com/blog/pci-compliance-certification",
    type: "website",
  },
};

export default function PciComplianceCertificationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
