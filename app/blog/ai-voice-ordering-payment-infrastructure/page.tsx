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
import voiceOrderingImage from "../ai-voice-ordering-payment-infrastructure/assests/voice-order.jpeg";
import aiOrderingImage from "../ai-voice-ordering-payment-infrastructure/assests/ai-overview.png";
import customerAI from "../ai-voice-ordering-payment-infrastructure/assests/customer_ai.png";


const sectionSx = { mb: 1 };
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

const AiVoiceOrderingPaymentInfrastructure = () => {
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
              AI Voice Ordering and Payments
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
            AI Voice Ordering Is Moving From Customer Experience to Payment Infrastructure
          </Typography>
            <Box sx={{...sectionSx,mb:1}}>
            <Typography sx={bodySx}>
              Voice ordering has been around for years. What has changed is the layer behind
              it. With conversational AI becoming capable of handling product discovery,
              modifications, cart building and checkout conversations, restaurants and
              {" "}
              <Link href="/solution/conversational-voice-ordering-assistant/" sx={linkSx}>
                QSR
              </Link>
              s are moving from simple voice interfaces toward a more complete AI voice
              ordering system. The bigger question for payment companies is what happens
              when that conversation reaches the transaction layer.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              What is actually changing with conversational AI ordering?
            </Typography>
            <Typography sx={bodySx}>
              The shift is from voice as an input method to voice as an ordering interface.
              A customer can ask for an item, change a modifier, add another product, ask for
              the total and confirm the order without navigating a conventional menu. For
              restaurants, that creates a new interaction channel across phone ordering,
              drive-through and kiosk environments.
            </Typography>
            <Typography sx={bodySx}>
              But the AI ordering assistant cannot simply generate an answer and place an
              order. Menu availability, modifiers, pricing and order rules still need to
              come from controlled business logic.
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
            src={voiceOrderingImage.src}
            alt="AI ordering assistant connecting voice conversations with restaurant business rules"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </Box>

        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
        

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Where does the payment problem start?
            </Typography>
            <Typography sx={bodySx}>
              Checkout is where conversational commerce AI needs more discipline. An AI
              customer ordering assistant may understand what the customer wants, but it
              should not independently determine what the customer should be charged. The
              final cart, pricing and order state need to be validated before payment.
            </Typography>
            <Typography sx={bodySx}>
              This distinction becomes particularly important when conversational AI for
              payments connects to an existing POS, payment gateway or ordering
              infrastructure. The conversational layer interprets the customer. The
              transaction infrastructure remains responsible for the transaction.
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
            src={aiOrderingImage.src}
            alt="AI ordering assistant connecting voice conversations with restaurant business rules"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              How should an AI voice ordering assistant handle checkout?
            </Typography>
            <Typography sx={bodySx}>
              A practical voice based ordering platform needs a defined transition from
              conversation to transaction.
            </Typography>
            <Box sx={{ mb: 3 }}>
              <Typography sx={bulletSx}>
                Customer speaks with the assistant.
              </Typography>
              <Typography sx={bulletSx}>
                AI identifies the ordering intent.
              </Typography>
              <Typography sx={bulletSx}>
                Menu and modifier data validate the request.
              </Typography>
              <Typography sx={bulletSx}>
                Cart is built and pricing is calculated.
              </Typography>
              <Typography sx={bulletSx}>
                Customer reviews and confirms the order.
              </Typography>
              <Typography sx={bulletSx}>
                Order moves to the existing POS and payment flow.
              </Typography>
            </Box>
            <Typography sx={bodySx}>
              The important part is the separation between what the AI understands and what
              the payment system executes. That makes voice AI for restaurants less about
              replacing existing infrastructure and more about adding a new customer
              interaction layer on top of it.
            </Typography>
          </Box>

          <Box sx={sectionSx}>
            <Typography variant="h4" sx={headingSx}>
              Where does an infrastructure partner add value?
            </Typography>
            <Typography sx={bodySx}>
              The challenge is making AI handle an order accurately while keeping pricing,
              menu rules and the payment flow under control. That is where we built{" "}
              <Link href="/solution/conversational-voice-ordering-assistant/" sx={linkSx}>
                ina AvA (AI based Cashier) (AI based Cashier)
              </Link>
              , an AI voice ordering assistant that connects conversational ordering with
              menu validation, order processing and a controlled checkout flow.
            </Typography>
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
            src={customerAI.src}
            alt="AI ordering assistant connecting voice conversations with restaurant business rules"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </Box>
            <Typography sx={bodySx}>
              For PSPs, acquirers and restaurant technology platforms, ina AvA (AI based Cashier) (AI based Cashier) also works
              as an AI powered checkout assistant, letting AI handle the conversation while
              existing payment infrastructure handles the transaction.
            </Typography>
            <Typography sx={{ ...bodySx, mb: 0, fontWeight: 600, color: "#1a1a1a" }}>
              The goal is simply to make voice ordering reliable enough to become a real
              transaction.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default AiVoiceOrderingPaymentInfrastructure;
