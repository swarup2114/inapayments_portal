// app/solution/[slug]/page.tsx
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { solutionsTabsData } from "../JsonData/solutionTabsData";
import { solutionFAQs } from "../JsonData/faqData";
import DynamicSolutionPage from "./Dynamicsolutionpage";

// ── SEO METADATA MAP ───────────────────────────────────────────────────────
const metaMap: Record<string, { title: string; description: string }> = {
  "pos-solution": {
    title: "POS App Service Provider - Single Architecture Android POS",
    description:
      "Upgrade your payment experience with powerful POS and SoftPOS solutions that simplify transactions and elevate customer satisfaction effortlessly.",
  },
  "softpos-solution": {
    title: "SoftPOS Software Solution Provider - SoftPOS Payment Gateway",
    description:
      "Enhance your payment processing with SoftPOS. Our advanced software solution delivers a reliable payment gateway that streamlines transactions for your business.",
  },
  "payment-gateway-solution": {
    title: "Payment Gateway Solution Provider - Payment Gateway Integration",
    description:
      "Enhance your online business with our secure and reliable payment gateway solutions, ensuring seamless integration and efficient transactions.",
  },
  "upi-tech-stack-solution": {
    title: "UPI Payment Solutions - UPI Switch Integrator - UPI Tap to Pay",
    description:
      "Elevate your payment experience with our UPI Switch Integrator and Tap to Pay solutions. Fast, secure, and efficient UPI payments at your fingertips.",
  },
  "tms-solution": {
    title: "Payment Terminal Software - POS Terminal Monitoring",
    description:
      "Optimize your business operations with advanced payment terminal software. Monitor POS terminals in real time to improve performance, security, and operational efficiency.",
  },
  "mms-solution": {
    title: "Merchant Management Software - Merchant Lifecycle Management",
    description:
      "Empower your business with merchant lifecycle management software that enhances compliance, optimizes operations, and increases profitability.",
  },
  "nexo-suite-solution": {
    title: "Nexo Suite Solution for Payments",
    description:
      "Transform your payment experience with Nexo's comprehensive suite solution. Streamline transactions and boost efficiency for your business today.",
  },
  "digital-wallet-solution": {
    title: "Digital Wallet Solutions - Online QR Payment Solutions",
    description:
      "Transform payment experiences with digital wallet solutions and online QR payment systems offering speed, convenience, and advanced security.",
  },
  "bnpl-solution": {
    title: "Buy Now Pay Later Solutions - BNPL Digital Payments",
    description:
      "Enable flexible digital payments with Buy Now Pay Later solutions designed to improve customer convenience and purchasing power.",
  },
  "gift-loyalty-solutions": {
    title: "Gift Card and Loyalty Programs Software - ina Payments",
    description:
      "Enhance your business with ina Payments gift card and loyalty program software designed to boost customer retention and maximize revenue through easy-to-use tools.",
  },
  "afcs-solution": {
    title: "Automatic Fare Collection System - ina Payments",
    description:
      "Transform your transportation services with our Automatic Fare Collection System. Efficient, secure, and user-friendly payment solutions await you.",
  },
  "ecr-solution": {
    title: "ECR POS Payment Solutions - ina Payments",
    description:
      "Transform your payment processing with ECR POS Solutions by ina Payments, providing reliable, innovative solutions tailored to meet your business needs.",
  },
  "ina-ims-autonomous-site-reliability": {
    title: "Autonomous Incident Management | AI DevOps automation - ina IMS",
    description: "Explore ina IMS for autonomous incident management solutions that leverage AI to streamline DevOps processes, ensuring rapid response and improved service reliability.",
  },
  "conversational-voice-ordering-assistant": {
    title: "Conversational Voice Ordering Assistant | AI for Restaurants - ina AvA (AI based Cashier)",
    description: "Transform your ordering process with our Conversational Voice Ordering Assistant. Enjoy a user-friendly interface that simplifies your daily tasks through AI technology.",
  },
  "agentic-ecommerce": {
    title: "AI agent payment authorization | AI commerce payment infrastructure - ina AbA (Agentic eCommerce Solution)",
    description: "Discover seamless AI agent payment authorization with ABA's advanced commerce payment infrastructure, designed to enhance transaction efficiency and security.",
  },
  "remote-key-injection": {
    title: "ina RKI: Remote Key Injection for Payment Terminals",
    description: "ina RKI: Remote Key Injection for Payment Terminals offers a secure method for managing encryption keys, boosting transaction safety. Get informed today.",
  },
};

// ── GENERATE METADATA (SEO) ────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const custom = metaMap[slug];

  const data = solutionsTabsData.find((item) => item.slug === slug);
  const faqs = solutionFAQs[slug as keyof typeof solutionFAQs] || [];

  const fallbackTitle = data ? `${data.hero.title} - ina Payments` : "Solutions - ina Payments";
  const fallbackDesc = data ? data.hero.description : "Advanced payment solutions by ina Payments.";

  // ── FAQ SCHEMA ──
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq: { question: string; answer: string }) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  // ── BREADCRUMB SCHEMA ──
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://inapayments.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Solutions",
        item: "https://inapayments.com/solutions/",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: data?.hero.title || "Solution",
        item: `https://inapayments.com/solution/${slug}/`,
      },
    ],
  };

  // ── SERVICE SCHEMA (for ina IMS) ──
  const serviceSchema = slug === "ina-ims-autonomous-site-reliability" ? {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "ina IMS",
    "serviceType": "Autonomous Incident Management and Site Reliability Engineering",
    "description": "An autonomous site reliability system that detects, diagnoses and remediates production incidents on its own, waking an AI model only once a fault is confirmed and asking a human before touching anything risky.",
    "provider": {
      "@type": "Organization",
      "name": "ina Payments",
      "url": "https://inapayments.com"
    },
    "areaServed": "Worldwide",
    "url": "https://inapayments.com/solution/ina-ims-autonomous-site-reliability/"
  } : slug === "conversational-voice-ordering-assistant" ? {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Conversational Voice Ordering Assistant",
    "serviceType": "AI Voice Ordering and Conversational Commerce",
    "description": "A voice ordering assistant where the AI proposes one structured action at a time and deterministic code validates, prices and executes it, so guests never hear a hallucinated price or an item that doesn't exist on the menu.",
    "provider": {
      "@type": "Organization",
      "name": "ina Payments",
      "url": "https://inapayments.com"
    },
    "areaServed": "Worldwide",
    "url": "https://inapayments.com/solution/conversational-voice-ordering-assistant/"
  } : slug === "agentic-ecommerce" ? {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "ina AbA (Agentic eCommerce Solution)",
    "alternateName": "Agentic Brain Assistance",
    "serviceType": "Agentic eCommerce Payment Orchestration",
    "description": "ina AbA (Agentic eCommerce Solution) is the orchestration layer for trusted AI agent transactions. It verifies agent identity and mandate, tokenizes through existing card networks, and scores agent risk separately from human fraud traffic, so merchants and PSPs can accept agent-initiated purchases without absorbing the complexity themselves.",
    "provider": {
      "@type": "Organization",
      "name": "ina Payments",
      "url": "https://inapayments.com"
    },
    "areaServed": "Worldwide",
    "url": "https://inapayments.com/solution/agentic-ecommerce/"
  } : slug === "remote-key-injection" ? {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "ina RKI",
    "alternateName": "Remote Key Injection",
    "serviceType": "Remote Key Injection and HSM Key Management",
    "description": "ina RKI generates, injects, distributes and rotates encryption keys across a terminal fleet entirely remotely, every key born and wrapped inside a certified HSM, delivered to the device over a secure channel. The same HSM-backed infrastructure also handles data encryption for sensitive cardholder information and PIN translation as transactions move between networks.",
    "provider": {
      "@type": "Organization",
      "name": "ina Payments",
      "url": "https://inapayments.com"
    },
    "areaServed": "Worldwide",
    "url": "https://inapayments.com/solution/remote-key-injection/"
  } : null;

  // ── HOWTO SCHEMA (for ina IMS) ──
  const howToSchema = slug === "ina-ims-autonomous-site-reliability" ? {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How ina IMS resolves a production incident autonomously",
    "step": [
      { "@type": "HowToStep", "name": "Ingest", "text": "Logs, metrics, traces, Kubernetes events and CI/CD signals feed the engine continuously." },
      { "@type": "HowToStep", "name": "Detect", "text": "Pure thresholds decide whether something is actually wrong. No LLM is involved at this stage." },
      { "@type": "HowToStep", "name": "Incident Manager", "text": "Correlated symptoms collapse into a single incident, and a ticket opens only once a fault is confirmed." },
      { "@type": "HowToStep", "name": "Diagnose", "text": "The LLM is woken exactly once to work out the root cause, fenced by evidence checks and dual-run agreement." },
      { "@type": "HowToStep", "name": "Act with a human in the loop", "text": "Safe fixes run automatically. Anything touching a stateful service or exceeding a retry cap waits for human approval." },
      { "@type": "HowToStep", "name": "Verify and record", "text": "Recovery is confirmed against the specific fault, the incident closes, and the episode becomes part of the system's memory." }
    ]
  } : slug === "conversational-voice-ordering-assistant" ? {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How the Conversational Voice Ordering Assistant processes a guest order",
    "step": [
      { "@type": "HowToStep", "name": "Guest Speaks", "text": "Speech to text runs through the browser by default, or through Deepgram or Whisper depending on the deployment." },
      { "@type": "HowToStep", "name": "Intent Model", "text": "The model proposes exactly one intent from a fixed set of around twelve, using tool calling against a JSON schema." },
      { "@type": "HowToStep", "name": "Validate", "text": "Every argument is checked at the service boundary. Anything unparseable or invalid becomes a clarifying question instead of a guess." },
      { "@type": "HowToStep", "name": "Order Engine", "text": "A pure reducer applies the validated intent to the cart, handling price math, modifier deltas and allergen roll up in code." },
      { "@type": "HowToStep", "name": "Guardrails", "text": "Checkout runs as a state machine, from browsing through review to an explicit confirmation, before anything is placed." },
      { "@type": "HowToStep", "name": "Respond", "text": "Text to speech and the avatar reply to the guest while the order is sent through to the POS." }
    ]
  } : slug === "remote-key-injection" ? {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How ina RKI takes a key from HSM to a terminal ready to process",
    "step": [
      { "@type": "HowToStep", "name": "Key Ceremony", "text": "Keys are generated inside a certified HSM under dual control, so a clear-text key value never exists outside secure hardware." },
      { "@type": "HowToStep", "name": "Key Wrapping", "text": "Generated keys are wrapped for secure transport, using DUKPT derivation or a master key / session key scheme." },
      { "@type": "HowToStep", "name": "Secure Channel Injection", "text": "The wrapped key is pushed to the target terminal over an authenticated, encrypted channel, remotely." },
      { "@type": "HowToStep", "name": "Distribution & Sync", "text": "Keys are synced across the relevant terminal fleet, matched to the correct merchant, store and device profile." },
      { "@type": "HowToStep", "name": "Rotation Scheduling", "text": "Keys rotate on a policy-driven schedule tied to their expiry, or on demand." },
      { "@type": "HowToStep", "name": "Revocation", "text": "A lost, stolen or decommissioned terminal can have its keys revoked immediately." },
      { "@type": "HowToStep", "name": "Audit & Compliance Logging", "text": "Every ceremony, injection, rotation and revocation is logged for PCI review." }
    ]
  } : slug === "agentic-ecommerce" ? {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How ina AbA (Agentic eCommerce Solution) processes an agent-initiated transaction",
    "step": [
      { "@type": "HowToStep", "name": "Agent Identity", "text": "A cryptographic agent identity, verified against a KYC'd agent developer registry, mapped to a principal, merchant scope and spend policy." },
      { "@type": "HowToStep", "name": "Consent / Mandate", "text": "Consumer intent becomes a machine readable mandate covering approved merchants, category, transaction limit, validity window and frequency." },
      { "@type": "HowToStep", "name": "Tokenization", "text": "The network issues and owns the token through Visa Token Service or Mastercard MDES; ina's reference layer maps it to the agent, merchant and mandate." },
      { "@type": "HowToStep", "name": "Checkout Orchestration", "text": "One unified, merchant facing API abstracts the differences across every integrated rail." },
      { "@type": "HowToStep", "name": "Risk & Policy", "text": "The transaction is scored against agent ID, principal, mandate, merchant, transaction and history, separate from the human fraud engine." },
      { "@type": "HowToStep", "name": "Authorization", "text": "Approve, step-up, decline or revoke, enforced in real time against the bound mandate." },
      { "@type": "HowToStep", "name": "Settlement", "text": "The transaction settles through the applicable network rail." },
      { "@type": "HowToStep", "name": "Reconcile & Evidence", "text": "Agentic settlement data is tagged for reporting, and mandate and consent evidence is retained for dispute and liability resolution." }
    ]
  } : null;

  // ── COLLECT ALL SCHEMAS ──
  const allSchemas: any[] = [faqSchema, breadcrumbSchema];
  if (serviceSchema) allSchemas.push(serviceSchema);
  if (howToSchema) allSchemas.push(howToSchema);

  // ── OG IMAGE (specific for ina IMS and ina AvA (AI based Cashier)) ──
  const ogImage = slug === "ina-ims-autonomous-site-reliability"
    ? "https://inapayments.com/assets/ina-ims-hero-og.png"
    : slug === "conversational-voice-ordering-assistant"
      ? "https://inapayments.com/assets/ina-ava-hero-og.png"
      : slug === "remote-key-injection"
        ? "https://inapayments.com/assets/ina-rki-hero-og.png"
        : slug === "agentic-ecommerce"
          ? "https://inapayments.com/assets/ina-aba-hero-og.png"
          : undefined;

  return {
    title: custom?.title ?? fallbackTitle,
    description: custom?.description ?? fallbackDesc,
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: custom?.title ?? fallbackTitle,
      description: custom?.description ?? fallbackDesc,
      url: `https://inapayments.com/solution/${slug}/`,
      siteName: "ina Payments",
      type: "website",
      ...(ogImage && {
        images: [
          {
            url: ogImage,
            width: 1200,
            height: 630,
          },
        ],
      }),
    },
    twitter: slug === "ina-ims-autonomous-site-reliability" ? {
      card: "summary_large_image",
      title: custom?.title ?? fallbackTitle,
      description: "Detects, diagnoses and remediates production incidents on its own, with human approval on anything risky.",
      ...(ogImage && {
        images: [ogImage],
      }),
    } : slug === "conversational-voice-ordering-assistant" ? {
      card: "summary_large_image",
      title: custom?.title ?? fallbackTitle,
      description: "Deterministic pricing and allergen data, so guests never hear a hallucinated price or an invented item.",
      ...(ogImage && {
        images: [ogImage],
      }),
    } : slug === "remote-key-injection" ? {
      card: "summary_large_image",
      title: custom?.title ?? fallbackTitle,
      description: "Every key generated and wrapped inside a certified HSM, injected remotely, with a full audit trail for PCI review.",
      ...(ogImage && {
        images: [ogImage],
      }),
    } : slug === "agentic-ecommerce" ? {
      card: "summary_large_image",
      title: custom?.title ?? fallbackTitle,
      description: "One orchestration layer verifying agent identity and mandate across every agentic payment rail.",
      ...(ogImage && {
        images: [ogImage],
      }),
    } : undefined,
    alternates: {
      canonical: `https://inapayments.com/solution/${slug}/`,
    },
    other: {
      "application/ld+json": JSON.stringify(allSchemas),
    },
  };
}

// ── STATIC PARAMS (FOR BUILD OPTIMIZATION) ──────────────────────────────────
export async function generateStaticParams() {
  return solutionsTabsData.map((item) => ({
    slug: item.slug,
  }));
}

// ── MAIN PAGE COMPONENT ─────────────────────────────────────────────────────
export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // Validation: If the slug doesn't exist in our data, trigger Next.js 404
  const exists = solutionsTabsData.some((item) => item.slug === slug);

  if (!exists) {
    notFound();
  }

  return <DynamicSolutionPage slug={slug} />;
}
