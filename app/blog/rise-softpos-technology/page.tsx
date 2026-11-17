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
import softpos from "../../Assests/blogs/Blog 11.jpeg";

const RiseSoftposTechnology = () => {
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
            <Typography color="text.primary" sx={{ fontFamily: "Manrope" }}>The Rise of SoftPOS Technology</Typography>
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
            The Rise of SoftPOS Technology: Transforming Contactless Payments in the U.S.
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
            SoftPOS (Software Point of Sale) is reshaping the way businesses accept
            payments in the U.S. By turning Android-based devices into secure payment
            terminals, SoftPOS eliminates the need for expensive, traditional POS
            hardware, enabling businesses to accept digital payments with ease and
            flexibility.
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
            src={softpos.src}
            alt="Rise of SoftPOS Technology"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
          />
        </Box>

        {/* Content Section */}
        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          {/* Key Benefits */}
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
              Key Benefits of SoftPOS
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
                    No Hardware
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    SoftPOS removes the need for traditional POS hardware, making it an
                    ideal, cost-effective solution for businesses of all sizes.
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
                    Flexible Payment Methods
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Supports mobile contactless payments and digital wallet solutions,
                    offering customers a seamless and convenient way to pay.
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
                    Easy to Use
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    SoftPOS technology allows merchants to accept payments directly from
                    their devices, even from the comfort of a customer's table, without
                    needing a physical POS terminal.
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
                    Cost-effective
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    By eliminating the need for expensive hardware, SoftPOS reduces the
                    cost of acquiring transactions and allows businesses to process
                    payments more affordably.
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
              Why Choose Us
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
                    Simplify Transactions
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    We provide a solution that enables quick and secure transactions,
                    helping you meet customer demands effortlessly.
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
                    Unlock Valuable Insights
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Leverage our AI-based analytics to gain actionable insights and
                    optimize your business strategies for better growth.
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
                    Stay Secure
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    With our anti-fraud measures like a robust A&M, your transactions are
                    protected, giving you and your customers peace of mind.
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
                    Seamless Integration
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Our SoftPOS solution integrates smoothly with your existing systems,
                    making the switch easy without the need for complex upgrades.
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
                    Flexible Payment Acceptance
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Accept payments anytime, anywhere, whether at the counter, on-the-go,
                    or at the table, providing freedom and convenience for both merchants
                    and customers.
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
                    Faster Time-to-Market
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    With our efficient implementation process, we can take your SoftPOS
                    solution live quickly, ensuring a swift but smooth transition to the
                    new payment system, so you can start benefiting sooner.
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
              End-to-End SoftPOS Solutions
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
              As a trusted white-labeled SoftPOS solution provider, we offer end-to-end
              SoftPOS solutions, including Android POS app development, payment gateway
              integration, and compliance testing to meet industry standards.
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
              Ready to upgrade your payment system or enhance your payment offerings?
              Contact Ina Payments today to see how our flexible, cost-effective solutions
              can transform your payment processes and help your business thrive.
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

export default RiseSoftposTechnology;
