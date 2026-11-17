"use client";
import { Box } from "@mui/material";

import PartnerCounts from "./PartnerCounts";
import ImageWithProgressSection from "./HomePartnerBanner";
import AnimatedTextImage from "./HomeAnimatedText";
import ImageSlider from "./ImageSlider";

const buttonsData = ["Banks", "PSPs", "ISOs", "ISVs"];

const HomePartnership = () => {
  return (
    <>
      <ImageWithProgressSection buttonsData={buttonsData} />
      <AnimatedTextImage />
      <ImageSlider />

      <PartnerCounts />
    </>
  );
};

export default HomePartnership;
