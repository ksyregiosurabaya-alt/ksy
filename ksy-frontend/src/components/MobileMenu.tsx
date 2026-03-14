import { Box, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { navigationLinks } from "../constants/navigation";
import { Logo } from "./Logo";
import { NavItem } from "./NavItem";
import { AuthButton } from "./AuthButton";
import { isMemberAuthenticated } from "../utils/auth";

export const MobileMenu = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (value: boolean) => void;
}) => (
  <>
    {open && (
      <Box
        className="fixed inset-0 bg-black/40 z-40 md:hidden"
        onClick={() => setOpen(false)}
      />
    )}
    <Box
      className={`fixed top-0 right-0 h-full w-full bg-[#D12648] z-50
      transform transition-transform duration-300 md:hidden
      ${open ? "translate-x-0" : "translate-x-full"}`}
    >
      <Box className="flex justify-between items-center p-6">
        <Logo />
        <IconButton onClick={() => setOpen(false)}>
          <CloseIcon className="text-white" />
        </IconButton>
      </Box>
      {isMemberAuthenticated() && (
        <>
          <h2 className="text-white px-6 font-bold">
            SELAMAT DATANG, {localStorage.getItem("memberName")}
          </h2>
          <hr className="border-[#C6C6C6] m-6" />
        </>
      )}
      <nav className="flex flex-col gap-6 px-6 text-white font-bold">
        {navigationLinks.map((link) => (
          <NavItem key={link.name} link={link} isMobile />
        ))}
        <AuthButton />
      </nav>
    </Box>
  </>
);
