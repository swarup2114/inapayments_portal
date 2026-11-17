"use client";
import React from "react";
import { Box, Typography, Container, Paper, Divider } from "@mui/material";

const PrivacyPolicy = () => {
  const headingColor = "rgba(35, 34, 34, 1)";
  const bodyColor = "rgba(64, 64, 64, 1)";
  const accentColor = "rgba(0, 148, 248, 1)";
  const lightBg = "rgba(42, 41, 41, 0.08)";
  const font = "'Manrope', sans-serif";

  return (
    <Box sx={{ fontFamily: font, bgcolor: "rgba(255, 255, 255, 1)", pb: 8 }}>
      <Container maxWidth="md" sx={{ py: { xs: 4, md: 8 }, px: { xs: 3, md: 6 } }}>
    
        {/* Header Section */}
        <Box sx={{ mb: 6, textAlign: "center" }}>
          <Typography
            component="h1"
            sx={{
              fontSize: { xs: 32, md: 48 },
              fontWeight: 800,
              color: headingColor,
              mb: 2,
              fontFamily: font,
            }}
          >
            Privacy Policy
          </Typography>
          <Divider
            sx={{
              bgcolor: accentColor,
              height: 4,
              width: 60,
              mx: "auto",
              borderRadius: 2,
            }}
          />
        </Box>

        {/* Section: Your Privacy */}
        
      

        {/* Section: No Warranties */}
        <Box sx={{ mb: 5 }}>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: 24, md: 32 },
              fontWeight: 700,
              color: headingColor,
              mb: 2.5,
              fontFamily: font,
            }}
          >
            No Warranties
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 16, md: 18 },
              color: bodyColor,
              fontFamily: font,
              mb: 2,
              fontWeight: 400,
              lineHeight: 1.8,
            }}
          >
            This Website is provided &quot;as is,&quot; with all faults, and Inapayments express no
            representations or warranties, of any kind related to this Website or the materials
            contained on this Website.
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 16, md: 18 },
              color: bodyColor,
              fontFamily: font,
              fontWeight: 400,
              lineHeight: 1.8,
            }}
          >
            Also, nothing contained on this Website shall be interpreted as advising you.
          </Typography>
        </Box>

        {/* Section: Limitation of Liability */}
        <Box sx={{ mb: 5 }}>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: 24, md: 32 },
              fontWeight: 700,
              color: headingColor,
              mb: 2.5,
              fontFamily: font,
            }}
          >
            Limitation of Liability
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 16, md: 18 },
              color: bodyColor,
              fontFamily: font,
              mb: 2,
              fontWeight: 400,
              lineHeight: 1.8,
            }}
          >
            In no event shall Inapayments nor any of its officers, directors and employees, shall be
            held liable for anything arising out of or in any way connected with your use of this
            Website whether such liability is under contract.
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 16, md: 18 },
              color: bodyColor,
              fontFamily: font,
              fontWeight: 400,
              lineHeight: 1.8,
            }}
          >
            Inapayments including its officers, directors and employees shall not be held liable for
            any indirect, consequential or special liability arising out of or in any way related to
            your use of this Website.
          </Typography>
        </Box>

        {/* Section: Indemnification */}
        <Box sx={{ mb: 5 }}>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: 24, md: 32 },
              fontWeight: 700,
              color: headingColor,
              mb: 2.5,
              fontFamily: font,
            }}
          >
            Indemnification
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 16, md: 18 },
              color: bodyColor,
              fontFamily: font,
              fontWeight: 400,
              lineHeight: 1.8,
            }}
          >
            You hereby indemnify to the fullest extent Inapayments from and against any and/or all
            liabilities, costs, demands, causes of action, damages and expenses arising in any way
            related to your breach of any of the provisions of these Terms.
          </Typography>
        </Box>

        {/* Section: Severability */}
        <Box sx={{ mb: 5 }}>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: 24, md: 32 },
              fontWeight: 700,
              color: headingColor,
              mb: 2.5,
              fontFamily: font,
            }}
          >
            Severability
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 16, md: 18 },
              color: bodyColor,
              fontFamily: font,
              fontWeight: 400,
              lineHeight: 1.8,
            }}
          >
            If any provision of these Terms is found to be invalid under any applicable law, such
            provisions shall be deleted without affecting the remaining provisions herein.
          </Typography>
        </Box>

        {/* Section: Variation of Terms */}
        <Box sx={{ mb: 5 }}>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: 24, md: 32 },
              fontWeight: 700,
              color: headingColor,
              mb: 2.5,
              fontFamily: font,
            }}
          >
            Variation of Terms
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 16, md: 18 },
              color: bodyColor,
              fontFamily: font,
              fontWeight: 400,
              lineHeight: 1.8,
            }}
          >
            Inapayments is permitted to revise these Terms at any time as it sees fit, and by using
            this Website you are expected to review these Terms on a regular basis.
          </Typography>
        </Box>

        {/* Section: Assignment */}
        <Box sx={{ mb: 5 }}>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: 24, md: 32 },
              fontWeight: 700,
              color: headingColor,
              mb: 2.5,
              fontFamily: font,
            }}
          >
            Assignment
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 16, md: 18 },
              color: bodyColor,
              fontFamily: font,
              mb: 2,
              fontWeight: 400,
              lineHeight: 1.8,
            }}
          >
            The Inapayments is allowed to assign, transfer, and subcontract its rights and/or
            obligations under these Terms without any notification.
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 16, md: 18 },
              color: bodyColor,
              fontFamily: font,
              fontWeight: 400,
              lineHeight: 1.8,
            }}
          >
            However, you are not allowed to assign, transfer, or subcontract any of your rights
            and/or obligations under these Terms.
          </Typography>
        </Box>

        {/* Section: Entire Agreement */}
        <Box sx={{ mb: 5, pb: 4 }}>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: 24, md: 32 },
              fontWeight: 700,
              color: headingColor,
              mb: 2.5,
              fontFamily: font,
            }}
          >
            Entire Agreement
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 16, md: 18 },
              color: bodyColor,
              fontFamily: font,
              fontWeight: 400,
              lineHeight: 1.8,
            }}
          >
            These Terms constitute the entire agreement between The Inapayments and you in relation
            to your use of this Website, and supersede all prior agreements and understandings.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default PrivacyPolicy;
