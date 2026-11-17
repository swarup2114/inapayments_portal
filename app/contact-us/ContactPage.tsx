"use client";

import React, { useState, useRef } from "react";
import { Box, Typography, TextField } from "@mui/material";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import InaMap from "./InaMap";
import PartnerCounts from "../HomepageComponents/PartnerCounts";
import WorldMap from "./WorldMap";
import SubmitButton from "../../Components/SubmitBtn";

const ContactForm: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    country: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    let cleanedValue = value
      .replace(/\s+/g, " ")
      .replace(/^\s+/, "");
    setFormData((prev) => ({ ...prev, [name]: cleanedValue }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { fullName, email, phoneNumber, country, message } = formData;

    if (!fullName || !email || !phoneNumber || !country || !message) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('fullName', fullName);
      formDataToSend.append('email', email);
      formDataToSend.append('phoneNumber', phoneNumber);
      formDataToSend.append('country', country);
      formDataToSend.append('message', message);

      // Use mock endpoint for local development, real PHP for production
      const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      const endpoint = isLocal ? '/contact-mock.php' : '/contact.php';

      const response = await fetch(endpoint, {
        method: 'POST',
        body: formDataToSend,
      });

      const result = await response.json();

      if (result.success) {
        toast.success("Message sent successfully!");
        setFormData({
          fullName: "",
          email: "",
          phoneNumber: "",
          country: "",
          message: "",
        });
      } else {
        toast.error(result.message || "Failed to send message. Please try again later.");
      }
    } catch (error) {
      toast.error("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const textFieldStyles = {
    InputLabelProps: {
      sx: {
        color: "rgba(98, 98, 98, 1)",
        "&.Mui-focused": { color: "rgba(98, 98, 98, 1)" },
      },
    },
    sx: {
      "& .MuiInput-underline:before": {
        borderBottomColor: "rgba(98, 98, 98, 1)",
      },
      "& .MuiInput-underline:hover:not(.Mui-disabled):before": {
        borderBottomColor: "rgba(98, 98, 98, 1)",
      },
      "& .MuiInput-underline:after": {
        borderBottomColor: "rgba(98, 98, 98, 1)",
      },
    },
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />

      <Box
        component="section"
        sx={{
          background: "linear-gradient(180deg, #C2E6FF 0%, #FFDAC6 100%)",
          minHeight: "600px",
          px: { xs: 2, md: 10, xl: 20 },
          py: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <Typography
          variant="h1"
          sx={{
            fontFamily: "Manrope, sans-serif",
            fontWeight: 700,
            fontSize: { xs: 30, md: "64px" },
            color: "#232222",
            mb: 2,
          }}
        >
          Get in Touch
        </Typography>

        <Typography
          sx={{
            fontFamily: "Manrope, sans-serif",
            fontSize: { xs: 14, md: "18px" },
            color: "#404040",
            width: { xs: "100%", md: "70%" },
            mb: 6,
          }}
        >
          We value your feedback and inquiries. Get in touch with our committed support team for any
          assistance.
        </Typography>

        {/* FORM */}
        <Box
          component="form"
          ref={formRef}
          onSubmit={handleSubmit}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 4,
            width: "100%",
            maxWidth: "1000px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 4,
            }}
          >
            <TextField
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              variant="standard"
              fullWidth
              required
              {...textFieldStyles}
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              variant="standard"
              fullWidth
              required
              {...textFieldStyles}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 4,
            }}
          >
            <TextField
              label="Phone Number"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              variant="standard"
              fullWidth
              required
              type="tel"
              {...textFieldStyles}
            />
            <TextField
              label="Country"
              name="country"
              value={formData.country}
              onChange={handleChange}
              variant="standard"
              fullWidth
              required
              {...textFieldStyles}
            />
          </Box>

          <TextField
            label="Message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            variant="standard"
            fullWidth
            required
            multiline
            rows={3}
            {...textFieldStyles}
          />

          {/* ✅ FIXED BUTTON (NO nested button) */}
          <Box
            sx={{
              display: "flex",
              justifyContent: { xs: "center", md: "flex-end" },
            }}
          >
            <SubmitButton value={isSubmitting ? "Sending..." : "Submit"} />
          </Box>
        </Box>
      </Box>

      <WorldMap />
      <InaMap />
      <PartnerCounts />
    </>
  );
};

export default ContactForm;
