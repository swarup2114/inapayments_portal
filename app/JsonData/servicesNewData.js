import i1 from "../Assests/serviceBanner/POS App Development and Maintenance.jpg";
import i2 from "../Assests/serviceBanner/Custom Fintech Software Development.jpg";
import i3 from "../Assests/serviceBanner/PCI Compliance Consultation.jpg";
import i4 from "../Assests/serviceBanner/L2 and L3 Scheme Certifications.jpg";
import i5 from "../Assests/serviceBanner/Domain Staffing.jpg";

import pos1 from "../Assests/servicesIndividual/posservice/pos1.svg"
import pos2 from "../Assests/servicesIndividual/posservice/pos2.svg"
import pos3 from "../Assests/servicesIndividual/posservice/pos3.svg"
import pos4 from "../Assests/servicesIndividual/posservice/pos4.svg"

import l1 from "../Assests/servicesIndividual/l2-l3/l1.svg"

import l2 from "../Assests/servicesIndividual/l2-l3/l2.svg"

import l3 from "../Assests/servicesIndividual/l2-l3/l3.svg"

import l4 from "../Assests/servicesIndividual/l2-l3/l4.svg"

import cf1 from "../Assests/servicesIndividual/customfintech/cf1.svg";
import cf2 from "../Assests/servicesIndividual/customfintech/cf2.svg";
import cf3 from "../Assests/servicesIndividual/customfintech/cf3.svg";
import cf4 from "../Assests/servicesIndividual/customfintech/cf4.svg";

import ds1 from "../Assests/servicesIndividual/domainstaffing/ds1.svg";
import ds2 from "../Assests/servicesIndividual/domainstaffing/ds2.svg";
import ds3 from "../Assests/servicesIndividual/domainstaffing/ds3.svg";
import ds4 from "../Assests/servicesIndividual/domainstaffing/ds4.svg";

import psi1 from "../Assests/servicesIndividual/pci/psi1.svg"

import psi2 from "../Assests/servicesIndividual/pci/psi2.svg";
import psi3 from "../Assests/servicesIndividual/pci/psi3.svg";
import psi4 from "../Assests/servicesIndividual/pci/psi4.svg";


export const newserviceData = [
  {
    id: 1,
    slug: "pos-app-development-and-maintenance",
    title: "POS App Development and Maintenance",

    img: i1,
    description: "Unified POS software for secure card and digital payment acceptance.",
    tabsData: [
      {
        id: 0,
        title: "What We Do",
        description: [
          {
            icon: pos1,
            title: "POS Application Development",
            description:
              "We provide end-to-end POS application development for Android POS and traditional embedded payment terminals, covering UI engineering, transaction business logic, and payment flow implementation across diverse device environments.",
          },
          {
            icon: pos2,
            title: "Kernel Integration and Certification",
            description:
              "Our services include EMV and scheme-compliant kernel integration, secure device communication, host connectivity, and certification-aligned implementation, ensuring reliable and compliant payment execution across terminal platforms.",
          },
          {
            icon: pos3,
            title: "Multi-OEM Terminal Support",
            description:
              "The engineering model supports multiple terminal families including Verifone, Ingenico, and Android OEM manufacturers, enabling consistent application behavior and interoperability across heterogeneous hardware ecosystems.",
          },
          {
            icon: pos4,
            title: "Lifecycle Management and Maintenance",
            description:
              "We enable rapid application rollouts, feature enhancements, parameter updates, patch releases, firmware alignment, and field deployment through TMS and remote distribution systems, along with ongoing compliance upgrades and scheme-mandated updates.",
          },
        ],
      },
      {
        id: 1,
        title: "Core Engineering Expertise",
        description: [
          {
            title: "Application Architecture Design",
            description:
              "We design application architectures using layered models including UI layers, transaction logic, hardware abstraction layers, and host communication frameworks to ensure scalability and maintainability.",
          },
          {
            title: "EMV and Scheme Kernel Integration",
            description:
              "We integrate EMV and scheme-compliant kernels, ensuring proper card activation, transaction flow sequencing, CVM handling, scripting, risk evaluation, and deterministic processing.",
          },
          {
            title: "Multi-Platform POS Development",
            description:
              "We build POS applications compatible with Android, traditional embedded terminals, and mixed OEM fleets using robust hardware abstraction techniques.",
          },
          {
            title: "Secure Payment Flow Engineering",
            description:
              "We implement secure payment flows including encrypted data paths, DUKPT key management, secure PIN entry, device attestation, and runtime integrity validation.",
          },
          {
            title: "Host and Protocol Integration",
            description:
              "We develop host integration modules supporting ISO protocols, Nexo messaging standards, custom acquirer message structures, and multi-acquirer routing models.",
          },
          {
            title: "TMS and OTA Lifecycle Management",
            description:
              "We manage TMS and OTA workflows for firmware updates, parameter tables, BIN lists, EMV configurations, UI branding, and application version control.",
          },
          {
            title: "Certification and Compliance Enablement",
            description:
              "We support scheme compliance and device certification alignment, preparing partners for audits, approval cycles, and certification testing events.",
          },
          {
            title: "Long-Term Support and Optimization",
            description:
              "We provide long-term maintenance including regression handling, defect resolution, performance optimization, reliability testing, stress validation, and field issue diagnostics.",
          },
        ],
      },
      {
        id: 2,
        title: "Platform Scale Capability",
        description: [
          "Multi-platform support across Android POS, Linux POS, and secure embedded terminals",
          "EMV kernel integration with NFC, MSR, PIN pads, printers, and secure elements",
          "Host connectivity using ISO, Nexo, and custom acquirer protocols",
          "OTA updates with remote BIN, EMV parameter, and branding distribution",
          "Proven management of mixed OEM fleets across global device manufacturers",
          "Certification-ready engineering aligned with schemes, acquirers, and compliance bodies",
        ],
      },
      {
        id: 3,
        title: "Who We Support",
        description: [
          {
            title: "Acquiring Processors",
            description:
              "Acquiring processors deploying POS applications across large multi-vendor terminal networks.",
          },
          {
            title: "Payment Service Providers",
            description:
              "PSPs maintaining Android POS, SoftPOS, or hybrid acceptance systems requiring continuous enhancement.",
          },
          {
            title: "Terminal Manufacturers and OEMs",
            description:
              "Terminal manufacturers integrating EMV kernels, value-added modules, or device identity systems.",
          },
          {
            title: "Banks and Financial Institutions",
            description:
              "Banks managing card acceptance platforms requiring certified POS applications and centralized TMS governance.",
          },
          {
            title: "Independent Software Vendors",
            description:
              "ISVs building merchant retail applications requiring payment integration, device abstraction, and EMV execution layers.",
          },
        ],
      },
      {
        id: 4,
        title: "Platform Status",
        description: [
          { value: "99.9%", label: "Platform Uptime" },
          { value: "50K+", label: "Terminals Managed" },
          { value: "15+", label: "OEM Brands Supported" },
          { value: "24/7", label: "Deployment & Support" },
          { value: "Fast", label: "Deployment Speed" },
        ],
      },
    ],
  },
  {
    id: 2, slug: "custom-fintech-software-development",
    title: "Custom Fintech Software Development",
    img: i2,
    description:
      "End-to-end fintech platform engineering for payments, banking, wallets, issuing, acquiring, and enterprise financial ecosystems.",
    tabsData: [
      {
        id: 0,
        title: "What We Do",
        description: [
          {
            icon: cf1,
            title: "Fintech Platform Engineering",
            description:
              "We provide end-to-end custom fintech software development across banking, payments, card issuance, acquiring, digital wallets, SoftPOS, transit systems, merchant platforms, and enterprise financial ecosystems.",
          },
          {
            icon: cf2,
            title: "Architecture and Integration Design",
            description:
              "Our engineering teams design modular, scalable, and compliance-aligned architectures integrating seamlessly with issuer systems, payment gateways, NPCI frameworks, card networks, acquiring stacks, and fintech orchestration layers.",
          },
          {
            icon: cf3,
            title: "Full Lifecycle Development",
            description:
              "We deliver complete lifecycle development covering solution design, cloud-based microservices, message orchestration, EMV and scheme rule handling, host integration, SDK and API frameworks, UI/UX engineering, terminal integration, fraud engines, and settlement workflows.",
          },
          {
            icon: cf4,
            title: "Compliance and Scalable Delivery",
            description:
              "Our platform-driven build model supports ISO, Nexo, NPCI, EMV, ISO 20022, FDX, and custom host protocols while adhering to security, PCI, and regulatory requirements, enabling rapid development, certification readiness, and long-term maintenance.",
          },
        ],
      },
      {
        id: 1,
        title: "Core Engineering Expertise",
        description: [
          {
            title: "Custom Fintech Application Engineering",
            description:
              "Expertise in building custom financial applications including wallets, POS systems, SoftPOS modules, payment gateways, acquiring stacks, issuing systems, and transit payment engines.",
          },
          {
            title: "Microservices and Platform Architecture",
            description:
              "Design and implementation of microservices-based architectures with API gateways, event buses, orchestration layers, and secure message routing.",
          },
          {
            title: "Transaction Protocol Engineering",
            description:
              "Development of ISO-based transaction systems including ISO 8583, ISO 20022, Nexo, and NPCI payment rails.",
          },
          {
            title: "Payment Ecosystem Integration",
            description:
              "Integration with issuer hosts, acquirer gateways, card schemes, tokenization services, banking middleware, and fraud detection systems.",
          },
          {
            title: "End-to-End Product Lifecycle Engineering",
            description:
              "Engineering complete fintech products including KYC flows, onboarding systems, credit line management, loyalty engines, risk scoring, and settlement modules.",
          },
          {
            title: "SDK and API Framework Development",
            description:
              "SDK development for mobile and POS platforms with secure APIs, encrypted communication, hardware abstraction layers, and scheme-compliant flows.",
          },
          {
            title: "Security and Compliance Engineering",
            description:
              "Deployment of secure fintech systems using encryption, DUKPT, tokenization, authenticated channels, HSM integration, and PCI-aligned controls.",
          },
          {
            title: "Cloud and DevOps Enablement",
            description:
              "Cloud readiness including container-based deployment, CI/CD pipelines, observability layers, autoscaling, and microservice governance.",
          },
          {
            title: "Long-Term Platform Maintenance",
            description:
              "End-to-end maintenance including certification updates, scheme rule alignment, compliance changes, performance tuning, and continuous product upgrades.",
          },
        ],
      },
      {
        id: 2,
        title: "Platform Scale Capability",
        description: [
          "Multi-domain coverage across payments, issuing, acquiring, transit, banking, and wallet ecosystems",
          "Standards expertise including ISO, Nexo, NPCI, EMV, FDX, and custom host protocols",
          "Cloud-native microservices with PCI-aligned security and high availability",
          "Operational platform with 99.9% availability",
          "Over 50K+ production deployments across 15+ payment and device ecosystems",
          "24/7 monitoring, support, and rapid deployment cycles",
        ],
      },
      {
        id: 3,
        title: "Who We Support",
        description: [
          {
            title: "Banks and Financial Institutions",
            description:
              "Banks developing or modernizing digital banking, issuing, or acquiring platforms.",
          },
          {
            title: "Payment Service Providers",
            description:
              "PSPs building payment orchestration, multi-acquirer routing, or merchant service ecosystems.",
          },
          {
            title: "Fintech Product Companies",
            description:
              "Fintech companies developing wallets, credit systems, merchant apps, or platform integrations.",
          },
          {
            title: "Issuers and Program Managers",
            description:
              "Card issuers, BIN sponsors, and program managers requiring custom payment engines and API ecosystems.",
          },
          {
            title: "Merchants and Enterprise Platforms",
            description:
              "Merchants and enterprise platforms integrating payments, loyalty, credit, or wallet services.",
          },
          {
            title: "Independent Software Vendors",
            description:
              "ISVs developing embedded fintech modules, partner integrations, or industry-specific financial applications.",
          },
        ],
      },
      {
        id: 4,
        title: "Platform Status",
        description: [
          {
            value: "99.9%",
            label: "Platform Availability",
          },
          {
            value: "50K+",
            label: "Production Deployments",
          },
          {
            value: "15+",
            label: "Payment & Device Ecosystems",
          },
          {
            value: "24/7",
            label: "Monitoring & Support",
          },
          {
            value: "Fast",
            label: "Deployment Speed",
          },
        ],
      },
    ],
  },
  {
    id: 3, slug: "pci-compliance-consultation",
    title: "PCI Compliance Consultation",
    img: i3,
    description:
      "End-to-end PCI compliance consulting covering assessment, remediation, architecture hardening, and certification readiness across payment ecosystems.",
    tabsData: [
      {
        id: 0,
        title: "What We Support",
        description: [
          {
            icon: psi1,
            title: "PCI Compliance Scope Coverage",
            description:
              "End-to-end PCI compliance consultation covering assessment, remediation, and certification readiness for payment acceptance systems, digital wallets, SoftPOS, POS applications, TMS environments, payment gateways, issuing or acquiring platforms, and merchant infrastructures.",
          },
          {
            icon: psi2,
            title: "Standards and Control Alignment",
            description:
              "Alignment of product architecture, data flow models, security controls, and operational processes with PCI DSS, CPoC, MPoC, SPoC, PCI PIN, PCI 3DS, and PCI P2PE requirements.",
          },
          {
            icon: psi3,
            title: "Security Architecture and Hardening",
            description:
              "Support for architecture hardening, encryption strategy validation, key management design, secure application coding, network segmentation, device attestation, offline data handling, event logging, and audit readiness activities.",
          },
          {
            icon: psi4,
            title: "Certification Readiness and Audit Support",
            description:
              "End-to-end assistance across the PCI lifecycle including gap identification, remediation planning, documentation creation, audit coordination, and final certification alignment.",
          },
        ],
      },
      {
        id: 1,
        title: "Core Engineering Expertise",
        description: [
          {
            title: "PCI Control Mapping and Governance",
            description:
              "Expertise in PCI DSS control mapping including authentication, authorization, access governance, encryption, logging, threat monitoring, and incident handling.",
          },
          {
            title: "CPoC and MPoC Architecture Advisory",
            description:
              "Consultation for PCI CPoC, MPoC, and SPoC-aligned SoftPOS and POS architectures including secure touch layers, attestation, key protection, and runtime validation.",
          },
          {
            title: "PCI PIN and P2PE Enablement",
            description:
              "Advisory for PCI PIN and P2PE-aligned terminal ecosystems including key injection workflow design, RKL alignment, HSM integration, and secure key lifecycle management.",
          },
          {
            title: "Secure Cardholder Data Design",
            description:
              "Design of secure cardholder data flows, tokenization models, PAN isolation, and PCI-compliant data storage or transmission minimization.",
          },
          {
            title: "Gateway Security Architecture Review",
            description:
              "Security architecture review for payment gateways including encryption strategy, secure channel management, event logging, API authentication, and host communication layers.",
          },
          {
            title: "Remediation and Hardening Strategy",
            description:
              "Development of remediation strategies addressing code hardening, data masking, secure input handling, certificate management, key rotation, and dependency validation.",
          },
          {
            title: "Audit Preparation and Evidence Alignment",
            description:
              "Audit readiness support including documentation preparation, architecture diagrams, data flow definitions, risk analysis reports, and evidence alignment.",
          },
          {
            title: "Ongoing Compliance Management",
            description:
              "Continuous compliance support covering recurring assessments, scope minimization, and PCI version upgrades.",
          },
        ],
      },
      {
        id: 2,
        title: "Platform Scale Capability",
        description: [
          "Consulting coverage for PCI DSS, PCI CPoC, PCI MPoC, PCI SPoC, PCI PIN, PCI 3DS, and PCI P2PE",
          "Architecture alignment for SoftPOS, POS, TMS, gateways, wallets, issuing, and acquiring platforms",
          "Security and cryptography readiness including HSM integration, DUKPT, tokenization, and encryption models",
          "Experience across end-to-end payment system compliance and audit preparation",
        ],
      },
      {
        id: 3,
        title: "Who We Support",
        description: [
          {
            title: "Banks and Issuers",
            description:
              "Banks preparing for PCI DSS, PCI PIN, PCI 3DS, or issuer system compliance.",
          },
          {
            title: "Payment Service Providers",
            description:
              "PSPs requiring PCI alignment for gateways, SoftPOS, ecommerce, and merchant platforms.",
          },
          {
            title: "Fintech Product Companies",
            description:
              "Fintech companies building issuing, acquiring, wallet, or digital payment products requiring PCI certification.",
          },
          {
            title: "Terminal Manufacturers and OEMs",
            description:
              "OEMs aligning devices and platforms to PCI CPoC, MPoC, SPoC, and PCI PTS requirements.",
          },
          {
            title: "Acquiring Processors",
            description:
              "Acquiring processors preparing for PCI audits across POS, SoftPOS, and merchant infrastructures.",
          },
          {
            title: "ISVs and Technology Partners",
            description:
              "ISVs integrating PCI-aligned security controls into payment and financial applications.",
          },
        ],
      },
      {
        id: 4,
        title: "Compliance Status",
        description: [
          { value: "Multi-Standard", label: "PCI DSS , MPoC , CPoC ,SPoC" },
          { value: "Architecture Aligned", label: "End-to-End Systems" },
          { value: "Audit Ready", label: "Documentation & Evidence" },
          { value: "Security Focused", label: "Crypto & Key Management" },
          { value: "Certification Support", label: "End-to-End Guidance" },
        ],
      },
    ],
  },
  {
    id: 4, slug: "l2-and-l3-scheme-certifications",
    title: "L2 and L3 Scheme Certifications",
    img: i4,
    description:
      "End-to-end enablement for EMVCo L2 kernel approval and L3 terminal certification across global and domestic payment schemes.",
    tabsData: [
      {
        id: 0,
        title: "What We Do",
        description: [
          {
            icon: l1,
            title: "L2 and L3 Certification Scope",
            description:
              "Complete certification enablement for L2 kernel approval and L3 terminal certification across global and domestic payment schemes, covering EMVCo-aligned execution, kernel validation, brand test case handling, host message verification, UI sequencing, transaction flow mapping, and scheme-mandated test tools.",
          },
          {
            icon: l2,
            title: "Multi-Platform Certification Coverage",
            description:
              "Certification across Android POS, secure embedded POS, SoftPOS environments, TMS-governed devices, payment gateways, and acquirer switches ensuring end-to-end acceptance ecosystem readiness.",
          },
          {
            icon: l3,
            title: "Certification Execution and Engineering Support",
            description:
              "Hands-on execution including scheme interpretation, rule alignment, defect analysis, patch generation, parameter tuning, integration validation, and certification submission support.",
          },
          {
            icon: l4,
            title: "Global and Domestic Scheme Enablement",
            description:
              "Support for domestic certifications including RuPay, mada, troy, Verve, NETS, NCCC, and UPI-aligned acceptance systems to meet regional scheme requirements.",
          },
        ],
      },
      {
        id: 1,
        title: "Core Engineering Expertise",
        description: [
          {
            title: "EMVCo L2 Kernel Validation",
            description:
              "EMVCo-aligned L2 kernel validation covering contact and contactless flows, CVM logic, risk parameters, script handling, and deterministic timing behavior.",
          },
          {
            title: "L3 Terminal Certification Execution",
            description:
              "Design and execution of L3 certification flows including UI sequencing, receipt rules, error handling, fallback behavior, retry logic, and multi-tender scenarios.",
          },
          {
            title: "Android POS and SoftPOS Certification Support",
            description:
              "Certification support for Android POS, secure embedded devices, and SoftPOS including tap-based flows, PIN on Glass, device attestation, and scheme-aligned execution.",
          },
          {
            title: "Host Message Integration for L3 Testing",
            description:
              "Host message integration for L3 testing including ISO-based authorization, reversals, field mapping, script processing, and acquirer-specific customization.",
          },
          {
            title: "Domestic Scheme Certification Enablement",
            description:
              "Domestic scheme certifications for RuPay, mada, nada, troy, Verve, NETS, and regional EMV variants including test tool support and parameter enforcement.",
          },
          {
            title: "Global Brand Test Case Support",
            description:
              "Execution of brand test cases including Visa ADVT/CDET, Mastercard M-TIP, Amex AEIPS, Discover D-PAS, and RuPay QSP.",
          },
          {
            title: "Negative and Edge Case Validation",
            description:
              "Validation of negative scenarios, offline and online flows, CVM escalation, risk evaluation, and exception handling.",
          },
          {
            title: "Certification Documentation and Submission",
            description:
              "Support for documentation, test cycle planning, defect reproduction, log analysis, waiver preparation, and final submission.",
          },
          {
            title: "Certification Readiness and Optimization",
            description:
              "Readiness enablement through integration testing, kernel updates, UI alignment, receipt formatting, and terminal configuration optimization.",
          },
        ],
      },
      {
        id: 2,
        title: "Enterprise-Grade Certification Capabilities",
        description: [
          "End-to-end L2 kernel and L3 terminal certification enablement",
          "Multi-platform coverage across POS, Android POS, SoftPOS, TMS, gateways, and acquirer switches",
          "EMVCo-aligned execution with brand test cases, host verification, and UI sequencing",
          "Built to support large-scale terminal deployments and structured approval cycles",
        ],
      },
      {
        id: 3,
        title: "Who We Support",
        description: [
          {
            title: "Terminal Manufacturers",
            description:
              "Terminal manufacturers preparing Android POS or secure POS devices for L2 and L3 scheme approval.",
          },
          {
            title: "PSPs and Acquirers",
            description:
              "PSPs and acquirers deploying large terminal fleets requiring multi-scheme certifications.",
          },
          {
            title: "SoftPOS Providers",
            description:
              "SoftPOS providers seeking MPoC-aligned L3 certification for Tap-to-Pay solutions.",
          },
          {
            title: "Banks and BIN Sponsors",
            description:
              "Banks and BIN sponsors preparing POS terminals and SoftPOS applications for scheme approval.",
          },
          {
            title: "ISVs and OEM Partners",
            description:
              "ISVs and OEMs integrating certified kernels, HALs, and scheme-aligned transaction flows.",
          },
          {
            title: "Domestic Payment Networks",
            description:
              "Domestic payment networks requiring localized L2 or L3 validation and certification support.",
          },
        ],
      },
      {
        id: 4,
        title: "Certification Status",
        description: [
          { value: "Operational", label: "Certification Readiness" },
          {
            value: "Visa , Mastercard , Amex , Discover ,RuPay",
            label: "Global Brands",
          },
          {
            value: "mada, troy, Verve, NETS, UPI",
            label: "Domestic Schemes",
          },
          { value: "L2 Kernel , L3 Terminal", label: "Certification Scope" },
          { value: "POS , Android ,SoftPOS , TMS", label: "Coverage" },
          {
            value: "Test Cycles • Defect Fixes • Submissions",
            label: "Execution Readiness",
          },
        ],
      },
    ],
  },
  {
    id: 5, slug: "domain-staffing",
    title: "Domain Staffing",
    img: i5,
    description:
      "Specialized domain-focused staffing services for fintech, banking, payments, and transit ecosystems.",
    tabsData: [
      {
        id: 0,
        title: "What We Do",
        description: [
          {
            icon: ds1,
            title: "Domain-Focused Staffing Coverage",
            description:
              "Specialized domain staffing services for fintech, banking, payments, and transit ecosystems, enabling organizations to scale engineering, product, and certification teams with industry-trained professionals.",
          },
          {
            icon: ds2,
            title: "Deep Payments and Platform Expertise",
            description:
              "Staffing aligned with deep domain experience across payment acceptance, issuing platforms, acquiring systems, EMV kernels, wallet infrastructures, AFCS, TMS/MMS platforms, UPI backends, gateway routing, and risk or compliance functions.",
          },
          {
            icon: ds3,
            title: "Technical and Certification Skill Sets",
            description:
              "Deployment of resources with proven expertise in platform development, certification workflows, host integrations, scheme alignment, regulatory compliance, QA automation, device testing, cloud-native engineering, and operational support.",
          },
          {
            icon: ds4,
            title: "Structured Onboarding and Delivery Model",
            description:
              "Each resource engages through a structured onboarding process aligned with client architecture, tools, protocols, and development lifecycle to ensure rapid integration and delivery effectiveness.",
          },
        ],
      },
      {
        id: 1,
        title: "Core Engineering Expertise",
        description: [
          {
            title: "POS and SoftPOS Engineering Resources",
            description:
              "Staffing for POS and SoftPOS engineers with expertise in EMV flows, kernel logic, NFC interfaces, HAL abstraction, host execution, and certification support.",
          },
          {
            title: "Backend Payment Systems Engineering",
            description:
              "Backend engineers skilled in ISO processing, Nexo models, acquirer routing, issuer integrations, gateway orchestration, and settlement engines.",
          },
          {
            title: "UPI and NPCI Domain Specialists",
            description:
              "UPI and NPCI specialists experienced in PDU sequences, mandate flows, authentication modules, routing engines, risk evaluation, and reconciliation.",
          },
          {
            title: "Tokenization and Wallet Engineering",
            description:
              "Wallet and tokenization specialists with experience in VTS, MDES, RuPay tokenization, device binding, lifecycle management, and encrypted credential handling.",
          },
          {
            title: "TMS and MMS Platform Engineers",
            description:
              "Engineers supporting TMS and MMS platforms including OTA updates, parameter distribution, BIN and EMV configuration, secure key lifecycle, and device governance.",
          },
          {
            title: "AFCS and Transit Domain Expertise",
            description:
              "Transit domain resources experienced in fare engines, validator protocols, clearing logic, NCMC integration, and transit wallet reconciliation.",
          },
          {
            title: "Security and Compliance Specialists",
            description:
              "Specialists supporting PCI DSS, PCI CPoC, MPoC, SPoC, PCI PIN, and cryptography-aligned implementations.",
          },
          {
            title: "QA and Automation Engineering",
            description:
              "QA and automation engineers experienced in device testing, scheme tools, regression frameworks, protocol simulation, and production analytics.",
          },
          {
            title: "Cloud and DevOps Engineering",
            description:
              "Cloud and DevOps engineers delivering microservices deployment, CI/CD pipelines, observability, autoscaling, and secure cloud operations.",
          },
        ],
      },
      {
        id: 2,
        title: "Staffing Capabilities",
        description: [
          "Deep payments domain talent across POS, SoftPOS, issuing, acquiring, EMV kernels, wallets, AFCS, TMS, MMS, UPI backends, and gateways",
          "Resources experienced in certification workflows, scheme alignment, compliance, QA automation, and device testing",
          "Structured onboarding aligned to client architecture, tools, protocols, and delivery lifecycle",
          "Flexible engagement models supporting rapid scale-up and long-term programs",
        ],
      },
      {
        id: 3,
        title: "Who We Support",
        description: [
          {
            title: "Banks and Financial Institutions",
            description: "Banks scaling issuing, acquiring, or digital banking technology teams.",
          },
          {
            title: "Payment Service Providers",
            description:
              "PSPs requiring domain-skilled engineers for POS, SoftPOS, UPI, gateway, or settlement platforms.",
          },
          {
            title: "Fintech Product Companies",
            description:
              "Fintech companies building payment products, orchestration engines, or embedded financial services.",
          },
          {
            title: "Acquiring Processors",
            description:
              "Acquiring processors managing EMV certifications, routing engines, POS fleets, or settlement ecosystems.",
          },
          {
            title: "Terminal Manufacturers and OEMs",
            description:
              "Terminal manufacturers, OEMs, and ISVs integrating kernels, HAL layers, and scheme-aligned transaction logic.",
          },
          {
            title: "Transit Authorities and Integrators",
            description:
              "Transit authorities and integrators deploying AFCS, NCMC, or mobility wallet platforms.",
          },
          {
            title: "Payment Networks and Program Managers",
            description:
              "Payment networks and program managers requiring certification, compliance, or operational engineering teams.",
          },
        ],
      },
      {
        id: 4,
        title: "Engagement Status",
        description: [
          { value: "Active Engagements", label: "Current Programs" },
          {
            value: "Payments , Banking , Transit",
            label: "Multi-Domain Coverage",
          },
          {
            value: "Onsite , Offshore , Hybrid",
            label: "Flexible Models",
          },
          {
            value: "Scheme , PCI , Compliance",
            label: "Certification Ready",
          },
          {
            value: "Multi-Country Delivery",
            label: "Global Programs",
          },
          { value: "Fast", label: "Deployment Speed" },
        ],
      },
    ],
  },
];
