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
import tokenProvisioningImage from "./img1.jpeg";
import  paymentFlowImage from "./img2.jpeg";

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
  mb: 4,
};

const ApplePayIndiaBanksAcquirersPsps = () => {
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
              Apple Pay in India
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
            Apple Pay Arrives in India, What Should Banks, Acquirers and PSPs Do Next?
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
            On September 30, 2026, Apple Pay officially launched in India. For millions of
            iPhone users, paying with a tap just became a native experience. For financial
            institutions, the more useful question is what it asks of them.
          </Typography>
        </Box>

        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              What exactly launched in India?
            </Typography>
            <Typography sx={bodySx}>
              Apple Pay now supports tap to pay on Visa and Mastercard credit cards.
              Availability starts with select issuing partners, with broader adoption planned
              over time.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Why does biometric authentication matter so much?
            </Typography>
            <Typography sx={bodySx}>
              Customers authenticate with Face ID or Touch ID, with no PIN and no OTP at the
              terminal. This works under the central bank&apos;s outcome-based authentication
              framework, which judges the quality of the result rather than prescribing one
              method. Authentication has moved from the card and the network to the device
              itself.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Where will the operational pressure show up?
            </Typography>
            <Typography sx={bodySx}>In three places:</Typography>
            <Box sx={{ mb: 2.5 }}>
              <Typography sx={bulletSx}>
                <strong>Token lifecycle management:</strong> Provisioning, suspending,
                renewing and deleting tokens across issuers, wallets and networks must run
                flawlessly. Every error becomes a declined payment or a support call.
              </Typography>
              <Typography sx={bulletSx}>
                <strong>Digital wallet security:</strong> Risk models, fraud controls and
                dispute flows were designed around card data, not device-level credentials.
              </Typography>
              <Typography sx={bulletSx}>
                <strong>Legacy processing stacks:</strong> Systems built for static card
                details struggle with dynamic, wallet-issued tokens.
              </Typography>
            </Box>
          </Box>

          <Box sx={imageSx}>
            <Image
              src={paymentFlowImage}
              alt="Payment flow from device to issuer showing where legacy gateways create friction after a wallet launch"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              What happens to institutions that wait?
            </Typography>
            <Typography sx={bodySx}>
              Customers notice which issuers make wallet enrollment seamless and which ones do
              not. Cards that are easy to add get used more often. Cards that fail during
              provisioning get left behind, and so does the spend that comes with them.
              Acquirers feel the same pressure as merchants begin to expect reliable wallet
              acceptance.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Should banks and PSPs consider their own wallet?
            </Typography>
            <Typography sx={bodySx}>
              Many should at least evaluate it. A{" "}
              <Link href="/solution/digital-wallet-solution/" sx={linkSx}>
                white label digital wallet
              </Link>{" "}
              lets a bank or PSP keep the customer relationship, brand and data in its own
              hands while still sitting alongside global wallets. The foundation is a
              tokenized payment platform that handles credentials securely and consistently.
              Without that layer, a wallet strategy stays on paper.
            </Typography>
          </Box>

          <Box sx={imageSx}>
            <Image
              src={tokenProvisioningImage}
              alt="Digital wallet token provisioned from the issuer to a phone across the card network"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              What should leadership do first?
            </Typography>
            <Box sx={{ mb: 2.5 }}>
              <Typography sx={bulletSx}>
                Audit how well your current stack handles tokenized, device-authenticated
                transactions.
              </Typography>
              <Typography sx={bulletSx}>
                Map your token lifecycle processes and find where failures occur today.
              </Typography>
              <Typography sx={bulletSx}>
                Decide whether to rely only on third-party wallets or to build a wallet
                presence of your own.
              </Typography>
            </Box>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              How can ina Payments help?
            </Typography>
            <Typography sx={{ ...bodySx, mb: 0 }}>
              As Apple Pay expands across the market, financial institutions must modernize
              their backend stacks. At{" "}
              <Link href="/solution/digital-wallet-solution/" sx={linkSx}>
                ina Payments
              </Link>
              , we empower acquirers and PSPs with enterprise digital payment infrastructure
              and tokenized payment platforms to capture this next wave of contactless
              commerce.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ApplePayIndiaBanksAcquirersPsps;
