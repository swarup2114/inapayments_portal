export const homeTitleStyles = {
  fontFamily: "Manrope, sans-serif",
  fontWeight: "700", // Bold
  fontStyle: "normal",
  // Mobile lo 64px chala peddadi, anduke responsive breakpoints vadali
  fontSize: {
    xs: "30px", // Mobile screens
    sm: "48px", // Tablets
    md: "48px",
    lg: 64,
    xl: 64,
    "@media (min-width:1200px) and (max-width:1350px)": {
      fontSize: "54px",
    },
  },
  lineHeight: "normal",
  letterSpacing: "0",
  color: "#000",
};

export const homeSubtitleText = {
  paddingTop: "16px",

  color: "rgba(35, 34, 34, 1)",
  fontFamily: "Manrope",
  fontSize: { xs: 16, md: 24 },
  fontStyle: "normal",
  fontWeight: 400,
  lineHeight: "normal",
};
