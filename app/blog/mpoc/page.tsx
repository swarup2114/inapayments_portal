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
import mpocHero from "../../Assests/blogs/Mpoc.jpg";

const Mpoc = () => {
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
            <Typography color="text.primary">MPoC</Typography>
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
            Introducing MPoC Software Module Building as a Service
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
            In the fast-paced world of Fintech, time is money. Building customized
            software modules from scratch can be a costly and time-consuming endeavor,
            hindering your ability to quickly adapt to market demands and launch
            innovative solutions. That's where MPoC Software Module Building as a
            Service (BaaS) comes in.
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
            src={mpocHero.src}
            alt="MPoC BaaS"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
          />
        </Box>

        {/* Content Section */}
        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          {/* What is MPoC BaaS */}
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
              What is MPoC BaaS?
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
              MPoC BaaS empowers fintech solution providers like you to rapidly build
              and deploy modular software components for your offerings. We provide
              pre-built, tested, and secure MPoC software components that can handle
              critical Fintech functionalities, from user authentication and payment
              processing to data analytics and fraud detection.
            </Typography>
          </Box>

          {/* Imagine the Possibilities */}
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
              Imagine the Possibilities
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <Card
                sx={{
                  borderRadius: "16px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  border: "1px solid #e0e0e0",
                  transition: "all 0.3s ease",
                  fontFamily: "Manrope",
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
                    1. Accelerate Development
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Instead of starting from scratch, simply select the MPoC modules you
                    need and seamlessly integrate them into your platform. This can
                    drastically reduce your development time and resources, allowing you
                    to focus on building unique features and functionalities.
                  </Typography>
                </CardContent>
              </Card>

              <Card
                sx={{
                  borderRadius: "16px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  border: "1px solid #e0e0e0",
                  transition: "all 0.3s ease",
                  fontFamily: "Manrope",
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
                    2. Increase Agility
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    MPoC BaaS enables you to quickly adapt to changing market needs and
                    regulations. Need to add a new payment method? Simply integrate the
                    corresponding MPoC module. Want to enhance your fraud detection
                    capabilities? We have an MPoC for that too.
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
                    3. Reduce Costs
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    No need to invest in expensive development platforms or hire
                    specialized teams. MPoC BaaS is a cost-effective solution that scales
                    with your needs, eliminating upfront infrastructure investments.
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
                    4. Boost Scalability
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Easily add or remove MPoC modules as your business grows, ensuring
                    your platform remains agile and efficient.
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Box>

          {/* Benefits Beyond Speed and Efficiency */}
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
              Benefits Beyond Speed and Efficiency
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
                  Enhanced Security
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  All MPoC modules are built with security in mind, featuring robust
                  encryption and data protection measures to safeguard your customers'
                  sensitive information.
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
                  Proven Reliability
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  Our library of MPoC modules is built and tested by experts, ensuring
                  high performance and stability for your fintech solutions.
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
                  Continuous Innovation
                </Typography>
                <Typography sx={{ color: "#626262", fontSize: "14px", lineHeight: 1.6, fontFamily: "Manrope" }}>
                  We constantly update our MPoC library with new features and
                  functionalities, keeping your solutions at the forefront of the fintech
                  landscape.
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Who is MPoC BaaS for */}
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
              Who is MPoC BaaS for?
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
              MPoC BaaS is ideal for any fintech solution provider looking to:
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
                    color: "#185FA5",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Speed up development cycles
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#185FA5",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Increase agility and flexibility
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#185FA5",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Reduce development costs
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#185FA5",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Improve scalability and efficiency
              </Typography>
              <Typography
                sx={{
                  color: "#626262",
                  fontSize: "16px",
                  lineHeight: 2,
                  fontFamily: "Manrope",
                  "&::before": {
                    content: '"•"',
                    color: "#185FA5",
                    fontWeight: 700,
                    mr: 2,
                  },
                }}
              >
                Enhance security and reliability
              </Typography>
            </Box>
          </Box>

          {/* CTA Section */}
          <Box
            sx={{
              bgcolor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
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
              Don't get bogged down in custom development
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
              Embrace the power of MPoC BaaS and build your dream fintech solutions
              faster and more efficiently. Contact us today to learn more!
            </Typography>
            <Box
              sx={{
                display: "inline-block",
                bgcolor: "white",
                color: "#667eea",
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
              Contact Us Today
            </Box>
          </Box>

          {/* Divider */}
          <Divider sx={{ my: 6 }} />


        </Box>
      </Container>
    </Box>
  );
};

export default Mpoc;