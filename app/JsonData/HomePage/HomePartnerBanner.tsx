

"use client";

import { Box, Typography } from "@mui/material";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

import integration from "../../Assests/integration support.png";
import certification from "../../Assests/Certification ready.png";
import deployment from "../../Assests/Deployment support.png";
import information from "../../Assests/tc4.jpg";

const imagesData = [
  { src: information, label: "App Development" },
  { src: integration, label: "Integration Support" },
  { src: certification, label: "Certification Readiness" },
  { src: deployment, label: "Deployment Assistance" },
];

interface HomePartnerBannerProps {
  buttonsData?: (string | { label: string;[key: string]: string | number | boolean })[];
}

export default function ImageWithProgressSection({ buttonsData }: HomePartnerBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedIndices, setFailedIndices] = useState<Set<number>>(new Set());
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const SLIDE_DURATION = 3000;

  const activeImage = imagesData[activeIndex];
  const activeImageFailed = failedIndices.has(activeIndex);

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, []);

  const startAutoSlide = () => {
    stopAutoSlide();
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev === imagesData.length - 1 ? 0 : prev + 1));
    }, SLIDE_DURATION);
  };

  const stopAutoSlide = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const handleButtonClick = (index: number) => {
    const safeIndex = index % imagesData.length;
    setActiveIndex(safeIndex);
    startAutoSlide();
  };

  const handleImageError = (index: number) => {
    console.error("Image load error:", imagesData[index].label);
    setFailedIndices((prev) => new Set(prev).add(index));
  };

  return (
    <Box
      sx={{
        mt: { xs: 2, md: 10 },
        px: { xs: 2, sm: 4, md: 8, lg: 10, xl: 20 },
        py: { xs: 4, md: 8 },
        background:
          "linear-gradient(180deg, rgba(194, 230, 255, 0.56) 0%, rgba(255, 218, 198, 0.56) 100%)",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: "center",
          gap: { xs: 3, md: 6 },
        }}
      >
        {/* LEFT IMAGE SECTION */}
        <Box
          sx={{
            flexBasis: { md: "48%" },
            width: "100%",
            position: "relative",
            height: { xs: 220, sm: 300, md: 380, lg: 438 },
            borderRadius: "16px",
            overflow: "hidden",
            backgroundColor: "#969494",
          }}
        >
          {/* All images mount ONCE and stay mounted — only opacity toggles.
              This avoids the remount-per-slide problem that caused the blank screen. */}
          {imagesData.map((img, index) => {
            const isActive = index === activeIndex;
            const failed = failedIndices.has(index);

            if (failed) {
              return isActive ? (
                <Box
                  key={index}
                  sx={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontFamily: "Manrope",
                    fontSize: 14,
                    textAlign: "center",
                    px: 2,
                  }}
                >
                  Image unavailable: {img.label}
                </Box>
              ) : null;
            }

            return (
              <motion.div
                key={index}
                initial={false}
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  zIndex: isActive ? 1 : 0,
                }}
              >
                <Image
                  src={img.src}
                  alt={img.label}
                  fill
                  sizes="(max-width: 900px) 100vw, 48vw"
                  style={{ objectFit: "cover" }}
                  priority
                  onError={() => handleImageError(index)}
                />
              </motion.div>
            );
          })}

          {/* TEXT + PROGRESS */}
          <Box
            sx={{
              position: "absolute",
              bottom: 30,
              left: "5%",
              width: "90%",
              zIndex: 10,
            }}
          >
            <Typography
              component={motion.p}
              key={activeIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              sx={{
                fontFamily: "Manrope",
                fontWeight: 700,
                fontSize: "20px",
                color: "#fff",
                mb: 3,
              }}
            >
              {activeImage.label}
            </Typography>

            {/* PROGRESS BAR */}
            <Box sx={{ display: "flex", gap: 1 }}>
              {imagesData.map((_, index) => (
                <Box
                  key={index}
                  sx={{
                    height: "6px",
                    flex: 1,
                    backgroundColor: "rgba(255,255,255,0.3)",
                    borderRadius: "10px",
                    overflow: "hidden",
                  }}
                >
                  {index === activeIndex && (
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{
                        duration: SLIDE_DURATION / 1000,
                        ease: "linear",
                      }}
                      style={{
                        height: "100%",
                        background: "#fff",
                      }}
                    />
                  )}

                  {index < activeIndex && (
                    <Box sx={{ width: "100%", height: "100%", bgcolor: "#fff" }} />
                  )}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        {/* RIGHT CONTENT */}
        <Box sx={{ flexBasis: { md: "48%" }, width: "100%" }}>
          <Typography
            sx={{
              fontFamily: "Manrope",
              fontSize: { xs: 24, md: 28, lg: 40 },
              fontWeight: 700,
              color: "rgba(35,34,34,1)",
            }}
          >
            Technology Partnerships that Power the Payment Core
          </Typography>

          <Typography
            sx={{
              fontFamily: "Manrope",
              fontSize: { xs: 16, md: 18, lg: 20 },
              color: "rgba(98,98,98,1)",
              pt: 1.5,
            }}
          >
            We provide complete technology partnerships encompassing application development,
            integration support, certification readiness, and deployment assistance.
          </Typography>

          {/* BUTTONS */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 2,
              pt: 4,
            }}
          >
            {buttonsData?.map((val, index) => {
              const safeIndex = index % imagesData.length;
              const isActive = activeIndex === safeIndex;

              return (
                <Typography
                  key={index}
                  onClick={() => handleButtonClick(index)}
                  sx={{
                    cursor: "pointer",
                    padding: "10px 16px",
                    borderRadius: "100px",
                    fontFamily: "Manrope",
                    fontSize: 14,
                    border: "1px solid #0094F8",
                    background: isActive ? "#0094F8" : "#fff",
                    color: isActive ? "#fff" : "#007ED4",
                    transition: "all 0.3s",
                  }}
                >
                  {typeof val === "string" ? val : val.label}
                </Typography>
              );
            })}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}