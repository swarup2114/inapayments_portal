import { Box, Typography } from "@mui/material";
import solutionsPng from "../Assests/solutionsPage.jpg";

import { solutionMainTitleStyle, solutionSubTitleStyle } from "../../Styles/textStyle";
import { solutionsData } from "../../JsonData/solutionsData";
import PartnerCounts from "../HomepageComponents/PartnerCounts";
import CardsGrid from "../../components/CardsGrid";

const SolutionMainPage = () => {
  const description =
    "End-to-end payment solutions designed for banks, fintechs, and enterprises—secure, compliant, and built to adapt across devices, channels, and markets.";

  return (
    <Box component="main">
      <title>POS, SoftPOS and Gateway Solutions - ina Payments</title>
      <meta
        name="description"
        content="ina Payments offers full payment solutions like POS, SoftPOS, gateway, transit integration, MPOS systems, TMS, and MMS to empower digital transactions."
      />

      {/* Hero Section */}
      <Box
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
          src={solutionsPng.src}
          alt=""
          width={1200}
          // height={800}
          sizes="100vw"
          loading="eager"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            objectFit: "cover",
            objectPosition: "top center",
            transform: "scaleX(-1)", // Horizontal flip
            zIndex: -1, // Changed to -1 to sit behind content naturally
          }}
        />

        {/* Dark Overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            // height: "100%",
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
            maxWidth: { xs: "90%", md: "60%" }, // Increased mobile width slightly
            width: "100%",
          }}
        >
          <Typography sx={{ ...solutionMainTitleStyle, mt: { xs: 10, md: 0 } }}>
            Payment Solutions That Scale With You
          </Typography>

          {/* Desktop Subtitle */}
          <Typography
            sx={{
              ...solutionSubTitleStyle,
              display: { xs: "none", md: "block" },
            }}
          >
            {description}
          </Typography>
        </Box>
      </Box>

      {/* Mobile Subtitle (Appears below hero) */}
      <Typography
        sx={{
          ...solutionSubTitleStyle,
          color: "text.primary",
          px: 2,
          display: { xs: "block", md: "none" },
          mt: 2,
        }}
      >
        {description}
      </Typography>

      <Box component="section" sx={{ py: 4 }}>
        <CardsGrid data={solutionsData} basePath="solution" />
      </Box>

      <PartnerCounts />
    </Box>
  );
};

export default SolutionMainPage;
