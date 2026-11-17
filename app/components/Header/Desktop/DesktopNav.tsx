import React, { useState, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Box, Button, Menu, MenuItem, Tooltip } from "@mui/material";
import { KeyboardArrowDown } from "@mui/icons-material";

const DesktopNav = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setHoveredMenu(null);
  };

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Solutions", path: "/solutions", hasDropdown: true },
    { label: "Services", path: "/services", hasDropdown: true },
    { label: "Careers", path: "/careers" },
    { label: "Contact us", path: "/contact-us" },
  ];

  return (
    <Box
      onMouseLeave={handleMenuClose}
      sx={{ display: { xs: "none", md: "flex" }, gap: { md: "20px", lg: "40px" } }}
    >
      {navItems.map((item) => {
        const isActive = pathname === item.path;
        const isHovered = hoveredMenu === item.label;

        return (
          <Box
            key={item.label}
            onMouseEnter={() => setHoveredMenu(item.label)}
            sx={{
              height: "60px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Link href={item.path} style={{ textDecoration: "none" }}>
              <Button
                aria-controls={item.hasDropdown ? "desktop-menu" : undefined}
                aria-haspopup={item.hasDropdown}
                onMouseEnter={item.hasDropdown ? handleMenuOpen : undefined}
                onFocus={item.hasDropdown ? handleMenuOpen : undefined}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    handleMenuOpen(e);
                  }
                }}
                disableRipple
                sx={{
                  textTransform: "none",
                  fontSize: "18px",
                  fontWeight: isActive ? 700 : 500,
                  p: 0,
                  minWidth: 0,
                  height: "26px",
                  overflow: "hidden",
                  backgroundColor: "transparent",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    transition:
                      "transform 0.4s cubic-bezier(0.645, 0.045, 0.355, 1)",
                    transform:
                      isActive || isHovered
                        ? "translateY(-100%)"
                        : "translateY(0%)",
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      height: "26px",
                      lineHeight: "26px",
                      color: "#000",
                    }}
                  >
                    {item.label}
                  </Box>
                  <Box
                    component="span"
                    sx={{
                      height: "26px",
                      lineHeight: "26px",
                      color: "#0094F8",
                    }}
                  >
                    {item.label}
                  </Box>
                </Box>
                {item.hasDropdown && (
                  <Tooltip title="Open menu" placement="bottom">
                    <KeyboardArrowDown
                      sx={{
                        color: "#000",
                        marginLeft: "4px",
                      }}
                    />
                  </Tooltip>
                )}
              </Button>
            </Link>
            {item.hasDropdown && (
              <Menu
                id="desktop-menu"
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
              >
                <MenuItem onClick={() => router.push("/solutions")}>
                  Solutions
                </MenuItem>
                <MenuItem onClick={() => router.push("/services")}>
                  Services
                </MenuItem>
              </Menu>
            )}
          </Box>
        );
      })}
    </Box>
  );
};

export default DesktopNav;