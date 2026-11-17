import { Box } from "@mui/material";

const InaMap = () => {
  return (
    <Box sx={{  height: {xs:400,md:800} ,px:{xs:2,md:10,xl:20}}}>
      <iframe
        title="Ina Payments Software Location"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.226071874582!2d77.7469963!3d13.0674465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae055519555555%3A0xe18974a47cb6d53c!2sIna%20Payments%20Software%20PVT.%20LTD!5e0!3m2!1sen!2sin!4v1703452800000!5m2!1sen!2sin"
      ></iframe>
    </Box>
  );
};

export default InaMap;
