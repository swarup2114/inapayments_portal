


"use client";

import React, { useState, useRef, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  AppBar,
  Toolbar,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import { motion, AnimatePresence } from "framer-motion";

import logo from "../Assests/inalogo.png";
import menuIcon from "../Assests/Icons/menu.svg";

import CustomButton from "./SendMessageButton";
import MegaMenuPortal from "../MegaMenu";
import dynamic from "next/dynamic";

const SolutionsFlex = dynamic(
  () => import("../Pages/SolutionComponents/SolutionHeader")
);
const ServicesHeader = dynamic(
  () => import("../Pages/ServicesPages/ServicesHeader")
);

const Header = () => {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  // ✅ Ref to hold the close-delay timer
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  // ✅ Cancel any pending close
  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  // ✅ Schedule close with a short delay (enough to cross the gap)
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => {
      setHoveredMenu(null);
      setHoveredItem(null);
    }, 100); // 100ms grace period — adjust if needed
  };

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Solutions", path: "/solutions", hasDropdown: true },
    { label: "Services", path: "/services", hasDropdown: true },
    { label: "Careers", path: "/careers" },
    { label: "Contact us", path: "/contact-us" },
  ];

  return (
    <Box sx={{ position: "relative", width: "100%", zIndex: 2000 }}>
      {/* HEADER */}
      <AppBar
        // position="static"
        position="fixed"
        sx={{
          backgroundColor: "#fff",
          borderBottom: "1px solid #e0e0e0",
          boxShadow: "none",
          top: 0,
          left: 0,
          right: 0,
        }}
      >
        <Toolbar
          sx={{
            justifyContent: { xs: "space-between", md: "space-around" },
            py: "16px",
            px: "16px",
          }}
        >
          {/* LOGO */}
          <Link href="/" style={{ display: "flex", alignItems: "center" }}>
            <Image
              src={logo}
              alt="Company Logo"
              width={160}
              height={40}

              sizes="(max-width: 768px) 120px, 160px"
              style={{ height: "auto" }}
            />
          </Link>

          {/* DESKTOP NAV */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: "32px" }}>
            {navItems.map((item) => {
              const isActive =
                pathname === item.path ||
                (item.path !== "/" && pathname.startsWith(item.path));

              const isHovered = hoveredItem === item.label;

              return (
                <Box
                  key={item.label}
                  onMouseEnter={() => {
                    // ✅ Cancel any scheduled close immediately
                    cancelClose();
                    setHoveredItem(item.label);
                    if (item.hasDropdown) {
                      setHoveredMenu(item.label);
                    } else {
                      // Non-dropdown items should close any open mega menu
                      setHoveredMenu(null);
                    }
                  }}
                  onMouseLeave={() => {
                    setHoveredItem(null);
                    if (item.hasDropdown) {
                      // ✅ Don't close immediately — give mouse time to reach the mega menu
                      scheduleClose();
                    }
                  }}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    height: "60px",
                  }}
                >
                  <Link href={item.path} style={{ textDecoration: "none" }}>
                    <Button
                      disableRipple
                      sx={{
                        textTransform: "none",
                        fontSize: "16px",
                        fontWeight: isActive ? 700 : 500,
                        p: 0,
                        minWidth: 0,
                        height: "24px",
                        overflow: "hidden",
                        color: isActive
                          ? "#0094F8"
                          : isHovered
                            ? "#0094F8"
                            : "#000",
                      }}
                    >
                      {/* TEXT ANIMATION */}
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          height: "24px",
                          transition: "transform 0.3s ease",
                          transform:
                            isActive || isHovered
                              ? "translateY(-24px)"
                              : "translateY(0)",
                        }}
                      >
                        <Box sx={{ height: "24px", lineHeight: "24px" }}>
                          {item.label}
                        </Box>

                        <Box
                          sx={{
                            height: "24px",
                            lineHeight: "24px",
                            color: "#0094F8",
                          }}
                        >
                          {item.label}
                        </Box>
                      </Box>
                    </Button>
                  </Link>
                </Box>
              );
            })}
          </Box>

          {/* RIGHT */}
          <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Box sx={{ display: { xs: "none", md: "block" } }}>
              <CustomButton value="Book Demo" />
            </Box>

            {/* MOBILE MENU ICON */}
            <IconButton
              onClick={handleDrawerToggle}
              sx={{ display: { md: "none" } }}
            >
              {mobileOpen ? (
                <CloseIcon />
              ) : (
                <Image src={menuIcon} alt="menu" width={24} height={24} />
              )}
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* MEGA MENU */}
      <AnimatePresence>
        {hoveredMenu &&
          (hoveredMenu === "Solutions" || hoveredMenu === "Services") && (
            <MegaMenuPortal>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                // ✅ Keep menu open when mouse is inside it
                onMouseEnter={cancelClose}
                // ✅ Close when mouse leaves the mega menu entirely
                onMouseLeave={scheduleClose}
                style={{
                  position: "fixed",
                  top: "80px",
                  left: 0,
                  width: "100%",
                  backgroundColor: "#fff",
                  boxShadow: "0px 10px 25px rgba(0,0,0,0.08)",
                  zIndex: 2000,
                }}
              >
                {hoveredMenu === "Solutions" ? (
                  <SolutionsFlex onClose={() => setHoveredMenu(null)} />
                ) : (
                  <ServicesHeader onClose={() => setHoveredMenu(null)} />
                )}
              </motion.div>
            </MegaMenuPortal>
          )}
      </AnimatePresence>

      {/* MOBILE DRAWER */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          "& .MuiDrawer-paper": {
            width: "100%",
          },
        }}
      >
        <Box sx={{ p: 2, display: "flex", justifyContent: "space-between" }}>
          <Image src={logo} alt="logo" width={120} height={40} style={{ height: "auto" }} />
          <IconButton onClick={handleDrawerToggle}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider />

        {/* MOBILE NAV FIXED */}
        <List>
          {navItems.map((item) => (
            <ListItem key={item.label} disablePadding>
              <ListItemButton
                component={Link}
                href={item.path}
                onClick={handleDrawerToggle}
              >
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: "18px",
                    fontWeight: 500,
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </Box>
  );
};

export default Header;