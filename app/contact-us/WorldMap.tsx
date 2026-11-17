"use client"
import React from "react";
import { Box, Divider, Typography } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import worldMap from "../Assests/Icons/worldmap.svg"

const locations = [
  {
    title: "Hyderabad, India",
    desc: "Road no. 17, Opp. 100 feet Dance Studio, Ayyappa Society, Madhapur, Hyderabad, Telangana-500081,India",
    top: "53%",
    left: "63%",
  },
  {
    title: "Bengaluru, India",
    desc: "#41B, GR Sunvilas, Husker, Nimbekaipura, Bengaluru, Karnataka,India",
    top: "58%",
    left: "64%",
  },
  {
    title: "Newark, USA",
    desc: "21 Branford PL, Newark, NJ 07102, USA",
    top: "35%",
    left: "25%",
  },
];

const WorldMap = () => {
  return (
    <Box sx={{ py: { xs: 4, md: 10 }, backgroundColor: "#fff" }}>
      <Typography
        sx={{
          textAlign: "center",
          fontSize: { xs: 24, md: 32 },
          fontWeight: 700,
          mb: 4,
          fontFamily: "Manrope, sans-serif",
        }}
      >
        Visit us
      </Typography>

      <Box
        sx={{
          position: "relative",
          maxWidth: "1200px",
          mx: "auto",
          mb: { xs: 4, md: 8 },
        }}
      >
        <Box
          component="img"
          src={worldMap.src}
          alt="World Map"
          width={1200}
          height={600}
          sizes="(max-width: 768px) 100vw, 1200px"
          sx={{
            width: "100%",
            display: "block",
            height: "auto",
          }}
        />

        {/* LOCATION PINS */}
        {locations.map((loc, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              top: loc.top,
              left: loc.left,
              // -50% -50% keeps the pinpoint exact on the map coordinate
              transform: "translate(-50%, -50%)",
              display: "flex",
              alignItems: "center",
              gap: { xs: 0.5, md: 1 },
              zIndex: 10,
            }}
          >
            {/* LABEL BOX */}
            <Box
              sx={{
                backgroundColor: "rgba(255, 255, 255, 1)",
                borderRadius: { xs: "2px", md: 1 },
                // Significantly reduced padding for mobile
                padding: { xs: "2px 4px", md: "8px 12px" },
                boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.12)",
                fontFamily: "Manrope, sans-serif",
                fontWeight: 700,
                lineHeight: "normal",
                whiteSpace: "nowrap",
                // Smaller font for mobile
                fontSize: { xs: "7px", sm: "10px", md: "14px" },
              }}
            >
              {loc.title}
            </Box>

            {/* CIRCULAR ICON CONTAINER */}
            <Box
              sx={{
                width: { xs: 16, sm: 24, md: 34 },
                height: { xs: 16, sm: 24, md: 34 },
                borderRadius: "50%",
                backgroundColor: "#E3F2FD",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: { xs: "1px solid #fff", md: "2px solid #fff" },
              }}
            >
              <LocationOnIcon
                sx={{
                  color: "#1E88E5",
                  // Scaled icon size
                  fontSize: { xs: "10px", sm: "16px", md: "20px" },
                }}
              />
            </Box>
          </Box>
        ))}
      </Box>

      {/* CARDS SECTION */}
      <Box
        sx={{
          maxWidth: "1200px",
          mx: "auto",
          px: 2,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
          gap: 3,
        }}
      >
        {locations.map((loc, i) => (
          <Box
            key={i}
            sx={{
              backgroundColor: "#fff",
              borderRadius: "20px",
              p: 3,
              boxShadow: "0px 8px 24px rgba(0,0,0,0.08)",
              border: "1px solid #F5F5F5",
            }}
          >
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: { xs: 20, md: 24 },
                mb: 1,
                color: "rgba(35, 34, 34, 1)",
                fontFamily: "Manrope",
              }}
            >
              {loc.title}
            </Typography>
            <Divider />
            <Typography
              sx={{
                fontSize: 16,
                color: "rgba(98, 98, 98, 1)",
                lineHeight: 1.5,
                mt: 2,
                fontFamily: "Manrope",
              }}
            >
              {loc.desc}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default WorldMap;
