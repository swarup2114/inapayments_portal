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
import fleetManagementImage from "./1ST.jpeg";
import forecastingImage from "./2ND.jpeg";

const sectionSx = { mb: 1 };
const headingSx = {
  fontWeight: 700,
  color: "#1a1a1a",
  mb: 2,
  fontSize: { xs: "24px", md: "28px" },
  fontFamily: "Manrope",
};
const bodySx = {
  color: "#626262",
  fontSize: "16px",
  lineHeight: 1.8,
  mb: 2.5,
  fontFamily: "Manrope",
};
const linkSx = { color: "#3B6D11", fontWeight: 600 };
const imageSx = {
  width: "100%",
  maxWidth: "900px",
  mx: "auto",
  borderRadius: "24px",
  overflow: "hidden",
  boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
  mb: 4,
};

const AiPosIntelligencePaymentTerminalManagement = () => {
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
              AI POS Intelligence
            </Typography>
          </Breadcrumbs>
        </Box>

        <Box sx={{ mb: 4, maxWidth: "900px", mx: "auto" }}>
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
            How Can AI Make POS Terminal Intelligence More Valuable for Payment
            Businesses?
          </Typography>
          <Typography
            sx={{
              color: "#626262",
              fontSize: "16px",
              lineHeight: 1.8,
              maxWidth: "800px",
              fontFamily: "Manrope",
            }}
          >
            Payment terminal data holds valuable insights into operational
            performance, transaction patterns and merchant activity. For
            acquirers, payment service providers and terminal fleet operators,
            the opportunity lies in turning these signals into decisions that
            improve uptime, strengthen service delivery and support business
            growth.
          </Typography>
        </Box>

        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          <Box sx={sectionSx}>
            <Typography sx={bodySx}>
              This is where AI-powered POS intelligence is becoming increasingly
              relevant.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              How Can AI Improve POS Terminal Health Monitoring?
            </Typography>
            <Typography sx={bodySx}>
              Traditional terminal monitoring gives operations teams visibility
              into device status and reported incidents. AI-powered POS terminal
              monitoring can extend this visibility by analysing multiple
              indicators together to identify emerging risks and changes in
              device behaviour.
            </Typography>
            <Typography sx={bodySx}>
              ina ApA, ina Payments&apos; AI POS Intelligence solution, brings
              terminal signals across PAX, Ingenico and Newland into a unified
              intelligence layer. Its health scoring model combines ten weighted
              indicators to provide a consolidated view of terminal health,
              helping teams prioritise attention and identify device risks
              earlier.
            </Typography>
            <Typography sx={bodySx}>
              For payment businesses managing large terminal fleets, this can
              support more informed operational decisions and more proactive
              service management.
            </Typography>
          </Box>

          {/* Image 1 */}
          <Box sx={imageSx}>
            <Image
              src={fleetManagementImage}
              alt="AI-powered POS terminal fleet management with smart payment terminal connected to a cloud analytics dashboard"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              How Can Payment Analytics Help Predict Merchant Performance?
            </Typography>
            <Typography sx={bodySx}>
              Terminal performance also offers insights into the commercial
              activity taking place across a merchant network.
            </Typography>
            <Typography sx={bodySx}>
              With AI-driven payment analytics, businesses can analyse
              transaction behaviour against each merchant&apos;s historical
              patterns, helping identify meaningful changes at an individual
              merchant level. This creates a more contextual view of performance
              across different business types and transaction environments.
            </Typography>
            <Typography sx={bodySx}>
              <Link href="/" sx={linkSx}>
                ina ApA
              </Link>{" "}
              also supports volume and revenue forecasting with confidence
              ranges, giving payment teams an additional perspective on expected
              activity and potential operational requirements. These insights
              can inform capacity planning, merchant support and revenue
              forecasting.
            </Typography>
          </Box>

          {/* Image 2 */}
          <Box sx={imageSx}>
            <Image
              src={forecastingImage}
              alt="Line graph forecasting payment revenue and transaction volume growth with shaded confidence range and POS card tap icons"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              What Does Explainable AI Mean for Payment Operations?
            </Typography>
            <Typography sx={bodySx}>
              For payment operations leaders, actionable intelligence needs to
              be clear, relevant and easy to interpret. Explainable AI alerts
              provide the reasoning behind each signal, helping teams understand
              what requires attention and make informed decisions.
            </Typography>
            <Typography sx={bodySx}>
              <Link href="/" sx={linkSx}>
                ina ApA
              </Link>{" "}
              is designed to deliver these insights while keeping PCI scope
              considerations central to its architecture, supporting practical
              AI adoption within payment environments.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Why Should Payment Leaders Prioritise POS Intelligence?
            </Typography>
            <Typography sx={bodySx}>
              As payment acceptance networks expand, POS fleet management
              increasingly depends on visibility across device health, merchant
              behaviour and transaction performance.
            </Typography>
            <Typography sx={bodySx}>
              By bringing these insights together, ina ApA helps payment
              businesses move towards more proactive operations, data-led
              decisions and stronger visibility across their terminal estates.
            </Typography>
            <Typography sx={{ ...bodySx, mb: 0 }}>
              The strategic opportunity is clear. AI can turn POS terminal data
              into an operational resource that supports service reliability,
              commercial insight and the long-term growth of payment acceptance
              networks.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default AiPosIntelligencePaymentTerminalManagement;
