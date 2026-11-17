"use client";

import React from "react";
import { Button, Box, Typography, styled } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

// ✅ Styled Button
const StyledButton = styled(Button)(({ theme }) => ({
  fontFamily: "Manrope, sans-serif",
  textTransform: "none",
  overflow: "hidden",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",

  transition: "all 0.35s ease",
  border: "1px solid #404040",
  backgroundColor: "#FFF",
  color: "#404040",

  width: "auto",
  minWidth: "160px",
  height: "46px",
  padding: "8px 20px",
  borderRadius: "1000px",

  "&:hover": {
    border: "1px solid #0094F8",
    color: "#0094F8",
    backgroundColor: "#FFF",
  },

  [theme.breakpoints.up("md")]: {
    minWidth: "210px",
    height: "54px",
    padding: "12px 24px",
  },
}));

// ✅ Motion wrapper (IMPORTANT)
const MotionStyledButton = motion.create(StyledButton);

// ✅ Props typing
type Props = {
  text?: string;
  to?: string;
  trans?: number;
};

const OutlinedButton = ({ text = "Send Message", to = "/solutions", trans = 0 }: Props) => {
  const router = useRouter();

  return (
    <MotionStyledButton
      initial="rest"
      whileHover="hover"
      animate="rest"
      onClick={() => router.push(to)}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          width: "100%",
          gap: 1,
        }}
      >
        {/* LEFT ICON */}
        <Box
          component={motion.div}
          variants={{
            rest: { x: 0, opacity: 1 },
            hover: { x: trans !== 0 ? -trans : -15, opacity: 0 },
          }}
          transition={{ type: "spring", stiffness: 220, damping: 28 }}
          sx={{ display: "flex", alignItems: "center" }}
        >
          <ArrowOutwardIcon
            sx={{
              fontSize: { xs: "20px", md: "24px" },
              color: "inherit",
            }}
          />
        </Box>

        {/* TEXT */}
        <Box
          component={motion.div}
          variants={{
            rest: { x: 0 },
            hover: { x: trans !== 0 ? -(trans * 0.08) : -10 },
          }}
          transition={{ type: "spring", stiffness: 220, damping: 28 }}
        >
          <Typography
            sx={{
              fontFamily: "Manrope",
              fontWeight: 700,
              fontSize: { xs: "14px", md: "18px" },
              whiteSpace: "nowrap",
              color: "inherit",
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
            hover: { x: 5, opacity: 1 },
          }}
          transition={{ type: "spring", stiffness: 160, damping: 25 }}
          sx={{
            position: "absolute",
            right: -5,
            display: "flex",
            alignItems: "center",
          }}
        >
          <ArrowOutwardIcon
            sx={{
              fontSize: { xs: "20px", md: "24px" },
              color: "inherit",
            }}
          />
        </Box>
      </Box>
    </MotionStyledButton>
  );
};

export default OutlinedButton;
