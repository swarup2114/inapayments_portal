"use client";
import { Box, Typography } from "@mui/material";
import React, { useEffect, useState, useRef } from "react";
import { bodyTextRegularStyles, homeTitleStyles } from "../../Styles/textStyle";
import CustomButton from "../../Components/SendMessageButton";
import { motion } from "framer-motion";
import { PartnerCountsProps } from "../../types/components";

// ✅ Props with validation
const PartnerCounts: React.FC<PartnerCountsProps> = ({ counts: propCounts, className = "" }) => {
  const defaultCounts = [
    { label: "OEMs Partnered", value: 5 },
    { label: "Countries", value: 20 },
    { label: "PSPs Partnered", value: 10 },
  ];
  const counts = propCounts || defaultCounts;

  const [animatedCounts, setAnimatedCounts] = useState(counts.map(() => 0));
  const containerRef = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    let animationFrameIds = [];
    const duration = 2000;
    const startTime = performance.now();

    const animate = (time: DOMHighResTimeStamp) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easedProgress = progress * (2 - progress);

      setAnimatedCounts(counts.map((item) => Math.floor(item.value * easedProgress)));

      if (progress < 1) {
        animationFrameIds.push(requestAnimationFrame(animate));
      } else {
        setAnimatedCounts(counts.map((item) => item.value));
      }
    };

    animationFrameIds.push(requestAnimationFrame(animate));

    return () => animationFrameIds.forEach((id) => cancelAnimationFrame(id));
  }, [started]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 2, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <Box
        ref={containerRef}
        className={className}
        sx={{
          borderRadius: 3,
          mx: { xs: 2, md: 10, xl: 20 },
          mt: { xs: 4, md: 8 },
          backgroundImage: `
          linear-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 0, 0, 0.05) 1px, transparent 1px),
          linear-gradient(rgba(194, 230, 255, 1), rgba(255, 218, 198, 1))
        `,
          backgroundSize: "60px 60px, 60px 60px, 100% 100%",
          pt: { xs: 4, md: 8 },
          pb: { xs: 4, md: 10 },
          px: { xs: 2, md: 10 },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Box
          sx={{ mb: { xs: 3, md: 4 }, textAlign: "center", maxWidth: { xs: "90%", md: "600px" } }}
        >
          <Typography
            sx={{
              ...homeTitleStyles,
              fontSize: { xs: "28px", sm: "32px", md: "36px" },
            }}
          >
            Partner With Us
          </Typography>
          <Typography
            sx={{
              ...bodyTextRegularStyles,
              pt: 1.5,
              fontSize: { xs: "16px", sm: "18px", md: "20px" },
              lineHeight: "normal",
            }}
          >
            Customer Trust Built on Global Reach and Consistent Reliability
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-around",
            alignItems: "center",
            width: "100%",
            gap: { xs: 3, md: 10 },
          }}
        >
          {counts.map((item, idx) => (
            <Box key={idx} sx={{ textAlign: "center" }}>
              <Typography
                sx={{
                  color: "var(--Whites-Black, #232222)",
                  textAlign: "center",
                  fontFamily: "Manrope",
                  fontSize: "50px",
                  fontStyle: "normal",
                  fontWeight: 700,
                  lineHeight: "normal",
                }}
              >
                {animatedCounts[idx]}+
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Manrope, sans-serif",
                  fontWeight: 500,
                  fontStyle: "normal",
                  fontSize: { xs: 20, md: "24px" },
                  lineHeight: "normal",
                  letterSpacing: "0%",
                  textAlign: "center",
                  verticalAlign: "middle",
                  color: "rgba(35, 34, 34, 1)",
                  mt: 1,
                }}
              >
                {item.label}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box sx={{ pt: { xs: 5, md: 8 } }}>
          <CustomButton value="Book Demo" trans={180} />
        </Box>
      </Box>
    </motion.div>
  );
};

export default PartnerCounts;
