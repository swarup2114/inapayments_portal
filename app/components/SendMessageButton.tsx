"use client";

import React from "react";
import { Button, Box, Typography, styled } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

// ✅ Styled MUI Button
const StyledButton = styled(Button)(({ theme }) => ({
  fontFamily: "Manrope, sans-serif",
  textTransform: "none",
  overflow: "hidden",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#FFF",
  background: "linear-gradient(90deg, #0094F8 0%, #005A97 100%)",
  transition: "background 0.35s ease",
  position: "relative",

  width: "133.39px",
  height: "46px",
  padding: "9.12px 12.16px",
  gap: "1.52px",
  borderRadius: "760.05px",

  "&:hover": {
    background: "linear-gradient(90deg, #0094F8 0%, #0094F8 100%)",
  },

  [theme.breakpoints.up("lg")]: {
    width: "175.3px",
    height: "54px",
    padding: "12px 16px",
    gap: "2px",
    borderRadius: "1000px",
  },
}));

// ✅ Create Motion version
const MotionStyledButton = motion.create(StyledButton);

// ✅ Props typing
type Props = {
  value?: string;
  to?: string;
  trans?: number;
};

const InaPaymentsSwapButton = ({ value = "Book Demo", to = "/contact-us", trans = 0 }: Props) => {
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
          position: "relative",
          width: "100%",
        }}
      >
        {/* LEFT ICON */}
        <Box
          component={motion.div}
          variants={{
            rest: { x: 0, opacity: 1 },
            hover: { x: -trans || -14, opacity: 0 },
          }}
          transition={{ type: "spring", stiffness: 220, damping: 26 }}
          sx={{ display: "flex", alignItems: "center" }}
        >
          <ArrowOutwardIcon sx={{ width: { xs: 18, lg: 24 } }} />
        </Box>

        {/* TEXT */}
        <Box
          component={motion.div}
          variants={{
            rest: { x: 0 },
            hover: { x: -(trans * 0.12) || -22 },
          }}
          transition={{ type: "spring", stiffness: 220, damping: 26 }}
        >
          <Typography
            sx={{
              fontFamily: "Manrope",
              fontWeight: 700,
              fontSize: { xs: 16, lg: 20 },
              color: "#FFF",
              whiteSpace: "nowrap",
            }}
          >
            {value}
          </Typography>
        </Box>

        {/* RIGHT ICON */}
        <Box
          component={motion.div}
          variants={{
            rest: { x: 22, opacity: 0 },
            hover: { x: -4, opacity: 1 },
          }}
          transition={{ type: "spring", stiffness: 160, damping: 24 }}
          sx={{
            position: "absolute",
            right: 0,
            display: "flex",
            alignItems: "center",
          }}
        >
          <ArrowOutwardIcon sx={{ width: { xs: 18, lg: 24 } }} />
        </Box>
      </Box>
    </MotionStyledButton>
  );
};

export default InaPaymentsSwapButton;
