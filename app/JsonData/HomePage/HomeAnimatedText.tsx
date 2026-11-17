"use client";
import { Box, Typography, Button, Paper } from "@mui/material";

import image1 from "../../Assests/services/Custom POS app development and maintenance@1x-25fps.gif";
import image2 from "../../Assests/services/PCI and scheme ( L2, L3  ) compliance consultation@1x-25fps.gif";
import image3 from "../../Assests/services/Domain Staffing@1x-25fps.gif";
import { motion } from "framer-motion";

import { homeTitleStyles } from "../../Styles/textStyle";
import TextButton from "../../components/TextButton";
import OutlinedButton from "../../components/CommonComponents/OutlinedButton";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { useRouter } from "next/navigation";
const data = [
  {
    title: "Custom POS app development and maintenance",
    image: image1,
    description:
      "End-to-end POS app development and maintenance for secure, EMV-compliant, multi-OEM payment terminals.",
    redirect: "/services/pos-app-development-and-maintenance",
  },
  {
    title: "PCI and scheme ( L2, L3 ) compliance consultation",
    image: image2,
    description:
      "End-to-end PCI compliance consultation ensures secure, audit-ready payment systems across POS, SoftPOS, gateways, wallets, and acquiring or issuing platforms.",
    redirect: "/services/pci-compliance-consultation",
  },
  {
    title: "Domain Staffing",
    image: image3,
    description:
      "Domain-focused staffing with deep payments expertise, scaling fintech, banking, and transit teams with certification-ready engineers across POS, UPI, gateways, and core payment platforms.",
    redirect: "/services/domain-staffing",
  },
];
const leftFadeVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0 },
} as const;

const rightFadeVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 },
} as const;

const ServicesSection = () => {
  const router = useRouter();
  return (
    <Box>
      <Box sx={{ px: { xs: 2, md: 10, xl: 20 }, pb: 10 }}>
        <Box
          sx={{
            display: "flex",

            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            paddingTop: { xs: 2, md: 10 },
            alignItems: "center",
            gap: { xs: 2, md: 0 },
          }}
        >
          <Box
            sx={{
              width: { xs: "100%", md: "auto" },
              alignItems: { xs: "center", md: "flex-start" },
              textAlign: { xs: "center", md: "left" },
            }}
          >
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={leftFadeVariants}
              transition={{ delay: 0.5, duration: 1.5, ease: "linear" }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1,
                }}
              >
                <Typography sx={homeTitleStyles}>Our Services</Typography>
                <Typography
                  sx={{
                    color: "var(--Whites-Grey-Dark, #626262)",
                    fontFamily: "Manrope",
                    fontSize: { xs: 16, sm: 18, md: "20px" },
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "normal",
                    maxWidth: { xs: "100%", md: "700px" },
                  }}
                >
                  Expert services to build, integrate, and operate modern financial platforms.
                </Typography>
              </Box>
            </motion.div>
          </Box>

          <Box sx={{ display: { xs: "none", md: "flex" } }}>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={rightFadeVariants}
              transition={{ delay: 0.5, duration: 1.5, ease: "linear" }}
              style={{ display: "flex" }}
            >
              <OutlinedButton text={"Learn More About Our Services"} to="/services" />
            </motion.div>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",

            flexDirection: { xs: "column", sm: "column", md: "row" },
            gap: 3,
            justifyContent: "space-between",
            mt: 6,
          }}
        >
          {data.map((val, id) => (
            <Paper
              key={val.title}
              elevation={0}
              sx={{
                flex: { xs: "1 1 100%", sm: "1 1 45%", md: "1 1 30%" },

                position: "relative",
                borderRadius: "30px",
                background: "#fff",

                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  borderRadius: "30px",
                  padding: "1px",
                  background: "linear-gradient(180deg, #FF6F1E 0%, #FFFFFF 100%)",
                  WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "destination-out",
                  maskComposite: "exclude",
                  pointerEvents: "none",
                },

                display: "flex",
                flexDirection: "column",
                pt: 3,
                overflow: "hidden",
              }}
            >
              {/* Content */}
              <Box sx={{ px: 3, mb: 2, flexGrow: 1, pt: 2 }}>
                <Typography
                  sx={{
                    color: "var(--Charcoal-Black-Black, #2E2E2E)",
                    fontFamily: "Manrope",
                    fontSize: { xs: 28, md: "24px" },
                    fontStyle: "normal",
                    fontWeight: { xs: 700, md: 500 },
                    lineHeight: "normal",
                  }}
                >
                  {val.title}
                </Typography>
                <Typography
                  sx={{
                    color: "var(--Whites-Grey-Dark, #626262)",
                    fontFamily: "Manrope",
                    fontSize: "16px",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "normal",
                    mt: 0.5,
                  }}
                >
                  {val.description}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Box
                  component="img"
                  src={val.image.src}
                  alt={val.title}
                  width={256}
                  height={256}
                  sizes="(max-width: 768px) 150px, 256px"
                  loading="lazy"
                  sx={{
                    width: "100%",
                    maxWidth: "256px",
                    height: "auto",
                    imageRendering: "auto",

                    transform: "translateZ(0)",
                  }}
                />
              </Box>
              <Box
                onClick={() => router.push(val.redirect)}
                sx={{ mt: "auto", pt: 2.5, textAlign: "center", mr: 4 }}
              >
                <TextButton />
              </Box>
            </Paper>
          ))}
        </Box>
      </Box>
      <Box sx={{ display: { xs: "flex", md: "none" }, justifyContent: "center" }}>
        <Button
          onClick={() => router.push("/services")}
          sx={{
            textTransform: "capitalize",

            gap: "2px",

            opacity: 1,
            borderRadius: "1000px",
            borderWidth: "1px",
            borderStyle: "solid",
            paddingTop: "12px",
            paddingRight: "16px",
            paddingBottom: "12px",
            paddingLeft: "16px",
            background: "rgba(255, 255, 255, 1)",
            color: " rgba(64, 64, 64, 1)",
            fontFamily: "Manrope",
            fontWeight: 700,
            fontSize: "18px",
            mb: 2,
          }}
          startIcon={<ArrowOutwardIcon />}
        >
          Learn More About Our Services
        </Button>
      </Box>
    </Box>
  );
};

export default ServicesSection;
