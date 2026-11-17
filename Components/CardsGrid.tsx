"use client";
import React from "react";
import Link from "next/link"; // Better for SEO and UX
import { Box, Typography } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

const CardsGrid = ({ data, basePath = "solution" }) => {
  return (
    <Box component="section">
      <Typography
        variant="h2" // Semantic heading
        sx={{
          textAlign: "center",
          mt: 4,
          fontFamily: "Manrope",
          fontWeight: 700,
          fontSize: { xs: 22, sm: 28, md: 40 },
          color: "rgba(46,46,46,1)",
          pb: { xs: 2, md: 4 },
        }}
      >
        Explore all {basePath === "solution" ? "solutions" : "services"}
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: { xs: "center", sm: "flex-start" },
          flexWrap: "wrap",
          gap: { xs: 2, sm: 3 },
          px: { xs: 2, sm: 4, md: 10, xl: 20 },
        }}
      >
        {data.map((item) => (
          <Box
            key={item.id}
            component={Link} // Makes the whole card a valid <a> tag
           href={`/${basePath}/${item.slug}`}
            sx={{
              textDecoration: "none", // Remove default link styling
              flexGrow: 1,
              flexBasis: {
                xs: "100%",
                sm: "45%", // Adjusted for better 2-column fit on small screens
                md: "30%",
                lg: "22%",
              },
              maxWidth: {
                xs: "100%",
                sm: "48%",
                md: "31%",
                lg: "27%",
              },
              borderRadius: "24px",
              backgroundColor: "rgba(250,250,250,1)",
              p: { xs: 3, md: 4 },
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 3,
              transition: "all 0.3s ease",
              "&:hover": {
                backgroundColor: "#fff",
                boxShadow: "0px 10px 24px rgba(0,0,0,0.06)",
                "& .card-icon": {
                  backgroundColor: "rgba(0,148,248,1)",
                  transform: "scale(1.05)",
                },
                "& .card-icon img": {
                  filter: "brightness(0) invert(1)",
                },
                "& .arrow-icon": {
                  color: "rgba(0,148,248,1)",
                  transform: "translate(4px, -4px)",
                },
              },
            }}
          >
            <Box display="flex" justifyContent="space-between" alignItems="flex-start">
              <Box
                className="card-icon"
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: "16px",
                  backgroundColor: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.3s ease",
                  overflow: "hidden", // Prevents icon bleed
                }}
              >
                <Box
                  component="img"
                  src={item.icon.src}
                  alt=""
                  sx={{
                    width: basePath === "solution" ? "36px" : "36px", // Re-adjusted scale
                    height: "auto",
                    objectFit: "contain",
                    transition: "filter 0.3s ease",
                  }}
                />
              </Box>

              <ArrowOutwardIcon
                className="arrow-icon"
                sx={{
                  fontSize: 28,
                  color: "rgba(46,46,46,1)",
                  transition: "all 0.3s ease",
                }}
              />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontFamily: "Manrope",
                  fontWeight: 700,
                  fontSize: { xs: 18, md: 22 },
                  color: "rgba(46,46,46,1)",
                  minHeight: { md: 60 },
                  mb: 1,
                }}
              >
                {item.title}
              </Typography>

              <Typography
                sx={{
                  fontFamily: "Manrope",
                  fontSize: { xs: 14, md: 16 },
                  color: "rgba(98,98,98,1)",
                  lineHeight: 1.5,
                }}
              >
                {item.description}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default CardsGrid;