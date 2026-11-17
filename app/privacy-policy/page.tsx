import PrivacyPolicy from "../terms-conditions/PrivacyPolicyPage";

export const metadata = {
  title: "Privacy Policy - Payment Service Provider|Fintech service provider",
  description:
    "Read our Privacy Policy for Payment Service Providers. We prioritize your privacy and security, ensuring safe and reliable fintech services for all users.",
  alternates: {
    canonical: "https://inapayments.com/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy - Payment Service Provider|Fintech service provider",
    description: "Read our Privacy Policy for Payment Service Providers. We prioritize your privacy and security, ensuring safe and reliable fintech services for all users.",
    url: "https://inapayments.com/privacy-policy",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicy />;
}
