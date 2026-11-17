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
import streamline from "../../Assests/blogs/Blog 4.jpeg";

const StreamlineBusinessPaymentSolutions = () => {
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
            <Typography color="text.primary">Streamline Your Business</Typography>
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
            Streamline Your Business with Scalable and Secure Payment Solutions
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
            We, at ina Payments, are here to simplify your payment processing with our
            advanced technology solutions. As a Payment Technology Service Provider, we
            understand the importance of secure and efficient transactions in today's
            digital economy.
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
            src={streamline.src}
            alt="Streamline Business Payment Solutions"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
          />
        </Box>

        {/* Content Section */}
        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          {/* Introduction */}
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
              Your Partner in Payment Technology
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
              We offer a range of services tailored to help your business handle payments
              more effectively, whether you're just starting or looking to upgrade your
              current system. Imagine needing to integrate payment solutions that keep pace
              with your growing business needs. That's where we come in.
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
              At ina Payments, we specialize in delivering digital payment solutions that
              are not only reliable but also scalable, meaning they can grow alongside your
              business. We focus on making payment processes smoother and more secure,
              allowing you to focus on what you do best—running your business.
            </Typography>
          </Box>

          {/* Our Services */}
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
              Our Comprehensive Services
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
                    Mobile Payment App Development
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    We can help you develop a mobile payment app that's easy for your
                    customers to use, ensuring a seamless payment experience on the go.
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
                    Secure Firmware Development
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    We design secure firmware for your payment devices, ensuring your
                    transactions are protected from any potential threats.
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
                    Technology Consulting Services
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    If you're wondering whether your current payment system is up to par,
                    or if you're considering new options, we can guide you through the
                    process. We'll take a close look at your existing setup, pinpoint areas
                    where improvements can be made, and help you implement changes that will
                    save you time and money in the long run.
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Box>

          {/* Why Choose Us */}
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
              Why Choose ina Payments?
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
                gap: 3,
              }}
            >
              <Box
                sx={{
                  p: 3,
                  bgcolor: "#E6F1FB",
                  borderRadius: "16px",
                  textAlign: "center",
                }}
              >
                <Typography
                  sx={{ fontWeight: 700, color: "#185FA5", fontSize: "20px", mb: 2, fontFamily: "Manrope" }}
                >
                  Scalable Solutions
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  Our digital payment solutions are designed to grow with your business,
                  ensuring you're always ready for the next stage of expansion.
                </Typography>
              </Box>

              <Box
                sx={{
                  p: 3,
                  bgcolor: "#EAF3DE",
                  borderRadius: "16px",
                  textAlign: "center",
                }}
              >
                <Typography
                  sx={{ fontWeight: 700, color: "#3B6D11", fontSize: "20px", mb: 2, fontFamily: "Manrope" }}
                >
                  Security First
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  We prioritize security in everything we do, implementing robust measures
                  to protect your transactions and customer data.
                </Typography>
              </Box>

              <Box
                sx={{
                  p: 3,
                  bgcolor: "#EEEDFE",
                  borderRadius: "16px",
                  textAlign: "center",
                }}
              >
                <Typography
                  sx={{ fontWeight: 700, color: "#3C3489", fontSize: "20px", mb: 2, fontFamily: "Manrope" }}
                >
                  Expert Guidance
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  Our team provides the technical expertise you need so that your payment
                  systems run smoothly and efficiently.
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Staying Ahead */}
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
              Staying Ahead of the Curve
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
              One of the things that set us apart is our focus on staying ahead of the
              curve. The payment technology landscape is always evolving, and we're
              committed to keeping you at the forefront. We're constantly researching and
              developing new solutions to ensure that your payment systems are not just
              effective for today but also ready for whatever comes next.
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

                mb: 2,
                fontSize: { xs: "24px", md: "32px" },
                fontFamily: "Manrope",
              }}
            >
              Ready to Transform Your Payment Processing?
            </Typography>
            <Typography
              sx={{

                fontSize: "18px",
                lineHeight: 1.6,
                mb: 4,
                maxWidth: "600px",
                mx: "auto",
                fontFamily: "Manrope",
              }}
            >
              Whether you need a quick upgrade or a complete overhaul, ina Payments is here
              to help you every step of the way. Let's work together to make your payment
              processing as seamless as possible.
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

          {/* Meta Information */}

        </Box>
      </Container>
    </Box>
  );
};

export default StreamlineBusinessPaymentSolutions;
