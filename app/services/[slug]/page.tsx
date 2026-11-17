// import ServiceScreen, { servicesSeoData } from "./ServiceDynamicPage";

// export async function generateStaticParams() {
//   return [
//     { slug: "pos-app-development-and-maintenance" },
//     { slug: "custom-fintech-software-development" },
//     { slug: "pci-compliance-consultation" },
//     { slug: "l2-and-l3-scheme-certifications" },
//     { slug: "domain-staffing" },
//   ];
// }

// export async function generateMetadata({ params }) {
//   const { slug } = params;

//   const meta = servicesSeoData[slug] || {
//     title: "Fintech Services",
//     desc: "ina Payments services",
//   };

//   return {
//     title: meta.title,
//     description: meta.desc,
//   };
// }

// export default function ServicePage({ params }) {
//   return <ServiceScreen slug={params.slug} />;
// }

import type { Metadata } from "next";
import ServiceScreen from "./ServiceDynamicPage";
import { newserviceData } from "../../JsonData/servicesNewData";
import { notFound } from "next/navigation";

const servicesSeoData = {
  "pos-app-development-and-maintenance": {
    title: "POS software development for Android - POS services",
    description:
      "ina Payments - Discover top-notch POS software development for Android. Streamline your business operations with our innovative POS services tailored for your needs.",
  },
  "custom-fintech-software-development": {
    title: "Fintech service provider - Fintech software development",
    description:
      "Discover innovative fintech software development solutions tailored to your business needs. Elevate your financial services with our expert technology.",
  },
  "pci-compliance-consultation": {
    title: "PCI compliance testing - PCI DSS compliance consultation",
    description:
      "Achieve PCI compliance effortlessly with our specialized testing and consultation services. Protect your business and customers with our expert guidance.",
  },
  "l2-and-l3-scheme-certifications": {
    title: "L2 certification tools for softpos - L3 certification tools for softpos",
    description:
      "Unlock the potential of your SoftPOS systems with our L2 and L3 certification tools for Visa. Achieve compliance and optimize your payment processes efficiently.",
  },
  "domain-staffing": {
    title: "Domain Staffing Services for Fintech, Payments",
    description:
      "Ina Payments - Top-tier domain staffing services tailored for fintech and payments. Enhance your team's expertise and drive innovation in the financial sector.",
  },
};

export async function generateStaticParams() {
  return [
    { slug: "pos-app-development-and-maintenance" },
    { slug: "custom-fintech-software-development" },
    { slug: "pci-compliance-consultation" },
    { slug: "l2-and-l3-scheme-certifications" },
    { slug: "domain-staffing" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = servicesSeoData[slug];

  if (!meta) {
    return {
      title: "Service - ina Payments",
      description: "Professional service by ina Payments",
    };
  }

  // ── BREADCRUMB SCHEMA ──
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://inapayments.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: "https://inapayments.com/services",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: meta.title,
        item: `https://inapayments.com/services/${slug}`,
      },
    ],
  };

  return {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `https://inapayments.com/services/${slug}`,
      siteName: "ina Payments",
      type: "website",
    },
    alternates: {
      canonical: `https://inapayments.com/services/${slug}`,
    },
    other: {
      "application/ld+json": JSON.stringify(breadcrumbSchema),
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = newserviceData.find((item) => item.slug === slug);

  if (!service) {
    return null;
  }

  return <ServiceScreen service={service} slug={slug} />;
}
