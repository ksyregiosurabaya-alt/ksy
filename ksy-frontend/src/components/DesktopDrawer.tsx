import { Drawer } from "@mui/material";
import { DrawerItem } from "./DrawerItem";
import { drawerWidth } from "../utils/constants";

export const DesktopDrawer = () => (
  <Drawer
    variant="permanent"
    sx={{
      display: { xs: "none", sm: "block" },
      "& .MuiDrawer-paper": {
        boxSizing: "border-box",
        width: drawerWidth,
        backgroundColor: "background.default",
        color: "white",
      },
    }}
    open
  >
    <DrawerItem />
  </Drawer>
);
