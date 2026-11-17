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
import posPaymentImage from "./Jaywan-1.png";
import acceptanceNetworkImage from "./Jaywan-2.png";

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

const JaywanAcceptanceUae = () => {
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
              Jaywan Acceptance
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
            What Will Drive Jaywan&apos;s Next Phase of Acceptance in the UAE?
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
            Jaywan is entering an important phase in the UAE&apos;s payments landscape. With
            card issuance underway and acceptance expanding across payment providers, the
            focus is now on how effectively the domestic card scheme can scale across
            merchant networks and digital channels.
          </Typography>
        </Box>

        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          <Box sx={sectionSx}>
            <Typography sx={bodySx}>
              Introduced by Al Etihad Payments, Jaywan represents a strategic step in
              strengthening the UAE&apos;s domestic card payment infrastructure. For industry
              leaders, its next phase offers a closer look at how acceptance capabilities,
              ecosystem participation and payment technology can shape adoption.
            </Typography>
          </Box>

          {/* Image 1 */}
          <Box sx={imageSx}>
            <Image
              src={posPaymentImage}
              alt="Jaywan card payment at a POS terminal, representing acceptance across in-store payments, e-commerce, ATMs and digital wallets"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Why Is Acceptance Critical to Jaywan&apos;s Growth?
            </Typography>
            <Typography sx={bodySx}>
              For any domestic card scheme, adoption depends on the reach of its acceptance
              network. Issuance establishes the cardholder base, while acceptance across POS
              terminals, e-commerce platforms and other payment channels creates
              opportunities for everyday use.
            </Typography>
            <Typography sx={bodySx}>
              Recent developments reflect this progress. Network International has enabled
              Jaywan e-commerce acceptance across its online merchant network, while noon
              payments has enabled Jaywan transactions through Mastercard Gateway.
            </Typography>
            <Typography sx={bodySx}>
              These developments highlight the role of PSPs, acquirers and payment gateways in
              extending Jaywan&apos;s reach. As acceptance expands, merchants gain greater
              payment choice and cardholders gain more opportunities to use Jaywan across
              physical and digital commerce.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              What Does Jaywan&apos;s Expansion Mean for PSPs and Acquirers?
            </Typography>
            <Typography sx={bodySx}>
              For PSPs and acquirers, supporting Jaywan creates an opportunity to strengthen
              domestic payment offerings and deepen merchant relationships.
            </Typography>
            <Typography sx={bodySx}>
              The strategic priority is enabling consistent acceptance across channels,
              supported by effective integration, transaction processing and operational
              readiness. Wider participation can also help payment providers align their
              merchant propositions with the UAE&apos;s evolving payment landscape.
            </Typography>
            <Typography sx={bodySx}>
              For leadership teams, Jaywan&apos;s progress offers a useful measure of how
              national payment infrastructure translates into commercial reach and everyday
              transaction activity.
            </Typography>
          </Box>

          {/* Image 2 */}
          <Box sx={imageSx}>
            <Image
              src={acceptanceNetworkImage}
              alt="Jaywan card acceptance across online checkout, merchants, issuers, acquirers, PSPs and payment gateways"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              What Will Shape the Next Stage of Jaywan Acceptance?
            </Typography>
            <Typography sx={bodySx}>
              The next stage will depend on broader participation across merchant networks,
              online payment channels and acquiring infrastructure. As more providers enable
              Jaywan, integration capabilities and scalable payment technology will play an
              increasingly important role in extending acceptance.
            </Typography>
            <Typography sx={bodySx}>
              As Jaywan&apos;s acceptance network expands, collaboration across the payments
              ecosystem will be key to supporting its growth. At{" "}
              <Link href="/" sx={linkSx}>
                ina Payments
              </Link>
              , we see this as part of the wider evolution of digital payments, where
              adaptability, interoperability and industry collaboration continue to shape the
              future of payment acceptance.
            </Typography>
            <Typography sx={{ ...bodySx, mb: 0 }}>
              Jaywan&apos;s growth will be an important development to watch as the UAE
              strengthens its domestic payments ecosystem and expands digital commerce.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default JaywanAcceptanceUae;
