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
import {
  Dashboard as DashboardIcon,
  Settings as SettingsIcon,
  Category as CategoryIcon,
  LibraryBooks as MasterIcon,
  ExpandLess,
  ExpandMore,
} from "@mui/icons-material";
import { useState } from "react";
import { drawerWidth } from "../utils/constants";
import Logout from "@mui/icons-material/Logout";
import { logout } from "../utils/auth";

const menuItems = [
  { text: "Dashboard", icon: <DashboardIcon />, hasChild: false },
  {
    text: "Master",
    icon: <MasterIcon />,
    hasChild: true,
    childItem: [
      { text: "Categories", icon: <CategoryIcon />, hasChild: false },
    ],
  },
  { text: "Settings", icon: <SettingsIcon />, hasChild: false },
];

const ItemIcon = ({ children }: React.PropsWithChildren) => (
  <ListItemIcon style={{ color: "white" }}>{children}</ListItemIcon>
);

export const DrawerItem = () => {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen(!open);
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
            src="/logo.png"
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
                  <ListItemButton onClick={handleClick}>
                    <ItemIcon>{item.icon}</ItemIcon>
                    <ListItemText primary={item.text} />
                    {open ? <ExpandLess /> : <ExpandMore />}
                  </ListItemButton>
                  <Collapse in={open} timeout="auto" unmountOnExit>
                    {item.childItem?.map((childItem) => (
                      <List key={childItem.text} component="div" disablePadding>
                        <ListItemButton sx={{ pl: 4 }}>
                          <ItemIcon>{childItem.icon}</ItemIcon>
                          <ListItemText primary={childItem.text} />
                        </ListItemButton>
                      </List>
                    ))}
                  </Collapse>
                </>
              ) : (
                <ListItemButton>
                  <ItemIcon>{item.icon}</ItemIcon>
                  <ListItemText primary={item.text} />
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
