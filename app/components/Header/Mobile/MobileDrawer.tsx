import React from "react";
import { useRouter } from "next/navigation";
import {
  Drawer,
  Box,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import Image from "next/image";
import logo from "../../Assests/inalogo.png";
import { motion } from "framer-motion";

const MobileDrawer = ({ open, onClose }) => {
  const router = useRouter();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Solutions", path: "/solutions" },
    { label: "Services", path: "/services" },
    { label: "Careers", path: "/careers" },
    { label: "Contact us", path: "/contact-us" },
  ];

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      sx={{
        display: { xs: "flex", md: "none" },
        "& .MuiDrawer-paper": {
          boxSizing: "border-box",
          width: "100%",
          backgroundColor: "#fff",
          overflow: "hidden",
        },
      }}
      ModalProps={{
        keepMounted: true,
      }}
      transitionDuration={400}
    >
      {/* DRAWER HEADER */}
      <Box
        sx={{
          p: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Image src={logo} alt="logo" height={40} style={{ width: "auto" }} />
        <IconButton
          onClick={onClose}
          aria-label="Close menu"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              onClose();
            }
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <Divider />

      {/* NAV ITEMS */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ duration: 0.4 }}
      >
        <List>
          {navItems.map((item) => (
            <ListItem key={item.label} disablePadding>
              <ListItemButton
                onClick={() => {
                  router.push(item.path);
                  onClose();
                }}
                sx={{
                  py: 2,
                  "&:hover": {
                    backgroundColor: "rgba(0, 148, 248, 0.05)",
                  },
                }}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    router.push(item.path);
                    onClose();
                  }
                }}
              >
                <ListItemText
                  primary={
                    <Typography variant="body1" fontWeight={500}>
                      {item.label}
                    </Typography>
                  }
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </motion.div>
    </Drawer>
  );
};

export default MobileDrawer;