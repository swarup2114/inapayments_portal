"use client";

import React from "react";
import { Button, Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles"; // ✅ FIX
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { motion } from "framer-motion";

// ✅ FIX: proper styled usage
const StyledButton = styled(Button)(({ theme }) => ({
  fontFamily: "Manrope, sans-serif",
  fontSize: "14px", // ✅ base value

  lineHeight: "normal",
  textTransform: "none",
  overflow: "hidden",
  color: "rgba(0, 148, 248, 1)",
  display: "inline-flex",
  gap: "8px",
  zIndex: 1,
  transition: "all 0.5s ease",
  backgroundColor: "transparent",

  // ✅ responsive fix
  [theme.breakpoints.up("sm")]: {
    fontSize: "18px",
    gap: "10px",
  },
  [theme.breakpoints.up("md")]: {
    fontSize: "20px",
    gap: "12px",
  },
}));

// ✅ FIX: wrap with motion
const MotionWrapper = motion.div;

const OutlinedButton = ({ text = "Learn More" }) => {
  return (
    <MotionWrapper
      initial="rest"
      animate="rest"
      whileHover="hover"
    >
      <StyledButton>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            position: "relative",
          }}
        >
          {/* LEFT ICON */}
          <Box
            component={motion.div}
            variants={{
              rest: { x: 0, opacity: 1 },
              hover: { x: -10, opacity: 0 },
            }}
            transition={{ type: "spring", stiffness: 200, damping: 30 }}
            sx={{ mr: 1, display: "flex", alignItems: "center" }}
          >
            <ArrowOutwardIcon
              sx={{
                width: 30,
                height: 30,
                color: "rgba(0, 148, 248, 1)",
              }}
            />
          </Box>

          {/* TEXT */}
          <Box
            component={motion.div}
            variants={{
              rest: { x: 0 },
              hover: { x: -35 },
            }}
            transition={{ type: "spring", stiffness: 200, damping: 30 }}
          >
            <Typography
              sx={{
                color: "rgba(0, 148, 248, 1)",
                fontFamily: "Manrope",
                fontSize: "20px",
                fontWeight: 700,
                whiteSpace: "nowrap",
              }}
            >
              {text}
            </Typography>
          </Box>

          {/* RIGHT ICON */}
          <Box
            component={motion.div}
            variants={{
              rest: { x: 20, opacity: 0 },
              hover: { x: -25, opacity: 1 },
            }}
            transition={{ type: "spring", stiffness: 100, damping: 25 }}
            sx={{
              position: "absolute",
              right: -20,
              display: "flex",
              alignItems: "center",
            }}
          >
            <ArrowOutwardIcon
              sx={{
                width: 30,
                height: 30,
                color: "rgba(0, 148, 248, 1)",
              }}
            />
          </Box>
        </Box>
      </StyledButton>
    </MotionWrapper>
  );
};

export default OutlinedButton;