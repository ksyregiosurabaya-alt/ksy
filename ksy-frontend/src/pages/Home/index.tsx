import { Box, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { NavLink } from "../../components/NavLink";
import { useState } from "react";
import { Logo } from "../../components/Logo";
import { MobileMenu } from "../../components/MobileMenu";

export default function Home() {
  const [open, setOpen] = useState(false);
  return (
    <Box
      component="main"
      className="min-h-screen bg-white flex flex-col w-full"
    >
      <Box className="h-25 bg-[#1D2025]/80 flex justify-center shrink-0">
        <Box className="flex items-center justify-between w-full max-w-360 mx-10">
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
    </Box>
  );
}
