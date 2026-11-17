"use client";

import { Box, Divider, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ContactInfoProps } from "../../types/components";

import FacebookIcon from "../Assests/Facebook.svg";
import LinkedInIcon from "../Assests/Linkedin.svg";
import TwitterIcon from "../Assests/Twitter.svg";
import YouTubeIcon from "../Assests/Youtube.svg";
import InstagramIcon from "../Assests/Insta.svg";
import LocationIcon from "../Assests/Location.svg";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";

import {
  contactInfoTextStyles,
  contactTitleStyles,
  copyRightTextStyles,
} from "../Styles/textStyle";

// ✅ Props with validation
const ContactInfo: React.FC<ContactInfoProps> = ({ className = "", showSocial = true }) => {
  const year = new Date().getFullYear();
  const router = useRouter();

  const footerSocialLinks = [
    {
      id: 1,
      name: "Facebook",
      link: "https://www.facebook.com/inaPayments/",
      icon: FacebookIcon,
    },
    {
      id: 2,
      name: "Instagram",
      link: "https://www.instagram.com/inapayments/#",
      icon: InstagramIcon,
    },
    {
      id: 3,
      name: "LinkedIn",
      link: "https://www.linkedin.com/company/inapayments/",
      icon: LinkedInIcon,
    },
    {
      id: 4,
      name: "YouTube",
      link: "https://www.youtube.com/@InapaymentsSoftwareSolutions/about",
      icon: YouTubeIcon,
    },
    {
      id: 5,
      name: "Twitter",
      link: "https://x.com/InaPayments",
      icon: TwitterIcon,
    },
  ];

  return (
    <Box className={className} sx={{ mt: 4, px: { xs: 3.5, md: 10, xl: 20 } }}>
      <Typography sx={contactTitleStyles}>Contact Info</Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          py: { xs: 3, md: 6 },
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        {/* LEFT */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}>
          {/* EMAIL */}
          <Box sx={{ display: "flex", gap: 1.4, alignItems: "center" }}>
            <Box
              component="a"
              href="mailto:info@inapayments.com"
              sx={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                backgroundColor: "rgba(42, 41, 41, 0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textDecoration: "none",
                color: "inherit",
              }}
            >
              <EmailIcon />
            </Box>

            <Typography
              sx={{
                color: "#232222",
                fontSize: "18px",
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                gap: 0.5,
              }}
            >
              <Box component="a" href="mailto:info@inapayments.com" sx={{ color: "inherit", textDecoration: "none" }}>
                info@inapayments.com
              </Box>
             
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                backgroundColor: "rgba(42, 41, 41, 0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textDecoration: "none",
                color: "inherit",
              }}
            >
              <PhoneIcon />
            </Box>

            <Box>
              <Typography sx={contactInfoTextStyles}>
                <a href="tel:+919164092456" style={{ color: "inherit", textDecoration: "none" }}>
                  +91 9164092456
                </a>
                ,{" "}
                <a href="tel:+918867544977" style={{ color: "inherit", textDecoration: "none" }}>
                  +91 8867544977
                </a>
                ,{" "}
                <a href="tel:+14704697595" style={{ color: "inherit", textDecoration: "none" }}>
                  +1 (470) 469-7595
                </a>
              </Typography>
            </Box>
          </Box>

          {/* SOCIAL */}
          <Box sx={{ display: "flex", gap: "15px" }}>
            {footerSocialLinks.map((item) => (
              <a key={item.id} href={item.link} target="_blank">
                <Image src={item.icon} alt={item.name} width={44} height={44} />
              </a>
            ))}
          </Box>
        </Box>

        {/* RIGHT - LOCATIONS */}
        <Box
          sx={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            gap: 2,
            mt: { xs: 3, md: 0 },
          }}
        >
          {[
            "Road no. 17, Opp. 100 feet Dance Studio, Ayyappa Society, Madhapur, Hyderabad,Telangana,India, 500081.",
            "#41B, GR Sunvilas, Husker, Nimbekaipura, Bengaluru, Karnataka,India, 560049.",
            "159 Treeline trail, Canton, GA 30115,USA.",
          ].map((location, i) => (
            <Box
              key={i}
              onClick={() => {
                const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
                window.open(url, "_blank");
              }}
              sx={{
                display: "flex",
                gap: 2,
                alignItems: "center",
                cursor: "pointer",
              }}
            >
              <Image src={LocationIcon} alt="location" width={40} height={40} />
              <Typography sx={contactInfoTextStyles}>{location}</Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <Divider />

      {/* FOOTER */}
      <Box sx={{ display: "flex", justifyContent: "space-between", py: 2 }}>
        <Typography sx={copyRightTextStyles}>
          © {year} ina Payments. All rights reserved.
        </Typography>

        <Box sx={{ display: "flex", gap: 2 }}>
          <Typography
            sx={{ ...copyRightTextStyles, cursor: "pointer" }}
            onClick={() => router.push("/privacy-policy")}
          >
            Privacy Policy
          </Typography>

          <Typography sx={{ ...copyRightTextStyles, cursor: "pointer" }} onClick={() => router.push("/terms-conditions")}>Terms of Service</Typography>


        </Box>
      </Box>

    </Box>
  );
};

export default ContactInfo;
