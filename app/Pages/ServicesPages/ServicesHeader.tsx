"use client";
import { Box, Typography } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { servicesCardsData } from "../../JsonData/servicesCardsData";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function SolutionsFlex({ onClose }) {
  const router = useRouter();
  const ROW_HEIGHT = 70;

  const handleItemClick = (slug) => {
    router.push(`/services/${slug}`);

    if (onClose) {
      onClose();
    }
  };

  return (
    <Box
      sx={{
        bgcolor: "#f6f6f6",
        width: "100%",
        display: "flex",
        flexWrap: "wrap",
        position: "relative",
        py: 4,
        display: { xs: "none", lg: "flex" },
      }}
    >
      {[1, 2, 3].map((i) => (
        <Box
          key={`v-line-${i}`}
          sx={{
            position: "absolute",
            left: `${i * 50}%`,
            top: "20px",
            bottom: "20px",
            width: "1px",
            background:
              "linear-gradient(180deg, rgba(30,30,30,0) 0%, #1E1E1E 50%, rgba(30,30,30,0) 100%)",
            zIndex: 1,
          }}
        />
      ))}

      {[1, 2].map((i) => (
        <Box
          key={`h-line-${i}`}
          sx={{
            position: "absolute",
            top: `${i * ROW_HEIGHT + 32}px`,
            left: "2.20px",
            right: "20px",
            height: "1px",
            background:
              "linear-gradient(90deg, rgba(30,30,30,0) 0%, #1E1E1E 50%, rgba(30,30,30,0) 100%)",
            zIndex: 1,
          }}
        />
      ))}

      {servicesCardsData.map((item) => (
        <Box
          key={item.id}
          onClick={() => handleItemClick(item.slug)}
          sx={(theme) => ({
            width: { md: "15%", lg: "46.4%" },
            [theme.breakpoints.between(1200, 1335)]: { width: "45%" },
            height: `${ROW_HEIGHT}px`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 3,
            cursor: "pointer",
            transition: "0.3s",
            zIndex: 2,
            "&:hover": {
              "& .title-text": { color: "#0094F8" },
              "& .arrow": { color: "#0094F8" },
              "& .default-icon": { display: "none" },
              "& .hover-state-icon": { display: "block" },
            },
          })}
        >
          <Box display="flex" alignItems="center" gap={2}>
            <Box
              sx={{
                width: 40,
                height: 40,
                bgcolor: "#FFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "6px",
                ml: { xl: 3 },
                boxShadow: "0 0 16px 0 rgba(0, 0, 0, 0.04)",
                flexShrink: 0,
                "& .default-icon": { display: "block" },
                "& .hover-state-icon": { display: "none" },
              }}
            >
             <Image
  src={item.icon}
  alt="icon"
  width={48}
  height={48}
  style={{ width: 28, height: 28 }}
/>

              {/* <Image
                src={item.icon}
                alt="icon"
                width={24}
                height={24}
                className="hover-state-icon"
              /> */}
            </Box>
            <Typography
              className="title-text"
              sx={{
                color: "var(--Whites-Black, #232222)",
                fontFamily: "Manrope",
                fontSize: "16px",
                fontWeight: 400,
                lineHeight: "normal",
              }}
            >
              {item.title}
            </Typography>
          </Box>
          <ArrowOutwardIcon
            className="arrow"
            sx={{
              fontSize: "18px",
              transition: "0.2s",
              flexShrink: 0,
              color: "rgba(30, 30, 30, 1)",
            }}
          />
        </Box>
      ))}
    </Box>
  );
}
