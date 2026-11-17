// Components/FAQAccordion.tsx
"use client";

import React, { useState } from "react";
import { Box, Typography, Collapse, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
  title?: string;
  subtitle?: string;
}

const font = "'Manrope', sans-serif";

const FAQAccordion: React.FC<FAQAccordionProps> = ({ items, title, subtitle }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <Box
      sx={{
        px: { xs: 5, md: 10, lg: 40, xl: 60 },
      
       

        background: "linear-gradient(180deg, #FFFFFF 0%, rgba(255, 234, 223, 0.56) 100%)",
        pb:6
      }}
    >
      <Box sx={{ textAlign: "center",   mb:2,}}>
        <Typography
          component="h2"
          sx={{
            fontFamily: font,
            fontSize: { xs: 28, md: 40 },
            fontWeight: 700,
            color: "#1a1a2e",
          }}
        >
          FAQ
        </Typography>
      </Box>
      {/* Header */}
      {(title || subtitle) && (
        <Box sx={{ textAlign: "center", mb: 6 }}>
          {title && (
            <Typography
              component="h2"
              sx={{
                fontFamily: font,
                fontSize: { xs: 28, md: 40 },
                fontWeight: 700,
                color: "#1a1a2e",
                mb: 1.5,
              }}
            >
              {title}
            </Typography>
          )}
          {subtitle && (
            <Typography
              sx={{
                fontFamily: font,
                fontSize: { xs: 15, md: 18 },
                color: "#4a5568",
              }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>
      )}

      {/* FAQ Items */}
      <Box sx={{ maxWidth: "900px", mx: "auto" }}>
        {items.map((item, index) => (
          <Box
            key={index}
            sx={{
              mb: 2,
              border: "1px solid #e0e0e0",
              borderRadius: "12px",
              overflow: "hidden",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                borderColor: "#ff8c42",
              },
            }}
          >
            {/* Question Header */}
            <Box
              onClick={() => handleToggle(index)}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: "20px 24px",
                cursor: "pointer",
                backgroundColor: expandedIndex === index ? "#fffbf7" : "#ffffff",
                transition: "background-color 0.2s ease",
                "&:hover": {
                  backgroundColor: "#fffbf7",
                },
              }}
            >
              <Typography
                sx={{
                  fontFamily: font,
                  fontSize: { xs: 16, md: 18 },
                  fontWeight: 600,
                  color: expandedIndex === index ? "#ff8c42" : "#1a1a2e",
                  transition: "color 0.2s ease",
                  flex: 1,
                  pr: 2,
                }}
              >
                {item.question}
              </Typography>
              <IconButton
                sx={{
                  flexShrink: 0,
                  color: expandedIndex === index ? "#ff8c42" : "#666",
                  backgroundColor:
                    expandedIndex === index ? "rgba(255, 140, 66, 0.1)" : "transparent",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    backgroundColor:
                      expandedIndex === index ? "rgba(255, 140, 66, 0.15)" : "rgba(0,0,0,0.04)",
                  },
                }}
                disableRipple
              >
                {expandedIndex === index ? (
                  <RemoveIcon sx={{ fontSize: 24 }} />
                ) : (
                  <AddIcon sx={{ fontSize: 24 }} />
                )}
              </IconButton>
            </Box>

            {/* Answer Content */}
            <Collapse in={expandedIndex === index} timeout="auto" unmountOnExit>
              <Box
                sx={{
                  p: "0 24px 20px 24px",
                  backgroundColor: "#fffbf7",
                  borderTop: "1px solid #ffe0cc",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: font,
                    fontSize: { xs: 15, md: 16 },
                    color: "#4a5568",
                    lineHeight: 1.7,
                    fontWeight: 400,
                    mt:1
                  }}
                >
                  {item.answer}
                </Typography>
              </Box>
            </Collapse>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default FAQAccordion;
