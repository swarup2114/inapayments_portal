// app/solution/[slug]/DynamicSolutionPage.tsx
"use client";

import React, { useState, useRef, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
import Image from "next/image";

import { solutionsTabsData } from "../JsonData/solutionTabsData";
import InaPaymentsSwapButton from "@/Components/SendMessageButton";
import PartnerCounts from "@/app/HomepageComponents/PartnerCounts";
import FAQAccordion from "../JsonData/Faqaccordion";
import { solutionFAQs } from "../JsonData/faqData";

const font = "'Manrope', sans-serif";

const CustomIconBullet = () => (
  <Box
    sx={{
      width: 40,
      height: 40,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      background: "linear-gradient(180deg, #ADDEFF 0%, #FFBB96 100%)",
      borderRadius: "50%",
    }}
  >
    <KeyboardDoubleArrowRightIcon sx={{ color: "white" }} />
  </Box>
);

// ── Component ────────────────────────────────────────────────────────────────
const DynamicSolutionPage = ({ slug }: { slug: string }) => {
  const [activeTab, setActiveTab] = useState(0);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const d = solutionsTabsData.find((item) => item.slug === slug) ?? solutionsTabsData[0];
  const faqs = solutionFAQs[slug as keyof typeof solutionFAQs] || [];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      sectionRefs.current.forEach((ref, index) => {
        if (
          ref &&
          scrollPosition >= ref.offsetTop &&
          scrollPosition < ref.offsetTop + ref.offsetHeight
        ) {
          setActiveTab(index);
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const sections = [
    {
      id: "arch",
      title: d.platformArchitecture.title,
      subtitle: d.platformArchitecture.description,
      type: "arch",
    },
    {
      id: "sdk",
      title: d.sdkArchitecture.title,
      subtitle: d.sdkArchitecture.subtitle,
      type: "sdk",
    },
    {
      id: "caps",
      title: d.coreCapabilities.title,
      subtitle: d.coreCapabilities.subtitle,
      type: "caps",
    },
    {
      id: "ext",
      title: d.extendedCapabilities.title,
      subtitle: d.extendedCapabilities.subtitle,
      type: "ext",
    },
    { id: "int", title: d.integrators.title, subtitle: d.integrators.subtitle, type: "int" },
    {
      id: "facts",
      title: d.platformFacts.title,
      subtitle: d.platformFacts.subtitle ?? "",
      type: "facts",
    },
    {
      id: "faq",
      title: "Frequently Asked Questions",
      subtitle: "Find answers to common questions about our platform",
      type: "faq",
    },
  ];

  return (
    <Box sx={{ fontFamily: font }}>
      {/* ── HERO ── */}

      <Box
        component="section"
        sx={{
          minHeight: 570,
          background: "linear-gradient(135deg, rgba(13,17,23,0.85), rgba(0, 0, 0, 0))",
          display: "flex",
          alignItems: "center",
          p: { xs: 3, md: 6 },
          color: "#fcfcfc",
          position: "relative",
        }}
      >
        <Image
          src={d.img?.src}
          alt=""
          width={1200}
          height={675}
          sizes="100vw"
          loading="eager"
          priority
          quality={70}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            zIndex: -1,
          }}
        />
        <Box>
          <Typography
            component="h1"
            sx={{
              fontFamily: font,
              fontSize: { xs: 32, md: 48 },
              fontWeight: 800,
              mb: 2.5,
              lineHeight: 1.1,
            }}
          >
            {d.hero.title} 
          </Typography>
          <Typography
            sx={{
              fontFamily: font,
              fontSize: { xs: 15, md: 18 },
              mb: 3,
              color: "rgba(255,255,255,0.85)",
              maxWidth:"60%"
            }}
          >
            {d.hero.description}
          </Typography>
          <Box sx={{ mb: 3.5 }}>
            {d.hero.bullets.map((b) => (
              <Box
                key={b}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  mb: 1.25,
                  fontSize: { xs: 15, md: 18 },
                }}
              >
                <CheckCircleIcon sx={{ fontSize: 20, mr: 1 }} />
                {b}
              </Box>
            ))}
          </Box>
          <InaPaymentsSwapButton value={d.hero.cta} trans={180} />
          {/* <CustomButton value="Book Demo" trans={180} /> */}
        </Box>
      </Box>

      {/* ── SECTIONS ── */}
      {sections.map((sec, index) => (
        <Box
          key={sec.id}
          ref={(el: HTMLDivElement | null) => {
            sectionRefs.current[index] = el;
          }}
          sx={{ scrollMarginTop: "120px" }}
        >
          {/* ARCH */}
          {sec.type === "arch" && (
            <Box sx={{ px: { xs: 2, md: 10 }, py: { xs: 6, md: 10 } }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", md: "row" },
                  gap: "40px",
                  alignItems: "flex-start",
                }}
              >
                <Box sx={{ flex: 1 }}>
                  <Typography
                    component="h2"
                    sx={{
                      fontFamily: font,
                      fontSize: { xs: 28, md: 40 },
                      fontWeight: 700,
                      color: "#1a1a2e",
                      mb: 1,
                    }}
                  >
                    {sec.title}
                  </Typography>
                  {sec.subtitle && (
                    <Typography
                      sx={{
                        fontFamily: font,
                        fontSize: { xs: 15, md: 18 },
                        color: "#4a5568",
                        mb: 4,
                      }}
                    >
                      {sec.subtitle}
                    </Typography>
                  )}
                  <Box sx={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {d.platformArchitecture.devices.map((dev) => (
                      <Box
                        key={dev.label}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "16px",
                          px: "20px",
                          py: "18px",
                          bgcolor: "#f5f5f5",
                          borderRadius: "12px",
                          fontFamily: font,
                          fontSize: { xs: 15, md: 17 },
                          fontWeight: 500,
                          color: "#1a1a1a",
                          borderLeft: "3px solid transparent",
                          transition: "all 0.2s ease",
                          "&:hover": {
                            bgcolor: "#eef3ff",
                            borderColor: "#2176ff",
                            cursor: "pointer",
                          },
                        }}
                      >
                        <Box
                          component="img"
                          src={dev.icon.src}
                          alt={dev.alt || dev.label}
                          width={24}
                          height={24}
                          sizes="24px"
                          sx={{ width: 24, height: 24, objectFit: "contain" }}
                        />
                        {dev.label}
                      </Box>
                    ))}
                  </Box>
                </Box>
                <Box
                  sx={{
                    flex: 1,
                    bgcolor: "rgba(200,232,253,0.56)",
                    borderRadius: "16px",
                    p: { xs: "24px", md: "32px" },
                    display: "flex",
                    flexDirection: "column",
                    mt: 5,
                  }}
                >
                  {d.platformArchitecture.layers.map((layer, i, arr) => (
                    <Box
                      key={layer.name}
                      sx={{
                        position: "relative",
                        pb: i < arr.length - 1 ? "24px" : 0,
                        mb: i < arr.length - 1 ? "24px" : 0,
                        ...(i < arr.length - 1 && {
                          "&::after": {
                            content: '""',
                            position: "absolute",
                            bottom: 0,
                            left: 0,
                            width: "100%",
                            height: "1px",
                            background:
                              "linear-gradient(90deg, rgba(18,155,247,0) 0%, #129BF7 50%, rgba(18,155,247,0) 100%)",
                          },
                        }),
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: "10px", mb: "14px" }}>
                        <Box
                          sx={{
                            width: 10,
                            height: 10,
                            borderRadius: "50%",
                            bgcolor: "rgba(18,155,247,1)",
                          }}
                        />
                        <Typography
                          sx={{ fontFamily: font, fontSize: { xs: 15, md: 18 }, fontWeight: 600 }}
                        >
                          {layer.name}
                        </Typography>
                      </Box>
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                        {layer.tags.map((tag) => (
                          <Box
                            key={tag}
                            sx={{
                              fontFamily: font,
                              fontSize: { xs: 13, md: 15 },
                              bgcolor: "#fff",
                              border: "1.5px solid #c8d8f0",
                              borderRadius: "50px",
                              px: "18px",
                              py: "8px",
                            }}
                          >
                            {tag}
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          )}

          {/* SDK */}
          {sec.type === "sdk" && (
            <Box
              sx={{
                px: { xs: 5, md: 10, lg: 40, xl: 60 },
                py: { xs: 0, md: 10 },
                background: "linear-gradient(180deg, #FFFFFF 0%, rgba(255, 234, 223, 0.56) 100%)",
              }}
            >
              <Box sx={{ textAlign: "center", mb: 6 }}>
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
                  {sec.title}
                </Typography>
                {sec.subtitle && (
                  <Typography
                    sx={{ fontFamily: font, fontSize: { xs: 15, md: 18 }, color: "#4a5568" }}
                  >
                    {sec.subtitle}
                  </Typography>
                )}
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: "100%",
                }}
              >
                {d.sdkArchitecture.layers.map((layer, i) => (
                  <Box
                    key={layer.name}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      width: "100%",
                    }}
                  >
                    <Box
                      sx={{
                        width: "100%",
                        bgcolor:
                          layer.highlight || i === 0 || i === d.sdkArchitecture.layers.length - 1
                            ? "rgba(255,234,224,1)"
                            : "#ffffff",
                        border: "1px solid",
                        borderColor: "#f4c9a8",
                        borderRadius: "16px",
                        px: { xs: "24px", md: "48px" },
                        py: "28px",
                        textAlign: "center",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: font,
                          fontSize: { xs: 18, md: 22 },
                          fontWeight: 700,
                          color: "#1a1a1a",
                          mb: 1,
                          lineHeight: 1.2,
                        }}
                      >
                        {layer.name}
                      </Typography>
                      <Typography
                        sx={{ fontFamily: font, fontSize: { xs: 13, md: 15 }, color: "#666" }}
                      >
                        {layer.items.join(" · ")}
                      </Typography>
                    </Box>
                    {i < d.sdkArchitecture.layers.length - 1 && (
                      <Box sx={{ fontSize: 20, color: "#888", my: "6px", lineHeight: 1 }}>↓</Box>
                    )}
                  </Box>
                ))}
              </Box>
            </Box>
          )}

          {/* CAPS */}
          {sec.type === "caps" && (
            <Box sx={{ px: { xs: 2, md: 12 }, py: { xs: 8, md: 10 } }}>
              <Box sx={{ textAlign: "center", mb: 8 }}>
                <Typography
                  component="h2"
                  sx={{
                    fontFamily: font,
                    fontSize: { xs: 32, md: 42 },
                    fontWeight: 700,
                    color: "#000000",
                    mb: 1.5,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {sec.title}
                </Typography>
                {sec.subtitle && (
                  <Typography
                    sx={{
                      fontFamily: font,
                      fontSize: { xs: 16, md: 19 },
                      color: "rgba(0,0,0,0.5)",
                      fontWeight: 400,
                    }}
                  >
                    {sec.subtitle}
                  </Typography>
                )}
              </Box>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" },
                  gap: "24px",
                }}
              >
                {d.coreCapabilities.items.map((cap) => (
                  <Box
                    key={cap.title}
                    sx={{
                      position: "relative",
                      bgcolor: "#ffffff",
                      borderRadius: "32px",
                      p: { xs: "32px", md: "40px" },
                      display: "flex",
                      flexDirection: "column",
                      minHeight: "200px",
                      border: "1px solid transparent",
                      backgroundClip: "padding-box",
                      "&::before": {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        right: 0,
                        bottom: 0,
                        left: 0,
                        zIndex: -1,
                        margin: "-1px",
                        borderRadius: "inherit",
                        background: "linear-gradient(180deg, #ADDEFF 0%, #FFBB96 100%)",
                      },
                    }}
                  >
                    <CustomIconBullet />
                    <Typography
                      sx={{
                        pt: 2,
                        fontFamily: "Manrope",
                        fontWeight: 700,
                        fontSize: "20px",
                        lineHeight: "100%",
                        color: "rgba(35,34,34,1)",
                        mb: 1.5,
                      }}
                    >
                      {cap.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: font,
                        fontSize: "15px",
                        color: "#666666",
                        lineHeight: 1.6,
                        fontWeight: 400,
                      }}
                    >
                      {cap.desc}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          )}

          {/* EXT */}
          {sec.type === "ext" && (
            <Box sx={{ px: { xs: 2, md: 10 }, py: { xs: 6, md: 10 } }}>
              <Box sx={{ textAlign: "center", mb: 6 }}>
                <Typography
                  component="h2"
                  sx={{
                    fontFamily: font,
                    fontSize: { xs: 28, md: 40 },
                    fontWeight: 700,
                    color: "#000000",
                    mb: 1.5,
                    lineHeight: "100%",
                    textAlign: "center",
                  }}
                >
                  {sec.title}
                </Typography>
                {sec.subtitle && (
                  <Typography
                    sx={{
                      fontFamily: font,
                      fontSize: { xs: 15, md: 18 },
                      color: "rgba(28,28,28,0.55)",
                    }}
                  >
                    {sec.subtitle}
                  </Typography>
                )}
              </Box>
              <Box
                sx={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}
              >
                {d.extendedCapabilities.items.map((item) => (
                  <Box
                    key={item.label}
                    sx={{
                      flex: { xs: "1 1 calc(30% - 12px)", md: "0 1 171px" },
                      minWidth: { xs: 80, md: 170 },
                      minHeight: { xs: 80, md: 170 },
                      bgcolor: "rgba(255,247,244,1)",
                      border: "1px solid #f4c9a8",
                      borderRadius: "12px",
                      p: "16px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "12px",
                      textAlign: "center",
                      transition: "transform 0.2s ease",
                      "&:hover": { transform: "translateY(-4px)" },
                    }}
                  >
                    <Box
                      sx={{
                        width: 70,
                        height: 70,
                        borderRadius: "50%",
                        bgcolor: "rgba(255,255,255,1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        src={item.icon}
                        alt={item.alt || item.label}
                        width={40}
                        height={40}
                        style={{ objectFit: "contain" }}
                      />
                    </Box>
                    <Typography
                      sx={{
                        fontFamily: font,
                        fontWeight: 700,
                        fontSize: "16px",
                        lineHeight: "100%",
                        textAlign: "center",
                        color: "rgba(35,34,34,1)",
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          )}

          {/* INT */}
          {sec.type === "int" && (
            <Box sx={{ px: { xs: 2, md: 10 }, py: { xs: 6, md: 10 } }}>
              <Box sx={{ bgcolor: "#ddeeff", borderRadius: "20px", p: { xs: "28px", md: "40px" } }}>
                <Typography
                  component="h2"
                  sx={{
                    fontFamily: font,
                    fontSize: { xs: 26, md: 36 },
                    fontWeight: 800,
                    color: "#1a1a2e",
                    mb: 1,
                  }}
                >
                  {sec.title}
                </Typography>
                {sec.subtitle && (
                  <Typography
                    sx={{
                      fontFamily: font,
                      fontSize: { xs: 14, md: 16 },
                      mb: 4,
                      fontWeight: 500,
                      lineHeight: "100%",
                      color: "rgba(98,98,98,1)",
                    }}
                  >
                    {sec.subtitle}
                  </Typography>
                )}
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
                  {d.integrators.items.map((int) => (
                    <Box
                      key={int.title}
                      sx={{
                        flex: {
                          xs: "1 1 100%",
                          sm: "1 1 calc(50% - 8px)",
                          md: "1 1 calc(2% - 12px)",
                        },
                        bgcolor: "#ffffff",
                        borderRadius: "16px",
                        p: "32px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        minHeight: "150px",
                      }}
                    >
                      <Box
                        sx={{
                          display: "inline-flex",
                          alignSelf: "flex-start",
                          px: "14px",
                          py: "5px",
                          border: "1.5px solid #90caf9",
                          borderRadius: "50px",
                          bgcolor: "rgba(18,155,247,0.16)",
                          fontFamily: font,
                          fontSize: 16,
                          fontWeight: 500,
                          color: "rgba(0,0,0,1)",
                        }}
                      >
                        {int.badge}
                      </Box>
                      <Typography
                        sx={{
                          fontFamily: font,
                          fontWeight: 700,
                          fontSize: { xs: 15, md: 17 },
                          color: "#1a1a1a",
                          lineHeight: 1.3,
                          mt: 2,
                        }}
                      >
                        {int.title}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: font,
                          fontSize: { xs: 13, md: 14 },
                          color: "#555",
                          lineHeight: 1.6,
                        }}
                      >
                        {int.desc}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          )}

          {/* FACTS */}
          {sec.type === "facts" && (
            <Box sx={{ px: { xs: 2, md: 10 }, py: { xs: 2, md: 10 } }}>
              <Box
                sx={{
                  bgcolor: "rgba(244,236,232,1)",
                  borderRadius: "20px",
                  p: { xs: "28px", md: "40px" },
                }}
              >
                <Typography
                  component="h2"
                  sx={{
                    fontFamily: font,
                    fontSize: { xs: 26, md: 36 },
                    fontWeight: 800,
                    color: "#1a1a2e",
                    mb: 1,
                  }}
                >
                  {sec.title}
                </Typography>
                {sec.subtitle && (
                  <Typography
                    sx={{ fontFamily: font, fontSize: { xs: 14, md: 16 }, color: "#4a5568", mb: 4 }}
                  >
                    {sec.subtitle}
                  </Typography>
                )}
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
                  {d.platformFacts.items.map((fact) => (
                    <Box
                      key={fact.title}
                      sx={{
                        flex: {
                          xs: "1 1 100%",
                          sm: "1 1 calc(50% - 8px)",
                          md: "1 1 calc(2% - 13px)",
                        },
                        bgcolor: "#ffffff",
                        borderRadius: "16px",
                        p: "32px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px",
                        transition: "transform 0.2s ease",
                        minHeight: { xs: 50, md: 150 },
                        justifyContent: "center",
                        "&:hover": { transform: "translateY(-3px)" },
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: font,
                          fontWeight: 700,
                          fontSize: { xs: 14, md: 16 },
                          color: "#1a1a1a",
                          lineHeight: 1.3,
                        }}
                      >
                        {fact.title}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: font,
                          fontSize: { xs: 12, md: 14 },
                          color: "#666",
                          lineHeight: 1.6,
                        }}
                      >
                        {fact.desc}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          )}
          {sec.type === "faq" && faqs.length > 0 && <FAQAccordion items={faqs} />}
        </Box>
      ))}

      <PartnerCounts />
    </Box>
  );
};

export default DynamicSolutionPage;
