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
import paymentGatewayImage from "./bg-1.jpeg";
import bg2 from "./bg-1.jpeg";
import bg3 from "./bg-1.jpeg";

const sectionSx = { mb: 8 };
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
const linkSx = { color: "#3B6D11", fontWeight: 600 };

const EnterprisePaymentGatewayOrchestration = () => {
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
              Enterprise Payment Gateway Infrastructure
            </Typography>
          </Breadcrumbs>
        </Box>

        <Box sx={{ mb: 2, maxWidth: "900px", mx: "auto" }}>
          <Chip
            label="Payments"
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
            Enterprise Payment Gateway Infrastructure: Why Orchestration Is
            Replacing the Monolith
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
            Global acquirers and enterprise platforms are steadily retiring
            monolithic gateways in favour of multi-acquirer orchestration.
            Routing, retries and settlement logic now sit in one controllable
            layer.Single-rail dependency has become a measurable revenue risk.
          </Typography>
        </Box>

   

        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
         

          <Box sx={{...sectionSx,mb:1}}>
            <Typography variant="h4" sx={headingSx}>
              Why are PSPs moving toward payment orchestration platforms?
            </Typography>
            <Typography sx={bodySx}>
              A single payment gateway tied to one acquirer caps approval rates
              and weakens negotiating leverage. A payment orchestration platform
              supports a multi-acquirer payment gateway model, shifting volume
              by issuer, currency or cost. For payment gateway for PSPs use
              cases, that flexibility is now expected, and a well-documented
              payment gateway API for PSPs shortens onboarding for every
              sub-merchant.
            </Typography>
          </Box>
               <Box
          sx={{
            width: "100%",
            maxWidth: "900px",
            mx: "auto",
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
            mb: 8,
          }}
        >
          <img
            src={paymentGatewayImage.src}
            alt="Multi acquirer payment gateway and orchestration platform for PSPs"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </Box>

          <Box sx={{...sectionSx,mb:1}}>
            <Typography variant="h4" sx={headingSx}>
              What sits at the core of modern payment gateway infrastructure?
            </Typography>
            <Typography sx={bodySx}>
              Modern payment gateway infrastructure starts with a payment
              routing engine feeding a transaction routing platform that reads
              live issuer signals. A dynamic payment routing solution reroutes
              on soft declines and outages without manual intervention.
            </Typography>
            <Typography sx={bodySx}>
              Behind it, a payment authorization and settlement platform and a
              payment gateway settlement engine keep ledgers accurate, while
              payment gateway reconciliation software closes gaps between scheme
              files and internal records. Together these form your payment
              processing infrastructure. It should be an API-first payment
              gateway exposed through a clean payment gateway API.
            </Typography>
          </Box>
           <Box
              sx={{
                width: "100%",
                maxWidth: "900px",
                mx: "auto",
                borderRadius: "24px",
                overflow: "hidden",
                boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                mb: 8,
              }}
            >
              <img
                src={bg2.src}
                alt="Payment gateway infrastructure with dynamic payment routing and reconciliation"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </Box>

          <Box sx={{...sectionSx,mb:1}}>
            <Typography variant="h4" sx={headingSx}>
              How should executives think about cost?
            </Typography>
            <Typography sx={bodySx}>
              Finance teams scrutinise payment gateway fees and payment gateway
              charges because routing changes blended cost directly. The
              cheapest payment gateway on a rate card is rarely the best payment
              gateway once failed transactions and reconciliation labour are
              counted. The effect reaches every payment gateway for merchants
              you serve, and a payment gateway for small businesses feels it
              first through approval rates.
            </Typography>
          </Box>

          <Box sx={{...sectionSx,mb:1}}>
            <Typography variant="h4" sx={headingSx}>
              Which channels and compliance requirements matter most?
            </Typography>
            <Typography sx={bodySx}>
              A multi-channel payment gateway should deliver payment gateway for
              POS and eCommerce from one core, with POS{" "}
              <Link href="/solution/payment-gateway-solution/" sx={linkSx}>
                payment gateway integration
              </Link>{" "}
              and SoftPOS payment gateway integration sharing the same rules.
              Any PCI compliant payment gateway must operate as a secure online
              payment gateway end to end, and an international payment gateway
              needs local rails and multi-currency handling. Each payment
              gateway integration should be measured in weeks, not quarters.
            </Typography>
          </Box>

         <Box sx={{...sectionSx,mb:1}}>
            <Typography variant="h4" sx={headingSx}>
              Build, buy or white label, and where does ina Payments fit?
            </Typography>
            <Typography sx={bodySx}>
              Requirements shift depending on who is buying. A payment gateway
              for banks leans on governance and core banking links, a payment
              gateway for acquirers on merchant onboarding and scheme access,
              and a payment gateway for fintechs on speed and flexible APIs. A
              capable payment switch provider has to flex across all three.
            </Typography>
            <Box
              sx={{
                width: "100%",
                maxWidth: "900px",
                mx: "auto",
                borderRadius: "24px",
                overflow: "hidden",
                boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                mb: 8,
              }}
            >
              <img
                src={bg3.src}
                alt="Payment gateway and payment switch solutions for banks, acquirers, and fintechs"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </Box>

            <Typography sx={bodySx}>
              ina Payments serves this range as a leading payment gateway
              solution provider in India, supplying ready-to-deploy enterprise
              payment gateway infrastructure. For institutions that need
              something tailored, its engineers handle custom payment gateway
              development projects to exact specification.
            </Typography>
            <Typography sx={{ ...bodySx, mb: 0 }}>
              Those who prefer speed to market can launch under their own brand
              through the{" "}
              <Link href="/solution/payment-gateway-solution/" sx={linkSx}>
                white label payment gateway provider
              </Link>{" "}
              model offering, without carrying the full build.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default EnterprisePaymentGatewayOrchestration;
