"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";

import { solutionMainTitleStyle, solutionSubTitleStyle } from "../../Styles/textStyle";

import PartnerCounts from "../HomepageComponents/PartnerCounts";
import CardsGrid from "../../components/CardsGrid";
import { servicesCardsData } from "../../JsonData/servicesCardsData";

import serviceBg from "../Assests/servicesPage.jpg";

const ServiceMainPage = () => {
  return (
    <>
      <Box
        component="section"
        sx={{
          width: "100%",
          aspectRatio: { xs: "1440 / 850", md: "1440 / 650" },
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* Background Image */}
        <Box
          component="img"
          src={serviceBg.src}
          alt=""
          width={1200}
          
          sizes="100vw"
          loading="eager"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            objectFit: "cover",
            objectPosition: "top center",
            zIndex: -1,
          }}
        />

        {/* Dark Overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "rgba(0, 0, 0, 0.45)",
            zIndex: 0,
          }}
        />

        {/* Content Container */}
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            px: { xs: 2, sm: 4, md: 10 },
            maxWidth: { xs: "90%", md: "60%" },
            width: "100%",
          }}
        >
          <Typography component="h1" sx={{ ...solutionMainTitleStyle, mt: { xs: 10, md: 0 } }}>
            Services That Power Your Payment Ecosystem
          </Typography>

          <Typography
            sx={{
              ...solutionSubTitleStyle,
              display: { xs: "none", md: "block" },
            }}
          >
            From integration and certification to customization and support, our services help you
            deploy, manage, and scale payment platforms faster and with confidence.
          </Typography>
        </Box>
      </Box>

      {/* Mobile subtitle - Visible only on small screens */}
      <Typography
        sx={{
          ...solutionSubTitleStyle,
          color: "rgba(35, 34, 34, 1)",
          px: 2,
          display: { xs: "block", md: "none" },
          mt: 2,
        }}
      >
        From integration and certification to customization and support, our services help you
        deploy, manage, and scale payment platforms faster and with confidence.
      </Typography>

      {/* Cards Section */}
      <Box sx={{ px: { xs: 2, md: 0 }, mt: { xs: 4, md: 8 } }}>
        <CardsGrid data={servicesCardsData} basePath="services" />
      </Box>

      <PartnerCounts />
    </>
  );
};

export default ServiceMainPage;
