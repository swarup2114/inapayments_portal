"use client";

import React, { useState, useRef } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Stack,
  IconButton,
  Paper,
  InputAdornment,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailjs from "@emailjs/browser";

// ✅ Props Type
type Props = {
  jobTitle: string;
};

const CareerApplyForm = ({ jobTitle }: Props) => {
  // ✅ Proper ref typing
  const formRef = useRef<HTMLFormElement | null>(null);

  // ✅ Form state typing
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    message: "",
  });

  // ✅ File typing
  const [resume, setResume] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  // 🔐 EmailJS Config
  const SERVICE_ID = "service_8v9e4wm";
  const TEMPLATE_ID = "template_8vrbm6f";
  const PUBLIC_KEY = "ibCi7JpfkPcjnrWoC";

  // ✅ Handle input change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Handle file upload safely
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Resume must be under 2MB");
      return;
    }

    setResume(file);
  };

  // ✅ Handle submit with proper typing
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.contact || !resume) {
      toast.error("Please fill all fields and upload resume");
      return;
    }

    setLoading(true);

    if (!formRef.current) return;

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        toast.success(`Application submitted for ${jobTitle}`);
        setFormData({ name: "", email: "", contact: "", message: "" });
        setResume(null);
        formRef.current?.reset();
      })
      .catch((error) => {
        console.error(error);
        toast.error("Failed to submit application");
      })
      .finally(() => setLoading(false));
  };

  return (
    <>
      <ToastContainer />

      <Paper
        elevation={0}
        sx={{
          maxWidth: 520,
          mx: "auto",
          p: { xs: 2.5, sm: 4 },
          borderRadius: 4,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.95), rgba(245,248,255,0.95))",
          border: "1px solid rgba(0,0,0,0.06)",
          backdropFilter: "blur(10px)",
        }}
      >
        <Typography
          variant="h5"
          sx={{ fontWeight: 700, mb: 0.5, textAlign: "center" }}
        >
          Apply for {jobTitle}
        </Typography>

        <Typography
          variant="body2"
          sx={{ color: "text.secondary", mb: 3, textAlign: "center" }}
        >
          We’ll get back to you shortly.
        </Typography>

        <Stack
          spacing={2.5}
          component="form"
          ref={formRef}
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="job-title" value={jobTitle} />
          <input
            type="hidden"
            name="time"
            value={new Date().toLocaleString()}
          />

          <TextField
            fullWidth
            placeholder="Full name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonOutlineIcon />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            placeholder="Email address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailOutlinedIcon />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            placeholder="Contact number"
            name="contact"
            type="tel"
            value={formData.contact}
            onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PhoneOutlinedIcon />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            placeholder="Your message"
            name="message"
            multiline
            rows={3}
            value={formData.message}
            onChange={handleChange}
          />

          <Box>
            <Button
              component="label"
              fullWidth
              variant="outlined"
              startIcon={<CloudUploadIcon />}
              sx={{
                py: 1.6,
                borderRadius: 3,
                borderStyle: "dashed",
                textTransform: "none",
                fontWeight: 600,
              }}
              disabled={loading}
            >
              {resume ? "Change Resume" : "Upload Resume (PDF / DOC)"}
              <input
                hidden
                type="file"
                name="resume"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
              />
            </Button>

            {resume && (
              <Box
                sx={{
                  mt: 1.5,
                  px: 1.5,
                  py: 1,
                  display: "flex",
                  alignItems: "center",
                  bgcolor: "rgba(0,0,0,0.04)",
                  borderRadius: 2,
                }}
              >
                <Typography variant="caption" sx={{ flexGrow: 1 }}>
                  {resume.name}
                </Typography>
                <IconButton size="small" onClick={() => setResume(null)}>
                  <DeleteIcon fontSize="small" color="error" />
                </IconButton>
              </Box>
            )}
          </Box>

          <Button
            type="submit"
            fullWidth
            disabled={loading}
            sx={{
              mt: 1,
              py: 1.6,
              borderRadius: 3,
              background:
                "linear-gradient(135deg, #0094F8 0%, #0066FF 100%)",
              color: "#fff",
              fontSize: 16,
              fontWeight: 600,
              textTransform: "none",
              boxShadow: "0 10px 25px rgba(0,148,248,0.3)",
              "&:hover": {
                boxShadow: "0 14px 32px rgba(0,148,248,0.4)",
              },
            }}
          >
            {loading ? "Submitting..." : "Submit Application"}
          </Button>
        </Stack>
      </Paper>
    </>
  );
};

export default CareerApplyForm;