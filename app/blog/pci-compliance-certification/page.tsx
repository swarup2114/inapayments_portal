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
import pci from "../../Assests/blogs/pci.jpeg"

const PciComplianceCertification = () => {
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
            <Typography color="text.primary" sx={{ fontFamily: "Manrope" }}>PCI Compliance Certification</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header Section */}
        <Box sx={{ mb: 6, maxWidth: "900px", mx: "auto" }}>
          <Chip
            label="Compliance"
            sx={{
              bgcolor: "#FAEEDA",
              color: "#854F0B",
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
            Ensuring Secure Payments: The Importance of PCI Compliance Certification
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
            The Payment Card Industry Data Security Standard (PCI DSS) is a set of
            guidelines ensuring companies securely process, store, and transmit credit
            card information. In today's digital age, businesses handling sensitive
            payment information must prioritize security to protect their customers data.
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
            src={pci.src}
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
          {/* What is PCI Compliance */}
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
              What is PCI Compliance?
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
              PCI Compliance is the adherence to PCI DSS guidelines, established by
              major credit card brands (Visa, Mastercard, American Express, Discover, and
              JCB). The standard consists of 12 requirements, divided into six categories:
              Build and Maintain a Secure Network, Protect Cardholder Data, Maintain a
              Vulnerability Management Program, Implement Strong Access Control Measures,
              Regularly Monitor and Test Networks, and Maintain an Information Security
              Policy.
            </Typography>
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
              Benefits of PCI Compliance Certification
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
                      color: "#854F0B",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Enhanced Security
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Protection of sensitive data and improved security measures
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
                      color: "#854F0B",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Reduced Risk
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Reduced risk of data breaches and cyber attacks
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
                      color: "#854F0B",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Regulatory Compliance
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Compliance with regulatory requirements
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
                      color: "#854F0B",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Customer Trust
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Improved customer trust and loyalty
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
                      color: "#854F0B",
                      fontSize: "18px",
                      mb: 2,
                      fontFamily: "Manrope",
                    }}
                  >
                    Financial Protection
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Protection from financial losses and reputational damage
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
              ina Payments: Simplifying PCI Compliance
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
                  Tokenization and Encryption
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  Secure payment processing with advanced encryption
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
                  Secure Payment Gateways
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  PCI-compliant payment gateway solutions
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
                  Regular Security Audits
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  Comprehensive security testing and audits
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
                  Compliance Monitoring
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  Continuous compliance monitoring and reporting
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Achieving PCI Compliance */}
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
              Achieving PCI Compliance with ina Payments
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
              To ensure PCI Compliance, businesses can follow these steps with ina
              Payments:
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
                    color: "#854F0B",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Conduct a thorough risk assessment
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#854F0B",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Implement ina Payments secure payment solutions
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#854F0B",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Complete the required PCI DSS questionnaire
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#854F0B",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Perform regular security audits and testing
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#854F0B",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Maintain ongoing compliance monitoring
              </Typography>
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
              PCI Compliance certification is crucial for businesses handling payment
              information. ina Payments secure payment platform and expert guidance
              simplify the compliance process, ensuring protection of sensitive data and
              customer trust. By prioritizing PCI Compliance, businesses can mitigate
              security risks and maintain a competitive edge in the market.
            </Typography>
          </Box>

          {/* CTA Section */}
          <Box
            sx={{
              bgcolor: "linear-gradient(135deg, #854F0B 0%, #A66D1F 100%)",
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
              Secure Your Business Today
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
              Secure your business with PCI compliance certification. Our testing
              services ensure you meet PCI DSS standards for safe and reliable payment
              transactions.
            </Typography>
            <Box
              sx={{
                display: "inline-block",
                bgcolor: "white",
                color: "#854F0B",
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

export default PciComplianceCertification;
