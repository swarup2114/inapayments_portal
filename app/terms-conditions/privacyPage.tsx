"use client";
import React from "react";
import { Box, Typography, Container, Paper, Divider } from "@mui/material";

const TermsAndConditions = () => {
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
            Terms & Conditions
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

        {/* Intro Paragraphs */}
        <Box sx={{ mb: 4 }}>
          <Typography
            sx={{
              fontSize: { xs: 16, md: 18 },
              color: bodyColor,
              fontFamily: font,
              mb: 2.5,
              fontWeight: 400,
              lineHeight: 1.8,
            }}
          >
            These Website Standard Terms and Conditions written on this webpage shall manage your
            use of our website, <strong>https://inapayments.com/</strong>
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 16, md: 18 },
              color: bodyColor,
              fontFamily: font,
              mb: 2.5,
              fontWeight: 400,
              lineHeight: 1.8,
            }}
          >
            These Terms will be applied fully and affect to your use of this Website. By using this
            Website, you agreed to accept all terms and conditions written in here.
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 16, md: 18 },
              color: bodyColor,
              fontFamily: font,
              mb: 2.5,
              fontWeight: 400,
              lineHeight: 1.8,
            }}
          >
            You must not use this Website if you disagree with any of these Website Standard Terms
            and Conditions.
          </Typography>

          <Paper
            sx={{
              p: 2.5,
              bgcolor: lightBg,
              borderLeft: `4px solid ${accentColor}`,
              borderRadius: 2,
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: 16, md: 18 },
                color: bodyColor,
                fontFamily: font,
                fontWeight: 500,
                lineHeight: 1.8,
              }}
            >
              Minors or people below 18 years old are not allowed to use this Website.
            </Typography>
          </Paper>
        </Box>

        {/* Section: Intellectual Property Rights */}
        <Box sx={{ mb: 5, mt: 5 }}>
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
            Intellectual Property Rights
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
            Other than the content you own, under these Terms, Inapayments and/or its licensors own
            all the intellectual property rights and materials contained in this Website.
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
            You are granted limited license only for purposes of viewing the material contained on
            this Website.
          </Typography>
        </Box>

        {/* Section: Restrictions */}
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
            Restrictions
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 16, md: 18 },
              color: bodyColor,
              fontFamily: font,
              mb: 2.5,
              fontWeight: 400,
            }}
          >
            You are specifically restricted from all of the following:
          </Typography>

          <Box component="ul" sx={{ pl: 3, mb: 3 }}>
            {[
              "Publishing any Website material in any other media;",
              "Selling, sub-licensing and/or otherwise commercializing any Website material;",
              "Publicly performing and/or showing any Website material;",
              "Using this Website in any way that is or may be damaging to this Website;",
              "Using this Website in any way that impacts user access to this Website;",
              "Using this Website contrary to applicable laws and regulations, or in any way may cause harm to the Website, or to any person or business entity;",
              "Engaging in any data mining, data harvesting, data extracting or any other similar activity in relation to this Website;",
              "Using this Website to engage in any advertising or marketing.",
            ].map((item, idx) => (
              <Box
                component="li"
                key={idx}
                sx={{
                  fontSize: { xs: 16, md: 18 },
                  color: bodyColor,
                  fontFamily: font,
                  mb: 1.5,
                  fontWeight: 400,
                  lineHeight: 1.8,
                  "&::marker": { color: accentColor },
                }}
              >
                {item}
              </Box>
            ))}
          </Box>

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
            Certain areas of this Website are restricted from being access by you and Inapayments
            may further restrict access by you to any areas of this Website, at any time, in
            absolute discretion.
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
            Any user ID and password you may have for this Website are confidential and you must
            maintain confidentiality as well.
          </Typography>
        </Box>

        {/* Section: Your Content */}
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
            Your Content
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
            In these Website Standard Terms and Conditions, &quot;Your Content&quot; shall mean any
            audio, video text, images or other material you choose to display on this Website.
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
            By displaying Your Content, you grant Inapayments a non-exclusive, worldwide
            irrevocable, sub licensable license to use, reproduce, adapt, publish, translate and
            distribute it in any and all media.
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
            Your Content must be your own and must not be invading any third-party&apos;s rights.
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
            Inapayments reserves the right to remove any of Your Content from this Website at any
            time without notice.
          </Typography>
        </Box>

        {/* Section: Your Privacy */}
      

      
      </Container>
    </Box>
  );
};

export default TermsAndConditions;
