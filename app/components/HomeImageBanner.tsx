"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { Box, Paper, Typography, keyframes, useMediaQuery, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import experience from "../Assests/expereince.jpg"
import banner from "../Assests/banner.jpg"
const containerDrop = keyframes`
  from { opacity: 0; transform: translateY(-200px); }
  to { opacity: 1; transform: translateY(0); }
`;

// --- SVG Icons Data ---
const ICONS = {
  POS: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        fill="currentColor"
        d="M17 9H7V4H17V9ZM19 13C15.69 13 13 15.69 13 19H4V12C4 11.4696 4.21071 10.9609 4.58579 10.5858C4.96086 10.2107 5.46957 10 6 10H18C18.5304 10 19.0391 10.2107 19.4142 10.5858C19.7893 10.9609 20 11.4696 20 12V13.09C19.67 13.04 19.34 13 19 13ZM10 12H6V14H10V12Z"
      />
      <path
        fill="currentColor"
        d="M21.34 15.84L17.75 19.43L16.16 17.84L15 19L17.75 22L22.5 17.25L21.34 15.84Z"
      />
    </svg>
  ),
  SoftPOS: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="2" fill="white" />
      <path
        d="M12 12V6.5H18V18.5H5.5V6.5H10"
        stroke="#2CA8FC"
        strokeLinecap="round"
        strokeWidth="1.2"
      />
    </svg>
  ),
  UPI: (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
      <path
        fill="currentColor"
        d="M0 0V6H1.5V7.5H3V6H6V0H0ZM6 6V7.5H7.5V9H4.5V10.5H0V16.5H6V10.5H10.5V9H9V7.5H12V6H13.5V7.5H15V6H16.5V0H10.5V6H6ZM15 7.5V9H16.5V7.5H15ZM15 9H13.5V10.5H15V9ZM15 10.5V12H16.5V10.5H15ZM15 12H13.5V10.5H12V12H8.25V16.5H9.75V13.5H12.75V15H14.25V13.5H15V12ZM12.75 15H11.25V16.5H12.75V15ZM13.5 9V7.5H12V9H13.5ZM4.5 9V7.5H3V9H4.5ZM1.5 7.5H0V9H1.5V7.5ZM7.5 0V3H6.75V4.5H7.5V5.25H9V3H9.75V1.5H9V0H7.5ZM1.5 1.5H4.5V4.5H1.5V1.5ZM12 1.5H15V4.5H12V1.5ZM1.5 12H4.5V15H1.5V12ZM15 15V16.5H16.5V15H15Z"
      />
      <path
        className="inner-path"
        fill="currentColor"
        d="M2.25 2.25V3.75H3.75V2.25H2.25ZM12.75 2.25V3.75H14.25V2.25H12.75ZM2.25 12.75V14.25H3.75V12.75H2.25Z"
      />
    </svg>
  ),
  TMS: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        fill="currentColor"
        d="M5.5 7C5.10218 7 4.72064 6.84196 4.43934 6.56066C4.15804 6.27936 4 5.89782 4 5.5C4 5.10218 4.15804 4.72064 4.43934 4.43934C4.72064 4.15804 5.10218 4 5.5 4C5.89782 4 6.27936 4.15804 6.56066 4.43934C6.84196 4.72064 7 5.10218 7 5.5C7 5.89782 6.84196 6.27936 6.56066 6.56066C6.27936 6.84196 5.89782 7 5.5 7ZM21.41 11.58L12.41 2.58C12.05 2.22 11.55 2 11 2H4C2.89 2 2 2.89 2 4V11C2 11.55 2.22 12.05 2.59 12.41L11.58 21.41C11.95 21.77 12.45 22 13 22C13.55 22 14.05 21.77 14.41 21.41L21.41 14.41C21.78 14.05 22 13.55 22 13C22 12.44 21.77 11.94 21.41 11.58Z"
      />
      <path
        className="inner-path"
        fillRule="evenodd"
        clipRule="evenodd"
        fill="currentColor"
        d="M11.5472 11.5479C11.5726 11.0209 11.7955 10.5188 12.1714 10.1416C12.5784 9.73456 13.1312 9.51001 13.7045 9.51451C14.2766 9.52063 14.8196 9.74836 15.2194 10.1499C15.6209 10.5497 15.8487 11.0927 15.8548 11.6648C15.8577 12.0432 15.8656 12.426 15.8731 12.8104C15.8886 13.5918 15.9044 14.3817 15.8816 15.163L15.8818 15.1646C15.8747 15.3571 15.7918 15.5405 15.6514 15.675C15.5109 15.8095 15.3242 15.8842 15.1318 15.8828L11.6639 15.8557C10.4823 15.8461 9.52317 14.887 9.51384 13.7056C9.50654 13.1566 9.71578 12.6223 10.0963 12.2185C10.4768 11.8147 10.9981 11.5738 11.5472 11.5479Z"
      />
    </svg>
  ),
  Gateway: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        fill="currentColor"
        d="M12.7482 0.196875C12.2888 -0.065625 11.7216 -0.065625 11.2576 0.196875L0.757555 6.19687C0.16693 6.53437 -0.123695 7.22812 0.0497425 7.88437C0.22318 8.54062 0.82318 9 1.50287 9H3.00287V18.75L0.602867 20.55C0.22318 20.8312 0.00286748 21.2766 0.00286748 21.75C0.00286748 22.5797 0.67318 23.25 1.50287 23.25H22.5029C23.3326 23.25 24.0029 22.5797 24.0029 21.75C24.0029 21.2766 23.7826 20.8312 23.4029 20.55L21.0029 18.75V9H22.5029C23.1826 9 23.7779 8.54062 23.9513 7.88437C24.1247 7.22812 23.8341 6.53437 23.2435 6.19687L12.7435 0.196875H12.7482ZM18.7529 9V18.75H15.7529V9H18.7529ZM13.5029 9V18.75H10.5029V9H13.5029ZM8.25287 9V18.75H5.25287V9H8.25287ZM12.0029 3.75C12.4007 3.75 12.7822 3.90804 13.0635 4.18934C13.3448 4.47064 13.5029 4.85218 13.5029 5.25C13.5029 5.64782 13.3448 6.02936 13.0635 6.31066C12.7822 6.59196 12.4007 6.75 12.0029 6.75C11.605 6.75 11.2235 6.59196 10.9422 6.31066C10.6609 6.02936 10.5029 5.64782 10.5029 5.25C10.5029 4.85218 10.6609 4.47064 10.9422 4.18934C11.2235 3.90804 11.605 3.75 12.0029 3.75Z"
      />
    </svg>
  ),
  Wallets: (
    <svg width="19" height="16" viewBox="0 0 19 16" fill="none">
      <path
        fill="currentColor"
        d="M16 0C16.5304 0 17.0391 0.210714 17.4142 0.585786C17.7893 0.960859 18 1.46957 18 2V3H12C10.6739 3 9.40215 3.52678 8.46447 4.46447C7.52678 5.40215 7 6.67392 7 8C7 9.32608 7.52678 10.5979 8.46447 11.5355C9.40215 12.4732 10.6739 13 12 13H18V14C18 14.5304 17.7893 15.0391 17.4142 15.4142C17.0391 15.7893 16.5304 16 16 16H2C1.46957 16 0.960859 15.7893 0.585786 15.4142C0.210714 15.0391 0 14.5304 0 14V2C0 1.46957 0.210714 0.960859 0.585786 0.585786C0.960859 0.210714 1.46957 0 2 0H16ZM17 5C17.5304 5 18.0391 5.21071 18.4142 5.58579C18.7893 5.96086 19 6.46957 19 7V9C19 9.53043 18.7893 10.0391 18.4142 10.4142C18.0391 10.7893 17.5304 11 17 11H12C11.2044 11 10.4413 10.6839 9.87868 10.1213C9.31607 9.55871 9 8.79565 9 8C9 7.20435 9.31607 6.44129 9.87868 5.87868C10.4413 5.31607 11.2044 5 12 5H17ZM12 7C11.7348 7 11.4804 7.10536 11.2929 7.29289C11.1054 7.48043 11 7.73478 11 8C11 8.26522 11.1054 8.51957 11.2929 8.70711C11.4804 8.89464 11.7348 9 12 9C12.2652 9 12.5196 8.89464 12.7071 8.70711C12.8946 8.51957 13 8.26522 13 8C13 7.73478 12.8946 7.48043 12.7071 7.29289C12.5196 7.10536 12.2652 7 12 7Z"
      />
    </svg>
  ),
};

// --- Helper Components ---
type AnimatedIconProps = {
  icon: React.ReactNode;
  isActive: boolean;
  isMobile: boolean;
  id: number;
};
const AnimatedIcon = ({ icon, isActive, isMobile, id }: AnimatedIconProps) => {
  const isSoftPOS = id === 2;
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: !isSoftPOS
          ? isActive
            ? "#ffffff"
            : "rgba(0, 0, 0, 0.9)"
          : undefined,
        filter: isSoftPOS
          ? isActive
            ? "grayscale(0%) brightness(100%)"
            : "grayscale(100%) brightness(0%)"
          : "none",
        transition: "all 0.4s ease",
        transitionDelay: isActive ? "0.3s" : "0s",
        "& svg": { width: isMobile ? 22 : 28, height: isMobile ? 22 : 28 },
        "& path, & rect": {
          fill: isSoftPOS ? undefined : "currentColor",
          transition: "all 0.4s ease",
          transitionDelay: isActive ? "0.3s" : "0s",
        },
        "& .inner-path": {
          fill: isActive ? "#2CA8FC !important" : "currentColor",
          transition: "all 0.4s ease",
          transitionDelay: isActive ? "0.45s" : "0s",
        },
      }}
    >
      {icon}
    </Box>
  );
};

const FullCircleMenu = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));
  const isMidRange = useMediaQuery("(min-width:900px) and (max-width:1300px)");

  const { W, H, radius, iconSize, badgeLeft, phoneLeft } = useMemo(() => {
    if (isMobile) {
      return { W: 320, H: 350, radius: 145, iconSize: 42, badgeLeft: -10, phoneLeft: 100 };
    }
    if (isMidRange) {
      return { W: 380, H: 400, radius: 170, iconSize: 48, badgeLeft: -100, phoneLeft: 90 };
    }
    if (isTablet) {
      return { W: 380, H: 440, radius: 160, iconSize: 50, badgeLeft: -30, phoneLeft: 100 };
    }
    return { W: 450, H: 440, radius: 205, iconSize: 56, badgeLeft: -70, phoneLeft: 100 };
  }, [isMobile, isTablet, isMidRange]);

  const centerX = W / 2;
  const centerY = H / 2;

  const [activeCount, setActiveCount] = useState(0);
  const [dotProgress, setDotProgress] = useState(0);
  const [showContainer, setShowContainer] = useState(false);

  const steps = [
    { label: null, icon: null },
    { label: "POS Terminal", id: 1, icon: ICONS.POS },
    { label: "SoftPOS", id: 2, icon: ICONS.SoftPOS },
    { label: "UPI Payments", id: 3, icon: ICONS.UPI },
    { label: "TMS", id: 4, icon: ICONS.TMS },
    { label: "Payment Gateway", id: 5, icon: ICONS.Gateway },
    { label: "Wallets", id: 6, icon: ICONS.Wallets },
    { label: null, icon: null },
    { label: null, icon: null },
  ];

  useEffect(() => {
    if (activeCount < steps.length - 1 && showContainer) {
      const delay = activeCount === 0 ? 2500 : 800;
      const timer = setTimeout(() => {
        setTimeout(() => {
          setActiveCount((prev) => prev + 1);
          setDotProgress(0);
        }, 600);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [activeCount, steps.length, showContainer]);

  useEffect(() => {
    if (activeCount >= steps.length - 1 || !showContainer) return;
    let start = 0;
    const duration = activeCount === 0 ? 1200 : 800;
    const interval = setInterval(() => {
      start += 16;
      setDotProgress(Math.min(start / duration, 1));
      if (start >= duration) clearInterval(interval);
    }, 16);
    return () => clearInterval(interval);
  }, [activeCount, showContainer]);

  const getAngle = (index: number) => Math.PI + 1.1 - (index / steps.length) * 2 * Math.PI;
  const getCoordsByAngle = (angle: number) => ({
    x: centerX + radius * Math.cos(angle),
    y: centerY + radius * Math.sin(angle),
  });

  const currentPoint = (() => {
    const startAngle = getAngle(activeCount === 0 ? 0 : activeCount - 1);
    const endAngle = getAngle(activeCount);
    const currentAngle = startAngle + (endAngle - startAngle) * dotProgress;
    return getCoordsByAngle(currentAngle);
  })();

  const drawDynamicPath = () => {
    const startPos = getCoordsByAngle(getAngle(0));
    let path = `M ${startPos.x} ${startPos.y}`;
    if (activeCount === 0) return path;
    for (let i = 1; i < activeCount; i++) {
      const pos = getCoordsByAngle(getAngle(i));
      path += ` A ${radius} ${radius} 0 0 0 ${pos.x} ${pos.y}`;
    }
    path += ` A ${radius} ${radius} 0 0 0 ${currentPoint.x} ${currentPoint.y}`;
    return path;
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        maxWidth: W,
        position: "relative",
        mx: "auto",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 200 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        onAnimationComplete={() => setShowContainer(true)}
      >
        <Box
          sx={{
            position: "relative",
            width: isMobile ? 260 : isMidRange ? 280 : 300,
            height: isMobile ? 260 : isMidRange ? 280 : 300,
            mx: "auto",
          }}
        >
          {/* Experience Badge using Next.js Image */}
          <Box
            sx={{
              width: isMobile ? 170 : 230,
              height: isMobile ? 90 : 130,
              borderRadius: isMobile ? 3 : 5,
              position: "absolute",
              top: isMobile ? 100 : 10,
              left: badgeLeft,
              zIndex: 11,
              overflow: "hidden",
            }}
          >
            <Image
              src={experience}
              alt="experience"
              width={116}
              height={72}
              sizes="(max-width: 768px) 85px, 115px"
              loading="eager"
              priority
              quality={65}
              style={{ objectFit: "cover", width: "100%", height: "100%" }}
            />
          </Box>

          {/* Banner/Phone Image using Next.js Image */}
          <Box
            sx={{
              width: { xs: 200, sm: "300px", md: "100%" },
              height: "100%",
              borderRadius: 8,
              overflow: "hidden",
              zIndex: 10,
              position: "relative",
              left: phoneLeft,
              top: isMobile ? 0 : -50,
            }}
          >
            <Image
              src={banner}
              alt="Banner"
              width={133}
              height={144}
              sizes="(max-width: 768px) 100px, (max-width: 1024px) 150px, 50vw"
              loading="eager"
              priority
              quality={65}
              style={{
                objectFit: "cover",
                objectPosition: "75% center",
                width: "100%",
                height: "100%",
              }}
            />
          </Box>
        </Box>
      </motion.div>

      {showContainer && (
        <Box
          sx={{
            animation: `${containerDrop} 3s ease-out forwards`,
            position: "relative",
            width: W,
            height: H,
            mt: isMobile ? -18 : isMidRange ? -22 : -29,
            zIndex: 5,
            mx: "auto",
          }}
        >
          <svg width={W} height={H}>
            <path
              d={drawDynamicPath()}
              fill="none"
              stroke="#0091ea"
              strokeWidth={1.5}
              strokeLinecap="round"
            />
            {activeCount !== 0 && (
              <circle
                cx={currentPoint.x}
                cy={currentPoint.y}
                r={isMobile ? 5 : 10}
                fill="#0091ea"
              />
            )}
          </svg>

          {steps.map((step, index) => {
            const { x, y } = getCoordsByAngle(getAngle(index));
            if (!step.label && !step.icon) return null;
            const isActive = index < activeCount || (index === activeCount && dotProgress > 0.6);

            return (
              <Box
                key={index}
                sx={{
                  position: "absolute",
                  left: x,
                  top: y,
                  transform: "translate(-50%, -50%)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: isMobile ? 80 : 100,
                }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    width: iconSize,
                    height: iconSize,
                    borderRadius: "50%",
                    position: "relative",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "transparent",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 1)",
                    transform: isActive ? "scale(1)" : "scale(0.85)",
                    transition: "transform 0.4s ease",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      inset: 0,
                      backgroundColor: "rgba(0, 148, 248, 1)",
                      borderRadius: "50%",
                      transition: "clip-path 0.9s cubic-bezier(0.4,0,0.2,1)",
                      clipPath: (() => {
                        if (!isActive) {
                          if (index === 1 || index === 2) return "inset(0 0 100% 0)";
                          if (index === 3 || index === 4) return "inset(0 100%  0 0)";
                          if (index === 5 || index === 6) return "inset( 100% 0 0 0)";
                          return "inset(0 100% 0 0)";
                        }
                        return "inset(0 0 0 0)";
                      })(),
                    },
                  }}
                >
                  <Box sx={{ position: "relative", zIndex: 1 }}>
                    <AnimatedIcon
                      icon={step.icon}
                      isActive={isActive}
                      isMobile={isMobile}
                      id={index}
                    />
                  </Box>
                </Paper>
                <Typography
                  sx={{
                    background: "rgba(255, 255, 255, 0.56)",
                    borderRadius: "15px",
                    padding: "5px 10px",
                    fontSize: isMobile ? "10px" : "12px",
                    fontWeight: 700,
                    mt: 0.5,
                    opacity: isActive ? 1 : 0.6,
                    whiteSpace: "nowrap",
                    transition: "all 0.5s ease",
                    fontFamily: "Manrope, sans-serif",
                  }}
                >
                  {step.label}
                </Typography>
              </Box>
            );
          })}
        </Box>
      )}
    </Box>
  );
};

export default FullCircleMenu;