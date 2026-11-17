// app/services/page.js
import ServiceMainPage from "./ServiceMainPage";

export const metadata = {
  title: "Payment service provider - Fintech solutions - ina Payments",
  description:
    "Experience the future of payments with ina Payments. Our cutting-edge fintech solutions simplify transactions and elevate your business efficiency.",
  alternates: {
    canonical: "https://inapayments.com/services",
  },
  openGraph: {
    title: "Payment service provider - Fintech solutions - ina Payments",
    description:
      "Experience the future of payments with ina Payments. Our cutting-edge fintech solutions simplify transactions and elevate your business efficiency.",
    url: "https://inapayments.com/services",
    type: "website",
  },
};

export default function Page() {
  return <ServiceMainPage />;
}