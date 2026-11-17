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
import walletProvidersImage from "./SCARLET-1.jpeg";
import modularArchitectureImage from "./SCARLET-2.jpeg";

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
const imageSx = {
  width: "100%",
  maxWidth: "900px",
  mx: "auto",
  borderRadius: "24px",
  overflow: "hidden",
  boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
  mb: 4,
};

const ScarletEidas2DigitalIdentityWallets = () => {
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
              SCARLET and eIDAS 2.0
            </Typography>
          </Breadcrumbs>
        </Box>

        <Box sx={{ mb: 4, maxWidth: "900px", mx: "auto" }}>
          <Chip
            label="Compliance"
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
            SCARLET and eIDAS 2.0, Can a Regulatory Deadline Become Your Strategic
            Advantage?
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
            On 24 September 2026, the European Payments Council approved development of the
            EPC SCARLET initiative, a rulebook and liability framework that will standardise
            how more than 3,000 PSPs accept EU Digital Identity Wallets for Strong Customer
            Authentication. With over 27 wallet providers expected across the EU and EEA, the
            stakes for consistency are high.
          </Typography>
        </Box>

        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          {/* Image 1 */}
          <Box sx={imageSx}>
            <Image
              src={walletProvidersImage}
              alt="Diagram of EU Digital Identity Wallet providers connecting to PSPs through the shared SCARLET rulebook"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Is Fragmentation Putting Your Compliance and Budget at Risk?
            </Typography>
            <Typography sx={bodySx}>
              eIDAS 2.0 compliance will require PSPs to accept EU Digital Identity Wallets for
              SCA whenever customers choose them. Without a common standard, every institution
              faces the same questions. Which wallet providers do we integrate with, and on
              whose terms? Who bears liability when an authentication fails? How many times
              will we rebuild the same connectivity?
            </Typography>
            <Typography sx={bodySx}>
              The risks are concrete: fragmented regional implementations, duplicated
              architecture spend, unclear liability between wallet providers and PSPs, and a
              compliance gap if integration starts too late. Boards will not forgive
              avoidable rework.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              How Much Time Do You Really Have Before SCARLET Takes Effect?
            </Typography>
            <Typography sx={bodySx}>
              The EPC plans an open consultation in summer 2027 and publication of the SCARLET
              1.0 rulebook in December 2027. Version 1.0 works within PSD2 and the EBA&apos;s
              existing technical standards. Version 1.1 will extend to the Payment Services
              Regulation for compliance from 2028/29 onwards, designed to protect the
              investments institutions make today.
            </Typography>
            <Typography sx={bodySx}>
              That sequence rewards early preparation. Participants will need time for
              development, testing, onboarding and certification, and the regulatory deadline
              will not move to accommodate them.
            </Typography>
          </Box>

          {/* Image 2 */}
          <Box sx={imageSx}>
            <Image
              src={modularArchitectureImage}
              alt="Modular architecture linking EU Digital Identity Wallets to SCA flows, wallet security and liability mapping"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              What Should Your Leadership Team Prioritise Now?
            </Typography>
            <Box sx={{ mb: 2.5 }}>
              <Typography sx={bulletSx}>
                <strong>Design for interoperable wallet frameworks.</strong> Build one
                integration layer that can serve many wallet providers, rather than bespoke
                connections for each.
              </Typography>
              <Typography sx={bulletSx}>
                <strong>Streamline SCA workflows.</strong> Treat wallet-based authentication
                as an additional route within existing flows, not a parallel system.
              </Typography>
              <Typography sx={bulletSx}>
                <strong>Protect prior IT investment.</strong> Favour modular architecture
                that absorbs SCARLET 1.0 requirements and extends to PSR without replacement.
              </Typography>
              <Typography sx={bulletSx}>
                <strong>Prioritise digital wallet security.</strong> Align controls,
                certification readiness and fraud monitoring with the scheme&apos;s expected
                technical specifications.
              </Typography>
              <Typography sx={bulletSx}>
                <strong>Clarify liability early.</strong> Map contractual exposure to the
                forthcoming rules so legal, risk and product teams work from one position.
              </Typography>
              <Typography sx={bulletSx}>
                <strong>Reduce integration cost.</strong> Shared standards lower per-partner
                onboarding effort, which improves the return on every euro spent.
              </Typography>
              <Typography sx={bulletSx}>
                <strong>Evaluate build versus partner.</strong> A white label digital wallet
                approach can shorten time to market for institutions that prefer not to
                develop everything in house.
              </Typography>
            </Box>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Will You Treat Compliance as the Floor or as Your Competitive Edge?
            </Typography>
            <Typography sx={bodySx}>
              Compliance is the floor, not the ceiling. Institutions that treat SCARLET as the
              basis for a resilient digital payment infrastructure will authenticate
              customers more smoothly, onboard partners faster and adapt to PSR with far less
              disruption. Those that wait for final rules before acting will compete for the
              same scarce integration capacity in 2028.
            </Typography>
            <Typography sx={{ ...bodySx, mb: 0 }}>
              At ina Payments, we empower banks and fintechs with flexible digital payment
              infrastructure built to navigate evolving European regulatory standards
              seamlessly.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ScarletEidas2DigitalIdentityWallets;
