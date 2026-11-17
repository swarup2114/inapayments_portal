


"use client";

import React, { useState, useCallback, useRef } from "react";
import { Box, Typography, Fade } from "@mui/material";
import { motion } from "framer-motion";
import Image from "next/image";

import { ImageSliderProps, SlideProps } from "../../../types/components";

import { businessCardsinfo } from "../../JsonData/businessCards";


import nextIcon from "../../Assests/Icons/1.svg";
import previousIcon from "../../Assests/Icons/2.svg";

import banner1 from "../../Assests/banner1.jpg";
import banner2 from "../../Assests/Effcency.png";
import banner3 from "../../Assests/banner3.jpg";
import banner4 from "../../Assests/AI-Powered_Payments_Workspace.png";

import {
  bodyTextRegularStyles,
  contactTitleStyles,
  copyRightTextStyles,
  footerTitleStyles,
} from "../../Styles/textStyle";

import CustomButton from "../../components/SendMessageButton";

// ✅ Default Slides
const defaultSlides: SlideProps[] = [
  {
    title: "Engineering Adoption",
    subtitle: "AI adoption across engineering and delivery functions",
    image: banner3,
  },
  {
    title: "Upskilled Teams",
    subtitle: "Teams upskilled in applied AI for solution and platform development",
    image: banner4,
  },
  {
    title: "Smart Integration",
    subtitle: "Solutions designed with AI-ready integration capabilities",
    image: banner1,
  },
  {
    title: "Efficiency",
    subtitle:
      "Services enhanced through AI-assisted workflows for faster and cost-efficient delivery",
    image: banner2,
  },
];

const ImageSlider: React.FC<ImageSliderProps> = ({
  slides = defaultSlides,
  autoPlay = false,
  interval = 5000,
}) => {
  const [active, setActive] = useState(0);
  const [fadeIn, setFadeIn] = useState(true);

  // Persist a single timeoutId across renders instead of re-creating
  // the debounced closure (and its timer) on every render.
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const debounce = useCallback((func: (...args: any[]) => void, delay: number) => {
    return (...args: any[]) => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        func(...args);
      }, delay);
    };
  }, []);

  const handleNext = useCallback(
    debounce(() => {
      setFadeIn(false);
      setTimeout(() => {
        setActive((prev) => (prev + 1) % slides.length);
        setFadeIn(true);
      }, 400);
    }, 500),
    [slides.length]
  );

  const handlePrev = useCallback(
    debounce(() => {
      setFadeIn(false);
      setTimeout(() => {
        setActive((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
        setFadeIn(true);
      }, 400);
    }, 500),
    [slides.length]
  );

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      handleNext();
    } else if (event.key === "ArrowLeft") {
      handlePrev();
    }
  };

  // ✅ Helper for SVG icons
  const getImgSrc = (img: any): string => (typeof img === "string" ? img : img?.src || "");

  return (
    <>
      {/* SLIDER */}
      <Box
        role="region"
        aria-live="polite"
        aria-atomic="true"
        onKeyDown={handleKeyDown}
        tabIndex={0}
        sx={{
          background: "radial-gradient(84.11% 84.11% at 50% 0%, #E6F5FF 0%, #F5F5F5 100%)",
        }}
      >
        <Box sx={{ px: { xs: 2, md: 10, xl: 20 }, py: { xs: 3, md: 8 } }}>
          {/* HEADER */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography sx={contactTitleStyles}>AI-Enabled Payment Innovation</Typography>

            {/* NAV BUTTONS */}
            <Box sx={{ display: "flex", gap: 2 }}>
              <Box
                component="img"
                src={getImgSrc(previousIcon)}
                onClick={handlePrev}
                aria-label="Previous slide"
                width={45}
                height={45}
                sizes="45px"
                sx={{ width: 45, height: 45, cursor: "pointer" }}
              />
              <Box
                component="img"
                src={getImgSrc(nextIcon)}
                onClick={handleNext}
                aria-label="Next slide"
                width={45}
                height={45}
                sizes="45px"
                sx={{ width: 45, height: 45, cursor: "pointer" }}
              />
            </Box>
          </Box>

          {/* SLIDE */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                background: "#fff",
                borderRadius: 3,
                mt: 4,
                overflow: "hidden",
              }}
            >
              {/* TEXT */}
              <Fade in={fadeIn}>
                <Box
                  sx={{
                    flex: 1,
                    p: 5,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <Typography sx={contactTitleStyles}>{slides[active].title}</Typography>

                    <Typography
                      variant="body1"
                      sx={{
                        mt: 1,
                        fontWeight: 400,
                        fontSize: "16px",
                        leadingTrim: "NONE",
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        color: "rgba(98, 98, 98, 1)",
                      }}
                    >
                      {slides[active].subtitle}
                    </Typography>
                  </Box>

                  <Box sx={{ mt: { xs: 3, md: 0 } }}>
                    <CustomButton value="Book Demo" />
                  </Box>
                </Box>
              </Fade>

              {/* IMAGE */}
              <Box
                sx={{
                  flex: 2,
                  position: "relative",
                  height: { xs: "auto", md: 400 },
                  "& img": {
                    width: "100%",
                    height: { xs: "auto", md: "100%" },
                    objectFit: { xs: "contain", md: "cover" },
                    borderRadius: "10px",
                    display: "block",
                  },
                }}
              >
                <Image
                  src={slides[active].image}
                  alt={slides[active].title}
                  width={1200}
                  height={675}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 80vw, 60vw"
                  loading={active === 0 ? "eager" : "lazy"}
                  priority={active === 0}
                  quality={65}
                />
              </Box>
            </Box>
          </motion.div>
        </Box>
      </Box>

      {/* BUSINESS SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <Box sx={{ px: { xs: 2, md: 10, xl: 20 }, py: 10 }}>
          <Typography sx={contactTitleStyles} textAlign="center">
            Business Models Built for Flexibility and Scale
          </Typography>
          <Typography
            sx={{
              pt: 2,
              fontFamily: "Manrope",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "normal",
              letterSpacing: "0%",
              color: "rgba(35, 34, 34, 1)",
              textAlign: "center",
              px: 2,
            }}
          >
            We offer deployment models engineered for efficient adoption, secure operations and
            long-term scalability.
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 4,
              mt: 5,
              flexDirection: { xs: "column", md: "row" },
            }}
          >
            {businessCardsinfo.map((item) => (
              <Box
                key={item.title}
                sx={{
                  flex: 1,
                  p: 4,
                  borderRadius: 4,
                  background: "#FAFAFA",
                }}
              >
                <item.Icon sx={{ fontSize: 30, color: "#0094F8" }} />

                <Typography sx={{ ...footerTitleStyles, mt: 2 }}>{item.title}</Typography>

                <Typography sx={{ ...copyRightTextStyles, mt: 1 }}>{item.subtitle}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </motion.div>
    </>
  );
};

export default ImageSlider;