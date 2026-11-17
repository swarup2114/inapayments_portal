
import LegalPrivacy from './privacyPage';



export const metadata = {
  title: "Terms & Conditions - Payment Service Provider | Fintech Service Agreement",
  description:
    "Read our Terms & Conditions for Payment Service Providers. Understand our service agreements, usage policies, and legal terms for fintech services.",
  alternates: {
    canonical: "https://inapayments.com/terms-conditions",
  },
  openGraph: {
    title: "Terms & Conditions - Payment Service Provider | Fintech Service Agreement",
    description:
      "Read our Terms & Conditions for Payment Service Providers. Understand our service agreements, usage policies, and legal terms for fintech services.",
    url: "https://inapayments.com/terms-conditions",
    type: "website",
  },
};

export default function Page() {
  return <LegalPrivacy />;
}