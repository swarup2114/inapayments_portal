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
import unifiedEcosystemImage from "./omnichannel_payments_hero_16x9.png";
import gatewayEcosystemImage from "./Holographic Omnichannel Payment Counter.png";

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

const PaymentGatewayOmnichannelPaymentsMena = () => {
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
              Omnichannel Payments in MENA
            </Typography>
          </Breadcrumbs>
        </Box>

        <Box sx={{ mb: 4, maxWidth: "900px", mx: "auto" }}>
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
            Who Owns the Merchant Relationship as Payments Become Omnichannel?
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
            The MENA payments market is moving towards a more connected merchant experience,
            where online checkout, digital commerce, payment acceptance and in-store
            transactions increasingly form part of the same payment journey.
          </Typography>
        </Box>

        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          <Box sx={sectionSx}>
            <Typography sx={bodySx}>
              For payment industry leaders, this raises an important question as merchants
              expand across more channels: how can a{" "}
              <Link href="/solution/payment-gateway-solution/" sx={linkSx}>
                payment gateway
              </Link>{" "}
              become the connection point for the entire payment experience?
            </Typography>
          </Box>

          {/* Image 1 */}
          <Box sx={imageSx}>
            <Image
              src={unifiedEcosystemImage}
              alt="Payment gateway connecting in-store, mobile, online and digital commerce payment channels within a unified merchant payment ecosystem"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Why is the Payment Gateway Becoming More Strategic?
            </Typography>
            <Typography sx={bodySx}>
              Merchants today operate across websites, mobile applications, marketplaces and
              physical stores, creating a growing need for payment experiences that work
              together seamlessly.
            </Typography>
            <Typography sx={bodySx}>
              A modern payment gateway can bring multiple payment methods, acquiring
              connections, transaction routing and checkout experiences into one connected
              environment. This gives merchants greater visibility across their payment
              activity while creating a more consistent experience for customers.
            </Typography>
            <Typography sx={bodySx}>
              The gateway therefore becomes more than a checkout interface. It can become an
              important layer connecting the merchant, payment methods, acquirers and digital
              commerce channels.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              How Can Payment Gateways Support Omnichannel Acceptance?
            </Typography>
            <Typography sx={bodySx}>
              Omnichannel commerce brings together card payments, alternative payment
              methods, digital wallets, online checkout and in-store acceptance.
            </Typography>
            <Typography sx={bodySx}>
              For PSPs and acquirers, a gateway with flexible routing and multi-acquirer
              connectivity can support merchants as their payment requirements evolve across
              markets.
            </Typography>
            <Typography sx={bodySx}>
              This becomes especially relevant across MENA, where domestic payment schemes
              such as mada, KNET, BENEFIT and Jaywan, alongside international card networks,
              contribute to a diverse acceptance environment.
            </Typography>
            <Typography sx={bodySx}>
              A connected gateway architecture can help payment providers manage these
              payment methods through a more unified infrastructure while giving merchants a
              consistent payment experience.
            </Typography>
          </Box>

          {/* Image 2 */}
          <Box sx={imageSx}>
            <Image
              src={gatewayEcosystemImage}
              alt="Modern payment gateway ecosystem connecting POS, mobile and online payment experiences across multiple merchant channels"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              What Will Define the Next Generation of Payment Gateways?
            </Typography>
            <Typography sx={bodySx}>
              The next generation of payment gateways will increasingly be shaped by
              connectivity, routing intelligence, payment method flexibility and omnichannel
              merchant support.
            </Typography>
            <Typography sx={bodySx}>
              For C-suite leaders, the strategic value lies in how effectively the gateway
              connects the different parts of the payment journey while supporting merchant
              growth across channels and markets.
            </Typography>
            <Typography sx={bodySx}>
              At ina Payments, this evolution reflects the wider direction of payment
              infrastructure, where interoperability, adaptability and connected acceptance
              continue to shape how merchants engage with digital payments.
            </Typography>
            <Typography sx={{ ...bodySx, mb: 0 }}>
              As omnichannel commerce expands across MENA, the payment gateway is becoming an
              increasingly important layer in building a connected merchant payment
              experience.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default PaymentGatewayOmnichannelPaymentsMena;
