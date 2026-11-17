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
import riskCheckpointImage from "./risk-1.jpeg";
import multistepSettlementImage from "./risk-2.jpeg";
 import paymentFlowImage from "./risk-3.jpeg";

const sectionSx = { mb: 1 };
const headingSx = {
  fontWeight: 700,
  color: "#1a1a1a",
  mb: 2,
  fontSize: { xs: "24px", md: "28px" },
  fontFamily: "Manrope",
};
const subheadingSx = {
  fontWeight: 700,
  color: "#1a1a1a",
  mb: 1.5,
  fontSize: { xs: "18px", md: "20px" },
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
const imageSx = {
  width: "100%",
  maxWidth: "900px",
  mx: "auto",
  borderRadius: "24px",
  overflow: "hidden",
  boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
  mb: 4,
};

const StablecoinPaymentRiskIntelligence = () => {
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
              Stablecoin Risk Intelligence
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
            Is Risk Intelligence the New Foundation of Stablecoin Payment Infrastructure?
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
            Stablecoins have moved from experiment to operating reality in cross-border and
            business payments. This October, a global card network announced a risk
            intelligence solution that scores stablecoin payments before funds move on chain.
          </Typography>
        </Box>

        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          <Box sx={sectionSx}>
            <Typography sx={bodySx}>
              It combines payment data with blockchain analytics to flag fraud, scams and
              sanctions exposure. It launches first in North America, with wider availability
              expected in 2027. The message for executives is plain: trust now sits at the
              center of digital payment infrastructure.
            </Typography>
          </Box>

          {/* Image 1 */}
          <Box sx={imageSx}>
            <Image
              src={riskCheckpointImage}
              alt="Digital tokens passing a risk checkpoint on payment rails, illustrating pretransaction risk scoring for stablecoin payments"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              What Happens When Payment Complexity Outpaces Your Controls?
            </Typography>
            <Typography sx={bodySx}>
              A 2025 study of Ethereum activity, cited in the announcement, found that nearly
              60% of stablecoin transfers were complex, multistep transactions rather than
              simple one-to-one payments. For issuing banks, cross-border payment providers
              and acquiring partners, every extra hop adds exposure. Compliance teams see
              fragments. Fraud teams work from a separate set of signals. Often nobody gets a
              risk score until after the money has moved, and on-chain settlement is hard to
              reverse. Siloed security models were built for card rails, not programmable
              money.
            </Typography>
          </Box>

          {/* Image 2 */}
          <Box sx={imageSx}>
            <Image
              src={multistepSettlementImage}
              alt="Diagram of a multistep stablecoin payment across banks, wallets and providers with separate fraud, compliance and blockchain data"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Questions Every Institution Is Asking
            </Typography>

            <Typography variant="h5" sx={subheadingSx}>
              Why do financial institutions need pretransaction risk scoring before moving
              funds on chain?
            </Typography>
            <Box sx={{ mb: 2.5 }}>
              <Typography sx={bulletSx}>
                Finality changes the economics of risk. A score before release lets a bank or
                payment processing provider proceed, hold or review, instead of investigating
                after funds are gone.
              </Typography>
              <Typography sx={bulletSx}>
                Signals such as fund origin, exposure to restricted parties and scam
                indicators make each decision easier to defend to regulators and partners.
              </Typography>
            </Box>

            <Typography variant="h5" sx={subheadingSx}>
              How do banks and PSPs prevent financial crime in complex multistep settlements?
            </Typography>
            <Box sx={{ mb: 2.5 }}>
              <Typography sx={bulletSx}>
                Assess risk across the whole journey, from fiat initiation through on-chain
                movement to conversion into local currency.
              </Typography>
              <Typography sx={bulletSx}>
                Pair blockchain analytics with payment context, and reinforce digital wallet
                security and token lifecycle management so credentials and addresses are
                issued, monitored and retired under clear policy.
              </Typography>
            </Box>

            <Typography variant="h5" sx={subheadingSx}>
              How can acquirers and fintechs scale stablecoin acceptance without building a
              separate compliance operating model?
            </Typography>
            <Box sx={{ mb: 2.5 }}>
              <Typography sx={bulletSx}>
                Favor API-based intelligence that plugs into existing fraud, compliance and
                case management workflows rather than a parallel stack.
              </Typography>
              <Typography sx={bulletSx}>
                Keep one control framework across card, account and stablecoin flows, so
                digital payment systems grow without duplicating teams or tooling.
              </Typography>
            </Box>
          </Box>

          {/* Image 3 */}
          <Box sx={imageSx}>
            <Image
              src={paymentFlowImage}
              alt="Four stage stablecoin payment flow with a risk score before on chain movement and one control framework for compliance"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Where Does Risk Intelligence Fit on Your Roadmap?
            </Typography>
            <Typography sx={bodySx}>
              The institutions that win with stablecoins will not be the ones that move
              fastest. They will be the ones that can prove every payment was screened,
              scored and settled with confidence. Risk intelligence is becoming a prerequisite
              for participation, not a premium add-on.
            </Typography>
            <Typography sx={{ ...bodySx, mb: 0 }}>
              As stablecoins become embedded in global commerce, financial institutions
              require unified compliance and settlement rails.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default StablecoinPaymentRiskIntelligence;
