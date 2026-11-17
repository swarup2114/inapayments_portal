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
import softposImage from "../../Assests/blogs/spos-blog.jpeg";
import softposImage2 from "../../Assests/blogs/spos-blog-2.jpeg";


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
  mb: 3,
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

const SoftposMerchantAcquiringEconomics = () => {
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
              SoftPOS and Merchant Acquiring
            </Typography>
          </Breadcrumbs>
        </Box>

        <Box sx={{ mb: 6, maxWidth: "900px", mx: "auto" }}>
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
            SoftPOS Is Rewriting the Economics of Merchant Acquiring
          </Typography>
           <Box sx={sectionSx}>
            <Typography sx={bodySx}>
              Mastercard&apos;s recent Nordic rollout with Softpay, spanning mobility,
              SMEs, and large retail checkout, is one more data point in a trend that is
              hard to ignore: Tier 1 acquirers are shifting acquisition volume onto
              SoftPOS faster than most hardware vendors anticipated.
            </Typography>
            <Typography sx={bodySx}>
              The global market was valued at $439.9 million in 2025 and is projected to
              grow at a 24.4 percent CAGR from 2026 to 2033, according to 2026 industry
              data. North America held the largest regional revenue share at 33.5 percent
              as of 2025, but Asia Pacific is forecast to post the highest CAGR through
              2033, making it the region to watch for the next wave of volume.
            </Typography>
          </Box>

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
            src={softposImage.src}
            alt="SoftPOS merchant acquiring technology"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </Box>

        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
        
          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              What is actually driving this shift?
            </Typography>
            <Typography sx={bodySx}>
              At its core, it is about collapsing the terminal into the merchant&apos;s own
              device. Commercial off-the-shelf hardware—an Android phone or tablet the
              merchant already owns—becomes the acceptance point. Android held 58.4
              percent of the SoftPOS market as of 2025, which tells you where certification
              effort should be concentrated first. For an acquirer running acquisition at
              scale, this is not a convenience feature. It is a different cost structure
              entirely.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Why is traditional POS infrastructure becoming a liability rather than an asset?
            </Typography>
            <Typography sx={bodySx}>
              Hardware procurement locks acquirers into long lead times and vendor
              dependency the moment a merchant signs. Add freight, customs, and regional
              distribution, and a new merchant can wait weeks before their first
              transaction. That delay window is exactly where merchant churn shows up.
            </Typography>
            <Typography sx={bodySx}>
              It also explains why micro and small businesses held 63.6 percent of the
              SoftPOS market as of 2025: they are the segment least able to absorb
              onboarding delay. Total cost of ownership on a fixed terminal fleet rarely
              gets discussed honestly until someone tallies logistics, repairs, and idle
              inventory against actual transaction revenue per device.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              How does SoftPOS actually change onboarding velocity?
            </Typography>
            <Typography sx={bodySx}>The shift shows up directly in acquisition metrics.</Typography>
            <Box sx={{ mb: 3 }}>
              <Typography sx={bulletSx}>
                Digital onboarding replaces physical terminal dispatch, so KYC and
                activation happen in one session.
              </Typography>
              <Typography sx={bulletSx}>
                Instant provisioning means a merchant is live within minutes of approval,
                not days.
              </Typography>
              <Typography sx={bulletSx}>
                Zero shipment delay removes the single biggest drag on time to first
                transaction.
              </Typography>
              <Typography sx={bulletSx}>
                Lower TCO per merchant, since there is no device to procure, ship, insure,
                or eventually retire.
              </Typography>
              <Typography sx={bulletSx}>
                Remote{" "}
                <Link href="/solution/softpos-solution/" sx={linkSx}>
                  attestation and monitoring
                </Link>
                {" "}replaces field visits for security and compliance checks.
              </Typography>
            </Box>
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
            src={softposImage2.src}
            alt="SoftPOS merchant acquiring technology"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </Box>
          

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Where does regional strategy matter for acquirers?
            </Typography>
            <Typography sx={bodySx}>
              Retail led all end-use segments at 26.3 percent share as of 2025, but the
              regional picture is where strategy diverges. Europe&apos;s growth is tied to
              PSD2 and a strong preference for certified, auditable solutions, giving PCI
              MPoC compliance more commercial weight there than in emerging markets.
            </Typography>
            <Typography sx={bodySx}>
              Latin America is growing fastest among emerging markets, often leapfrogging
              straight to SoftPOS without a legacy terminal base to migrate off. An
              acquirer expanding across two or three of these regions is really running
              two or three different adoption curves at once, not one global rollout.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Where does an infrastructure partner actually add value here?
            </Typography>
            <Typography sx={bodySx}>
              Certification and monitoring are where most internal builds stall. PCI MPoC
              compliance, kernel certification per scheme, and ongoing attestation and
              monitoring are not one-time projects; they are operational commitments.
            </Typography>
            <Typography sx={bodySx}>
              This is where ina Payments fits for SoftPOS for banks, acquirers, and PSPs
              scaling acquiring volume across any of these regions. We provide an
              enterprise-grade, white-label{" "}
              <Link href="/solution/softpos-solution/" sx={linkSx}>
                SoftPOS solution
              </Link>
              {" "}with rapid API integration, so acquirers plug into certified acceptance
              rather than building and maintaining the compliance stack themselves. That
              includes PIN on Glass SoftPOS, kernel management, and ongoing MPoC
              recertification handled on our side, not yours.
            </Typography>
            <Typography sx={{ ...bodySx, mb: 0, fontWeight: 600, color: "#1a1a1a" }}>
              The acquirers moving fastest right now are not waiting for a hardware refresh
              cycle to make this call. They are already live.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default SoftposMerchantAcquiringEconomics;
