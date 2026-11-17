"use client";

import { Box, Typography } from "@mui/material";
import { homeSubtitleText, homeTitleStyles } from "../../Styles/homeTextStyles";


// import HomePartnership from "./HomePartnership";
import CustomButton from "../../components/SendMessageButton";
import OutlinedButton from "../../components/CommonComponents/OutlinedButton";
import { motion } from "framer-motion";
import SuperSmallCircle from "../../components/HomeImageBanner";
import dynamic from "next/dynamic";

const HomePartnership = dynamic(() => import("./HomePartnership"), {
  ssr: true,
});
const HomeSolutions = dynamic(() => import("./HomeSolutions"), {
  ssr: true,
  loading: () => <Box sx={{ height: 400 }} />
});
const HomeBanner = () => {
  return (
    <>
      <Box
        sx={{
          position: "relative",
          display: "flex",
          height: { xs: "auto", md: 550, xl: 550 },
          flexDirection: { xs: "column", md: "row" },
          px: { xs: 2, md: 8, xl: 20 },
          pt: { xs: 10, sm: 15, md: 20, lg: 20, xl: 25 },
          pb: 10,
          gap: { xs: 4, md: 2 },
          background: "linear-gradient(180deg, #c2e6ff, #ffdac6)",
          overflow: "hidden",

          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.25) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.25) 1px, transparent 1px)
            `,
            backgroundSize: "90px 90px",
            zIndex: 0,
            pointerEvents: "none",
          },

          "&::after": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "300px",
            backgroundImage:
              "url(https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-12-30/o0vDqcVYP8.png)",
            backgroundSize: "cover",
            zIndex: 1,
            pointerEvents: "none",
          },
        }}
      >
        {/* Bottom Left Decoration */}
        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: 322,
            height: 89,
            zIndex: 2,
            backgroundImage:
              "url(https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-12-30/MLfANQ8VAO.png)",
            display: { xs: "none", md: "block" },
            pointerEvents: "none",
          }}
        />

        {/* Bottom Right Decoration */}
        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: 322,
            height: 89,
            zIndex: 2,
            backgroundImage:
              "url(https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-12-30/GjEwHAmkH3.png)",
            display: { xs: "none", md: "block" },
            pointerEvents: "none",
          }}
        />

        <Box
          sx={{
            width: "100%",
            mx: "auto",
            position: "relative",
            zIndex: 10,
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            gap: { xs: 4, sm: 10, md: 2 },
          }}
        >
          {/* LEFT CONTENT */}
          <Box
            sx={{
              width: { xs: "100%", md: "55%", lg: "65%" },
              textAlign: { xs: "center", md: "left" },
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 200 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2.5, ease: "easeOut" }}
            >
              <Typography sx={homeTitleStyles}>
                Empowering Payments. Everywhere. Every Way.
              </Typography>

              <Typography
                sx={{
                  ...homeSubtitleText,
                  mt: 2,
                  width: { xs: "100%", md: "100%" },
                }}
              >
                <span style={{ fontWeight: "bold", fontSize: 20 }}>ina Payments </span>
                delivers advanced POS, SoftPOS, Payment Gateway, UPI, Wallet, BNPL, MMS, TMS, and
                NEXO solutions, backed by 100+ years of combined leadership expertise.
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: { xs: "center", md: "flex-start" },
                  gap: 2,
                  pt: 5,
                }}
              >
                <CustomButton value="Book Demo" />
                <OutlinedButton text="Explore Our Solutions" />
              </Box>
            </motion.div>
          </Box>

          {/* RIGHT IMAGE */}
          <Box
            sx={{
              width: { xs: "100%", md: "45%", lg: "50%" },
              display: "flex",
              justifyContent: "center",
            }}
          >
            <SuperSmallCircle />
          </Box>
        </Box>
      </Box>

      {/* OTHER SECTIONS */}
      <HomeSolutions />
      <HomePartnership />
    </>
  );
};

export default HomeBanner;
