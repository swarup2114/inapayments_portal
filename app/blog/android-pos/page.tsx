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
import androidPos from "../../Assests/blogs/android-pos.jpeg";

const AndroidPos = () => {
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
            <Typography color="text.primary">Android POS</Typography>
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
            Android POS: Point-of-Sale Technology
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
            In today's fast-paced world, businesses need efficient ways to manage
            transactions. One of the best solutions available now is the Android POS
            (Point-of-Sale) system. It's a modern, more flexible alternative to
            traditional POS systems, built specifically for Android-based POS devices.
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
            alt="Android POS"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
          />
        </Box>

        {/* Content Section */}
        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          {/* What is Android POS */}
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
              What is an Android POS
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
              At its core, an Android POS is a software system that runs on
              Android-powered POS devices. Think of it as your sales manager in the
              form of a compact device. Whether you need to process payments, manage
              transactions, or track your daily operations, Android POS can handle all
              of that. And because it's built on the Android platform, it's compatible
              with a wide range of Android hardware, making it incredibly versatile and
              efficient for business operations.
            </Typography>
          </Box>

          {/* Comparison */}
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
              How Does Android POS Compare to Traditional POS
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
              Traditional POS systems are the older, bulkier models you usually see at
              store counters, often requiring several pieces of hardware like printers,
              scanners, and sometimes even servers. They store data locally, meaning all
              the sales and transaction data are saved on the system itself. These
              systems are stationary, and everything has to happen in one fixed location.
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
              In contrast, Android POS systems work on much more compact devices that
              allow you to process payments on the go. Whether you're moving around in
              a retail store or processing payments in a restaurant, you can handle
              transactions from wherever you are. It's portable, user-friendly, and
              can integrate smoothly with your existing business software.
            </Typography>
          </Box>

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
              Key Benefits of Using Android POS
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
                    Cost-Effective
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    One of the biggest perks of Android POS is its affordability. Instead
                    of investing in heavy, costly hardware, you can use more affordable
                    Android devices. Plus, there are tons of Android applications
                    available that reduce your costs for software updates and maintenance.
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
                    Customizable and Scalable
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Android POS systems are highly customizable, allowing you to tailor
                    the software to meet the specific needs of your business. Whether you
                    run a retail store, restaurant, or e-commerce platform, you can
                    scale it as your business grows without needing to overhaul the
                    system.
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
                    The user-friendly interface is a major advantage. Your employees
                    will have no trouble learning how to use the system, which means
                    less time spent on training and smoother day-to-day operations.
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
                    Mobility
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Unlike traditional POS systems, Android POS allows you to process
                    payments from anywhere within your business space. This means less time
                    waiting in lines and more time focusing on customer satisfaction.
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
                    Real-Time Data Insights
                  </Typography>
                  <Typography sx={{ color: "#626262", lineHeight: 1.7, fontFamily: "Manrope" }}>
                    Android POS doesn't just process transactions; it gives you valuable
                    data on sales, inventory, and customer behavior. These insights can
                    help you make informed decisions to improve your business.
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
                    Another big advantage is how easily Android POS integrates with other
                    business tools like CRM systems, inventory management, and payment
                    gateways. This ensures all your business processes run smoothly
                    together.
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Box>

          {/* Why Choose Android POS */}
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
              Why Should You Choose Android POS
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
              Choosing the right POS system isn't just about technology; it's a
              strategic decision that can impact your business growth. Android POS isn't
              just a transaction processor—it's a tool that helps your business grow.
              It allows for mobility, gives you important data insights, and can be
              customized to fit your unique business needs.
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
              As the business world continues to shift toward digital solutions, Android
              POS gives you the flexibility and efficiency to stay competitive.
            </Typography>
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
              The Future of Business Transactions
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
              In today's evolving business landscape, having the right tools is crucial
              for success. Android POS systems offer the perfect combination of
              mobility, affordability, and ease of use. Whether you run a small retail
              shop or a large e-commerce platform, adopting an Android POS system will
              not only streamline your processes but also help grow your business.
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
              So, if you're looking to make transactions easier, more efficient, and
              adaptable to your specific needs, an Android POS system is the solution
              that can help boost your business to the next level.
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

                mb: 2,
                fontSize: { xs: "24px", md: "32px" },
                fontFamily: "Manrope",
              }}
            >
              Ready to Transform Your Business with Android POS?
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
              Discover how ina Payments can elevate your business with innovative Android
              POS solutions. Contact us today to learn more!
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

export default AndroidPos;
