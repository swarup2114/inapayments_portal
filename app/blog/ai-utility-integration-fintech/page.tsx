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
import aiUtility from "../../Assests/blogs/Blog 21.jpeg";

const AiUtilityIntegrationFintech = () => {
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
            <Typography color="text.primary" sx={{ fontFamily: "Manrope" }}>AI Utility Integration in Fintech</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header Section */}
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
            AI Utility Integration in Product: Accelerating Innovation in Fintech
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
            In today's rapidly evolving financial landscape, artificial intelligence
            (AI) is no longer a buzzword—it's a utility. At ina Payments, we believe AI
            should be a seamless, embedded function within fintech products—not an
            afterthought or external plugin. Our approach focuses on integrating AI as a
            utility across payment ecosystems to drive intelligence, efficiency, and
            scalability.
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
            src={aiUtility.src}
            alt="AI Utility Integration"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
          />
        </Box>

        {/* Content Section */}
        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          {/* Built-in Capability */}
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
              Turning AI into a Built-in Capability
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
              Rather than siloed experimentation, we embed AI utilities directly into
              product workflows—supporting real-time risk evaluation, transaction pattern
              recognition, fraud prevention, reconciliation automation, and adaptive
              decision-making. This enables our partners—whether PSPs, OEMs, or banks—to
              reduce operational friction, increase compliance agility, and enhance user
              experience at scale.
            </Typography>
          </Box>

          {/* Use Cases */}
          <Box sx={{ mb: 8 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: "#1a1a1a",
                mb: 4,
                fontSize: { xs: "24px", md: "28px" },
                fontFamily: "Manrope",
              }}
            >
              Use Cases Driving Outcomes
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <Card
                sx={{
                  borderRadius: "16px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  border: "1px solid #e0e0e0",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
                    transform: "translateY(-4px)",
                  },
                }}
              >
                <CardContent>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: "#3B6D11",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Real-time KYC & AML Checks
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Using AI-powered document parsing and pattern recognition, we automate
                    identity validation and detect anomalies in onboarding workflows—reducing
                    false positives and manual reviews.
                  </Typography>
                </CardContent>
              </Card>

              <Card
                sx={{
                  borderRadius: "16px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  border: "1px solid #e0e0e0",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
                    transform: "translateY(-4px)",
                  },
                }}
              >
                <CardContent>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: "#3B6D11",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Smart Transaction Monitoring
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Dynamic AI models trained on scheme and merchant behavior help flag
                    outliers and suspicious activity with context-aware alerts—minimizing
                    fraud without triggering user friction.
                  </Typography>
                </CardContent>
              </Card>

              <Card
                sx={{
                  borderRadius: "16px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  border: "1px solid #e0e0e0",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
                    transform: "translateY(-4px)",
                  },
                }}
              >
                <CardContent>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: "#3B6D11",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Predictive Load Balancing & Uptime Optimization
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    AI models forecast peak load intervals and enable intelligent routing for
                    transaction volumes, improving latency and uptime in mission-critical
                    infrastructures.
                  </Typography>
                </CardContent>
              </Card>

              <Card
                sx={{
                  borderRadius: "16px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  border: "1px solid #e0e0e0",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
                    transform: "translateY(-4px)",
                  },
                }}
              >
                <CardContent>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: "#3B6D11",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Conversational UI for Agents & Merchants
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    AI-driven chat and voice interfaces allow merchants or agents to perform
                    tasks like dispute tracking, transaction summaries, and configuration
                    changes via natural language—streamlining operations at the edge.
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Box>

          {/* Explainable, Adaptive & Compliant */}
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
              AI That's Explainable, Adaptive & Compliant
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
              We don't just integrate AI—we ensure it's explainable, audit-ready, and
              optimized for regulatory frameworks. Our models are version-controlled,
              retrainable, and aligned with PCI-DSS, RBI, and global scheme mandates,
              making it easier for clients to scale with confidence.
            </Typography>
          </Box>

          {/* The ina Advantage */}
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
              The ina Advantage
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
              Our AI utility layer is built to be interoperable, lightweight, and
              embeddable across diverse OEM hardware, issuer/acquirer stacks, or
              white-labeled PSP platforms. With a modular microservices approach and APIs
              designed for rapid integration, we reduce time-to-market for AI-enhanced
              features without compromising compliance or reliability.
            </Typography>
          </Box>

          {/* CTA Section */}
          <Box
            sx={{
              bgcolor: "linear-gradient(135deg, #3B6D11 0%, #5A8F1E 100%)",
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
              AI Utility Integration in Fintech Products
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
              Learn how AI-powered utilities in fintech products streamline operations,
              boost innovation speed, and transform digital payment ecosystems.
            </Typography>
            <Box
              sx={{
                display: "inline-block",
                bgcolor: "white",
                color: "#3B6D11",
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

export default AiUtilityIntegrationFintech;
