import { Manrope } from "next/font/google";
import Script from "next/script";

import Header from "./components/Header";
import Footer from "./components/Footer";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata = {
  verification: {
    google: "PBX3sDnKaVGeRwerXujQQ30AXdOtwdoRpTg41fj1tYc",
  },
};

const schemaData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ina Payments",
  alternateName:
    "B2B fintech payment infrastructure company. SoftPOS, MPoC BaaS, payment gateway development, transit solutions.",
  url: "https://inapayments.com",
  logo: "https://inapayments.com/logo.png",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "9164092456",
    contactType: "sales",
    areaServed: "IN",
    availableLanguage: ["en", "Hindi", "Telugu"],
  },
  sameAs: [
    "https://www.facebook.com/inaPayments/",
    "https://x.com/InaPayments",
    "https://www.instagram.com/inapayments/",
    "https://linkedin.com/company/inapayments/",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={manrope.className}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://inapayments.com" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-Q6E4K9GYWS"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-Q6E4K9GYWS', {
              page_path: window.location.pathname,
            });
          `}
        </Script>

        <Header />

        <main style={{ margin: 0, padding: 0, paddingTop: "90px" }}>{children}</main>

        <Footer />
      </body>
    </html>
  );
}
