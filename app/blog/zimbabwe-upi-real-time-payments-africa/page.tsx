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
import marketplaceImage from "./Image 1.png";
import connectedNetworkImage from "./Image 2.png";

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

const ZimbabweUpiRealTimePaymentsAfrica = () => {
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
              Zimbabwe UPI
            </Typography>
          </Breadcrumbs>
        </Box>

        <Box sx={{ mb: 4, maxWidth: "900px", mx: "auto" }}>
          <Chip
            label="UPI & India"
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
            Why Is Zimbabwe Exploring India&apos;s UPI Technology for Its National Payments
            Network?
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
            Zimbabwe&apos;s discussions with NPCI International Payments Ltd (NIPL) highlight a
            growing opportunity across emerging markets building real-time payments
            infrastructure that connects financial institutions, expands digital payment
            access and supports economic growth.
          </Typography>
        </Box>

        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          <Box sx={sectionSx}>
            <Typography sx={bodySx}>
              According to Moneycontrol, Zimbabwe is exploring India&apos;s Unified Payments
              Interface (UPI) technology for a national payments network, with negotiations
              potentially concluding by October 31, 2026.
            </Typography>
            <Typography sx={bodySx}>
              For banking and fintech leaders, this development offers valuable insights into
              the future of digital payments in Africa.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              What Could a UPI-Based Network Unlock for Zimbabwe?
            </Typography>
            <Typography sx={bodySx}>
              The proposed network aims to connect banks, mobile money operators and fintech
              companies through shared payment infrastructure.
            </Typography>
            <Typography sx={bodySx}>
              Greater payment interoperability could enable faster account-to-account
              transfers, support affordable digital transactions and improve payment
              acceptance for merchants. Financial institutions could use this shared
              foundation to expand digital services, develop new financial products and reach
              more businesses.
            </Typography>
            <Typography sx={bodySx}>
              For small and medium-sized enterprises, wider digital payment adoption could
              also create greater visibility into business activity and support access to
              financial services.
            </Typography>
          </Box>

          <Box sx={imageSx}>
            <Image
              src={marketplaceImage}
              alt="Digital payments at an African marketplace illustrating QR code payments, merchant acceptance and financial connectivity across banks, mobile money operators and fintechs"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              How Could This Shape Opportunities for Banks and Payment Providers?
            </Typography>
            <Typography sx={bodySx}>
              A national real-time payments network can become a strategic foundation for
              digital commerce. Banks and fintechs can build customer-focused services around
              shared infrastructure, while payment providers can expand connectivity and
              introduce innovative acceptance solutions.
            </Typography>
            <Typography sx={bodySx}>
              The opportunity extends across transaction processing, merchant onboarding,
              reconciliation, security and operational resilience. Strong integration and
              scalable technology can help participating institutions deliver reliable
              services while supporting long-term commercial growth.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              How Does ina Payments Fit Into This Evolution?
            </Typography>
            <Typography sx={bodySx}>
              As markets invest in modern payment infrastructure, adaptable technology gives
              financial institutions and payment businesses greater flexibility in shaping
              their offerings.
            </Typography>
            <Typography sx={bodySx}>
              <Link href="/" sx={linkSx}>
                ina Payments
              </Link>{" "}
              provides white label payment technology across its UPI technology stack,
              payment gateway, Universal POS, SoftPOS, Merchant Management System and Terminal
              Management System.
            </Typography>
            <Typography sx={bodySx}>
              These capabilities support multiple layers of the payment lifecycle, helping
              banks, fintechs and payment service providers develop and manage solutions
              around their market requirements. Flexible deployment models also create
              opportunities for businesses to build differentiated services and expand their
              digital payment capabilities.
            </Typography>
            <Typography sx={bodySx}>
              Zimbabwe&apos;s initiative reflects the wider evolution of national payment
              ecosystems and the growing importance of technology that can support local
              market needs.
            </Typography>
          </Box>

          <Box sx={imageSx}>
            <Image
              src={connectedNetworkImage}
              alt="Connected digital payments network across Africa, linking banks, merchants, mobile money operators and payment service providers through real-time payment infrastructure"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              What Should Industry Leaders Watch Next?
            </Typography>
            <Typography sx={bodySx}>
              Zimbabwe&apos;s discussions with NIPL, the proposed network architecture,
              participating institutions and implementation roadmap will help shape the
              initiative&apos;s next phase.
            </Typography>
            <Typography sx={bodySx}>
              For the wider industry, the development highlights the strategic role of digital
              payments infrastructure in Africa. As national payment networks evolve, the
              opportunity extends to stronger financial connectivity, new business models and
              broader digital commerce.
            </Typography>
            <Typography sx={{ ...bodySx, mb: 0 }}>
              The key question for industry leaders is how effectively markets can translate
              interoperable payment infrastructure into sustainable value for financial
              institutions, merchants and consumers.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ZimbabweUpiRealTimePaymentsAfrica;
