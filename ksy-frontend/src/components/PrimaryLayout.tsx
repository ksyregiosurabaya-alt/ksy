import { Box, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";
import { Footer } from "./Footer";

interface PrimaryLayoutProps {
  background?: "primary" | "transparent";
  children: React.ReactNode;
}

export default function PrimaryLayout({
  background = "primary",
  children,
}: PrimaryLayoutProps) {
  const [open, setOpen] = useState(false);
  return (
    <Box
      component="main"
      className="min-h-screen bg-white flex flex-col w-full"
    >
      <Box
        className={`h-25 ${background === "primary" ? "bg-[#D12648]" : "bg-[#1D2025]/80"} flex justify-center shrink-0 fixed top-0 w-full z-50`}
      >
        <Box className="flex items-center justify-between w-full max-w-360 px-10">
          <Logo />
          <NavLink />
          <IconButton
            className="md:hidden!"
            onClick={() => setOpen(true)}
            sx={{ backgroundColor: "#D12648" }}
          >
            <MenuIcon className="text-white" />
          </IconButton>
          <MobileMenu open={open} setOpen={setOpen} />
        </Box>
      </Box>
      <Box className={`flex-1 ${background === "primary" ? "mt-24" : "mt-0"}`}>
        {children}
      </Box>
      <Footer />
    </Box>
  );
}
