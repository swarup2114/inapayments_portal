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
import revolution from "../../Assests/blogs/Blog 10.jpeg";

const RevolutionizingFinancialServices = () => {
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
            <Typography color="text.primary" sx={{ fontFamily: "Manrope" }}>Revolutionizing Financial Services</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header Section */}
        <Box sx={{ mb: 6, maxWidth: "900px", mx: "auto" }}>
          <Chip
            label="Fintech"
            sx={{
              bgcolor: "#EEEDFE",
              color: "#3C3489",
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
            Revolutionizing Financial Services: The Rise of Financial Technology Service
            Providers like ina Payments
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
            The financial landscape has undergone a significant transformation in recent
            years, driven by the rapid growth of financial technology (FinTech) service
            providers. Companies like ina Payments are leveraging cutting-edge technology
            to provide efficient, secure, and customer-centric financial solutions.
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
            src={revolution.src}
            alt="PCI Compliance"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
          />
        </Box>
        {/* Content Section */}
        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          {/* The Rise of FinTech */}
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
              The Rise of FinTech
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
              The financial landscape has undergone a significant transformation in recent
              years, driven by the rapid growth of financial technology (FinTech) service
              providers. Companies like ina Payments are leveraging cutting-edge technology
              to provide efficient, secure, and customer-centric financial solutions,
              revolutionizing the way we think about payments, transactions, and financial
              services.
            </Typography>
          </Box>

          {/* Key Segments */}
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
              Key Segments and Drivers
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
                      color: "#3C3489",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    FinTech Service Segments
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Payments and transactions, lending and credit, investment and wealth
                    management, insurance, and digital banking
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
                      color: "#3C3489",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Key Drivers
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Digitalization and mobile adoption, increasing demand for convenience
                    and speed, regulatory support and sandbox environments, advancements in
                    security and encryption, and a growing need for financial inclusion
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Box>

          {/* ina Payments */}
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
              ina Payments: Innovative Payment Solutions
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
                gap: 3,
              }}
            >
              <Box
                sx={{
                  p: 3,
                  bgcolor: "#E6F1FB",
                  borderRadius: "16px",
                }}
              >
                <Typography
                  sx={{ fontWeight: 700, color: "#185FA5", fontSize: "18px", mb: 2, fontFamily: "Manrope" }}
                >
                  Seamless Transaction Processing
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  Fast and efficient payment processing
                </Typography>
              </Box>

              <Box
                sx={{
                  p: 3,
                  bgcolor: "#EAF3DE",
                  borderRadius: "16px",
                }}
              >
                <Typography
                  sx={{ fontWeight: 700, color: "#3B6D11", fontSize: "18px", mb: 2, fontFamily: "Manrope" }}
                >
                  Real-Time Payment Settlements
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  Instant payment confirmations
                </Typography>
              </Box>

              <Box
                sx={{
                  p: 3,
                  bgcolor: "#EEEDFE",
                  borderRadius: "16px",
                }}
              >
                <Typography
                  sx={{ fontWeight: 700, color: "#3C3489", fontSize: "18px", mb: 2, fontFamily: "Manrope" }}
                >
                  Enhanced Security Features
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  Advanced fraud protection
                </Typography>
              </Box>

              <Box
                sx={{
                  p: 3,
                  bgcolor: "#FAEEDA",
                  borderRadius: "16px",
                }}
              >
                <Typography
                  sx={{ fontWeight: 700, color: "#854F0B", fontSize: "18px", mb: 2, fontFamily: "Manrope" }}
                >
                  Customizable Payment Gateways
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  Tailored to your business needs
                </Typography>
              </Box>
            </Box>

            <Typography
              sx={{
                color: "#626262",
                fontSize: "16px",
                lineHeight: 1.8,
                mt: 4,
                mb: 3,
                fontFamily: "Manrope",
              }}
            >
              By utilizing ina Payments innovative platform, businesses can benefit from:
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
                    color: "#3C3489",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Efficient payment processing
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#3C3489",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Reduced transaction costs
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#3C3489",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Improved customer satisfaction
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#3C3489",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Enhanced security and compliance
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#3C3489",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Scalable solutions
              </Typography>
            </Box>
          </Box>

          {/* Future of FinTech */}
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
              Future of FinTech: Trends and Opportunities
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
              As technology continues to advance, we can expect even more exciting
              developments in the FinTech space, including:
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
                    color: "#3C3489",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                The adoption of blockchain and distributed ledger technology
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#3C3489",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Artificial intelligence and machine learning
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#3C3489",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Mobile wallets and contactless payments
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#3C3489",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Open banking and APIs
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#3C3489",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Increased collaboration between FinTechs and traditional banks
              </Typography>
            </Box>
            <Typography
              sx={{
                color: "#626262",
                fontSize: "16px",
                lineHeight: 1.8,
                mt: 3,
                mb: 3,
                fontFamily: "Manrope",
              }}
            >
              With its commitment to innovation and customer-centricity, ina Payments is
              poised to lead the charge in shaping the future of financial services.
            </Typography>
          </Box>

          {/* CTA Section */}
          <Box
            sx={{
              bgcolor: "linear-gradient(135deg, #3C3489 0%, #5B4BC4 100%)",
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
              Need Custom Fintech Software?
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
              Explore our specialized development services designed to meet your unique
              financial needs and drive innovation in your business!
            </Typography>
            <Box
              sx={{
                display: "inline-block",
                bgcolor: "white",
                color: "#3C3489",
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

export default RevolutionizingFinancialServices;
