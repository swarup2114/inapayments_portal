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
import buynow from "../../Assests/blogs/buynow.jpeg";

const BuyNowPayLater = () => {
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
            <Typography color="text.primary">Buy Now, Pay Later</Typography>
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
            Buy Now, Pay Later: The Future of Consumer Financing with ina Payments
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
            In today's fast-paced, convenience-driven world, Buy Now, Pay Later (BNPL)
            has emerged as a game-changing solution in the fintech space, empowering
            consumers to make purchases immediately while spreading out payments over
            time.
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
            src={buynow.src}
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
          {/* What is BNPL */}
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
              What is BNPL?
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
              BNPL allows consumers to purchase goods and services and pay for them in
              installments without the immediate need for a full upfront payment. This
              solution is gaining traction globally, especially among younger consumers
              who value convenience and budgeting flexibility.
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
              However, providing a robust BNPL service goes beyond just installment
              payments. Businesses require a trusted, scalable, and secure platform that
              can handle transactions efficiently, protect sensitive data, and offer
              real-time insights into customer spending patterns. That's where ina
              Payments steps in.
            </Typography>
          </Box>

          {/* How ina Payments Provides BNPL */}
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
              How ina Payments Provides a Complete BNPL Solution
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
                      color: "#FF6B6B",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Flexible Integration
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Our BNPL system is designed to integrate easily with a variety of
                    platforms, offering APIs and SDKs that make adding this payment option
                    to your online or physical stores simple. We provide technical support
                    to ensure that your BNPL service is up and running in no time.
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
                      color: "#FF6B6B",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Enhanced Customer Experience
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    With a user-friendly interface and seamless checkout process, we ensure
                    your customers can opt for BNPL in just a few clicks. This not only
                    enhances the shopping experience but also encourages customer loyalty
                    by offering flexible payment options.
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
                      color: "#FF6B6B",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Risk Management and Fraud Protection
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Security is at the core of what we do. ina Payments utilizes advanced
                    fraud detection and risk management technologies, ensuring that both
                    you and your customers are protected. Our real-time credit assessment
                    and fraud prevention tools minimize risks, making sure only qualified
                    buyers use the BNPL option.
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
                      color: "#FF6B6B",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Data-Driven Insights
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Understanding your customers is key to growing your business. ina
                    Payments offers detailed analytics and insights into consumer behavior,
                    helping you identify trends and refine your marketing strategies. This
                    data-driven approach allows businesses to offer personalized payment
                    plans, improving conversion rates and customer satisfaction.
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
                      color: "#FF6B6B",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Comprehensive Customer Support
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    ina Payments offers 24/7 customer support, ensuring your business and
                    your customers receive assistance whenever needed. Our dedicated
                    support team is available to resolve any queries quickly and
                    efficiently, helping maintain a positive customer experience.
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Box>

          {/* Why Choose ina Payments */}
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
              Why Choose ina Payments for BNPL?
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
                  Customization
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  Tailor BNPL payment plans to suit different customer needs.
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
                  Fast Settlements
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  Ensure merchants receive payments promptly, improving cash flow.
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
                  Compliant and Secure
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  We adhere to the latest regulations and security standards to keep
                  your business and customers safe.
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
              The Future of Consumer Financing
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
              As BNPL continues to revolutionize the fintech landscape, businesses need
              a partner that understands the intricacies of payments and customer
              preferences. ina Payments provides the expertise, technology, and support
              you need to implement a successful BNPL strategy, driving customer
              satisfaction and boosting sales.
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
              With our flexible, secure, and scalable solution, you're not just offering
              a payment option—you're offering a superior customer experience.
            </Typography>
          </Box>

          {/* CTA Section */}
          <Box
            sx={{
              bgcolor: "linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)",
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
              Ready to Launch Your BNPL Service?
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
              Launch and scale Buy Now Pay Later services with a secure BNPL platform.
              Simplify lending, improve customer retention, and drive business growth.
            </Typography>
            <Box
              sx={{
                display: "inline-block",
                bgcolor: "white",
                color: "#FF6B6B",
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

export default BuyNowPayLater;
