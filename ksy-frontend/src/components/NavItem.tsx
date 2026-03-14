import { Box } from "@mui/material";
import { Link } from "react-router-dom";
import type { NavigationLink } from "../interfaces/navigation";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { NavSubMenu } from "./NavSubMenu";
import { useState } from "react";

const NavChildItem = ({ item }: { item: NavigationLink }) => (
  <Link className="font-bold" key={item.name} to={item.path || "#"}>
    {item.name}
  </Link>
);

export const NavItem = ({
  link,
  isMobile = false,
}: {
  link: NavigationLink;
  isMobile?: boolean;
}) => {
  const [open, setOpen] = useState(false);
  const hasSublinks = !!link.subLinks?.length;

  if (isMobile) {
    return (
      <Box>
        {hasSublinks ? (
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center justify-between w-full text-left font-bold"
          >
            {link.name}
            {hasSublinks && (
              <ExpandMoreIcon
                className={`transition-transform duration-300 ${
                  open ? "rotate-180" : ""
                }`}
              />
            )}
          </button>
        ) : (
          <Link to={link.path || "#"} className="font-bold">
            {link.name}
          </Link>
        )}
        {hasSublinks && (
          <Box
            className={`pl-4 mt-2 flex flex-col gap-2 text-sm font-normal overflow-hidden transition-all duration-300 ease-in-out
  ${open ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"}`}
          >
            {link.subLinks?.map((item) => (
              <NavChildItem key={item.name} item={item} />
            ))}
          </Box>
        )}
      </Box>
    );
  }

  return (
    <Box className="relative group">
      <Link
        to={link.path || "#"}
        className="text-white font-bold relative inline-block hover:text-white transition
        after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-0
        after:h-0.5 after:w-full after:bg-white
        after:scale-x-0 after:origin-center
        after:transition-transform after:duration-300
        hover:after:scale-x-100"
      >
        {link.name}
      </Link>

      {link.subLinks?.length && <NavSubMenu subLinks={link.subLinks} />}
    </Box>
  );
};
