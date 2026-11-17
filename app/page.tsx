// app/page.js
import React from "react";
import HomeBanner from "./JsonData/HomePage/HomeMain";

export const metadata = {
  title: "Payment Solution Provider - POS, SoftPOS service provider",
  description:
    "ina Payments provides advanced POS, SoftPOS, payment gateway, UPI, wallet, BNPL, MMS, TMS, and NEXO solutions with proven industry leadership.",
  alternates: {
    canonical: "https://inapayments.com",
  },
  openGraph: {
    title: "Payment Solution Provider - POS, SoftPOS service provider",
    description:
      "ina Payments provides advanced POS, SoftPOS, payment gateway, UPI, wallet, BNPL, MMS, TMS, and NEXO solutions with proven industry leadership.",
    url: "https://inapayments.com",
    type: "website",
  },
};

const page = () => {
  return (
    <div>
      <HomeBanner />
    </div>
  );
};

export default page;
