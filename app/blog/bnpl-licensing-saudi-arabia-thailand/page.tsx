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
import bnplHeroImage from "./image1.png";
import bnplRulesEngineImage from "./image2.png";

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

const BnplLicensingSaudiArabiaThailand = () => {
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
              BNPL Licensing
            </Typography>
          </Breadcrumbs>
        </Box>

        <Box sx={{ mb: 4, maxWidth: "900px", mx: "auto" }}>
          <Chip
            label="Fintech"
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
            BNPL Grows Up, What Saudi Arabia and Thailand Reveal About Global Regulation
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
            Buy Now, Pay Later spent its first decade growing faster than the rules written
            for it. That phase is ending. Regulators now treat BNPL as consumer credit, with
            mandatory licences, affordability checks and pricing limits. That applies equally
            to BNPL for banks and BNPL for fintechs.
          </Typography>
        </Box>

        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          {/* Image 1 */}
          <Box sx={imageSx}>
            <Image
              src={bnplHeroImage}
              alt="Bar chart contrasting unregulated BNPL growth with licensed, structured BNPL credit"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography sx={bodySx}>
              Two markets show the pattern. In the Middle East, SAMA regulations require BNPL
              firms to hold a licence, and the Saudi Central Bank keeps approving new
              operators. Its licensed finance companies reached 78 by late August 2026. In
              APAC, the Bank of Thailand plans a BNPL licensing framework from December 2026.
              The draft caps credit at 20,000 baht, limits repayment to six months and sets a
              15% ceiling on interest and fees. Providers would also have to check that
              customers can repay, and the public comment period runs to November 15.
            </Typography>
            <Typography sx={bodySx}>
              Different regions, same direction: standardized rules, mandatory licences and
              firm credit safeguards.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Why are regulators stepping in now?
            </Typography>
            <Typography sx={bodySx}>
              Speed. BNPL accounts in Thailand have been growing far faster than cards or
              personal loans, which raises concern about household debt. Saudi Arabia&apos;s
              rules pair licensing with consumer protection and debt collection standards.
              Both regulators say they want to keep innovation alive while keeping credit
              growth inside clear limits.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              What does licensing mean for merchants and consumers?
            </Typography>
            <Typography sx={bodySx}>
              Merchants gain licensed partners with clearer disclosure duties, which lowers
              counterparty risk at checkout. Consumers gain protection from stacking credit
              across apps. The trade-off is tighter economics. A cap on interest and fees
              closes the option of recovering margin elsewhere, so providers need to win on
              underwriting quality and volume. That puts pressure on the BNPL technology for
              banks behind each credit decision.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              How must fintechs adapt their tech stacks across markets?
            </Typography>
          </Box>

          {/* Image 2 */}
          <Box sx={imageSx}>
            <Image
              src={bnplRulesEngineImage}
              alt="Diagram of a configurable rules engine applying Saudi and Thai BNPL rules at checkout"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>

          <Box sx={sectionSx}>
            <Typography sx={bodySx}>
              Each regulator sets different thresholds, so hard-coded rules will not scale.
              Teams need a configurable BNPL issuer engine for limits, tenor and pricing by
              market. They also need sound credit risk management, including affordability
              checks that plug into credit bureau data, and audit trails that regulators can
              inspect. Treat fintech compliance as part of the architecture, not a project
              that starts after launch. For businesses operating in global digital payments,
              one adaptable platform costs far less than a separate build for every country.
              Buyers now compare each BNPL technology provider, BNPL solution provider, BNPL
              platform provider and BNPL software provider on configurability and reporting,
              and a BNPL platform for banks should connect to existing core systems.
            </Typography>
            <Typography sx={{ ...bodySx, mb: 0 }}>
              Ultimately, keeping up with emerging central bank rules comes down to
              underlying technical flexibility. Platforms built around a dedicated BNPL
              issuer engine and an adaptable BNPL payment solution make it easier to enforce
              local credit caps and auditing requirements on the fly. When backed by a
              specialized BNPL technology partner for banks, deploying a white label BNPL
              solution equipped with embedded regulatory controls gives regional lenders in
              the Middle East and APAC a direct path to compliant growth.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default BnplLicensingSaudiArabiaThailand;
