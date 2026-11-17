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
import rtrInfographicImage from "./cn2.jpeg";
import fraudPreventionFlowImage from "./cn-3.jpeg";
import ownedPaymentStackImage from "./cn-1.jpeg";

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
const imageSx = {
  width: "100%",
  maxWidth: "900px",
  mx: "auto",
  borderRadius: "24px",
  overflow: "hidden",
  boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
  mb: 4,
};

const CanadaRealTimeRailFraudPrevention = () => {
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
              Canada&apos;s Real-Time Rail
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
            Canada&apos;s Real-Time Rail Makes Fraud Prevention from Day One?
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
            Canada has officially launched the Real-Time Rail (RTR). Payments Canada now runs
            a 24/7, 365-day system for payment clearing and settlement, built on ISO 20022
            messaging. It is projected to reach over 90 percent of Canadians within its first
            year and to generate up to $14.5 billion in economic cost savings.
          </Typography>
        </Box>

        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          {/* Image 1 */}
          <Box sx={imageSx}>
            <Image
              src={rtrInfographicImage}
              alt="Canada's Real-Time Rail infographic showing 24/7/365 instant payments, 90% reach and $14.5B projected savings"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography sx={bodySx}>
              The sharper story is the fraud design. Canada is the first G7 nation to mandate
              centralized fraud services from day one, including confirmation of payee,
              real-time transaction safety scoring and a shared fraud intelligence platform.
              The Bank of Canada has also designated the RTR a prominent payment system, which
              places it under formal regulatory oversight.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Why does pairing day one fraud intelligence with real-time settlement change
              the game?
            </Typography>
          </Box>

          {/* Image 2 */}
          <Box sx={imageSx}>
            <Image
              src={fraudPreventionFlowImage}
              alt="Five step flow of real-time fraud prevention on the Real-Time Rail, from confirmation of payee to instant settlement"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography sx={bodySx}>
              Instant payments are irrevocable. Batch-era verification relied on hours of lag
              to catch problems and recall funds, and that window no longer exists. Risk has
              to be scored before settlement, using network-wide behavioral signals rather
              than a single institution&apos;s view. With real-time fraud prevention built
              into the rail, an account flagged by one participant becomes visible to all.
              Confirmation of payee stops misdirected and scam payments at the point of
              entry, before money moves.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              What happens when agile challengers board a real-time rail ahead of incumbents?
            </Typography>
            <Typography sx={bodySx}>
              Challenger fintechs and neobanks that connect early gain an execution window.
              They can capture everyday payment habits such as payroll, rent and peer
              transfers while major domestic banks complete phased rollouts.
            </Typography>
            <Typography sx={bodySx}>
              That advantage comes with operational weight. Early adopters must manage
              liquidity around the clock, reconcile ledgers instantly and handle exceptions
              when counterparties are not yet live. Speed without those controls quickly
              becomes a cost centre rather than a growth engine.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              How must financial institutions upgrade their core payment architecture for
              24/7 rails?
            </Typography>
          </Box>

          {/* Image 3 */}
          <Box sx={imageSx}>
            <Image
              src={ownedPaymentStackImage}
              alt="Diagram of an owned payment stack with a configurable rules engine, routing, reconciliation and compliance workflows"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography sx={bodySx}>
              Nightly batch cycles, maintenance windows and dependence on external processors
              do not fit instant payments infrastructure. Institutions need event-driven
              systems that decide in milliseconds and stay available during upgrades.
            </Typography>
            <Typography sx={bodySx}>
              Architecture choices matter most here. ina Payments takes the view that owning
              the payment stack is the foundation of scalable digital payment infrastructure.
              When the stack is owned, a bank or fintech can consume a centralized fraud
              score and act on it directly. A configurable rules engine turns that score into
              approve, hold or reject decisions based on the institution&apos;s own risk
              appetite. Real-time transaction routing sends each payment to the right rail
              without delay. Automated reconciliation closes the ledger as money moves, and
              built-in compliance workflows keep reporting aligned with regulators. Because
              these components sit in one stack, no settlement decision waits on a legacy
              third-party processor.
            </Typography>
            <Typography sx={{ ...bodySx, mb: 0 }}>
              At ina Payments, we believe the strongest digital payment infrastructure is
              designed for speed and safety together from day one. It is a principle we bring
              to every bank and fintech preparing for the next wave of always-on rails.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default CanadaRealTimeRailFraudPrevention;
