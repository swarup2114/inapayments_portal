"use client";

import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useRouter } from "next/navigation";

type Category =
  | "all"
  | "payments"
  | "tech"
  | "fintech"
  | "compliance"
  | "upi";

interface Article {
  title: string;
  tag: Category;
  label: string;
  readTime: number;
  path: string;
}

import articlesData from "./articles.json";

const articles: Article[] = articlesData as Article[];

const REDIRECTS: Record<string, string> = {
  "/blog/streamlining-payment-processing":
    "/blog/streamline-business-payment-solutions",
};

const getRedirectedPath = (path: string): string => {
  return REDIRECTS[path] || path;
};

const BlogPage = () => {
  const [activeFilter] = useState<Category>("all");
  const router = useRouter();

  const filtered =
    activeFilter === "all"
      ? articles
      : articles.filter((article) => article.tag === activeFilter);

  const handleArticleClick = (path: string) => {
    router.push(getRedirectedPath(path));
  };

  return (
    <Box
      
    >
      <Box
        sx={{
          maxWidth: 1100,
          mx: "auto",
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: "#1a1a1a",
            mb: 2,

            textAlign: "center",
            mt:4
          }}
        >
          ina Payments Blog
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
          }}
        >
          {filtered.map((article, index) => (
            <Box
              key={index}
              onClick={() => handleArticleClick(article.path)}
              sx={{
                flexBasis: {
                  xs: "100%",
                  sm: "48%",
                  md: "48%",
                },
                flexGrow: 1,
                cursor: "pointer",
                mt: 8
              }}
            >
              <Box
                sx={{
                  backgroundColor: "#fff",
                  boxShadow: "0px 10px 24px rgba(0,0,0,0.06)",
                  borderRadius: "24px",
                  p: 4,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  height: "100%",
                  transition: "all 0.3s ease",

                  "&:hover": {
                    backgroundColor: "#FAFAFA",

                    "& .arrow-icon": {
                      color: "#0094F8",
                      transform: "translate(4px,-4px)",
                    },
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "20px",
                    fontWeight: 700,
                    color: "#2E2E2E",
                    lineHeight: 1.4,
                    mb: 3,
                  }}
                >
                  {article.title}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    sx={{
                      color: "#626262",
                      fontSize: "14px",
                    }}
                  >
                    {article.readTime} min read
                  </Typography>

                  <ArrowForwardIcon
                    className="arrow-icon"
                    sx={{
                      fontSize: 28,
                      color: "#2E2E2E",
                      transition: "all 0.3s ease",
                    }}
                  />
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default BlogPage;