import { Box } from "@mui/material";
import { Link } from "react-router-dom";
import type { NavigationLink } from "../interfaces/navigation";

export const NavSubMenu = ({ subLinks }: { subLinks: NavigationLink[] }) => (
  <Box
    className="absolute left-0 mt-2 w-40 bg-white rounded-lg shadow-lg
    opacity-0 invisible translate-y-2
    group-hover:opacity-100 group-hover:visible group-hover:translate-y-0
    transition-all duration-200 z-50"
  >
    {subLinks.map((subLink) => (
      <Link
        key={subLink.name}
        to={subLink.path || "#"}
        className="block font-bold px-4 py-2 hover:bg-gray-100 rounded-lg"
      >
        {subLink.name}
      </Link>
    ))}
  </Box>
);
