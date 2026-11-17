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
import walletArchitectureImage from "./digital-wallet.png";
import  tokenLifecycleImage from "./digital-fest.png";

const sectionSx = { mb: 1};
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
  // mb: 3,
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
  mb: 8,
};

const DigitalWalletSecurityTokenization = () => {
  return (
    <Box sx={{ bgcolor: "#f9f9f9", minHeight: "100vh", py: 8 }}>
      <Container sx={{ maxWidth: "900px", mx: "auto" }}>
        <Box sx={{ mb: 1, maxWidth: "900px", mx: "auto" }}>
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
              Digital Wallet Security
            </Typography>
          </Breadcrumbs>
        </Box>

        <Box sx={{ mb: 1, maxWidth: "900px", mx: "auto" }}>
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
              // mb: 3,
            }}
          />
          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              color: "#1a1a1a",
              fontSize: { xs: "32px", md: "48px" },
              lineHeight: 1.2,
              mb: 4,
              fontFamily: "Manrope",
            }}
          >
            How Should Payment Infrastructure Approach Digital Wallet Security?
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
            A{" "}
            <Link href="/solution/digital-wallet-solution/" sx={linkSx}>
              digital wallet
            </Link>{" "}
            can tokenize a card in seconds. The harder part starts after the token is created.
          </Typography>
        </Box>

        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          <Box sx={sectionSx}>
            <Typography sx={bodySx}>
              Who is allowed to use it? Which device is it bound to? What happens when that
              device changes? And who controls the token when the payment environment
              changes? For banks, fintechs and PSPs, these are no longer just wallet UX
              questions. They are infrastructure questions.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              What happens after the card is tokenized?
            </Typography>
            <Typography sx={bodySx}>
              Payment tokenization removes the need to expose the underlying card credential
              during a transaction. But token provisioning is only the beginning.
            </Typography>
            <Typography sx={bodySx}>
              The wallet still has to manage provisioning, activation, suspension, lifecycle
              updates and token-to-card mapping. A production wallet needs to know not only
              which token was issued, but also which user, device and payment environment it
              belongs to.
            </Typography>
            <Typography sx={bodySx}>
              That is where token lifecycle management becomes critical.
            </Typography>
          </Box>

          <Box sx={imageSx}>
            <Image
              src={tokenLifecycleImage}
              alt="Digital wallet showing card digitization, device binding and token provisioning"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Can the token be trusted just because the card was?
            </Typography>
            <Typography sx={bodySx}>
              Not necessarily. A compromised or unrecognized device can change the risk
              profile of an otherwise valid credential. This is why digital wallet security
              needs to connect tokenization with device identity, authentication and
              transaction monitoring.
            </Typography>
            <Typography sx={bodySx}>
              A secure wallet brings together token validity, device identity, user
              authentication and transaction context before the payment moves forward.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Where should risk management sit?
            </Typography>
            <Typography sx={bodySx}>
              It cannot be treated as a separate layer that only reacts after the payment
              attempt. Device attributes, behavioural patterns, transaction velocity and
              anomaly signals can provide context before authorization. A digital wallet
              platform therefore needs risk capabilities connected directly to wallet
              operations.
            </Typography>
            <Typography sx={bodySx}>
              This is where ina Payments&apos; architecture brings the pieces together.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              How does ina Payments handle the wallet infrastructure?
            </Typography>
            <Typography sx={bodySx}>
              <Link href="/solution/digital-wallet-solution/" sx={linkSx}>
                ina Payments
              </Link>{" "}
              provides a Digital Wallet &amp; Tokenization Platform built around the complete
              wallet lifecycle.
            </Typography>
            <Typography sx={bodySx}>
              The architecture connects the Wallet SDK, Wallet Server, NFC Payments,
              tokenization platforms, Risk &amp; Fraud Engine and API Security Layer. The
              Wallet SDK handles authentication, device binding, card digitization and
              token-based payment initiation, while the Wallet Server manages token
              provisioning, device registration, lifecycle management and issuer
              authorization relays.
            </Typography>
          </Box>

          <Box sx={imageSx}>
            <Image
              src={walletArchitectureImage}
              alt="ina Payments digital wallet and tokenization platform architecture with wallet SDK, risk engine and payment networks"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
           
          </Box>

          <Box sx={sectionSx}>
            <Typography sx={bodySx}>
              On the network side, ina Payments integrates with Visa VTS, Mastercard MDES
              and RuPay tokenization platforms, while its tokenization orchestration handles
              provisioning, activation, lifecycle updates, suspension and token-to-card
              mapping.
            </Typography>
            <Typography sx={bodySx}>
              The platform also brings risk into the flow by analysing device attributes,
              behavioural patterns, usage velocity and anomaly signals.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              So what should a scalable wallet actually control?
            </Typography>
            <Typography sx={bodySx}>
              Not just the card. A serious digital wallet payment solution needs control
              across the credential, token, device, authorization and lifecycle.
            </Typography>
            <Typography sx={{ ...bodySx, mb: 0 }}>
              That is the difference between simply putting a card inside an app and building
              digital payment infrastructure that can support wallet payments at scale.
              Tokenization sets the foundation, while effective lifecycle management brings
              together the credential, device, token and transaction throughout the payment
              journey.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default DigitalWalletSecurityTokenization;
