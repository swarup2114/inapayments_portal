// app/careers/CareersPage.js
"use client";

import { Box, Typography, Divider, Dialog, DialogContent, IconButton } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { carrerCards } from "../JsonData/careersJsonData";
import careerPage from "../Assests/career.jpg";
import CloseIcon from "@mui/icons-material/Close";
import Image from "next/image";
import PartnerCounts from "../HomepageComponents/PartnerCounts";
import { useState } from "react";
import CareerApplyForm from "./CareersForm";

export default function CareersPage() {
  const [open, setOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState("");

  const handleOpen = (jobTitle: string) => {
    setSelectedJob(jobTitle);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      {/* ✅ <title> మరియు <meta> తొలగించాం — page.js లో metadata వాడాం */}

      <Box
        sx={{
          width: "100%",
          aspectRatio: "1440 / 650",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Image
          src={careerPage}
          alt="Careers Banner"
          fill
          priority
          style={{
            objectFit: "cover",
            objectPosition: "top center",
            zIndex: 0,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "rgba(0, 0, 0, 0.45)",
            zIndex: 1,
          }}
        />
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            px: { xs: 2, sm: 4, md: 10 },
            maxWidth: { xs: "80%", md: "60%" },
            width: "58%",
          }}
        >
          <Typography
            sx={{
              fontFamily: "Manrope",
              fontWeight: 700,
              fontSize: { xs: 30, md: "64px" },
              lineHeight: "normal",
              letterSpacing: "0%",
              color: "rgba(255, 255, 255, 1)",
            }}
          >
            Careers
          </Typography>

          <Typography
            sx={{
              width: "384px",
              pt: 2,
              fontFamily: "Manrope",
              fontWeight: 400,
              fontSize: "24px",
              lineHeight: "normal",
              letterSpacing: "0%",
              color: "rgba(255, 255, 255, 1)",
              display: { xs: "none", md: "block" },
            }}
          >
            Empowering Your Payment Solutions for a Better Tomorrow!
          </Typography>
        </Box>
      </Box>

      <Typography
        sx={{
          width: "320px",
          pt: 2,
          fontFamily: "Manrope",
          fontWeight: 400,
          fontSize: "16px",
          lineHeight: "normal",
          letterSpacing: "0%",
          color: "rgba(35, 34, 34, 1)",
          display: { xs: "block", md: "none" },
          px: 2,
        }}
      >
        Empowering Your Payment Solutions for a Better Tomorrow!
      </Typography>

      <Box sx={{ display: { xs: "none", md: "block" } }}>
        <Typography
          sx={{
            fontFamily: "Manrope",
            fontWeight: 700,
            fontSize: "40px",
            lineHeight: "normal",
            letterSpacing: "0%",
            textAlign: "center",
            color: "rgba(35, 34, 34, 1)",
            mt: 2,
          }}
        >
          Job Openings
        </Typography>
        <Typography
          sx={{
            fontFamily: "Manrope",
            fontWeight: 400,
            fontSize: "20px",
            lineHeight: "normal",
            letterSpacing: "0%",
            textAlign: "center",
            mt: "20px",
          }}
        >
          We're Hiring
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 3,
          px: { xs: 2, md: 10, xl: 20 },
          mt: 6,
        }}
      >
        {carrerCards.map((card) => (
          <Box
            key={card.id}
            sx={{
              backgroundColor: "#fff",
              borderRadius: "24px",
              p: 3,
              boxShadow: "0px 0px 24px rgba(0, 0, 0, 0.08)",
              width: {
                xs: "100%",
                sm: "100%",
                md: "48%",
                lg: "43%",
                xl: "45%",
              },
            }}
          >
            <Typography
              sx={{
                height: "33px",
                fontFamily: "Manrope",
                fontWeight: 700,
                fontSize: "24px",
                lineHeight: "normal",
                letterSpacing: "0%",
              }}
            >
              {card.title}
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
              {card.info.map((item, index) => (
                <Box
                  key={index}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    color: "rgba(98, 98, 98, 1)",
                    fontFamily: "Manrope",
                    fontSize: "16px",
                    fontWeight: 500,
                    width: { xs: "40%", sm: "auto" },
                  }}
                >
                  {item.icon}
                  <Typography sx={{ fontFamily: "Manrope" }}>{item.label}</Typography>
                </Box>
              ))}
            </Box>

            <Box
              sx={{
                mt: 3,
                display: "flex",
                alignItems: "center",
                gap: 1,
                color: "#0094F8",
                cursor: "pointer",
                width: "fit-content",
                fontFamily: "Manrope",
                fontWeight: 600,
                fontSize: "18px",
              }}
            >
              <ArrowOutwardIcon />
              <Typography
                sx={{
                  fontFamily: "Manrope",
                  fontWeight: 600,
                  fontSize: "18px",
                }}
                onClick={() => handleOpen(card.title)}
              >
                Apply Now
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>

      <PartnerCounts />

      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
        PaperProps={{ sx: { borderRadius: "24px", p: 1 } }}
      >
        <Box sx={{ display: "flex", justifyContent: "flex-end", pr: 2, pt: 1 }}>
          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </Box>
        <DialogContent sx={{ pt: 0 }}>
          <CareerApplyForm jobTitle={selectedJob} />
        </DialogContent>
      </Dialog>
    </>
  );
}