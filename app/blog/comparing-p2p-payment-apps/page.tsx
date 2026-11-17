"use client";

import React from "react";
import {
  Box,
  Typography,
  Container,
  Chip,
  Divider,
  Breadcrumbs,
  Link,
  Card,
  CardContent,
} from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import p2p from "../../Assests/blogs/Blog 15.jpeg";

const ComparingP2PPaymentApps = () => {
  return (
    <Box sx={{ bgcolor: "#f9f9f9", minHeight: "100vh", py: 8 }}>
      <Container sx={{ maxWidth: "900px", mx: "auto" }}>
        {/* Breadcrumbs */}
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
            <Typography color="text.primary" sx={{ fontFamily: "Manrope" }}>Comparing P2P Payment Apps</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header Section */}
        <Box sx={{ mb: 6, maxWidth: "900px", mx: "auto" }}>
          <Chip
            label="UPI & India"
            sx={{
              bgcolor: "#E1F5EE",
              color: "#0F6E56",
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
            Comparing P2P Payment Apps: India vs. USA vs. Europe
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
            Peer-to-peer (P2P) payment apps have transformed the way individuals send
            and receive money worldwide. However, the technology and infrastructure
            behind these apps differ significantly by region. India's P2P payment
            ecosystem relies on UPI, the USA operates on a mix of ACH, card networks,
            and RTP, while Europe primarily depends on SEPA and local banking systems.
          </Typography>
        </Box>

        {/* Hero Image */}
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
            src={p2p.src}
            alt="P2P Payment Apps"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
          />
        </Box>

        {/* Content Section */}
        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          {/* India */}
          <Box sx={{ mb: 8 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: "#1a1a1a",
                mb: 3,
                fontSize: { xs: "24px", md: "28px" },
                fontFamily: "Manrope",
              }}
            >
              1. India: UPI-Powered Real-Time Bank Transfers
            </Typography>
            <Typography
              sx={{
                color: "#626262",
                fontSize: "16px",
                lineHeight: 1.8,
                mb: 3,
                fontFamily: "Manrope",
              }}
            >
              Google Pay, PhonePe, Paytm, and BHIM are among the most commonly used P2P
              payment apps in India. These apps are built on Unified Payments Interface
              (UPI), a real-time payment system developed by NPCI (National Payments
              Corporation of India). UPI has revolutionized P2P payments by enabling
              seamless, direct bank-to-bank transfers using virtual payment addresses
              (VPAs), mobile numbers, and QR codes.
            </Typography>

            <Box sx={{ mb: 3 }}>
              <Typography
                sx={{
                  fontWeight: 700,
                  color: "#0F6E56",
                  fontSize: "18px",
                  mb: 2,
                  fontFamily: "Manrope",
                }}
              >
                Technology & Transaction Flow:
              </Typography>
              <Box sx={{ pl: 2 }}>
                <Typography
                  sx={{
                    color: "#626262",
                    fontSize: "16px",
                    lineHeight: 2,
                    fontFamily: "Manrope",
                    "&::before": {
                      content: '"•"',
                      color: "#0F6E56",
                      fontWeight: 700,
                      mr: 2,
                    },
                  }}
                >
                  User initiates a transaction via Google Pay, PhonePe, Paytm, or BHIM
                </Typography>
                <Typography
                  sx={{
                    color: "#626262",
                    fontSize: "16px",
                    lineHeight: 2,
                    fontFamily: "Manrope",
                    "&::before": {
                      content: '"•"',
                      color: "#0F6E56",
                      fontWeight: 700,
                      mr: 2,
                    },
                  }}
                >
                  The app sends a payment request to NPCI's UPI infrastructure
                </Typography>
                <Typography
                  sx={{
                    color: "#626262",
                    fontSize: "16px",
                    lineHeight: 2,
                    fontFamily: "Manrope",
                    "&::before": {
                      content: '"•"',
                      color: "#0F6E56",
                      fontWeight: 700,
                      mr: 2,
                    },
                  }}
                >
                  Funds are instantly debited from the sender's bank and credited to the
                  receiver's bank
                </Typography>
              </Box>
            </Box>

            <Box>
              <Typography
                sx={{
                  fontWeight: 700,
                  color: "#0F6E56",
                  fontSize: "18px",
                  mb: 2,
                  fontFamily: "Manrope",
                }}
              >
                Security & Authentication:
              </Typography>
              <Box sx={{ pl: 2 }}>
                <Typography
                  sx={{
                    color: "#626262",
                    fontSize: "16px",
                    lineHeight: 2,
                    fontFamily: "Manrope",
                    "&::before": {
                      content: '"•"',
                      color: "#0F6E56",
                      fontWeight: 700,
                      mr: 2,
                    },
                  }}
                >
                  Transactions require two-factor authentication (2FA) using UPI PIN
                </Typography>
                <Typography
                  sx={{
                    color: "#626262",
                    fontSize: "16px",
                    lineHeight: 2,
                    fontFamily: "Manrope",
                    "&::before": {
                      content: '"•"',
                      color: "#0F6E56",
                      fontWeight: 700,
                      mr: 2,
                    },
                  }}
                >
                  RBI-mandated encryption protocols ensure transaction security
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* USA */}
          <Box sx={{ mb: 8 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: "#1a1a1a",
                mb: 3,
                fontSize: { xs: "24px", md: "28px" },
                fontFamily: "Manrope",
              }}
            >
              2. USA: Mixed Wallet-Based & Bank-Linked Systems
            </Typography>
            <Typography
              sx={{
                color: "#626262",
                fontSize: "16px",
                lineHeight: 1.8,
                mb: 3,
                fontFamily: "Manrope",
              }}
            >
              The P2P payment landscape in the USA relies on apps like Venmo, PayPal,
              Zelle, and Cash App. Unlike India's bank-driven UPI model, P2P payments in
              the USA use multiple interfaces, including ACH (Automated Clearing House),
              card networks (Visa/Mastercard rails), RTP, and wallet-based solutions.
            </Typography>

            <Box sx={{ mb: 3 }}>
              <Typography
                sx={{
                  fontWeight: 700,
                  color: "#0F6E56",
                  fontSize: "18px",
                  mb: 2,
                  fontFamily: "Manrope",
                }}
              >
                Technology & Transaction Flow:
              </Typography>
              <Box sx={{ pl: 2 }}>
                <Typography
                  sx={{
                    color: "#626262",
                    fontSize: "16px",
                    lineHeight: 2,
                    fontFamily: "Manrope",
                    "&::before": {
                      content: '"•"',
                      color: "#0F6E56",
                      fontWeight: 700,
                      mr: 2,
                    },
                  }}
                >
                  Venmo & PayPal operate on a wallet-based model with instant transfers
                </Typography>
                <Typography
                  sx={{
                    color: "#626262",
                    fontSize: "16px",
                    lineHeight: 2,
                    fontFamily: "Manrope",
                    "&::before": {
                      content: '"•"',
                      color: "#0F6E56",
                      fontWeight: 700,
                      mr: 2,
                    },
                  }}
                >
                  Zelle and Cash App support direct bank transfers via ACH or RTP rails
                </Typography>
                <Typography
                  sx={{
                    color: "#626262",
                    fontSize: "16px",
                    lineHeight: 2,
                    fontFamily: "Manrope",
                    "&::before": {
                      content: '"•"',
                      color: "#0F6E56",
                      fontWeight: 700,
                      mr: 2,
                    },
                  }}
                >
                  ACH-based transfers can take 1-3 days unless an instant transfer option
                  is used (with a fee)
                </Typography>
              </Box>
            </Box>

            <Box>
              <Typography
                sx={{
                  fontWeight: 700,
                  color: "#0F6E56",
                  fontSize: "18px",
                  mb: 2,
                  fontFamily: "Manrope",
                }}
              >
                Security & Authentication:
              </Typography>
              <Box sx={{ pl: 2 }}>
                <Typography
                  sx={{
                    color: "#626262",
                    fontSize: "16px",
                    lineHeight: 2,
                    fontFamily: "Manrope",
                    "&::before": {
                      content: '"•"',
                      color: "#0F6E56",
                      fontWeight: 700,
                      mr: 2,
                    },
                  }}
                >
                  Multi-factor authentication (MFA) and encryption for secure transactions
                </Typography>
                <Typography
                  sx={{
                    color: "#626262",
                    fontSize: "16px",
                    lineHeight: 2,
                    fontFamily: "Manrope",
                    "&::before": {
                      content: '"•"',
                      color: "#0F6E56",
                      fontWeight: 700,
                      mr: 2,
                    },
                  }}
                >
                  Fraud monitoring systems to detect suspicious activities
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Europe */}
          <Box sx={{ mb: 8 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: "#1a1a1a",
                mb: 3,
                fontSize: { xs: "24px", md: "28px" },
                fontFamily: "Manrope",
              }}
            >
              3. Europe: SEPA & Local Banking System-Based Transfers
            </Typography>
            <Typography
              sx={{
                color: "#626262",
                fontSize: "16px",
                lineHeight: 1.8,
                mb: 3,
                fontFamily: "Manrope",
              }}
            >
              European P2P payments leverage SEPA (Single Euro Payments Area) for
              cross-border euro transactions, along with local banking APIs for real-time
              transfers. Revolut, Wise, Bisum, and Lydia are frequently used for P2P
              payments in the Europe region.
            </Typography>

            <Box sx={{ mb: 3 }}>
              <Typography
                sx={{
                  fontWeight: 700,
                  color: "#0F6E56",
                  fontSize: "18px",
                  mb: 2,
                  fontFamily: "Manrope",
                }}
              >
                Technology & Transaction Flow:
              </Typography>
              <Box sx={{ pl: 2 }}>
                <Typography
                  sx={{
                    color: "#626262",
                    fontSize: "16px",
                    lineHeight: 2,
                    fontFamily: "Manrope",
                    "&::before": {
                      content: '"•"',
                      color: "#0F6E56",
                      fontWeight: 700,
                      mr: 2,
                    },
                  }}
                >
                  Revolut & Wise: Offer instant intra-app transfers while SEPA
                  transactions may take 1 business day
                </Typography>
                <Typography
                  sx={{
                    color: "#626262",
                    fontSize: "16px",
                    lineHeight: 2,
                    fontFamily: "Manrope",
                    "&::before": {
                      content: '"•"',
                      color: "#0F6E56",
                      fontWeight: 700,
                      mr: 2,
                    },
                  }}
                >
                  Bizum (Spain) & Lydia (France): Operate via local banking networks
                </Typography>
                <Typography
                  sx={{
                    color: "#626262",
                    fontSize: "16px",
                    lineHeight: 2,
                    fontFamily: "Manrope",
                    "&::before": {
                      content: '"•"',
                      color: "#0F6E56",
                      fontWeight: 700,
                      mr: 2,
                    },
                  }}
                >
                  Some banks offer SEPA Instant Payments for real-time transactions
                </Typography>
              </Box>
            </Box>

            <Box>
              <Typography
                sx={{
                  fontWeight: 700,
                  color: "#0F6E56",
                  fontSize: "18px",
                  mb: 2,
                  fontFamily: "Manrope",
                }}
              >
                Security & Authentication:
              </Typography>
              <Box sx={{ pl: 2 }}>
                <Typography
                  sx={{
                    color: "#626262",
                    fontSize: "16px",
                    lineHeight: 2,
                    fontFamily: "Manrope",
                    "&::before": {
                      content: '"•"',
                      color: "#0F6E56",
                      fontWeight: 700,
                      mr: 2,
                    },
                  }}
                >
                  Compliance with PSD2 (Payment Services Directive 2) and Strong
                  Customer Authentication (SCA)
                </Typography>
                <Typography
                  sx={{
                    color: "#626262",
                    fontSize: "16px",
                    lineHeight: 2,
                    fontFamily: "Manrope",
                    "&::before": {
                      content: '"•"',
                      color: "#0F6E56",
                      fontWeight: 700,
                      mr: 2,
                    },
                  }}
                >
                  Multi-layer encryption to protect transactions
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Conclusion */}
          <Box sx={{ mb: 8 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: "#1a1a1a",
                mb: 3,
                fontSize: { xs: "24px", md: "28px" },
                fontFamily: "Manrope",
              }}
            >
              Conclusion: The Future of P2P Payments
            </Typography>
            <Typography
              sx={{
                color: "#626262",
                fontSize: "16px",
                lineHeight: 1.8,
                mb: 3,
                fontFamily: "Manrope",
              }}
            >
              Each region's P2P payment ecosystem is shaped by local banking
              infrastructure, regulations, and consumer preferences:
            </Typography>
            <Box sx={{ pl: 2, mb: 3 }}>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#0F6E56",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                India's UPI-powered system enables free, instant bank-to-bank transfers
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#0F6E56",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                The USA offers multiple options, but ACH-based transfers can be slow
                without fees
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#0F6E56",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Europe's SEPA Instant Payments are a step toward real-time transactions,
                but adoption is inconsistent
              </Typography>
            </Box>
            <Typography
              sx={{
                color: "#626262",
                fontSize: "16px",
                lineHeight: 1.8,
                mb: 3,
                fontFamily: "Manrope",
              }}
            >
              As digital payments evolve, real-time, frictionless, and low-cost
              transactions will become the global standard, with countries potentially
              moving toward UPI-like frameworks to enhance efficiency.
            </Typography>
          </Box>

          {/* CTA Section */}
          <Box
            sx={{
              bgcolor: "linear-gradient(135deg, #0F6E56 0%, #1E8B6E 100%)",
              borderRadius: "24px",
              p: { xs: 4, md: 6 },
              textAlign: "center",
              mb: 8,
            }}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                // color: "white",
                mb: 2,
                fontSize: { xs: "24px", md: "32px" },
                fontFamily: "Manrope",
              }}
            >
              Unlock the Power of UPI Payment Solutions
            </Typography>
            <Typography
              sx={{
                // color: "rgba(255,255,255,0.9)",
                fontSize: "18px",
                lineHeight: 1.6,
                mb: 4,
                maxWidth: "600px",
                mx: "auto",
                fontFamily: "Manrope",
              }}
            >
              Unlock the power of UPI payment solutions in the USA. Join us for reliable
              P2P payment apps that simplify your transactions and enhance your
              financial freedom.
            </Typography>
            <Box
              sx={{
                display: "inline-block",
                bgcolor: "white",
                color: "#0F6E56",
                px: 4,
                py: 2,
                borderRadius: "30px",
                fontWeight: 600,
                fontSize: "16px",
                fontFamily: "Manrope",
                cursor: "pointer",
                transition: "all 0.3s ease",
                "&:hover": {
                  boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                  transform: "translateY(-2px)",
                },
              }}
            >
              Get Started Today
            </Box>
          </Box>

          {/* Divider */}
          <Divider sx={{ my: 6 }} />

        
        </Box>
      </Container>
    </Box>
  );
};

export default ComparingP2PPaymentApps;
