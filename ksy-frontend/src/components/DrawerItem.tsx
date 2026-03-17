import {
  Box,
  Button,
  Collapse,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import Dashboard from "@mui/icons-material/Dashboard";
import Person from "@mui/icons-material/Person";
import Group from "@mui/icons-material/Group";
import Book from "@mui/icons-material/Book";
import ViewCarousel from "@mui/icons-material/ViewCarousel";
import Newspaper from "@mui/icons-material/Newspaper";
import Description from "@mui/icons-material/Description";
import Logout from "@mui/icons-material/Logout";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { drawerWidth } from "../utils/constants";
import { logout } from "../utils/auth";
import theme from "../theme";
import { internalPath } from "../constants/navigation";

interface MenuItemProps {
  text: string;
  icon: React.ReactNode;
  hasChild: boolean;
  path: string;
}

interface MenuProps extends MenuItemProps {
  childItem?: MenuItemProps[];
}

const menuItems: MenuProps[] = [
  {
    text: "Dasbor",
    icon: <Dashboard />,
    hasChild: false,
    path: internalPath,
  },
  {
    text: "Pengguna",
    icon: <Person />,
    hasChild: false,
    path: `${internalPath}/user`,
  },
  {
    text: "Anggota",
    icon: <Group />,
    hasChild: false,
    path: `${internalPath}/member`,
  },
  {
    text: "Banner",
    icon: <ViewCarousel />,
    hasChild: false,
    path: `${internalPath}/banner`,
  },
  {
    text: "Buku",
    icon: <Book />,
    hasChild: false,
    path: `${internalPath}/book`,
  },
  {
    text: "Konten",
    icon: <Newspaper />,
    hasChild: false,
    path: `${internalPath}/content`,
  },
  {
    text: "Halaman Statis",
    icon: <Description />,
    hasChild: false,
    path: `${internalPath}/static-page`,
  },
];

const ItemIcon = ({ children }: React.PropsWithChildren) => (
  <ListItemIcon style={{ color: "white" }}>{children}</ListItemIcon>
);

const listSx = {
  "&:hover": {
    backgroundColor: theme.palette.info.dark,
  },
  "&.Mui-selected": {
    backgroundColor: theme.palette.primary.main,
  },
  "&.Mui-selected:hover": {
    backgroundColor: theme.palette.primary.main,
  },
};

export const DrawerItem = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const locationPath = useLocation().pathname;

  const handleClick = () => {
    setOpen(!open);
  };

  const handleClickNav = (path: string) => {
    navigate(path);
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <Box className="flex flex-col h-full justify-between">
      <Box>
        <Toolbar className="justify-center bg-[#D12648]">
          <Box
            className="w-[20%] my-1"
            component="img"
            src="/logo.webp"
            alt="Logo"
          />
          <Typography
            className="text-white pl-4"
            variant="h6"
            fontWeight="bold"
          >
            ADMIN PANEL
          </Typography>
        </Toolbar>
        <Divider />
        <List sx={{ width: "100%", maxWidth: drawerWidth }} component="nav">
          {menuItems.map((item) => (
            <Box key={item.text}>
              {item.hasChild ? (
                <>
                  <ListItemButton
                    selected={locationPath === item.path}
                    onClick={handleClick}
                    sx={listSx}
                  >
                    <ItemIcon>{item.icon}</ItemIcon>
                    <ListItemText
                      primary={item.text}
                      slotProps={{ primary: { fontWeight: "bold" } }}
                    />
                    {open ? <ExpandLess /> : <ExpandMore />}
                  </ListItemButton>
                  <Collapse in={open} timeout="auto" unmountOnExit>
                    {item.childItem?.map((childItem) => (
                      <List key={childItem.text} component="div" disablePadding>
                        <ListItemButton
                          selected={locationPath === item.path}
                          sx={{ pl: 4, ...listSx }}
                          onClick={() => handleClickNav(item.path)}
                        >
                          <ItemIcon>{childItem.icon}</ItemIcon>
                          <ListItemText
                            primary={childItem.text}
                            slotProps={{ primary: { fontWeight: "bold" } }}
                          />
                        </ListItemButton>
                      </List>
                    ))}
                  </Collapse>
                </>
              ) : (
                <ListItemButton
                  selected={locationPath === item.path}
                  sx={listSx}
                  onClick={() => handleClickNav(item.path)}
                >
                  <ItemIcon>{item.icon}</ItemIcon>
                  <ListItemText
                    primary={item.text}
                    slotProps={{ primary: { fontWeight: "bold" } }}
                  />
                </ListItemButton>
              )}
            </Box>
          ))}
        </List>
      </Box>
      <Box className="bg-black p-4">
        <Button
          className="w-full"
          color="primary"
          variant="contained"
          size="large"
          startIcon={<Logout />}
          onClick={handleLogout}
        >
          Keluar
        </Button>
      </Box>
    </Box>
  );
};
