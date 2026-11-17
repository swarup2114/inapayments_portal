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
import softposProviders from "../../Assests/blogs/Blog 11.jpeg";

const SoftposPaymentProcessingProviders = () => {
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
            <Typography color="text.primary" sx={{ fontFamily: "Manrope" }}>
              Softpos Payment Processing Providers
            </Typography>
          </Breadcrumbs>
        </Box>

        {/* Header Section */}
        <Box sx={{ mb: 6, maxWidth: "900px", mx: "auto" }}>
          <Chip
            label="Payments"
            sx={{
              bgcolor: "#E6F1FB",
              color: "#185FA5",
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
            Softpos Payment Processing Providers: Revolutionizing Mobile Payments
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
            The payment landscape is undergoing a significant transformation, driven by
            advances in technology and changing consumer behavior. One innovation that's
            gaining traction is Softpos, a software-based point-of-sale solution that
            enables merchants to accept contactless payments using their mobile devices.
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
            src={softposProviders.src}
            alt="SoftPOS Payment Processing Providers"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
          />
        </Box>

        {/* Content Section */}
        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          {/* What is Softpos */}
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
              What is Softpos?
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
              Softpos is a mobile application that transforms a smartphone or tablet into
              a secure payment terminal. This innovative solution eliminates the need for
              traditional hardware-based POS terminals, providing a cost-effective and
              flexible payment solution for merchants.
            </Typography>
          </Box>

          {/* Key Features */}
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
              Key Features of Softpos Payment Processing Providers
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
                      color: "#185FA5",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Contactless payment acceptance
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Softpos enables merchants to accept contactless payments using
                    NFC-enabled mobile devices.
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
                      color: "#185FA5",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    PCI-DSS compliance
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Softpos payment processing providers ensure that all transactions are
                    secure and compliant with PCI-DSS standards.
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
                      color: "#185FA5",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Seamless checkout
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Softpos provides a seamless checkout experience for customers, reducing
                    wait times and improving satisfaction.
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
                      color: "#185FA5",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Real-time analytics
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Softpos payment processing providers offer real-time analytics and
                    insights, enabling merchants to optimize their business operations.
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Box>

          {/* Benefits */}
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
              Benefits of Softpos Payment Processing Providers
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
                      color: "#185FA5",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Cost-effectiveness
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Softpos eliminates the need for traditional hardware-based POS
                    terminals, reducing upfront costs and ongoing maintenance expenses.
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
                      color: "#185FA5",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Increased flexibility
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Softpos enables merchants to accept payments anywhere, anytime, using
                    their mobile devices.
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
                      color: "#185FA5",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Improved customer experience
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Softpos provides a seamless checkout experience for customers,
                    reducing wait times and improving satisfaction.
                  </Typography>
                </CardContent>
              </Card>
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
              Conclusion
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
              Softpos payment processing providers are revolutionizing the payments
              landscape by offering a cost-effective, flexible, and secure payment
              solution for merchants. By leveraging the latest technologies and
              innovations, Softpos payment processing providers are enabling merchants to
              accept contactless payments, reduce costs, and improve the customer
              experience.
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
              As one of the leading SoftPOS companies in India, ina Payments is committed
              to providing advanced and secure digital payment solutions.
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
              Contact us today to explore how we can support your SoftPOS implementation
              and enhance your digital payment capabilities.
            </Typography>
          </Box>

          {/* CTA Section */}
          <Box
            sx={{
              bgcolor: "linear-gradient(135deg, #185FA5 0%, #0094F8 100%)",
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
              Discover Seamless Payment Solutions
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
              Discover seamless payment solutions with our SoftPOS payment processing
              provider. Enhance your business with our secure and efficient payment
              gateway today.
            </Typography>
            <Box
              sx={{
                display: "inline-block",
                bgcolor: "white",
                color: "#185FA5",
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

export default SoftposPaymentProcessingProviders;
