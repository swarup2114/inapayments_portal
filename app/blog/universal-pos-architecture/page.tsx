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
  Stepper,
  Step,
  StepLabel,
} from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import androidPos from "../../Assests/blogs/android-pos.jpeg";

const UniversalPosArchitecture = () => {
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
            <Typography color="text.primary">Universal POS Architecture</Typography>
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
            A New Era for Payments: The Rise of Universal Single Architecture POS
            Terminal Apps with Hardware Abstraction Layers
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
            For years, the world of Point-of-Sale (POS) terminals has been dominated by
            proprietary systems and fragmented app ecosystems. Each Original Equipment
            Manufacturer (OEM) offered its own hardware and software solutions, creating a
            complex landscape for businesses and developers alike. However, a new
            generation of POS terminal applications is emerging, driven by a revolutionary
            approach. A universal Single Architecture app that works across all OEM
            hardware thanks to a powerful concept called the Hardware Abstraction Layer
            (HAL).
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
            src={androidPos.src}
            alt="Android Pos"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
          />
        </Box>

        {/* Content Section */}
        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          {/* Breaking Down the Walls */}
          <Box sx={{ mb: 8 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: "#1a1a1a",
                mb: 3,
                fontSize: { xs: "24px", md: "28px" },
              }}
            >
              Breaking Down the Walls: The Power of a Universal Single Architecture POS
              App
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
              Imagine a single POS application that seamlessly functions on any
              Android-powered POS terminal, regardless of the manufacturer. This is the
              vision behind Single Architecture POS apps. By eliminating the need for
              multiple versions tailored to specific hardware, developers can create a
              more streamlined and efficient experience.
            </Typography>
          </Box>

          {/* Benefits for businesses */}
          <Box sx={{ mb: 8 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: "#1a1a1a",
                mb: 4,
                fontSize: { xs: "24px", md: "28px" },
              }}
            >
              Benefits for businesses include:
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
                    Simplified Deployment
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    No more worrying about compatibility issues. A single app can be
                    deployed across all POS terminals, saving time and resources.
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
                    Enhanced Flexibility
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Businesses are no longer locked into specific OEM ecosystems. They can
                    choose the hardware that best suits their needs and seamlessly
                    integrate the Single Architecture POS app.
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
                    }}
                  >
                    Faster Innovation
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Developers can focus on creating a single, feature-rich app,
                    accelerating innovation and bringing new functionalities to the market
                    faster.
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Box>

          {/* The Hardware Abstraction Layer */}
          <Box sx={{ mb: 8 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: "#1a1a1a",
                mb: 3,
                fontSize: { xs: "24px", md: "28px" },
              }}
            >
              The Hardware Abstraction Layer: The Key to Universal Integration
            </Typography>
            <Typography
              sx={{
                color: "#626262",
                fontSize: "16px",
                lineHeight: 1.8,
                mb: 4,
                fontFamily: "Manrope",
              }}
            >
              The magic behind a universal Single Architecture POS app lies in the
              Hardware Abstraction Layer (HAL). This innovative software layer acts as a
              translator, sitting between the POS application and the specific POS
              terminal hardware. The HAL intercepts commands from the app and translates
              them into a format that the underlying hardware understands, regardless of
              the manufacturer. Here's how it works:
            </Typography>

            {/* How it works stepper */}
            <Box sx={{ bgcolor: "white", borderRadius: "16px", p: 4, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
              <Stepper
                activeStep={-1}
                orientation="vertical"
                sx={{
                  "& .MuiStepLabel-root": { cursor: "default" },
                  "& .MuiStepConnector-root": { display: "none" },
                }}
              >
                <Step>

                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: "#185FA5",
                      fontSize: "18px",
                      // mb: 1,
                      fontFamily: "Manrope",
                    }}
                  >
                    1. POS App Issues Command
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, ml: 2, fontFamily: "Manrope" }}>
                    The POS application sends a command to perform an action, such as
                    printing a receipt or scanning a barcode.
                  </Typography>

                </Step>
                <Step>

                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: "#185FA5",
                      fontSize: "18px",
                      mb: 1,
                      fontFamily: "Manrope",
                    }}
                  >
                    2. HAL Intervenes
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, ml: 2, fontFamily: "Manrope" }}>
                    The HAL receives the command from the app.
                  </Typography>

                </Step>
                <Step>

                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: "#185FA5",
                      fontSize: "18px",
                      mb: 1,
                      fontFamily: "Manrope",
                    }}
                  >
                    3. Translation Happens
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, ml: 2, fontFamily: "Manrope" }}>
                    The HAL translates the generic command into a format specific to the
                    connected POS terminal hardware.
                  </Typography>

                </Step>
                <Step>

                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: "#185FA5",
                      fontSize: "18px",
                      fontFamily: "Manrope",
                    }}
                  >
                    4. Hardware Executes
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, ml: 2, fontFamily: "Manrope" }}>
                    The translated command is sent to the underlying hardware for
                    execution.
                  </Typography>

                </Step>
              </Stepper>
            </Box>
          </Box>

          {/* Transforming the POS Terminal Landscape */}
          <Box sx={{ mb: 8 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: "#1a1a1a",
                mb: 4,
                fontSize: { xs: "24px", md: "28px" },
              }}
            >
              Transforming the POS Terminal Landscape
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
                  sx={{ fontWeight: 700, color: "#185FA5", fontSize: "20px", mb: 2 }}
                >
                  Increased Competition
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  OEMs will need to focus on hardware differentiation and value-added
                  services to compete, ultimately benefiting businesses with a wider range
                  of choices.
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
                  sx={{ fontWeight: 700, color: "#3B6D11", fontSize: "20px", mb: 2 }}
                >
                  Enhanced Security
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  Centralized development and updates for the universal app can
                  potentially lead to improved security practices and faster rollouts of
                  security patches.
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
                  sx={{ fontWeight: 700, color: "#3C3489", fontSize: "20px", mb: 2 }}
                >
                  A Boon for Developers
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  Developers can now target a broader market with a single application,
                  fostering a more vibrant app ecosystem for POS solutions.
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* The Future of Payments */}
          <Box sx={{ mb: 8 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: "#1a1a1a",
                mb: 3,
                fontSize: { xs: "24px", md: "28px" },
              }}
            >
              The Future of Payments is Open and Universal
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
              The rise of universal Single Architecture POS apps with HALs marks a turning
              point in the world of POS terminals. By breaking down OEM silos and
              fostering a more open and flexible environment, this innovative approach
              is poised to revolutionize the way businesses accept payments, ushering in a
              new era of streamlined operations, faster innovation, and ultimately, a
              more efficient and secure payment experience for everyone.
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
              Ready to Embrace the Future of POS?
            </Typography>
            <Typography
              sx={{
                color: "rgba(26, 26, 26, 0.9)",
                fontSize: "18px",
                lineHeight: 1.6,
                mb: 4,
                maxWidth: "600px",
                mx: "auto",
                fontFamily: "Manrope",
              }}
            >
              Discover how universal Single Architecture POS apps with Hardware
              Abstraction Layers can transform your payment infrastructure. Contact us
              today to learn more!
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

export default UniversalPosArchitecture;
