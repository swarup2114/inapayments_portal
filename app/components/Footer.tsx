// "use client";

// import { Box, Divider, Typography } from "@mui/material";
// import Image from "next/image";
// import Link from "next/link";

// import logo from "../Assests/inalogo.png";
// import ftlogo1 from "../Assests/footerlogos/ftlogo01.png";
// import ftlogo2 from "../Assests/footerlogos/ftlogo02.png";
// import ftlogo3 from "../Assests/footerlogos/ftlogo03.png";

// import { footerTitleStyles, textStyles } from "../Styles/textStyle";
// import ContactInfo from "./ContactInfo";
// import { solutionsData } from "../JsonData/solutionsData";
// import { servicesCardsData } from "../JsonData/servicesCardsData";

// const Footer = () => {
//   return (
//     <Box
//       sx={{
//         backgroundColor: "rgba(255, 218, 198, 1)",
//         mt: { xs: 7, md: 10 },
//         borderRadius: "40px 40px 0 0",
//       }}
//     >
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "space-between",
//           gap: 2,
//           paddingTop: 7,
//           flexDirection: { xs: "column", md: "row" },
//           alignItems: { xs: "start", md: "center" },
//           px: { xs: 3.5, md: 10, xl: 20 },
//         }}
//       >
//         {/* Logo + Description */}
//         <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
//           <Image src={logo} alt="logo" width={250} priority />

//           <Typography sx={textStyles}>
//             Empowering Your Payment Solutions for a Better Tomorrow!
//           </Typography>

//           {/* Footer Logos */}
//           <Box>
//             <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
//               <Image src={ftlogo1} alt="nasscom" width={80} />
//               <Image src={ftlogo2} alt="certification" width={60} />
//             </Box>

//             <Box sx={{ mt: 2 }}>
//               <Image src={ftlogo3} alt="compliance" width={150} />
//             </Box>
//           </Box>
//         </Box>

//         {/* Solutions */}
//         <Box>
//           <Typography sx={footerTitleStyles}>Solutions</Typography>

//           <Box
//             sx={{
//               mt: 1.5,
//               display: "grid",
//               gridTemplateColumns: {
//                 xs: "1fr",
//                 sm: "repeat(2, 1fr)",
//                 md: "repeat(2, 1fr)",
//               },
//               gap: 1.5,
//             }}
//           >
//             {solutionsData.map((val) => (
//               <Link
//                 key={val.slug}
//                 href={`/solution/${val.slug}`}
//                 style={{ textDecoration: "none", color: "inherit" }}
//               >
//                 <Typography
//                   sx={{
//                     cursor: "pointer",
//                     fontFamily: "Manrope",
//                     color: "rgba(46,46,46,1)", // ✅ force your color
//                     transition: "all 0.2s ease",
//                     "&:hover": {
//                       color: "#6d6e6e",
//                     },
//                   }}
//                 >
//                   {val.title}
//                 </Typography>
//               </Link>
//             ))}
//           </Box>
//         </Box>

//         {/* Services */}
//         <Box>
//           <Typography sx={{ ...footerTitleStyles, pl: { xs: 0, md: 6 } }}>Services</Typography>

//           <Box
//             sx={{
//               display: "flex",
//               gap: 1.5,
//               flexDirection: "column",
//               mt: 1.5,
//               borderLeft: {
//                 xs: "none",
//                 md: "1px solid rgba(193, 193, 193, 1)",
//               },
//               pl: { xs: 0, md: 6 },
//             }}
//           >
//             {servicesCardsData.map((val) => (
//               <Link
//                 key={val.slug}
//                 href={`/services/${val.slug}`}
//                 style={{ textDecoration: "none", color: "inherit" }} // ✅ important
//               >
//                 <Typography
//                   sx={{
//                     cursor: "pointer",
//                     fontFamily: "Manrope",
//                     color: "rgba(46,46,46,1)", // ✅ force your color
//                     transition: "all 0.2s ease",
//                     "&:hover": {
//                       color: "#6d6e6e",
//                     },
//                   }}
//                 >
//                   {val.title}
//                 </Typography>
//               </Link>
//             ))}
//           </Box>
//         </Box>
//       </Box>

//       {/* Divider */}
//       <Divider sx={{ mt: 6, mx: { xs: 2, md: 10, xl: 20 } }} />

//       {/* Contact Info */}
//       <ContactInfo />
//     </Box>
//   );
// };

// export default Footer;

"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";

import logo from "../Assests/inalogo.png";
import ftlogo1 from "../Assests/footerlogos/ftlogo01.png";
import ftlogo2 from "../Assests/footerlogos/ftlogo02.png";
import ftlogo3 from "../Assests/footerlogos/ftlogo03.png";

import { footerTitleStyles, textStyles } from "../Styles/textStyle";
import { solutionsData } from "../JsonData/solutionsData";
import { servicesCardsData } from "../JsonData/servicesCardsData";

const ContactInfo = dynamic(() => import("./ContactInfo"), { ssr: false });

const Footer = () => {
  const router = useRouter();

  const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func.apply(null, args);
      }, delay);
    };
  };

  const handleSolutionLinkClick = debounce((slug) => {
    window.location.href = `/solution/${slug}`;
  }, 500);

  const handleServiceLinkClick = debounce((slug) => {
    window.location.href = `/services/${slug}`;
  }, 500);

  const linkStyles = {
    cursor: "pointer",
    fontFamily: "Manrope",
    color: "rgba(46,46,46,1)",
    transition: "all 0.2s ease",
    "&:hover": { color: "#6d6e6e" },
    "&:focus-visible": { outline: "2px solid #000" },
  };

  return (
    <Box
      role="contentinfo"
      sx={{
        backgroundColor: "rgba(255, 218, 198, 1)",
        mt: { xs: 7, md: 10 },
        borderRadius: "40px 40px 0 0",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: 2,
          paddingTop: 7,
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "start", md: "center" },
          px: { xs: 3.5, md: 10, xl: 20 },
        }}
      >
        {/* Logo + Description */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <Image src={logo} alt="Ina logo" width={250} priority style={{ height: "auto" }} />

          <Typography sx={textStyles}>
            Empowering Your Payment Solutions for a Better Tomorrow!
          </Typography>

          {/* Footer Logos */}
          <Box>
            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              <Image src={ftlogo1} alt="Nasscom logo" width={80} style={{ height: "auto" }} />
              <Image src={ftlogo2} alt="Certification logo" width={60} style={{ height: "auto" }} />
            </Box>
            <Box sx={{ mt: 2 }}>
              <Image src={ftlogo3} alt="Compliance logo" width={150} style={{ height: "auto" }} />
            </Box>
          </Box>
        </Box>

        {/* Solutions */}
        <Box>
          <Typography sx={footerTitleStyles}>Solutions</Typography>
          <Box
            sx={{
              mt: 1.5,
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(2, 1fr)",
              },
              gap: 1.5,
            }}
          >
            {solutionsData.map((val) => (
              <Typography
                key={val.slug}
                onClick={() => handleSolutionLinkClick(val.slug)}
                sx={linkStyles}
              >
                {val.title}
              </Typography>
            ))}
          </Box>
        </Box>

        {/* Services */}
        <Box>
          <Box>
            <Typography sx={{ ...footerTitleStyles, pl: { xs: 0, md: 6 } }}>Services</Typography>
            <Box
              sx={{
                display: "flex",
                gap: 1.5,
                flexDirection: "column",
                mt: 1.5,
                borderLeft: { xs: "none", md: "1px solid rgba(193,193,193,1)" },
                pl: { xs: 0, md: 6 },
              }}
            >
              {servicesCardsData.map((val) => (
                <Typography
                  key={val.slug}
                  onClick={() => handleServiceLinkClick(val.slug)}
                  sx={linkStyles}
                >
                  {val.title}
                </Typography>
              ))}
            </Box>
          </Box>
          <Box>
            <Typography
              sx={{ ...footerTitleStyles, cursor: "pointer", mt: 1, pl: { xs: 0, md: 6 } }}
              onClick={() => router.push("/blog")}
            >
              Blog
            </Typography>
          </Box>
        </Box>
      </Box>

      <ContactInfo />
    </Box>
  );
};

export default Footer;
