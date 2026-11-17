"use client";

import { Box, Button, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

import solution1 from "../../Assests/solutionsgifs/1 POS & SoftPOS.gif";
import solution2 from "../../Assests/solutionsgifs/3Payment Gateway.gif";
import solution3 from "../../Assests/solutionsgifs/2UPI Tech Stack.gif";

import solution4 from "../../Assests/solutionsgifs/softpos_gif_V6_413x349 copy.gif";
import solution5 from "../../Assests/solutionsgifs/ava_gif_V2_413x349.gif";
import solution6 from "../../Assests/solutionsgifs/ABA_gif_V2_413x349.gif";

import { bodyTextRegularStyles, homeTitleStyles } from "../../Styles/textStyle";
import OutlinedButton from "../../components/CommonComponents/OutlinedButton";
import TextButton from "../../components/TextButton";

const leftFadeVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { delay: 0.3, duration: 1.2 } },
};

const rightFadeVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { delay: 0.3, duration: 1.2 } },
};

const bottomUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const data = [
 
  {
    image: solution1,
    title: "Universal POS",
    subtitle: "Smart, secure multi-scheme payment acceptance for terminals and mobile devices.",
    redirect: "/solution/pos-solution",
  },
  {
    image: solution3,
    title: "UPI Tech Stack",
    subtitle: "UPI Quick Pay, Tap, and Credit solutions for modern payment experiences.",
    redirect: "/solution/upi-tech-stack-solution",
  },
  {
    image: solution2,
    title: "Payment Gateway",
    subtitle:
      "High-performance routing, authorization, and settlement capabilities for PSPs and banks",
    redirect: "solution/payment-gateway-solution",
  },
  
];
const data2 = [
  {
    image: solution4,
    title: "SoftPOS",
    subtitle: "Tap-to-phone payment acceptance for merchants, no dedicated POS hardware required.",
    redirect: "/solution/softpos-solution",
  },
  {
    image: solution5,
    title: "ina AvA (AI based Cashier)",
    subtitle: "Conversational AI ordering with deterministic pricing for kiosk, drive-thru, and phone channels.",
    redirect: "/solution/conversational-voice-ordering-assistant/",
  },
  {
    image: solution6,
    title: "ina AbA (Agentic eCommerce Solution)",
    subtitle:
      "Agent identity, mandate, and risk orchestration for trusted, agentic eCommerce.",
    redirect: "/solution/agentic-ecommerce",
  },
];

const HomeSolutions = () => {
  const router = useRouter();

  return (
    <Box sx={{ px: { xs: 2, sm: 4, md: 10, xl: 20 } }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "center", md: "center" },
          justifyContent: "space-between",
          gap: { xs: 2, md: 0 },
          pt: { xs: 6, md: 8 },
          flexWrap: "wrap",
         
        }}
      >
        <Box
          component={motion.div}
          variants={leftFadeVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          sx={{
            textAlign: { xs: "center", md: "left" },
          }}
        >
          <Typography
            sx={{
              ...homeTitleStyles,
              fontSize: { xs: 28, sm: 32, md: 36 },
            }}
          >
            Our Solutions
          </Typography>

          <Typography
            sx={{
              ...bodyTextRegularStyles,
              fontSize: { xs: 16, md: 20 },
              mt: 1,
            }}
          >
            Comprehensive infrastructure for the modern financial ecosystem.
          </Typography>
        </Box>

        <Box
          component={motion.div}
          variants={rightFadeVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          sx={{ display: { xs: "none", md: "flex" } }}
        >
          <OutlinedButton text="Explore Our Solutions" trans={220} />
        </Box>
      </Box>

      <Box
        component={motion.div}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          gap: { xs: 3, md: 4 },
          pt: 5,
        }}
      >
        {data.map((val, index) => (
          <Box
            key={index}
            component={motion.div}
            variants={bottomUpVariants}
            whileHover={{ y: -10 }}
            sx={{
              display: "flex",
              flexDirection: "column",
              flex: {
                xs: "1 1 100%",
                sm: "1 1 48%",
                md: "1 1 32%",
                lg: "1 1 30%",
                xl: "1 1 30%",
              },
              maxWidth: {
                md: 380,
                lg: 400,
              },
            }}
          >
            {/* IMAGE: Next.js Image component for optimization */}
            <Box
              sx={{
                width: "100%",
                aspectRatio: "4 / 3",
                position: "relative",
                overflow: "hidden",
                borderRadius: 2,
              }}
            >
              <Image
                src={val.image}
                alt={val.title}
                fill
                style={{ objectFit: "cover" }}
                placeholder="blur"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                blurDataURL="data:image/png;base64,..."
              />
            </Box>

            {/* TEXT */}
            <Typography
              sx={{
                pt: 2,
                fontFamily: "Manrope",
                fontWeight: 700,
                fontSize: { xs: 18, md: 20 },
                color: "#2E2E2E",
              }}
            >
              {val.title}
            </Typography>

            <Typography
              sx={{
                pt: 1,
                fontFamily: "Manrope",
                color: "#626262",
                fontSize: { xs: 15, md: 18 },
                lineHeight: 1.5,
              }}
            >
              {val.subtitle}
            </Typography>

            <Box
              onClick={() => router.push(val.redirect)}
              sx={{ mt: "auto", pt: 2.5, cursor: "pointer" }}
            >
              <TextButton />
            </Box>
          </Box>
        ))}
      </Box>

        <Box
        component={motion.div}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          gap: { xs: 3, md: 4 },
          pt: 5,
        }}
      >
        {data2.map((val, index) => (
          <Box
            key={index}
            component={motion.div}
            variants={bottomUpVariants}
            whileHover={{ y: -10 }}
            sx={{
              display: "flex",
              flexDirection: "column",
              flex: {
                xs: "1 1 100%",
                sm: "1 1 48%",
                md: "1 1 32%",
                lg: "1 1 30%",
                xl: "1 1 30%",
              },
              maxWidth: {
                md: 380,
                lg: 400,
              },
            }}
          >
            {/* IMAGE: Next.js Image component for optimization */}
            <Box
              sx={{
                width: "100%",
                aspectRatio: "4 / 3",
                position: "relative",
                overflow: "hidden",
               
              }}
            >
              <Image
                src={val.image}
                alt={val.title}
                fill
                style={{ objectFit: "cover" }}
                placeholder="blur"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                blurDataURL="data:image/png;base64,..."
              />
            </Box>

            {/* TEXT */}
            <Typography
              sx={{
                pt: 2,
                fontFamily: "Manrope",
                fontWeight: 700,
                fontSize: { xs: 18, md: 20 },
                color: "#2E2E2E",
              }}
            >
              {val.title}
            </Typography>

            <Typography
              sx={{
                pt: 1,
                fontFamily: "Manrope",
                color: "#626262",
                fontSize: { xs: 15, md: 18 },
                lineHeight: 1.5,
              }}
            >
              {val.subtitle}
            </Typography>

            <Box
              onClick={() => router.push(val.redirect)}
              sx={{ mt: "auto", pt: 2.5, cursor: "pointer" }}
            >
              <TextButton />
            </Box>
          </Box>
        ))}
      </Box>

      <Box sx={{ display: { xs: "flex", md: "none" }, justifyContent: "center", mt: 4 }}>
        <Button
          onClick={() => router.push("/solutions")}
          startIcon={<ArrowOutwardIcon sx={{ color: "rgba(64, 64, 64, 1)" }} />}
          sx={{
            textTransform: "capitalize",
            width: "276px",
            height: "46px",
            borderRadius: "1000px",
            border: "1px solid #ccc",
            background: "#fff",
            fontFamily: "Manrope",
            fontWeight: 700,
            fontSize: 18,
            color: "rgba(64, 64, 64, 1)",
          }}
        >
          Explore Our Solutions
        </Button>
      </Box>
    </Box>
  );
};

export default HomeSolutions;
