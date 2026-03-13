import { Box, IconButton } from "@mui/material";
import { navigationLinks } from "../constants/navigation";
import { AuthButton } from "./AuthButton";
import { NavItem } from "./NavItem";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { isMemberAuthenticated, logoutMember } from "../utils/auth";

const MemberSection = () => (
  <Box className="relative group">
    <IconButton
      className="text-white font-bold relative inline-block hover:text-white transition
        after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-0
        after:h-0.5 after:w-full after:bg-white
        after:scale-x-0 after:origin-center
        after:transition-transform after:duration-300
        hover:after:scale-x-100"
      onClick={() => {}}
    >
      <AccountCircleIcon className="text-white" />
    </IconButton>
    <Box
      className="absolute right-0 mt-2 bg-white rounded-lg shadow-lg
    opacity-0 invisible translate-y-2
    group-hover:opacity-100 group-hover:visible group-hover:translate-y-0
    transition-all duration-200 z-50"
    >
      <div
        className="block font-bold px-4 py-2 hover:bg-gray-100 rounded-lg cursor-pointer"
        onClick={() => logoutMember()}
      >
        KELUAR
      </div>
    </Box>
  </Box>
);

export const NavLink = () => (
  <nav className="hidden md:flex gap-10 items-center">
    {navigationLinks.map((link) => (
      <NavItem key={link.name} link={link} />
    ))}
    {isMemberAuthenticated() ? <MemberSection /> : <AuthButton />}
  </nav>
);
