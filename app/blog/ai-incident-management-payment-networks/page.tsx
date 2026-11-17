"use client";

import React from "react";
import {
  Box,
  Breadcrumbs,
  Chip,
  Container,
  Link,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import Image from "next/image";
import incidentDetectionImage from "./b1.jpeg";
import responseTimelineImage from "./b2.jpeg";
import reliabilityOutcomesImage from "./b3.jpeg";

const sectionSx = { mb: 1 };
const headingSx = {
  fontWeight: 700,
  color: "#1a1a1a",
  mb: 3,
  fontSize: { xs: "24px", md: "28px" },
  fontFamily: "Manrope",
};
const bodySx = {
  color: "#626262",
  fontSize: "16px",
  lineHeight: 1.8,
  mb: 3,
  fontFamily: "Manrope",
};
const bulletSx = {
  ...bodySx,
  mb: 1.5,
  position: "relative",
  pl: 3,
  "&::before": {
    content: '"•"',
    color: "#3B6D11",
    fontWeight: 700,
    position: "absolute",
    left: 0,
  },
};
const linkSx = { color: "#3B6D11", fontWeight: 600 };
const imageSx = {
  width: "100%",
  maxWidth: "900px",
  mx: "auto",
  borderRadius: "24px",
  overflow: "hidden",
  boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
  mb: 8,
};

const AiIncidentManagementPaymentNetworks = () => {
  return (
    <Box sx={{ bgcolor: "#f9f9f9", minHeight: "100vh", py: 8 }}>
      <Container sx={{ maxWidth: "900px", mx: "auto" }}>
        <Box sx={{ mb: 4, maxWidth: "900px", mx: "auto" }}>
          <Breadcrumbs
            separator={<NavigateNextIcon fontSize="small" />}
            aria-label="breadcrumb"
            sx={{ fontSize: "14px" }}
          >
            <Link
              underline="hover"
              color="inherit"
              href="/blog"
              sx={{ display: "flex", alignItems: "center" }}
            >
              <ArrowBackIcon sx={{ fontSize: 16, mr: 0.5 }} />
              Blog
            </Link>
            <Typography color="text.primary" sx={{ fontFamily: "Manrope" }}>
              AI Incident Management
            </Typography>
          </Breadcrumbs>
        </Box>

        <Box sx={{ mb: 6, maxWidth: "900px", mx: "auto" }}>
          <Chip
            label="Technology"
            sx={{
              bgcolor: "#EAF3DE",
              color: "#3B6D11",
              fontWeight: 600,
              fontSize: "12px",
              px: 2,
              py: 0.5,
              borderRadius: "20px",
              mb: 3,
            }}
          />
          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              color: "#1a1a1a",
              fontSize: { xs: "32px", md: "48px" },
              lineHeight: 1.2,
              mb: 3,
              fontFamily: "Manrope",
            }}
          >
            How Much Revenue Is Your Payment Network Losing to Downtime?
          </Typography>
          <Typography
            sx={{
              color: "#626262",
              fontSize: "18px",
              lineHeight: 1.8,
              maxWidth: "800px",
              fontFamily: "Manrope",
            }}
          >
            When a payment network slows down for even a few minutes, the damage spreads
            fast. Transactions fail, merchants lose sales, and support queues fill up.
          </Typography>
        </Box>
         <Box sx={imageSx}>
            <Image
              src={incidentDetectionImage}
              alt="Autonomous incident management layer detecting and fixing a slowdown at the PSP in a payment flow"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          <Box sx={sectionSx}>
            <Typography sx={bodySx}>
              For banks, PSPs, and acquirers running high-frequency payment systems, the
              question is no longer whether an incident will happen, but how quickly it can
              be detected and fixed. This is where AI incident management is changing how
              financial systems stay available.
            </Typography>
          </Box>

          <Box sx={{...sectionSx,mb:0}}>
            <Typography variant="h4" sx={headingSx}>
              What Does Reacting Too Slowly Really Cost Your Payment Network?
            </Typography>
            <Typography sx={bodySx}>
              Traditional incident response was built for a slower world. An alert fires, an
              on-call engineer wakes up, and the team starts sifting through logs across
              dozens of services to find what went wrong. Manual root cause analysis can
              take hours, and every minute of downtime during peak transaction windows
              translates directly into lost revenue and strained merchant relationships.
            </Typography>
            <Typography sx={bodySx}>
              Alert fatigue makes it worse. Monitoring tools generate thousands of
              notifications, most of them noise. Teams start to tune them out, and the one
              signal that matters gets buried. Add the pressure of regulatory scrutiny and
              strict SLAs, and operations teams find themselves firefighting instead of
              improving the platform.
            </Typography>
          </Box>

         

          <Box sx={{...sectionSx,mb:1}}>
            <Typography variant="h4" sx={headingSx}>
              How Can Payment Systems Detect, Diagnose, and Resolve Incidents Automatically?
            </Typography>
            <Typography sx={bodySx}>
              <Link
                href="/solution/ina-ims-autonomous-site-reliability/"
                sx={linkSx}
              >
                Autonomous incident management
              </Link>{" "}
              shifts the work from people to the platform. Instead of waiting for a human to
              connect the dots, AI root cause analysis correlates signals across
              infrastructure, applications, and transaction flows to pinpoint the source of
              a failure in seconds. From there, automated incident remediation can restart a
              service, reroute traffic, or roll back a faulty release without waiting for
              approval chains that were designed for slower times.
            </Typography>
            <Box sx={imageSx}>
            <Image
              src={responseTimelineImage}
              alt="Timeline comparing slow manual incident response with fast autonomous detection, diagnosis, and fix"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>
            <Typography sx={bodySx}>
              This is the practical value of AIOps incident management and AI site
              reliability engineering. Engineers still set the policies and guardrails, but
              routine production incident automation handles the repetitive first response,
              leaving experts free to focus on complex problems and long-term stability.
            </Typography>
          </Box>

          

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              How Autonomous Incident Management Drives Merchant Onboarding and Scale
            </Typography>
            <Typography sx={bodySx}>
              Reliability is not just an internal metric. It shapes how merchants experience
              your platform from day one.
            </Typography>
             <Box sx={imageSx}>
            <Image
              src={reliabilityOutcomesImage}
              alt="Autonomous incident management supporting merchant confidence, onboarding, SLA compliance, and scale"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>
            <Box sx={{ mb: 3 }}>
              <Typography sx={bulletSx}>
                <strong>Greater onboarding confidence:</strong> Merchants, especially
                large enterprises, evaluate uptime history before they commit. A platform
                with AI-powered incident response can show a credible record of fast recovery.
              </Typography>
              <Typography sx={bulletSx}>
                <strong>Less onboarding friction:</strong> Integrations and go-live
                events are vulnerable moments. Autonomous monitoring catches issues during
                testing and launch, so merchants are not left waiting on delayed fixes.
              </Typography>
              <Typography sx={bulletSx}>
                <strong>Enterprise SLA compliance:</strong> Faster detection and
                resolution keep you within contractual uptime and response commitments,
                which reduces penalties and protects renewals.
              </Typography>
              <Typography sx={bulletSx}>
                <strong>Room to scale:</strong> As transaction volumes grow, autonomous
                IT operations absorb the extra load without a matching increase in operations
                headcount.
              </Typography>
            </Box>
          </Box>

         

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Is Resilience Your Next Competitive Advantage?
            </Typography>
            <Typography sx={bodySx}>
              For banks, PSPs, and acquirers, uptime is now a deciding factor in who wins and
              keeps high-value merchants. Teams that move from reactive firefighting to{" "}
              <Link
                href="/solution/ina-ims-autonomous-site-reliability/"
                sx={linkSx}
              >
                autonomous operations
              </Link>{" "}
              spend less time recovering from failures and more time building products and
              winning new business.
            </Typography>
            <Typography sx={{ ...bodySx, mb: 0 }}>
              At ina Payments, we provide dedicated solutions to streamline operational
              reliability for financial institutions.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default AiIncidentManagementPaymentNetworks;
