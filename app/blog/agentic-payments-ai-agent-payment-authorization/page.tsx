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
import agenticPaymentImage from "./ABA.png";
import agenticPaymentImage2 from "./aba-2.jpeg";

const sectionSx = { mb: 8 };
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

const AgenticPaymentsAiAgentPaymentAuthorization = () => {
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
              Agentic Payments
            </Typography>
          </Breadcrumbs>
        </Box>

        <Box sx={{ mb: 2, maxWidth: "900px", mx: "auto" }}>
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
            When the Buyer Is an AI Agent, Who Authorizes the Payment?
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
            Agentic commerce is moving into production faster than most payment stacks are
            ready for. The real question is not whether an AI agent can pay, but whether
            your infrastructure can prove it was authorized to make that purchase.
          </Typography>
        </Box>

       

        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          <Box sx={{...sectionSx,mb:1}}>
            <Typography sx={bodySx}>
              A shopper tells an{" "}
              <Link href="/solution/agentic-ecommerce/" sx={linkSx}>
                AI assistant
              </Link>
              {" "}: &quot;Find me running shoes under $120 and have them here by Friday.&quot;
              The agent compares merchants, picks one, and pays. No cart, no card form, no
              checkout page. This is agentic commerce, and it is moving into production
              faster than most payment stacks are ready for.
            </Typography>
          </Box>

          <Box sx={{...sectionSx,mb:1}}>
            <Typography variant="h4" sx={headingSx}>
              Where legacy payments break down
            </Typography>
            <Typography sx={bodySx}>
              Payment authorization was built on a simple sequence: a consumer, a
              credential, a merchant, and a consumer who starts the transaction. Agentic
              commerce payments break that sequence. The consumer sets the limits, but the
              agent searches, selects and initiates.
            </Typography>
            <Typography sx={bodySx}>
              Legacy systems struggle with this. Fraud engines flag scripted behavior, so a
              legitimate agent looks like a bot and gets declined. Worse, approving a
              payment does not prove the agent was allowed to make that purchase.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Payment authorization is not agent authorization
            </Typography>
            <Typography sx={bodySx}>
              A processor can confirm a transaction is valid and funded. It cannot tell
              whether the agent had permission. Say a consumer allows travel purchases up to
              a set amount at approved merchants. Before approval, AI agent transaction
              authorization has to answer four questions. Is the agent acting for this
              consumer? Is the merchant in scope? Is the amount within the limit? Has the
              agent&apos;s authority been revoked?
            </Typography>
            <Typography sx={bodySx}>
              Tokenization matters here too. The token protects the credential. The mandate
              controls the agent. AI agent tokenization keeps raw card data away from the
              agent, while the authorization layer decides where and under what conditions
              the token works.
            </Typography>
            <Typography sx={bodySx}>
              Autonomous payments also need AI agent payment security that goes beyond
              fraud scoring—real-time decisions to approve, step up, decline or revoke, plus
              evidence of why a purchase was permitted.
            </Typography>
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
            src={agenticPaymentImage.src}
            alt="ina AbA (Agentic eCommerce Solution) agent authorization flow with AI agent, mandate controls, tokenized credentials and payment network"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </Box>

          <Box sx={{...sectionSx,mb:1}}>
            <Typography variant="h4" sx={headingSx}>
              What AI agent payment infrastructure unlocks
            </Typography>
            <Typography sx={bodySx}>
              For PSPs, acquirers and banks, getting this layer right has direct commercial
              value.
            </Typography>
            <Box sx={{ mb: 3 }}>
              <Typography sx={bulletSx}>
                <strong>Faster merchant onboarding.</strong> Standard agent acceptance rules
                and tokenized credentials replace custom integrations for each merchant.
              </Typography>
              <Typography sx={bulletSx}>
                <strong>New revenue.</strong> Machine-to-machine commerce, such as agents
                reordering supplies or settling subscriptions, becomes volume your
                competitors cannot process.
              </Typography>
              <Typography sx={bulletSx}>
                <strong>Less checkout friction.</strong> Purchases approved in advance skip
                forms, redirects and one-time passcodes.
              </Typography>
              <Typography sx={bulletSx}>
                <strong>Better fraud outcomes.</strong> Clear agent identity lets risk teams
                approve good automation instead of blocking all of it.
              </Typography>
              <Typography sx={bulletSx}>
                <strong>Cleaner disputes.</strong> Evidence linked to the mandate supports
                liability resolution.
              </Typography>
            </Box>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Where ina fits
            </Typography>
            <Typography sx={bodySx}>
              At ina Payments, we provide dedicated solution frameworks for agentic
              e-commerce, enabling financial institutions to secure and scale autonomous
              payments.
            </Typography>
            <Typography sx={bodySx}>
              Our Agentic Buying Assistant,{" "}
              <Link href="/solution/agentic-ecommerce/" sx={linkSx}>
                ina AbA (Agentic eCommerce Solution)
              </Link>
              , is the orchestration layer between the AI agent and the payment ecosystem.
              It applies mandate-based controls across merchant scope, categories and
              transaction limits, with per-agent risk scoring and a real-time kill switch.
              Delegated tokenization runs on top of network tokens.
            </Typography>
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
            src={agenticPaymentImage2.src}
            alt="Legacy and agentic payment flow showing consumer, AI agent, authority check and payment rails"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              The real question
            </Typography>
            <Typography sx={{ ...bodySx, mb: 0 }}>
              The question is no longer whether an AI agent can pay. It is whether your
              infrastructure can prove the agent was authorized to make that specific
              purchase. That proof is what AI commerce payment infrastructure exists to
              provide.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default AgenticPaymentsAiAgentPaymentAuthorization;
