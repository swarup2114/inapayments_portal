// // ServiceScreen.jsx  ← this is a CLIENT component, so metadata must be in the PAGE file

// "use client";
// import React from "react";
// import { Box, Typography, IconButton, LinearProgress } from "@mui/material";
// import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
// import CheckIcon from "@mui/icons-material/Check";
// import { useParams } from "next/navigation";
// import { newserviceData } from "../../JsonData/servicesNewData";
// import CustomButton from "../../Components/SendMessageButton";
// import {
//   bodyTextRegularStyles,
//   homeTitleStyles,
//   solutionMainTitleStyle,
// } from "../../Styles/textStyle";
// import LocalOfferIcon from "@mui/icons-material/LocalOffer";
// import Image from "next/image";

// // ✅ Move this to a separate file or keep here for reference
// export const servicesSeoData = {
//   "1": {
//     title: "POS software development for Android - POS services",
//     desc: "ina Payments - Discover top-notch POS software development for Android.",
//   },
//   "2": {
//     title: "Fintech service provider - Fintech software development",
//     desc: "Discover innovative fintech software development solutions.",
//   },
//   "3": {
//     title: "PCI compliance testing - PCI DSS compliance consultation",
//     desc: "Achieve PCI compliance effortlessly with our specialized testing and consultation services.",
//   },
//   "4": {
//     title: "L2 certification tools for softpos - L3 certification tools for softpos",
//     desc: "Unlock the potential of your SoftPOS systems with our L2 and L3 certification tools.",
//   },
//   "5": {
//     title: "Domain Staffing Services for Fintech, Payments",
//     desc: "Top-tier domain staffing services tailored for fintech and payments.",
//   },
// };

// const CustomIconBullet = () => (
//   <Box
//     sx={{
//       width: { xs: 40, sm: 50, md: 54 },
//       height: { xs: 40, sm: 50, md: 54 },
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       flexShrink: 0,
//       background: "linear-gradient(180deg, #ADDEFF 0%, #FFBB96 100%)",
//       borderRadius: "50%",
//     }}
//   >
//     <KeyboardDoubleArrowRightIcon sx={{ color: "white", fontSize: { xs: 20, sm: 22, md: 24 } }} />
//   </Box>
// );

// const ServiceCard = ({ children, sx = {} }) => (
//   <Box
//     sx={{
//       flex: { xs: "1 1 100%", sm: "0 1 100%", md: "0 1 31%", lg: "0 1 17.5%" },
//       display: "flex",
//       flexDirection: "column",
//       alignItems: "flex-start",
//       borderRadius: "24px",
//       backgroundColor: "rgba(250, 250, 250, 1)",
//       transition: "all 0.3s ease",
//       minHeight: "100%",
//       ...sx,
//       "&:hover": {
//         backgroundColor: "rgba(255,255,255,1)",
//         ...sx["&:hover"],
//       },
//     }}
//   >
//     {children}
//   </Box>
// );

// const ServiceScreen = () => {
//   const { slug } = useParams();

//   const service = newserviceData.find((item) => item.slug === slug);
//   if (!service) return null;

//   const statusTab = service.tabsData.find((t) => t.id === 4);

//   // ✅ REMOVED <title> and <meta> from here — handled in page.js below

//   const renderTabContent = (tab) => {
//     switch (tab.id) {
//       case 0:
//         return (
//           <Box
//             sx={{
//               display: "flex",
//               flexWrap: "wrap",
//               gap: 2,
//               justifyContent: { xs: "start", sm: "center", md: "center", xl: "center" },
//               alignItems: "stretch",
//             }}
//           >
//             {tab.description.map((item, idx) => (
//               <ServiceCard key={idx} sx={{ p: { xs: 3, md: 4 } }}>
//                 <Box
//                   sx={{
//                     width: 50,
//                     height: 50,
//                     backgroundColor: "#fffefe",
//                     mb: 2,
//                     borderRadius: "12px",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     position: "relative",
//                   }}
//                 >
//                   <Image
//                     src={item.icon}
//                     alt="icon"
//                     // fill
//                     width={30}
//                     height={30}

//                     // style={{ objectFit: "contain",  }}
//                   />
//                 </Box>
//                 <Typography
//                   sx={{
//                     fontFamily: "Manrope, sans-serif",
//                     fontWeight: 700,
//                     fontSize: { xs: 18, md: 20 },
//                     mb: 1,
//                   }}
//                 >
//                   {item.title}
//                 </Typography>
//                 <Typography
//                   sx={{
//                     fontFamily: "Manrope, sans-serif",
//                     fontSize: "14px",
//                     color: "rgba(98,98,98,1)",
//                     flexGrow: 1,
//                     cursor: "pointer",
//                   }}
//                 >
//                   {item.description}
//                 </Typography>
//               </ServiceCard>
//             ))}
//           </Box>
//         );

//       case 1:
//         return (
//           <Box
//             sx={{
//               display: "flex",
//               flexDirection: { xs: "column", md: "row" },
//               flexWrap: "wrap",
//               gap: 2,
//             }}
//           >
//             <Box
//               sx={{
//                 flex: { xs: "1 1 100%", md: "0 1 64%", lg: "0 1 55%" },
//                 p: "4%",
//                 borderRadius: 3,
//                 backgroundColor: "rgba(35,34,34,1)",
//                 display: "flex",
//                 flexDirection: "column",
//                 justifyContent: "center",
//                 gap: 3,
//               }}
//             >
//               <Typography
//                 sx={{
//                   color: "#FFF",
//                   fontFamily: "Manrope",
//                   fontSize: { xs: 28, md: 40, lg: 48 },
//                   fontWeight: 600,
//                 }}
//               >
//                 {tab.title}
//               </Typography>
//               <Box>
//                 <CustomButton value="Book Demo" />
//               </Box>
//             </Box>

//             {tab.description.map((item, idx) => (
//               <Box
//                 key={idx}
//                 sx={{
//                   flex: { xs: "1 1 100%", sm: "0 1 48%", md: "0 1 32%", lg: "0 0 25%" },
//                   p: "3%",
//                   borderRadius: "24px",
//                   backgroundColor: "#fff",
//                   boxShadow: "0px 13px 100px 0px rgba(199, 199, 199, 0.25)",
//                 }}
//               >
//                 <CustomIconBullet />
//                 <Typography
//                   sx={{
//                     fontFamily: "Manrope, sans-serif",
//                     fontSize: "14px",
//                     color: "rgba(98,98,98,1)",
//                     WebkitLineClamp: 3,
//                     WebkitBoxOrient: "vertical",
//                     cursor: "pointer",
//                     mt: 2,
//                   }}
//                 >
//                   {item.description}
//                 </Typography>
//               </Box>
//             ))}
//           </Box>
//         );

//       case 2:
//         return (
//           <Box
//             sx={{
//               display: "flex",
//               flexDirection: { xs: "column", lg: "row" },
//               justifyContent: "space-between",
//               gap: 2,
//             }}
//           >
//             <Box sx={{ flex: 1 }}>
//               <Typography
//                 sx={{ ...homeTitleStyles, textAlign: "left", fontSize: { xs: 24, md: 40 } }}
//               >
//                 {tab.title}
//               </Typography>
//               <Box sx={{ mt: 4 }}>
//                 {tab.description.map((point, idx) => (
//                   <Box key={idx} sx={{ display: "flex", alignItems: "flex-start", mb: 2, gap: 2 }}>
//                     <IconButton
//                       sx={{ backgroundColor: "primary.main", height: 24, width: 24, mt: 0.5 }}
//                     >
//                       <CheckIcon sx={{ color: "#fff", fontSize: 14 }} />
//                     </IconButton>
//                     <Typography sx={{ ...bodyTextRegularStyles, textAlign: "left" }}>
//                       {point}
//                     </Typography>
//                   </Box>
//                 ))}
//               </Box>
//             </Box>

//             <Box
//               sx={{
//                 flex: 1,
//                 maxWidth: 700,
//                 borderRadius: "24px",
//                 border: "1px solid #E0E0E0",
//                 backgroundColor: "rgba(255, 255, 255, 1)",
//                 p: 4,
//                 fontFamily: "Manrope, sans-serif",
//               }}
//             >
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   mb: 3,
//                 }}
//               >
//                 <Typography
//                   sx={{
//                     fontFamily: "Manrope, sans-serif",
//                     fontWeight: 700,
//                     fontSize: { xs: "14px", md: "16px" },
//                     color: "rgba(98, 98, 98, 1)",
//                   }}
//                 >
//                   {statusTab?.title}
//                 </Typography>
//                 {/* <Typography
//                   sx={{
//                     backgroundColor: "#E8F5E9",
//                     border: "1px solid #4CAF50",
//                     borderRadius: "20px",
//                     px: 2,
//                     py: 0.5,
//                     color: "#2E7D32",
//                     fontSize: { xs: "12px", md: "16px" },
//                   }}
//                 >
//                   Operational
//                 </Typography> */}
//               </Box>

//               <Box sx={{ borderTop: "1px solid #EEE", mb: 4 }} />

//               <Box sx={{ display: "flex", flexWrap: "wrap", position: "relative" }}>
//                 {statusTab.description.slice(0, 4).map((item, idx) => (
//                   <Box
//                     key={idx}
//                     sx={{
//                       width: "50%",
//                       py: 1,
//                       textAlign: "center",
//                       position: "relative",
//                       "&:nth-of-type(odd)::after": {
//                         content: '""',
//                         position: "absolute",
//                         right: 0,
//                         top: "10%",
//                         height: "80%",
//                         width: "1px",
//                         background: "linear-gradient(to bottom, transparent, #DDD, transparent)",
//                       },
//                       "&:nth-of-type(-n+2)::before": {
//                         content: '""',
//                         position: "absolute",
//                         bottom: 0,
//                         left: "10%",
//                         width: "80%",
//                         height: "1px",
//                         background: "linear-gradient(to right, transparent, #DDD, transparent)",
//                       },
//                     }}
//                   >
//                     <Typography
//                       sx={{
//                         fontFamily: "Manrope, sans-serif",
//                         // fontWeight: 700,
//                         fontSize: 16,
//                         color: "rgba(35, 34, 34, 1)",
//                         mb: 2,
//                       }}
//                     >
//                       {item.value}
//                     </Typography>
//                     <Typography
//                       sx={{
//                         fontFamily: "Manrope, sans-serif",
//                         fontWeight: 400,
//                         fontSize: { xs: "10px", md: "14px" },
//                         color: "rgba(98, 98, 98, 1)",
//                       }}
//                     >
//                       {item.label}
//                     </Typography>
//                   </Box>
//                 ))}
//               </Box>

//               {/* {statusTab.description[4] && (
//                 <Box sx={{ mt: 4, pt: 2, borderTop: "1px solid #EEE" }}>
//                   <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.5 }}>
//                     <Typography
//                       sx={{
//                         fontFamily: "Manrope, sans-serif",
//                         fontWeight: 500,
//                         fontSize: { xs: "14px", md: "16px" },
//                         color: "rgba(35, 34, 34, 1)",
//                       }}
//                     >
//                       {statusTab.description[4].label}
//                     </Typography>
//                     <Typography
//                       sx={{ fontSize: { xs: "14px", md: "16px" }, color: "rgba(35, 34, 34, 1)" }}
//                     >
//                       {statusTab.description[4].value}
//                     </Typography>
//                   </Box>
//                   <LinearProgress
//                     variant="determinate"
//                     value={statusTab.description[4].value === "Fast" ? 90 : 85}
//                     sx={{
//                       height: 10,
//                       borderRadius: 5,
//                       backgroundColor: "#E3F2FD",
//                       "& .MuiLinearProgress-bar": { backgroundColor: "#0089FF" },
//                     }}
//                   />
//                 </Box>
//               )} */}
//             </Box>
//           </Box>
//         );

//       default:
//         return null;
//     }
//   };

//   return (
//     <>
//       {/* Banner Section */}
//       <Box sx={{ position: "relative", width: "100%", overflow: "hidden" }}>
//         <Box
//           sx={{
//             position: "relative",
//             width: "100%",
//             aspectRatio: { xs: "1440 / 850", md: "1440 / 650" },
//           }}
//         >
//           <Image
//             src={service.img.src}
//             alt={`${service.title} Banner`} // Better for SEO than "Service Banner"
//             fill
//             priority // Critical for hero/banner images to load immediately
//             sizes="100vw"
//             style={{
//               objectFit: "cover",
//             }}
//           />
//         </Box>
//         <Box
//           sx={{
//             position: "absolute",
//             inset: 0,
//             background: "rgba(0, 0, 0, 0.45)",
//             px: "5%",
//             display: "flex",
//             alignItems: "center",
//             height: "99.5%",
//           }}
//         >
//           <Typography
//             sx={{ ...solutionMainTitleStyle, color: "#fff", width: { xs: "100%", md: "70%" } }}
//           >
//             {service.title}
//           </Typography>
//         </Box>
//       </Box>

//       {/* Intro Section */}
//       <Box sx={{ textAlign: "center", mt: "5%", px: "8%" }}>
//         <Typography sx={homeTitleStyles}>What We Do</Typography>
//         <Typography sx={{ ...bodyTextRegularStyles, mt: 2, mx: "auto", maxWidth: "800px" }}>
//           {service.description}
//         </Typography>
//       </Box>

//       {/* Tabs Content */}
//       <Box
//         sx={{
//           px: { xs: 2, md: 10, xl: 20 },
//           py: "5%",
//           display: "flex",
//           flexDirection: "column",
//           gap: 10,
//         }}
//       >
//         {service.tabsData.map((tab) => (
//           <React.Fragment key={tab.id}>{renderTabContent(tab)}</React.Fragment>
//         ))}
//       </Box>
//     </>
//   );
// };

// export default ServiceScreen;

"use client";
import React from "react";
import { Box, Typography, IconButton, LinearProgress } from "@mui/material";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
import CheckIcon from "@mui/icons-material/Check";
import CustomButton from "../../Components/SendMessageButton";
import {
  bodyTextRegularStyles,
  homeTitleStyles,
  solutionMainTitleStyle,
} from "../../Styles/textStyle";
import Image from "next/image";

const CustomIconBullet = () => (
  <Box
    sx={{
      width: { xs: 40, sm: 50, md: 54 },
      height: { xs: 40, sm: 50, md: 54 },
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      background: "linear-gradient(180deg, #ADDEFF 0%, #FFBB96 100%)",
      borderRadius: "50%",
    }}
  >
    <KeyboardDoubleArrowRightIcon sx={{ color: "white", fontSize: { xs: 20, sm: 22, md: 24 } }} />
  </Box>
);

const ServiceCard = ({ children, sx = {} }) => (
  <Box
    sx={{
      flex: { xs: "1 1 100%", sm: "0 1 100%", md: "0 1 31%", lg: "0 1 17.5%" },
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      borderRadius: "24px",
      backgroundColor: "rgba(250, 250, 250, 1)",
      transition: "all 0.3s ease",
      minHeight: "100%",
      ...sx,
      "&:hover": {
        backgroundColor: "rgba(255,255,255,1)",
        ...sx["&:hover"],
      },
    }}
  >
    {children}
  </Box>
);

const ServiceScreen = ({ service, slug }) => {
  const statusTab = service.tabsData.find((t) => t.id === 4);

  const renderTabContent = (tab) => {
    switch (tab.id) {
      case 0:
        return (
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 2,
              justifyContent: { xs: "start", sm: "center", md: "center", xl: "center" },
              alignItems: "stretch",
            }}
          >
            {tab.description.map((item, idx) => (
              <ServiceCard key={idx} sx={{ p: { xs: 3, md: 4 } }}>
                <Box
                  sx={{
                    width: 50,
                    height: 50,
                    backgroundColor: "#fffefe",
                    mb: 2,
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                  }}
                >
                  <Image
                    src={item.icon}
                    alt="icon"
                    width={30}
                    height={30}
                  />
                </Box>
                <Typography
                  sx={{
                    fontFamily: "Manrope, sans-serif",
                    fontWeight: 700,
                    fontSize: { xs: 18, md: 20 },
                    mb: 1,
                  }}
                >
                  {item.title}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "Manrope, sans-serif",
                    fontSize: "14px",
                    color: "rgba(98,98,98,1)",
                    flexGrow: 1,
                    cursor: "pointer",
                  }}
                >
                  {item.description}
                </Typography>
              </ServiceCard>
            ))}
          </Box>
        );

      case 1:
        return (
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Box
              sx={{
                flex: { xs: "1 1 100%", md: "0 1 64%", lg: "0 1 55%" },
                p: "4%",
                borderRadius: 3,
                backgroundColor: "rgba(35,34,34,1)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 3,
              }}
            >
              <Typography
                sx={{
                  color: "#FFF",
                  fontFamily: "Manrope",
                  fontSize: { xs: 28, md: 40, lg: 48 },
                  fontWeight: 600,
                }}
              >
                {tab.title}
              </Typography>
              <Box>
                <CustomButton value="Book Demo" />
              </Box>
            </Box>

            {tab.description.map((item, idx) => (
              <Box
                key={idx}
                sx={{
                  flex: { xs: "1 1 100%", sm: "0 1 48%", md: "0 1 32%", lg: "0 0 25%" },
                  p: "3%",
                  borderRadius: "24px",
                  backgroundColor: "#fff",
                  boxShadow: "0px 13px 100px 0px rgba(199, 199, 199, 0.25)",
                }}
              >
                <CustomIconBullet />
                <Typography
                  sx={{
                    fontFamily: "Manrope, sans-serif",
                    fontSize: "14px",
                    color: "rgba(98,98,98,1)",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    cursor: "pointer",
                    mt: 2,
                  }}
                >
                  {item.description}
                </Typography>
              </Box>
            ))}
          </Box>
        );

      case 2:
        return (
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", lg: "row" },
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Box sx={{ flex: 1 }}>
              <Typography
                sx={{ ...homeTitleStyles, textAlign: "left", fontSize: { xs: 24, md: 40 } }}
              >
                {tab.title}
              </Typography>
              <Box sx={{ mt: 4 }}>
                {tab.description.map((point, idx) => (
                  <Box key={idx} sx={{ display: "flex", alignItems: "flex-start", mb: 2, gap: 2 }}>
                    <IconButton
                      sx={{ backgroundColor: "primary.main", height: 24, width: 24, mt: 0.5 }}
                    >
                      <CheckIcon sx={{ color: "#fff", fontSize: 14 }} />
                    </IconButton>
                    <Typography sx={{ ...bodyTextRegularStyles, textAlign: "left" }}>
                      {point}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            <Box
              sx={{
                flex: 1,
                maxWidth: 700,
                borderRadius: "24px",
                border: "1px solid #E0E0E0",
                backgroundColor: "rgba(255, 255, 255, 1)",
                p: 4,
                fontFamily: "Manrope, sans-serif",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 3,
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Manrope, sans-serif",
                    fontWeight: 700,
                    fontSize: { xs: "14px", md: "16px" },
                    color: "rgba(98, 98, 98, 1)",
                  }}
                >
                  {statusTab?.title}
                </Typography>
              </Box>

              <Box sx={{ borderTop: "1px solid #EEE", mb: 4 }} />

              <Box sx={{ display: "flex", flexWrap: "wrap", position: "relative" }}>
                {statusTab.description.slice(0, 4).map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      width: "50%",
                      py: 1,
                      textAlign: "center",
                      position: "relative",
                      "&:nth-of-type(odd)::after": {
                        content: '""',
                        position: "absolute",
                        right: 0,
                        top: "10%",
                        height: "80%",
                        width: "1px",
                        background: "linear-gradient(to bottom, transparent, #DDD, transparent)",
                      },
                      "&:nth-of-type(-n+2)::before": {
                        content: '""',
                        position: "absolute",
                        bottom: 0,
                        left: "10%",
                        width: "80%",
                        height: "1px",
                        background: "linear-gradient(to right, transparent, #DDD, transparent)",
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "Manrope, sans-serif",
                        fontSize: 16,
                        color: "rgba(35, 34, 34, 1)",
                        mb: 2,
                      }}
                    >
                      {item.value}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "Manrope, sans-serif",
                        fontWeight: 400,
                        fontSize: { xs: "10px", md: "14px" },
                        color: "rgba(98, 98, 98, 1)",
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {/* Banner Section */}
      <Box sx={{ position: "relative", width: "100%", overflow: "hidden" }}>
        <Box
          sx={{
            position: "relative",
            width: "100%",
            aspectRatio: { xs: "1440 / 850", md: "1440 / 650" },
          }}
        >
          <Image
            src={service.img.src}
            alt={`${service.title} Banner`}
            width={800}
            height={386}
            priority={false}
            sizes="100vw"
            loading="lazy"
            quality={70}
            style={{
              objectFit: "cover",
              width: "100%",
              height: "100%",
            }}
          />
        </Box>
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "rgba(0, 0, 0, 0.45)",
            px: "5%",
            display: "flex",
            alignItems: "center",
            height: "99.5%",
          }}
        >
          <Typography
            component="h1"
            sx={{ ...solutionMainTitleStyle, color: "#fff", width: { xs: "100%", md: "70%" } }}
          >
            {service.title}
          </Typography>
        </Box>
      </Box>

      {/* Intro Section */}
      <Box sx={{ textAlign: "center", mt: "5%", px: "8%" }}>
        <Typography sx={homeTitleStyles}>What We Do</Typography>
        <Typography sx={{ ...bodyTextRegularStyles, mt: 2, mx: "auto", maxWidth: "800px" }}>
          {service.description}
        </Typography>
      </Box>

      {/* Tabs Content */}
      <Box
        sx={{
          px: { xs: 2, md: 10, xl: 20 },
          py: "5%",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        {service.tabsData.map((tab) => (
          <React.Fragment key={tab.id}>{renderTabContent(tab)}</React.Fragment>
        ))}
      </Box>
    </>
  );
};

export default ServiceScreen;
