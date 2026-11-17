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
import emvQr from "../../Assests/blogs/Blog 19.jpeg";

const EmvQrPaymentProcessing = () => {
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
            <Typography color="text.primary" sx={{ fontFamily: "Manrope" }}>EMV QR Payment Processing</Typography>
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
            How PSPs and Banks Can Leverage EMV QR for Faster Payment Processing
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
            In today's fast-paced digital payments ecosystem, speed, security, and
            interoperability are non-negotiable. For Payment Service Providers (PSPs)
            and banks, adopting innovative technologies is critical to staying ahead.
            One such game-changer is EMV QR—a globally standardized QR code payment
            system designed to streamline transactions while enhancing security.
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
            src={emvQr.src}
            alt="EMV QR Payment Processing"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
          />
        </Box>

        {/* Content Section */}
        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          {/* What is EMV QR */}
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
              What is EMV QR?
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
              EMV QR, developed by EMVCo (a consortium including Europay, Mastercard, and
              Visa), is a standardized framework for QR code-based payments. Unlike
              generic QR codes that often redirect to URLs or proprietary systems, EMV
              QR is purpose-built for payments, offering a structured data format that
              ensures interoperability across payment networks, merchants, and digital
              wallets globally. It leverages the robust security protocols of EMV to
              deliver fast, secure, and scalable transactions without requiring
              traditional POS hardware.
            </Typography>
          </Box>

          {/* CPM vs MPM */}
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
              Consumer-Presented vs. Merchant-Presented QR Codes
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
                    Consumer-Presented Mode (CPM)
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    In CPM, the customer generates a dynamic QR code via their mobile
                    banking app or digital wallet, embedding tokenized payment credentials.
                    The merchant scans this code using a reader or smartphone, decoding the
                    payload to initiate a transaction. This mode is ideal for merchants with
                    existing scanning infrastructure, reducing setup costs.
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
                    Merchant-Presented Mode (MPM)
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    In MPM, the merchant displays a QR code—either static (pre-printed) or
                    dynamic (generated per transaction)—containing transaction details like
                    amount and merchant ID. The customer scans this code with their mobile
                    device, triggering payment initiation through their digital wallet or
                    banking app. MPM suits low-cost merchants or e-commerce platforms needing
                    minimal hardware investment.
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Box>

          {/* Technical Brief */}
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
              Technical Brief on EMV QR Payment Presentation Model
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
                    Payload Structure
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    The QR code encodes a string of data in a key-value pair format. For CPM,
                    it includes tokenized card data and a cryptogram; for MPM, it embeds
                    merchant details, transaction amount, and a unique identifier.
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
                    Security
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    EMV QR inherits EMV's cryptographic rigor. In CPM, a one-time cryptogram
                    authenticates the transaction, preventing replay attacks. In MPM, the
                    consumer's app validates the merchant's QR data before authorizing
                    payment.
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
                    Processing Flow
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    For CPM, the merchant's scanner decodes the QR, forwards the data to the
                    PSP/acquirer, and routes it through the payment network for
                    authorization. In MPM, the consumer's app parses the QR, submits the
                    transaction via API to the PSP/bank, and receives real-time confirmation.
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Box>

          {/* Digital Wallets */}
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
              Alignment with Digital Wallets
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
              Digital wallets are a natural fit for EMV QR, enhancing its utility for PSPs
              and banks. When a user links their card or account to a wallet (e.g., Apple
              Pay, Google Pay, or a proprietary banking app), the wallet tokenizes the
              credentials using EMV Payment Tokenization. In CPM, the wallet generates an
              EMV QR code embedding this token, which the merchant processes as a
              card-present transaction. In MPM, the wallet scans the merchant's QR,
              retrieves the transaction details, and authorizes payment using the stored
              token—all within a unified user interface.
            </Typography>
          </Box>

          {/* Convenience */}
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
              Convenience for Users and Merchants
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
              For Users: EMV QR eliminates the need to carry physical cards, offering a
              touchless payment option via smartphones. CPM empowers users to control the
              transaction from their device, while MPM simplifies checkout by letting them
              scan and pay in seconds.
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
              For Merchants: MPM enables small businesses to accept digital payments with
              just a printed QR code, bypassing costly POS terminals. CPM integrates with
              existing scanners, ideal for larger retailers. Both modes reduce transaction
              times and leverage EMV's fraud protection.
            </Typography>
          </Box>

          {/* Global Adoption */}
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
              Global Adoption and EMV QR's Role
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
              QR payments are surging worldwide, with markets like China and India leading
              the charge. However, fragmentation across proprietary systems has hindered
              cross-border interoperability. EMV QR addresses this by offering a universal
              standard adopted in regions like Singapore, South Africa, and Taiwan.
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
              For PSPs and banks, EMV QR enhances the payment experience by enabling
              interoperability, accelerating processing, and scaling globally.
            </Typography>
          </Box>

          {/* Strategic Opportunity */}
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
              A Strategic Opportunity for PSPs and Banks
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
              EMV QR is more than a payment tool—it's a strategic enabler for PSPs and
              banks aiming to deliver faster, more secure, and globally compatible
              transaction processing. By integrating EMV QR into digital wallets and
              payment workflows, financial institutions can meet rising customer demands
              while optimizing operational efficiency.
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
              Ready to explore EMV QR for your payment ecosystem? Contact our team!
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
              Transform Your Payment Experience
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
              Transform your payment experience with our EMV QR code solutions. Explore
              innovative digital QR payment processing for secure transactions.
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

export default EmvQrPaymentProcessing;
